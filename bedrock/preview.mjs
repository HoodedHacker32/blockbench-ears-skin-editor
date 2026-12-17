// A rough offline stand-in for the game, for checking the built resource pack.
//
//   node bedrock/preview.mjs out.png [skin.png] [key=value ...]
//   node bedrock/preview.mjs tail.png tail=1 tail_segs=3 bend0=30 bend1=-30 bend2=45
//
// It reads only the files in bedrock/dist/ears_rp, the way Minecraft would: the
// player entity's pre_animation script decides the variables, each Ears render
// controller picks its model and shows its parts, and the pose animation moves
// them. Then it draws front, right side, back and top views. Without a skin it
// uses the pack's test pattern; the player's own body is drawn as plain grey
// boxes so the added parts stand out.
//
// What it can't tell you: anything the game decides for itself, like the sign of
// a rotation or whether faces are culled. Those follow the conventions written
// down in lib/geometry.mjs, which the in-game ears agreed with.

import { readFileSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { inflateSync } from 'node:zlib';
import { encodePng } from './lib/files.mjs';

const HERE = path.dirname(fileURLToPath(import.meta.url));
const RP = path.join(HERE, 'dist', 'ears_rp');
const json = (rel) => JSON.parse(readFileSync(path.join(RP, rel), 'utf8'));

// --- inputs -----------------------------------------------------------------------

const args = process.argv.slice(2);
const outFile = args.find((a) => a.endsWith('.png') && !a.includes('=')) || 'preview.png';
const skinFile = args.filter((a) => a.endsWith('.png') && !a.includes('='))[1];
const props = {
	'ears:ear': 0, 'ears:horn': 0, 'ears:claws': 0, 'ears:slim': 0, 'ears:debug': skinFile ? 0 : 1,
	'ears:tail': 0, 'ears:tail_segs': 1, 'ears:bend0': 0, 'ears:bend1': 0, 'ears:bend2': 0, 'ears:bend3': 0,
	'ears:snout_w': 0, 'ears:snout_h': 1, 'ears:snout_d': 1, 'ears:snout_off': 0,
};
for (const a of args.filter((x) => x.includes('='))) {
	const [k, v] = a.split('=');
	props[`ears:${k}`] = v === 'true' ? 1 : v === 'false' ? 0 : Number(v);
}

function decodePng(file) {
	const b = readFileSync(file);
	let i = 8, w, h, type;
	const idat = [];
	while (i < b.length) {
		const len = b.readUInt32BE(i), kind = b.toString('ascii', i + 4, i + 8), d = b.subarray(i + 8, i + 8 + len);
		if (kind === 'IHDR') { w = d.readUInt32BE(0); h = d.readUInt32BE(4); type = d[9]; }
		if (kind === 'IDAT') idat.push(d);
		i += 12 + len;
	}
	const bpp = type === 6 ? 4 : 3;
	const raw = inflateSync(Buffer.concat(idat));
	const out = new Uint8Array(w * h * 4);
	const stride = w * bpp;
	let prev = new Uint8Array(stride);
	for (let y = 0; y < h; y++) {
		const f = raw[y * (stride + 1)];
		const line = raw.subarray(y * (stride + 1) + 1, (y + 1) * (stride + 1));
		const cur = new Uint8Array(stride);
		for (let x = 0; x < stride; x++) {
			const a = x >= bpp ? cur[x - bpp] : 0, up = prev[x], c = x >= bpp ? prev[x - bpp] : 0;
			let v = line[x];
			if (f === 1) v += a;
			else if (f === 2) v += up;
			else if (f === 3) v += (a + up) >> 1;
			else if (f === 4) { const p = a + up - c, pa = Math.abs(p - a), pb = Math.abs(p - up), pc = Math.abs(p - c); v += pa <= pb && pa <= pc ? a : pb <= pc ? up : c; }
			cur[x] = v & 255;
		}
		for (let x = 0; x < w; x++) {
			out.set([cur[x * bpp], cur[x * bpp + 1], cur[x * bpp + 2], bpp === 4 ? cur[x * bpp + 3] : 255], (y * w + x) * 4);
		}
		prev = cur;
	}
	return { w, h, px: out };
}

// --- Molang, just enough of it ----------------------------------------------------------

const V = {};
function molang(expr) {
	if (typeof expr === 'number') return expr;
	const js = String(expr)
		.replace(/query\.has_property\('([^']+)'\)/g, (_, p) => `(${JSON.stringify(p)} in P ? 1 : 0)`)
		.replace(/query\.property\('([^']+)'\)/g, (_, p) => `P[${JSON.stringify(p)}]`)
		.replace(/query\.is_in_ui/g, '0')
		.replace(/query\.life_time/g, '0')
		.replace(/query\.\w+/g, '0')
		.replace(/\b(?:variable|v)\.(\w+)/g, (_, n) => `(V.${n} ?? 0)`)
		.replace(/math\.(sin|cos)\(([^()]*(?:\([^()]*\)[^()]*)*)\)/g, (_, f, x) => `Math.${f}((${x}) * Math.PI / 180)`)
		.replace(/math\./g, 'Math.')
		.replace(/(\d)\.?(\d*)f\b/g, '$1.$2');
	return Number(Function('V', 'P', `return (${js});`)(V, props));
}

const entity = json('entity/player.entity.json')['minecraft:client_entity'].description;
for (const line of entity.scripts.pre_animation) {
	for (const stmt of line.split(';').map((s) => s.trim()).filter(Boolean)) {
		const m = /^(?:variable|v)\.(\w+)\s*=\s*([\s\S]+)$/.exec(stmt);
		if (!m) continue;
		try {
			V[m[1]] = molang(m[2]);
		} catch {
			V[m[1]] = 0; // vanilla lines using queries this stand-in doesn't know
		}
	}
}
V.is_first_person = 0;
V.map_face_icon = 0;

// --- what the render controllers draw -------------------------------------------------------

const geoFile = json('models/entity/ears.geo.json')['minecraft:geometry'];
const geoById = Object.fromEntries(geoFile.map((g) => [g.description.identifier, g]));
const controllers = json('render_controllers/ears.render_controllers.json').render_controllers;
const animation = json('animations/ears.animation.json').animations['animation.ears.pose'].bones;
const texture = skinFile
	? decodePng(skinFile)
	: decodePng(path.join(RP, entity.textures.ears_debug + '.png'));

const drawn = [];
const report = [];
for (const entry of entity.render_controllers) {
	const [name, condition] = Object.entries(entry)[0];
	if (!name.startsWith('controller.render.ears')) continue;
	if (!molang(condition)) { report.push(`${name}: off`); continue; }
	const rc = controllers[name];
	const [arrayName, indexExpr] = /^(Array\.\w+)\[(.*)\]$/.exec(rc.geometry).slice(1);
	const list = rc.arrays.geometries[arrayName];
	const index = Math.max(0, Math.min(list.length - 1, Math.floor(molang(indexExpr))));
	const geo = geoById[entity.geometry[list[index].replace('Geometry.', '')]];
	const visible = (bone) => {
		let show = true;
		for (const rule of rc.part_visibility) {
			for (const [pattern, expr] of Object.entries(rule)) {
				if (pattern === '*' || pattern === bone) show = !!molang(expr);
			}
		}
		return show;
	};
	const shown = geo.bones.filter((b) => b.poly_mesh && visible(b.name));
	report.push(`${name}: ${geo.description.identifier} (${geo.bones.length} bones), drawing ${shown.map((b) => b.name).join(', ') || 'nothing'}`);
	drawn.push({ geo, shown: new Set(shown.map((b) => b.name)) });
}

// --- posing -------------------------------------------------------------------------------------

const mul = (a, b) => {
	const o = new Array(16).fill(0);
	for (let r = 0; r < 4; r++) for (let c = 0; c < 4; c++) for (let k = 0; k < 4; k++) o[r * 4 + c] += a[r * 4 + k] * b[k * 4 + c];
	return o;
};
const T = (x, y, z) => [1, 0, 0, x, 0, 1, 0, y, 0, 0, 1, z, 0, 0, 0, 1];
const R = (deg, ax) => {
	const r = (deg * Math.PI) / 180, c = Math.cos(r), s = Math.sin(r);
	if (ax === 0) return [1, 0, 0, 0, 0, c, -s, 0, 0, s, c, 0, 0, 0, 0, 1];
	if (ax === 1) return [c, 0, s, 0, 0, 1, 0, 0, -s, 0, c, 0, 0, 0, 0, 1];
	return [c, -s, 0, 0, s, c, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1];
};
const apply = (m, [x, y, z]) => [m[0] * x + m[1] * y + m[2] * z + m[3], m[4] * x + m[5] * y + m[6] * z + m[7], m[8] * x + m[9] * y + m[10] * z + m[11]];

function boneMatrices(geo) {
	const byName = Object.fromEntries(geo.bones.map((b) => [b.name, b]));
	const cache = {};
	const of = (name) => {
		if (cache[name]) return cache[name];
		const b = byName[name];
		const anim = animation[name] || {};
		const rot = (anim.rotation || [0, 0, 0]).map(molang);
		const pos = (anim.position || [0, 0, 0]).map(molang);
		const p = b.pivot || [0, 0, 0];
		// Bedrock: right-handed about Y, left-handed about X and Z; Z then Y then X.
		const r = mul(mul(R(-rot[0], 0), R(rot[1], 1)), R(-rot[2], 2));
		// Animation positions are in pixels, with x mirrored like the rotations.
		const local = mul(T(-pos[0], pos[1], pos[2]), mul(T(...p), mul(r, T(-p[0], -p[1], -p[2]))));
		cache[name] = b.parent ? mul(of(b.parent), local) : local;
		return cache[name];
	};
	return of;
}

// --- drawing --------------------------------------------------------------------------------------

const SCALE = 12;
const VIEW = 56; // model units per view, square
const views = [
	{ name: 'front', toScreen: ([x, y, z]) => [-x, y, -z] }, // looking at the face (-Z side)
	{ name: 'right side', toScreen: ([x, y, z]) => [z, y, -x] }, // from the player's right (-X)
	{ name: 'back', toScreen: ([x, y, z]) => [x, y, z] },
	{ name: 'top', toScreen: ([x, y, z]) => [-x, -z, y] },
];
const size = VIEW * SCALE;
const W = size * views.length;
const img = new Uint8Array(W * size * 4);
const depth = new Float32Array(W * size).fill(-Infinity);
for (let i = 0; i < W * size; i++) img.set([235, 238, 242, 255], i * 4);

function triangle(view, vi, pts, uvs, shade) {
	const ox = vi * size;
	const s = pts.map((p) => {
		const [x, y, z] = view.toScreen(p);
		const yOff = view.name === 'top' ? 0 : 18;
		return [ox + size / 2 + x * SCALE, size / 2 - (y - yOff) * SCALE, z];
	});
	const [a, b, c] = s;
	const area = (b[0] - a[0]) * (c[1] - a[1]) - (b[1] - a[1]) * (c[0] - a[0]);
	if (Math.abs(area) < 1e-9) return;
	const minX = Math.max(ox, Math.floor(Math.min(a[0], b[0], c[0])));
	const maxX = Math.min(ox + size - 1, Math.ceil(Math.max(a[0], b[0], c[0])));
	const minY = Math.max(0, Math.floor(Math.min(a[1], b[1], c[1])));
	const maxY = Math.min(size - 1, Math.ceil(Math.max(a[1], b[1], c[1])));
	for (let y = minY; y <= maxY; y++) {
		for (let x = minX; x <= maxX; x++) {
			const px = x + 0.5, py = y + 0.5;
			const w0 = ((b[0] - px) * (c[1] - py) - (b[1] - py) * (c[0] - px)) / area;
			const w1 = ((c[0] - px) * (a[1] - py) - (c[1] - py) * (a[0] - px)) / area;
			const w2 = 1 - w0 - w1;
			if (w0 < 0 || w1 < 0 || w2 < 0) continue;
			const z = w0 * a[2] + w1 * b[2] + w2 * c[2];
			const i = y * W + x;
			if (z <= depth[i]) continue;
			let rgb;
			if (uvs) {
				const u = w0 * uvs[0][0] + w1 * uvs[1][0] + w2 * uvs[2][0];
				const v = w0 * uvs[0][1] + w1 * uvs[1][1] + w2 * uvs[2][1];
				const tx = Math.min(texture.w - 1, Math.max(0, Math.floor(u * texture.w)));
				const ty = Math.min(texture.h - 1, Math.max(0, Math.floor((1 - v) * texture.h)));
				const t = (ty * texture.w + tx) * 4;
				if (texture.px[t + 3] < 128) continue; // alpha test, as entity_alphatest does
				rgb = [texture.px[t], texture.px[t + 1], texture.px[t + 2]];
			} else rgb = [150, 150, 158];
			depth[i] = z;
			img.set([...rgb.map((c) => Math.round(c * shade)), 255], i * 4);
		}
	}
}

// The player's own body, as plain boxes.
const slim = V.ears_slim;
const boxes = [
	{ bone: 'head', from: [-4, 24, -4], to: [4, 32, 4] },
	{ bone: 'body', from: [-4, 12, -2], to: [4, 24, 2] },
	{ bone: 'rightArm', from: [slim ? -7 : -8, slim ? 11.5 : 12, -2], to: [-4, slim ? 23.5 : 24, 2] },
	{ bone: 'leftArm', from: [4, slim ? 11.5 : 12, -2], to: [slim ? 7 : 8, slim ? 23.5 : 24, 2] },
	{ bone: 'rightLeg', from: [-3.9, 0, -2], to: [0.1, 12, 2] },
	{ bone: 'leftLeg', from: [-0.1, 0, -2], to: [3.9, 12, 2] },
];
const cubeFaces = [[0, 2, 6, 4], [1, 5, 7, 3], [0, 4, 5, 1], [2, 3, 7, 6], [0, 1, 3, 2], [4, 6, 7, 5]];

views.forEach((view, vi) => {
	for (const box of boxes) {
		const c = [];
		for (let i = 0; i < 8; i++) c.push([i & 4 ? box.to[0] : box.from[0], i & 2 ? box.to[1] : box.from[1], i & 1 ? box.to[2] : box.from[2]]);
		for (const f of cubeFaces) {
			const q = f.map((k) => c[k]);
			triangle(view, vi, [q[0], q[1], q[2]], null, 0.8);
			triangle(view, vi, [q[0], q[2], q[3]], null, 0.8);
		}
	}
	for (const { geo, shown } of drawn) {
		const matrixOf = boneMatrices(geo);
		for (const bone of geo.bones) {
			if (!shown.has(bone.name)) continue;
			const m = matrixOf(bone.name);
			const mesh = bone.poly_mesh;
			for (const poly of mesh.polys) {
				const pts = poly.map(([p]) => apply(m, mesh.positions[p]));
				const uvs = poly.map(([, , u]) => mesh.uvs[u]);
				const n = mesh.normals[poly[0][1]];
				const shade = 0.75 + 0.25 * Math.abs(n[1]);
				for (let k = 1; k + 1 < pts.length; k++) {
					triangle(view, vi, [pts[0], pts[k], pts[k + 1]], [uvs[0], uvs[k], uvs[k + 1]], shade);
				}
			}
		}
	}
});

writeFileSync(outFile, encodePng(W, size, img));
console.log(report.join('\n'));
console.log(`views left to right: ${views.map((v) => v.name).join(', ')} -> ${outFile}`);
