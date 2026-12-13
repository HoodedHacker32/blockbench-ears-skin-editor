// ---------------------------------------------------------------------------
// Keeps "Explode Skin Model" out of saved projects.
//
// Blockbench's explode toggle really moves the cubes: each one is pushed out
// from the origin, and only `Project.exploded_view` remembers that it happened.
// That flag is written to the .bbmodel's `editor_state` block, which ordinary
// saves leave out (only backups include it). So saving while exploded stores
// the pulled-apart positions as if they were the real model, and after
// reopening there is nothing left that knows how to put the parts back.
//
// The fix leaves the live scene alone and corrects the saved copy instead:
// every cube in the compiled model is moved back by exactly the amount the
// toggle moved it, and so is any Ears geometry we generated, since that was
// built around the exploded cubes. The project on disk is always the normal
// layout, whatever the toggle was set to when it was saved.
// ---------------------------------------------------------------------------

/** How far Blockbench pushes a cube out, as a fraction of its own position. */
export function explodeFactor(name) {
	return String(name || '').toLowerCase().includes('leg') ? 1 : 0.5;
}

/**
 * The offset the explode toggle added to a cube, worked out from where the cube
 * is now (exploded).
 *
 * Blockbench anchors each cube at the centre of its bottom face, c, and adds
 * c * k. Seen from the exploded position that anchor is c * (1 + k), so the
 * offset is exploded anchor * k / (1 + k) -- the same inverse Blockbench uses
 * when the toggle is switched back off.
 */
export function explodeOffset(from, to, name) {
	const k = explodeFactor(name);
	const anchor = [(from[0] + to[0]) / 2, from[1], (from[2] + to[2]) / 2];
	return anchor.map((v) => (v * k) / (1 + k));
}

const subtract = (vec, offset) => vec.map((v, i) => v - offset[i]);

/**
 * Move a compiled model's cubes and generated meshes back to the normal layout.
 *
 * Works on the plain JSON the bbmodel codec produces, so it can't disturb the
 * open project.
 *
 * `isGenerated(uuid)` says whether a mesh is Ears geometry we built, and
 * `anchorOf(uuid)` gives the uuid of the cube it was built around. User-made
 * meshes are left alone: the explode toggle never moved them either.
 *
 * Returns the number of elements that were moved.
 */
export function unexplodeModel(model, { isGenerated = () => false, anchorOf = () => null } = {}) {
	if (!model || !Array.isArray(model.elements)) return 0;

	const offsets = new Map();
	let moved = 0;

	for (const el of model.elements) {
		if (el.type && el.type !== 'cube') continue;
		if (!Array.isArray(el.from) || !Array.isArray(el.to)) continue;
		const offset = explodeOffset(el.from, el.to, el.name);
		offsets.set(el.uuid, offset);
		el.from = subtract(el.from, offset);
		el.to = subtract(el.to, offset);
		moved++;
	}

	for (const el of model.elements) {
		if (el.type !== 'mesh' || !el.vertices || !isGenerated(el.uuid)) continue;
		const offset = offsets.get(anchorOf(el.uuid));
		if (!offset) continue;
		for (const key of Object.keys(el.vertices)) {
			el.vertices[key] = subtract(el.vertices[key], offset);
		}
		moved++;
	}

	// Backups carry the editor state. It has to agree with the geometry, or
	// restoring one would "un-explode" parts that are already back in place.
	if (model.editor_state) model.editor_state.exploded_view = false;

	return moved;
}
