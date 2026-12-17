// Turns ears-common's quads into Bedrock geometry.
//
// Coordinates
// -----------
// Ears anchors each quad at a body part cuboid's (minX, maxY, minZ) in Java
// ModelPart space, where +Y points down. Bedrock geometry uses the same X and Z
// as Java, with +Y up and the feet at 0. So a point p in an anchored Ears frame
// lands at (minX + p.x, bottom - p.y, minZ + p.z), with `bottom` the cuboid's
// lowest Bedrock Y.
//
// The flip makes the mapping a reflection. That reverses rotation direction: an
// Ears rotation of +a about axis u becomes a right-handed rotation of -a about
// the mapped axis. Bedrock's own bone rotations are right-handed on Y but
// left-handed on X and Z (Blockbench's Bedrock codec converts with exactly
// those sign flips), so a bend of a about mapped axis d is the Bedrock rotation
// [a*d.x, -a*d.y, a*d.z].
//
// Faces
// -----
// Ears draws each quad twice: a front and a back face, textured from different
// skin regions. Each is wound counter-clockwise as seen from the side it faces,
// and nudged a hair towards that side, so the pair can't z-fight whether or not
// the game culls back faces.
//
// Poly mesh UVs are normalised with V measured from the bottom of the texture.

const EPS = 0.01;

export const PARTS = {
	// [minX, bottomY, minZ] of each body part's base cuboid, wide and slim.
	wide: {
		head: [-4, 24, -4],
		torso: [-4, 12, -2],
		right_arm: [-8, 12, -2],
		left_arm: [4, 12, -2],
		right_leg: [-3.9, 0, -2],
		left_leg: [-0.1, 0, -2],
	},
	slim: {
		head: [-4, 24, -4],
		torso: [-4, 12, -2],
		right_arm: [-7, 11.5, -2],
		left_arm: [4, 11.5, -2],
		right_leg: [-3.9, 0, -2],
		left_leg: [-0.1, 0, -2],
	},
};

// Bones every geometry carries, matching geometry.humanoid.custom and
// .customSlim, so the player's own animations move these too.
export function skeleton(slim) {
	const armY = slim ? 21.5 : 22;
	return [
		{ name: 'root', pivot: [0, 0, 0] },
		{ name: 'waist', parent: 'root', pivot: [0, 12, 0] },
		{ name: 'body', parent: 'waist', pivot: [0, 24, 0] },
		{ name: 'head', parent: 'body', pivot: [0, 24, 0] },
		{ name: 'rightArm', parent: 'body', pivot: [-5, armY, 0] },
		{ name: 'leftArm', parent: 'body', pivot: [5, armY, 0] },
		{ name: 'rightLeg', parent: 'root', pivot: [-1.9, 12, 0] },
		{ name: 'leftLeg', parent: 'root', pivot: [1.9, 12, 0] },
	];
}

export const PART_BONE = {
	head: 'head',
	torso: 'body',
	right_arm: 'rightArm',
	left_arm: 'leftArm',
	right_leg: 'rightLeg',
	left_leg: 'leftLeg',
};

// --- small 4x4 affine maths (column vectors, row-major arrays) -------------

const ident = () => [1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1];
function mul(a, b) {
	const o = new Array(16).fill(0);
	for (let r = 0; r < 4; r++)
		for (let c = 0; c < 4; c++)
			for (let k = 0; k < 4; k++) o[r * 4 + c] += a[r * 4 + k] * b[k * 4 + c];
	return o;
}
const translate = (x, y, z) => [1, 0, 0, x, 0, 1, 0, y, 0, 0, 1, z, 0, 0, 0, 1];
const scale = (x, y, z) => [x, 0, 0, 0, 0, y, 0, 0, 0, 0, z, 0, 0, 0, 0, 1];
function rotate(deg, x, y, z) {
	const len = Math.hypot(x, y, z);
	if (!len) return ident();
	x /= len; y /= len; z /= len;
	const a = (deg * Math.PI) / 180, c = Math.cos(a), s = Math.sin(a), t = 1 - c;
	return [
		t * x * x + c, t * x * y - s * z, t * x * z + s * y, 0,
		t * x * y + s * z, t * y * y + c, t * y * z - s * x, 0,
		t * x * z - s * y, t * y * z + s * x, t * z * z + c, 0,
		0, 0, 0, 1,
	];
}
const point = (m, [x, y, z]) => [
	m[0] * x + m[1] * y + m[2] * z + m[3],
	m[4] * x + m[5] * y + m[6] * z + m[7],
	m[8] * x + m[9] * y + m[10] * z + m[11],
];
const dir = (m, [x, y, z]) => [
	m[0] * x + m[1] * y + m[2] * z,
	m[4] * x + m[5] * y + m[6] * z,
	m[8] * x + m[9] * y + m[10] * z,
];
const sub = (a, b) => [a[0] - b[0], a[1] - b[1], a[2] - b[2]];
const cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
const dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
const norm = (a) => {
	const l = Math.hypot(...a) || 1;
	return a.map((v) => v / l);
};

/** Ears frame -> Bedrock model space for a part, as a matrix. */
function anchorMatrix(part, parts) {
	const [x, y, z] = parts[part];
	return mul(translate(x, y, z), scale(1, -1, 1));
}

/**
 * Walk a quad's move list. Returns the anchor part and the full matrix, plus
 * every rotation flagged as a joint by `isJoint(index, move)`: its pivot and
 * axis in Bedrock model space, with the joint itself left at rest (0 degrees).
 */
export function walk(quad, parts, isJoint = () => false) {
	let part = null;
	let m = ident();
	const joints = [];
	quad.moves.forEach((mv, i) => {
		switch (mv.type) {
			case 'anchor':
				part = mv.part;
				m = anchorMatrix(mv.part, parts);
				break;
			case 'translate':
				m = mul(m, translate(mv.x, mv.y, mv.z));
				break;
			case 'scale':
				m = mul(m, scale(mv.x || 1e-6, mv.y || 1e-6, mv.z || 1e-6));
				break;
			case 'rotate':
				if (isJoint(i, mv)) {
					joints.push({ index: i, pivot: point(m, [0, 0, 0]), axis: norm(dir(m, [mv.x, mv.y, mv.z])) });
				} else {
					m = mul(m, rotate(mv.ang, mv.x, mv.y, mv.z));
				}
				break;
		}
	});
	return { part, matrix: m, joints };
}

/** A quad as a Bedrock poly: 4 positions, uvs, a normal, wound to face its side. */
export function polyFor(quad, matrix) {
	const { width: w, height: h, uvs } = quad;
	// Corners in Ears' quad space, going round: (0,0) (0,h) (w,h) (w,0).
	// ears-common's uvs[] are for corners (0,h) (w,h) (w,0) (0,0).
	const local = [[0, 0, 0], [0, h, 0], [w, h, 0], [w, 0, 0]];
	const uv = [uvs[3], uvs[0], uvs[1], uvs[2]];
	const facing = norm(dir(matrix, [0, 0, quad.back ? 1 : -1]));
	let pos = local.map((p) => point(matrix, p).map((v, k) => v + facing[k] * EPS));
	let tex = uv.map(([u, v]) => [u, 1 - v]);
	if (dot(cross(sub(pos[1], pos[0]), sub(pos[2], pos[0])), facing) < 0) {
		pos = pos.reverse();
		tex = tex.reverse();
	}
	return { positions: pos, uvs: tex, normal: facing };
}

/** Collect polys into one Bedrock poly_mesh. */
export function polyMesh(polys) {
	const positions = [];
	const normals = [];
	const uvs = [];
	const out = [];
	const r = (v) => Math.round(v * 1e5) / 1e5;
	for (const p of polys) {
		normals.push(p.normal.map(r));
		const n = normals.length - 1;
		const poly = [];
		for (let i = 0; i < 4; i++) {
			positions.push(p.positions[i].map(r));
			uvs.push(p.uvs[i].map(r));
			poly.push([positions.length - 1, n, uvs.length - 1]);
		}
		out.push(poly);
	}
	return { normalized_uvs: true, positions, normals, uvs, polys: out };
}

/** Bedrock euler rotation for `deg` degrees about a cardinal model-space axis. */
export function bedrockRotation(axis, deg) {
	const snapped = axis.map((v) => Math.round(v));
	if (Math.abs(Math.hypot(...snapped) - 1) > 1e-6 || axis.some((v, i) => Math.abs(v - snapped[i]) > 1e-4)) {
		throw new Error(`joint axis ${axis} is not a cardinal axis`);
	}
	return [deg * snapped[0], -deg * snapped[1], deg * snapped[2]];
}

export { mul, translate, rotate, point, ident, dir };
