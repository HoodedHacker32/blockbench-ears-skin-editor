// Every Ears feature Bedrock can show, generated from ears-common.
//
// Each feature variant becomes its own bone (or a few, one per body part it
// touches). The render controller shows the bones matching a player's settings,
// and the animation drives the parts that move: tail bends and snout size.
//
//   ears    all 9 shapes x 3 anchors, one bone set each
//   horn    one bone
//   claws   one bone per limb; the slim geometry carries slim-arm claws
//   tail    7 shapes x 1-4 segments; each segment is a bone that bends
//   snout   one front piece per width x height, slid out to the chosen depth,
//           plus up to 7 inner rings shown by depth; the whole snout slides up
//           by the offset
//
// Not here: wings and capes (their images hide in the skin's alpha channel,
// which Bedrock can't read), chest (its shape changes continuously with size)
// and emissive pixels (which need their own texture).
//
// generate() also checks the snout and tail tricks against ears-common's own
// output for every size and for real bend angles, and throws if they differ.

import { quads } from './earsnode.mjs';
import { PARTS, PART_BONE, skeleton, walk, polyFor, polyMesh, bedrockRotation, rotate, mul, translate, point } from './geometry.mjs';

export const EAR_MODES = ['NONE', 'ABOVE', 'SIDES', 'BEHIND', 'AROUND', 'FLOPPY', 'CROSS', 'OUT', 'TALL', 'TALL_CROSS'];
export const EAR_ANCHORS = ['CENTER', 'FRONT', 'BACK'];
// STAR_OVERLAP is listed by Ears but the skin format's 3-bit field can't hold it.
export const TAIL_MODES = ['NONE', 'DOWN', 'BACK', 'UP', 'VERTICAL', 'CROSS', 'CROSS_OVERLAP', 'STAR'];

const SNOUT_MAX_W = 7;
const SNOUT_MAX_H = 4;
const SNOUT_MAX_D = 8;

// Bend values used to find which rotations are the tail's joints. They survive
// the skin format's 6-bit quantisation as distinct angles.
const PROBE_BENDS = [20, 35, 50, 65];
// The angle Ears reads back after writing `deg` into a skin (6-bit sign and
// magnitude). Not idempotent: writing an already-rounded angle can drop a step,
// so always hand ears-common the raw angle.
const quantise = (deg) => (Math.trunc(Math.abs(deg / 90) * 63) / 63) * 90 * Math.sign(deg);

const sig = (p) => JSON.stringify([p.positions.map((v) => v.map((x) => x.toFixed(3))), p.uvs.map((v) => v.map((x) => x.toFixed(4)))]);
const shiftPoly = (p, [dx, dy, dz]) => ({ ...p, positions: p.positions.map(([x, y, z]) => [x + dx, y + dy, z + dz]) });

function polysOf(qs, parts) {
	return qs.map((q) => {
		const { part, matrix } = walk(q, parts);
		return { part, poly: polyFor(q, matrix) };
	});
}

function sameSet(a, b, what) {
	const count = (list) => {
		const m = new Map();
		for (const p of list) m.set(sig(p), (m.get(sig(p)) || 0) + 1);
		return m;
	};
	const ca = count(a);
	const cb = count(b);
	if (ca.size !== cb.size || [...ca].some(([k, v]) => cb.get(k) !== v)) {
		throw new Error(`${what}: generated geometry differs from ears-common (${a.length} vs ${b.length} faces)`);
	}
}

/** One bone per body part touched, named `${name}` or `${name}_${bone}`. */
function staticBones(name, list) {
	const byPart = new Map();
	for (const { part, poly } of list) {
		if (!byPart.has(part)) byPart.set(part, []);
		byPart.get(part).push(poly);
	}
	const bones = [];
	for (const [part, polys] of byPart) {
		const parent = PART_BONE[part];
		bones.push({
			name: byPart.size === 1 ? name : `${name}_${parent}`,
			parent,
			pivot: [0, 0, 0],
			poly_mesh: polyMesh(polys),
		});
	}
	return bones;
}

function earBones(parts) {
	const bones = [];
	const visibility = [];
	for (let m = 1; m < EAR_MODES.length; m++) {
		for (let a = 0; a < EAR_ANCHORS.length; a++) {
			const code = (m - 1) * 3 + a + 1;
			const made = staticBones(`ears_${code}`, polysOf(quads({ earMode: EAR_MODES[m], earAnchor: EAR_ANCHORS[a] }), parts));
			bones.push(...made);
			for (const b of made) visibility.push([b.name, `v.ears_ear == ${code}`]);
		}
	}
	return { bones, visibility };
}

function snoutBones(parts) {
	const bones = [{ name: 'snout', parent: 'head', pivot: [0, 24, 0] }];
	const visibility = [];
	const animation = { snout: { position: [0, 'v.ears_snout_off', 0] } };
	let checked = 0;
	for (let w = 1; w <= SNOUT_MAX_W; w++) {
		for (let h = 1; h <= SNOUT_MAX_H; h++) {
			const at = (d, off = 0) => polysOf(quads({ snoutWidth: w, snoutHeight: h, snoutDepth: d, snoutOffset: off }), parts).map((x) => x.poly);
			const outer = at(1);
			const outerSigs = new Set(outer.map((p) => sig(shiftPoly(p, [0, 0, -1]))));
			const inner1 = at(2).filter((p) => !outerSigs.has(sig(p)));
			const inner = (k) => inner1.map((p) => shiftPoly(p, [0, 0, -(k - 1)]));

			// Check: outer slid out + inner rings, slid up, is what Ears draws.
			for (let d = 1; d <= SNOUT_MAX_D; d++) {
				for (let off = 0; off <= 8 - h && off <= 7; off++) {
					const built = [...outer.map((p) => shiftPoly(p, [0, off, -(d - 1)]))];
					for (let k = 1; k < d; k++) built.push(...inner(k).map((p) => shiftPoly(p, [0, off, 0])));
					sameSet(built, at(d, off), `snout ${w}x${h}x${d} offset ${off}`);
					checked++;
				}
			}

			const id = `snout_${w}_${h}`;
			bones.push({ name: `${id}_o`, parent: 'snout', pivot: [0, 24, 0], poly_mesh: polyMesh(outer) });
			animation[`${id}_o`] = { position: [0, 0, '-(v.ears_snout_d - 1)'] };
			const match = `v.ears_snout_w == ${w} && v.ears_snout_h == ${h}`;
			visibility.push([`${id}_o`, match]);
			for (let k = 1; k < SNOUT_MAX_D; k++) {
				bones.push({ name: `${id}_i${k}`, parent: 'snout', pivot: [0, 24, 0], poly_mesh: polyMesh(inner(k)) });
				visibility.push([`${id}_i${k}`, `${match} && v.ears_snout_d > ${k}`]);
			}
		}
	}
	return { bones, visibility, animation, checked };
}

const IDENT = [1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1];

/**
 * Find a tail's joints by comparing two probes whose bends all point the same
 * way (`dir` = 1 or -1). A rotation whose angle differs between them is a
 * joint, and its angle says which bend. Returns each joint's pivot and axis at
 * rest, the sign linking Ears' angle to the bend, and the faces it carries.
 *
 * Ears also points some tails 10 degrees lower when the first bend is exactly 0.
 * For dir = 1 that shows up as a rotation that differs only against the unbent
 * tail; it's returned as `correction`, in Ears degrees.
 */
function tailJoints(feature, n, dir, parts, label) {
	const rawA = PROBE_BENDS.map((v) => v * dir);
	const rawB = PROBE_BENDS.map((v) => (v + 7) * dir);
	const a = rawA.map(quantise);
	const pa = quads(feature(rawA));
	const pb = quads(feature(rawB));
	const flat = quads(feature([0, 0, 0, 0]));
	const segments = new Map();
	let correction = 0;
	pa.forEach((q, qi) => {
		if (pb[qi].moves.length !== q.moves.length) throw new Error(`${label}: moves change shape between bends`);
		const sameShape = flat[qi] && flat[qi].moves.length === q.moves.length;
		const kind = q.moves.map((mv, i) => {
			if (mv.type !== 'rotate') return null;
			if (Math.abs(mv.ang - pb[qi].moves[i].ang) > 1e-3) {
				const k = a.slice(0, n).findIndex((w) => Math.abs(Math.abs(mv.ang) - Math.abs(w)) < 0.05);
				if (k < 0) throw new Error(`${label}: rotation of ${mv.ang} matches no bend`);
				return { joint: k, sign: Math.round(mv.ang / a[k]) };
			}
			if (dir > 0 && sameShape && Math.abs(mv.ang - flat[qi].moves[i].ang) > 1e-3) {
				return { correction: flat[qi].moves[i].ang - mv.ang };
			}
			return null;
		});
		kind.forEach((kd, i) => {
			if (!kd || kd.correction === undefined) return;
			const next = kind.findIndex((x, j) => j > i && x && x.joint !== undefined);
			const m1 = q.moves[i];
			const m2 = q.moves[next];
			if (next < 0 || kind[next].joint !== 0 || m1.x !== m2.x || m1.y !== m2.y || m1.z !== m2.z) {
				throw new Error(`${label}: a rotation changes with the bends but isn't the first joint's`);
			}
			correction = kd.correction;
		});
		const { matrix, joints } = walk(q, parts, (i) => !!(kind[i] && kind[i].joint !== undefined));
		if (!joints.length) throw new Error(`${label}: a face with no joint`);
		joints.forEach((j, depth) => {
			const { joint: k, sign } = kind[j.index];
			if (k !== depth) throw new Error(`${label}: bends out of order`);
			const seg = segments.get(k);
			if (!seg) segments.set(k, { pivot: j.pivot, axis: j.axis, sign, polys: [] });
			else if (seg.pivot.some((v, i) => Math.abs(v - j.pivot[i]) > 1e-4)) throw new Error(`${label}: joint ${k} has two pivots`);
		});
		segments.get(joints.length - 1).polys.push(polyFor(q, matrix));
	});
	return { segments, correction };
}

function tailBones(parts) {
	const bones = [];
	const visibility = [];
	const animation = {};
	let checked = 0;
	const round = (v) => v.map((x) => Math.round(x * 1e5) / 1e5);
	for (let m = 1; m < TAIL_MODES.length; m++) {
		for (let n = 1; n <= 4; n++) {
			const label = `tail ${TAIL_MODES[m]} with ${n} segment${n > 1 ? 's' : ''}`;
			const feature = (bends) => ({
				tailMode: TAIL_MODES[m],
				tailSegments: n,
				tailBend0: bends[0], tailBend1: bends[1], tailBend2: bends[2], tailBend3: bends[3],
			});
			const pos = tailJoints(feature, n, 1, parts, label);
			const neg = tailJoints(feature, n, -1, parts, label);

			// Usually a joint pivots in the same place whichever way it bends. When
			// it doesn't (a vertical tail's first bend hinges on whichever edge it
			// folds towards), it becomes two stacked bones: one takes the positive
			// part of the bend and the other the negative part.
			const id = `tail_${m}_${n}`;
			const chain = []; // { name, pivot, mult, part: 'all'|'pos'|'neg', k, polys }
			let parent = 'body';
			for (let k = 0; k < n; k++) {
				const p = pos.segments.get(k);
				const q = neg.segments.get(k);
				if (!p || !q) throw new Error(`${label}: joint ${k} missing`);
				if (p.axis.some((v, i) => Math.abs(v - q.axis[i]) > 1e-4) || p.sign !== q.sign) {
					throw new Error(`${label}: joint ${k} turns about different axes each way`);
				}
				const mult = bedrockRotation(p.axis, p.sign);
				const split = p.pivot.some((v, i) => Math.abs(v - q.pivot[i]) > 1e-4);
				const links = split
					? [{ name: `${id}_${k}`, pivot: p.pivot, part: 'pos' }, { name: `${id}_${k}n`, pivot: q.pivot, part: 'neg' }]
					: [{ name: `${id}_${k}`, pivot: p.pivot, part: 'all' }];
				links.forEach((link, li) => {
					const last = li === links.length - 1;
					chain.push({ ...link, mult, sign: p.sign, k, polys: last ? p.polys : [] });
					bones.push({
						name: link.name,
						parent,
						pivot: round(link.pivot),
						...(last && p.polys.length ? { poly_mesh: polyMesh(p.polys) } : {}),
					});
					parent = link.name;

					let bend = `v.ears_bend${k}`;
					if (link.part === 'pos') bend = `math.max(v.ears_bend${k}, 0)`;
					if (link.part === 'neg') bend = `math.min(v.ears_bend${k}, 0)`;
					let amount = bend;
					if (k === 0 && link.part !== 'neg') {
						amount = `(${bend} + v.ears_tail_sway`;
						if (pos.correction) amount += ` + (v.ears_bend0 == 0 ? ${p.sign * pos.correction} : 0)`;
						amount += ')';
					}
					animation[link.name] = { rotation: mult.map((c) => (c === 0 ? 0 : `${c === 1 ? '' : '-'}${amount}`)) };
					visibility.push([link.name, `v.ears_tail == ${m} && v.ears_tail_segs == ${n}`]);
				});
			}

			// The rest shape must not depend on which way the probes bent.
			const restSig = (segs) => [...segs.values()].flatMap((s) => s.polys.map(sig)).sort().join('|');
			if (restSig(pos.segments) !== restSig(neg.segments)) throw new Error(`${label}: rest shape differs by bend direction`);

			// Check: posing the generated tail with Bedrock's rotations gives what
			// Ears draws, for bends that are positive, negative, mixed and zero.
			const pose = (bends) => {
				const posed = [];
				let world = IDENT;
				for (const link of chain) {
					const v = bends[link.k];
					let deg = link.part === 'pos' ? Math.max(v, 0) : link.part === 'neg' ? Math.min(v, 0) : v;
					if (link.k === 0 && link.part !== 'neg' && bends[0] === 0) deg += link.sign * pos.correction;
					// Bedrock euler: right-handed on Y, left-handed on X and Z.
					const [rx, ry, rz] = link.mult.map((c) => c * deg);
					const r = mul(mul(rotate(-rx, 1, 0, 0), rotate(ry, 0, 1, 0)), rotate(-rz, 0, 0, 1));
					world = mul(world, mul(mul(translate(...link.pivot), r), translate(...link.pivot.map((x) => -x))));
					for (const p of link.polys) posed.push({ ...p, positions: p.positions.map((x) => point(world, x)) });
				}
				return posed;
			};
			// Faces can come out with the corners in a different order, so match
			// each face to one with the same corners and uvs, within a tolerance.
			const close = (x, y) => x.every((v, i) => v.every((c, j) => Math.abs(c - y[i][j]) < 1e-3));
			const corners = (p) =>
				p.positions.map((v, i) => [...v, ...p.uvs[i]].map((c) => Math.round(c * 1000) / 1000)).sort((x, y) => x[0] - y[0] || x[1] - y[1] || x[2] - y[2] || x[3] - y[3] || x[4] - y[4]);
			const cases = [PROBE_BENDS, PROBE_BENDS.map((v) => -v), [0, 30, -45, 60], [-40, 0, 25, -15], [0, 0, 0, 0], [12, -12, 70, -70]];
			for (const raw of cases) {
				const bends = raw.map((v, i) => (i < n ? quantise(v) : 0));
				const expected = quads(feature(raw.map((v, i) => (i < n ? v : 0)))).map((q) => corners(polyFor(q, walk(q, parts).matrix)));
				const got = pose(bends).map(corners);
				const unmatched = expected.filter((e) => {
					const i = got.findIndex((g) => close(e, g));
					if (i < 0) return true;
					got.splice(i, 1);
					return false;
				});
				if (unmatched.length || got.length) {
					if (process.env.EARS_DEBUG) console.error(JSON.stringify({ unmatched, got }).slice(0, 1500));
					throw new Error(`${label}, bends ${bends.slice(0, n)}: generated geometry differs from ears-common`);
				}
				checked++;
			}
		}
	}
	return { bones, visibility, animation, checked };
}

// The entity shader holds a fixed number of bone matrices (128, by the size of
// its Bones uniform), and bones past the end aren't drawn. Every model Minecraft
// ships stays under 40. So instead of one model with every variant, each group
// below gets a small model per variant, and the render controller picks one.
const MAX_BONES = 64;

function geometry(identifier, bones) {
	if (bones.length > MAX_BONES) throw new Error(`${identifier} has ${bones.length} bones; the limit here is ${MAX_BONES}`);
	return {
		description: {
			identifier,
			texture_width: 64,
			texture_height: 64,
			visible_bounds_width: 4,
			visible_bounds_height: 4.5,
			visible_bounds_offset: [0, 1.5, 0],
		},
		bones,
	};
}

/**
 * Everything the resource pack needs, as groups. Each group has a list of
 * models (one is drawn, chosen by `index`), a condition for drawing any of them,
 * and the bone visibility rules for its own bones.
 */
export function generate() {
	const report = { snoutChecks: 0, tailChecks: 0, geometries: 0, maxBones: 0 };
	const VARIANTS = ['wide', 'slim'];
	const groups = {
		body: { condition: 'v.ears_ear > 0 || v.ears_horn || v.ears_claws', index: 'v.ears_slim', models: [], visibility: [] },
		tail: { condition: 'v.ears_tail > 0', index: '(v.ears_tail - 1) * 2 + v.ears_slim', models: [], visibility: [] },
		snout: { condition: 'v.ears_snout_w > 0', index: '(v.ears_snout_w - 1) * 2 + v.ears_slim', models: [], visibility: [] },
	};
	const animation = {};
	const seen = (group, list) => {
		const have = new Set(group.visibility.map(([b]) => b));
		for (const entry of list) if (!have.has(entry[0])) group.visibility.push(entry);
	};
	const perVariant = {};
	for (const variant of VARIANTS) {
		const parts = PARTS[variant];
		const ears = earBones(parts);
		const horn = staticBones('horn', polysOf(quads({ horn: true }), parts));
		const claws = staticBones('claws', polysOf(quads({ claws: true }, { slim: variant === 'slim' }), parts));
		const snout = snoutBones(parts);
		const tail = tailBones(parts);
		report.snoutChecks += snout.checked;
		report.tailChecks += tail.checked;
		Object.assign(animation, snout.animation, tail.animation);
		perVariant[variant] = { skeleton: skeleton(variant === 'slim'), ears, horn, claws, snout, tail };

		groups.body.models[VARIANTS.indexOf(variant)] = geometry(`geometry.ears.body.${variant}`, [
			...perVariant[variant].skeleton, ...ears.bones, ...horn, ...claws,
		]);
		seen(groups.body, [...ears.visibility, ...horn.map((b) => [b.name, 'v.ears_horn']), ...claws.map((b) => [b.name, 'v.ears_claws'])]);
	}
	// Tails and snouts: one model per shape (or width), wide and slim interleaved
	// so the index is (choice - 1) * 2 + slim.
	for (let m = 1; m < TAIL_MODES.length; m++) {
		for (const variant of VARIANTS) {
			const v = perVariant[variant];
			const bones = v.tail.bones.filter((b) => b.name.startsWith(`tail_${m}_`));
			groups.tail.models.push(geometry(`geometry.ears.tail_${m}.${variant}`, [...v.skeleton, ...bones]));
		}
		seen(groups.tail, perVariant.wide.tail.visibility.filter(([b]) => b.startsWith(`tail_${m}_`)));
	}
	for (let w = 1; w <= SNOUT_MAX_W; w++) {
		for (const variant of VARIANTS) {
			const v = perVariant[variant];
			const bones = v.snout.bones.filter((b) => b.name === 'snout' || b.name.startsWith(`snout_${w}_`));
			groups.snout.models.push(geometry(`geometry.ears.snout_${w}.${variant}`, [...v.skeleton, ...bones]));
		}
		seen(groups.snout, perVariant.wide.snout.visibility.filter(([b]) => b.startsWith(`snout_${w}_`)));
	}
	for (const g of Object.values(groups)) {
		report.geometries += g.models.length;
		for (const m of g.models) report.maxBones = Math.max(report.maxBones, m.bones.length);
	}
	return { groups, animation, report };
}
