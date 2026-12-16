// ---------------------------------------------------------------------------
// Makes Blockbench's skin pose system work in the Ears Skin format.
//
// The pose presets and custom poses don't set rotations blindly. Before posing
// a bone, Blockbench checks `group.skin_original_origin`, the pivot the bone had
// when the model was built, and leaves any bone without one alone. Saving a
// custom pose does the same check. That property, along with the project's
// `skin_model` and `skin_pose`, is registered for the `skin` format only:
//
//   new Property(Group, 'vector', 'skin_original_origin', {condition: {formats: ['skin']}})
//
// So in our format it is never saved, never loaded and dropped by any undo
// that rebuilds the outliner. The skin codec still sets it while it builds a
// new project, which is why posing seemed to work at first. Once the project
// was reopened, every bone was skipped: preset poses did nothing and custom
// poses saved as empty.
//
// The fix widens those property conditions to our format, the same way
// format.js widens the skin toolbar actions. Projects saved before the fix get
// the missing origins filled in from the player model's own pivots.
//
// A second problem: poses such as crouching and sitting also shift bones, and
// Blockbench moves only the bone's cubes when it does. Ears geometry is built
// as Mesh elements inside the bones, so it would stay where the bone used to
// be. `followPose` moves each bone's meshes by however far its cubes moved.
// ---------------------------------------------------------------------------

/** [class name, property names] registered by Blockbench for `skin` only. */
const SKIN_PROPERTIES = [
	['Group', ['skin_original_origin']],
	['ModelProject', ['skin_model', 'skin_pose']],
];

const patched = [];

/**
 * Add `formatId` to a condition's `formats` list. Returns the list it changed,
 * or null when there was nothing to change. Pure, so the test page can check it.
 */
export function widenFormats(condition, formatId) {
	const formats = condition && condition.formats;
	if (!Array.isArray(formats) || formats.includes(formatId)) return null;
	formats.push(formatId);
	return formats;
}

/** Undo every widenFormats call that returned a list. */
export function narrowFormats(lists, formatId) {
	for (const formats of lists) {
		const i = formats.indexOf(formatId);
		if (i !== -1) formats.splice(i, 1);
	}
	lists.length = 0;
}

export function patchPoseProperties(formatId) {
	for (const [className, names] of SKIN_PROPERTIES) {
		const owner = typeof window !== 'undefined' ? window[className] : undefined;
		const properties = owner && owner.properties;
		if (!properties) continue;
		for (const name of names) {
			const property = properties[name];
			const changed = property && widenFormats(property.condition, formatId);
			if (changed) patched.push(changed);
		}
	}
	guardRebuild(formatId);
}

export function unpatchPoseProperties(formatId) {
	narrowFormats(patched, formatId);
	unguardRebuild();
}

// --- keeping the saved model on reopen --------------------------------------
//
// Widening `skin_model` means it is now saved with the project. When Blockbench
// opens or merges a .bbmodel that has `skin_model`, it calls
// `Codecs.skin_model.rebuild()` to recreate the player model from its own
// preset, because the skin format never saves its cubes. This format does save
// them, so the rebuild added a second, preset-shaped player on top of the saved
// one, wide arms included. Those two load paths are the only callers of
// `rebuild`, so it is skipped whenever this format is active.

let originalRebuild = null;

export function guardRebuild(formatId) {
	const codec = typeof Codecs !== 'undefined' && Codecs.skin_model;
	if (!codec || typeof codec.rebuild !== 'function' || originalRebuild) return;
	originalRebuild = codec.rebuild;
	codec.rebuild = function (...args) {
		if (typeof Format !== 'undefined' && Format && Format.id === formatId) return;
		return originalRebuild.apply(this, args);
	};
}

export function unguardRebuild() {
	const codec = typeof Codecs !== 'undefined' && Codecs.skin_model;
	if (codec && originalRebuild) codec.rebuild = originalRebuild;
	originalRebuild = null;
}

/**
 * The origin each bone gets when the skin codec builds a model, keyed by bone
 * name. The codec negates pivot X, so this does too.
 */
export function originalOrigins(modelJson) {
	const model = typeof modelJson === 'string' ? JSON.parse(modelJson) : modelJson;
	const origins = {};
	for (const bone of (model && model.bones) || []) {
		if (!bone.name || !Array.isArray(bone.pivot)) continue;
		origins[bone.name] = [-bone.pivot[0], bone.pivot[1], bone.pivot[2]];
	}
	return origins;
}

const isZero = (vec) => vec.every((v) => v === 0);

/**
 * Give every standard bone that lacks one its original origin. Only projects
 * saved before the fix need this. Returns how many bones were filled in.
 *
 * Once the property applies to this format, Blockbench gives a bone loaded
 * without it the property's default, [0, 0, 0], rather than leaving it unset.
 * No player bone pivots there, so a zero origin on a standard bone counts as
 * missing too. Left in place, it would make every pose with offsets (such as
 * crouching) pull the bone down to the model's feet.
 */
export function backfillOriginalOrigins(groups, origins) {
	let filled = 0;
	for (const group of groups) {
		const origin = origins[group.name];
		if (!origin) continue;
		const current = group.skin_original_origin;
		if (Array.isArray(current) && !(isZero(current) && !isZero(origin))) continue;
		group.skin_original_origin = origin.slice();
		filled++;
	}
	return filled;
}

/**
 * How far each bone's cubes moved between two snapshots taken with
 * `snapshotCubes`. Bones whose cubes didn't move are left out.
 */
export function cubeMoves(before, after) {
	const moves = new Map();
	for (const [group, from] of before) {
		const now = after.get(group);
		if (!now) continue;
		const delta = now.map((v, i) => v - from[i]);
		if (delta.some((v) => Math.abs(v) > 1e-9)) moves.set(group, delta);
	}
	return moves;
}

// --- following a pose ------------------------------------------------------

function baseCube(group) {
	const cubes = (group.children || []).filter((c) => c instanceof Cube);
	return cubes.find((c) => !/layer/i.test(String(c.name || ''))) || cubes[0] || null;
}

function snapshotCubes() {
	const snapshot = new Map();
	for (const group of Group.all) {
		const cube = baseCube(group);
		if (cube) snapshot.set(group, cube.from.slice());
	}
	return snapshot;
}

/**
 * Run `apply` (something that poses the model) and move each bone's meshes by
 * as much as Blockbench moved that bone's cubes.
 */
export function followPose(apply) {
	if (!Format || !Format.meshes) return apply();
	const before = snapshotCubes();
	const result = apply();
	const moved = [];
	for (const [group, delta] of cubeMoves(before, snapshotCubes())) {
		for (const child of group.children || []) {
			if (!(child instanceof Mesh)) continue;
			child.origin.V3_add(delta);
			moved.push(child);
		}
	}
	if (moved.length) {
		Canvas.updateView({ elements: moved, element_aspects: { transform: true }, selection: true });
	}
	return result;
}

const wrapped = [];

function wrap(owner, key, makeWrapper) {
	const original = owner && owner[key];
	if (typeof original !== 'function') return;
	const hadOwn = Object.prototype.hasOwnProperty.call(owner, key);
	owner[key] = makeWrapper(original);
	wrapped.push(() => {
		if (hadOwn) owner[key] = original;
		else delete owner[key];
	});
}

/**
 * Hook the two places that apply a pose: the preset buttons in the Skin Pose
 * panel and the entries in the custom poses menu. Blockbench fires no event
 * when a pose is applied, so wrapping them is the only way to follow one.
 */
export function installPoseFollow() {
	const panel = typeof Panels !== 'undefined' ? Panels.skin_pose : null;
	wrap(panel && panel.inside_vue, 'setPose', (original) =>
		function (...args) {
			return followPose(() => original.apply(this, args));
		}
	);

	wrap(BarItems.custom_skin_poses, 'children', (original) =>
		function (...args) {
			const options = original.apply(this, args);
			for (const option of options || []) {
				if (!option || typeof option !== 'object' || typeof option.click !== 'function') continue;
				const click = option.click;
				option.click = function (...clickArgs) {
					return followPose(() => click.apply(this, clickArgs));
				};
			}
			return options;
		}
	);
}

export function uninstallPoseFollow() {
	while (wrapped.length) wrapped.pop()();
}
