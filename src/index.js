// ---------------------------------------------------------------------------
// Ears Skin Editor -- a Blockbench plugin
//
// Edits the Ears "magic pixels" in a Minecraft skin and previews the resulting
// ears/tail/snout/wings/horns as real 3D geometry, attached to the player model
// so it follows posing and animation.
//
// Geometry comes from the actual Ears implementation: the vendored
// ears-common.js is Exa Skye's `common` module compiled to JS with TeaVM, the
// same build the official web Manipulator runs on. That means the preview is
// the mod's own renderer, not a reimplementation of it.
// ---------------------------------------------------------------------------

import * as Bridge from './bridge.js';
import * as Codec from './codec.js';
import * as CodecV0 from './codec-v0.js';
import * as Skin from './skin.js';
import * as Regions from './regions.js';
import * as Fmt from './format.js';
import * as MeshBuilder from './meshbuilder.js';
import * as Validate from './validate.js';
import * as Layers from './layers.js';
import * as SkinPack from './skinpack.js';
import * as Explode from './explode.js';
import * as Pose from './pose.js';
import { getModel } from './presets.js';
import { EarsPreview, isLayerCube } from './renderer.js';

const PLUGIN_ID = 'ears_skin_editor';
const FORMATS = ['skin', Fmt.FORMAT_ID];

const state = {
	preview: null,
	panel: null,
	skinCanvas: null,
	wingCanvas: null,
	capeCanvas: null,
	alfalfa: { version: 1, data: {} },
	suspend: false,
	refreshQueued: false,
	fingerprint: null,
	pixelWaits: 0,
	magicSnapshot: null,
	magicProject: null,
	alfalfaProject: null,
	needsStrip: false,
	stripAttempts: 0,
};

const vm = {
	available: false,
	format: 'none', // 'none' | 'v0' | 'v1'
	writeFormat: 'v0',
	features: Codec.defaultFeatures(),
	slim: false,
	jacket: true,
	missingParts: [],
	hasWing: false,
	hasCape: false,
	editingWing: false,
	editingCape: false,
	commonVersion: '',
	notices: [],
	regions: [],
	regionSummary: { count: 0, total: 0, empty: 0 },
	showRegions: false,
	paintable: false,
	meshStats: null,
	layered: false,
};

// --- reading / writing -----------------------------------------------------

function isSkinProject() {
	return !!(Project && Format && FORMATS.includes(Format.id));
}

function detectSlim() {
	// The slim preset uses 3-wide arms.
	for (const group of Group.all) {
		const name = String(group.name || '').toLowerCase();
		if (name === 'right arm' || name === 'left arm') {
			const cube = (group.children || []).find((c) => c instanceof Cube);
			if (cube) return Math.abs(cube.to[0] - cube.from[0]) < 3.5;
		}
	}
	return false;
}

function jacketVisible() {
	for (const cube of Cube.all) {
		if (String(cube.name || '').toLowerCase().includes('body layer')) return cube.visibility !== false;
	}
	return true;
}

function hasPayload(alfalfa) {
	return !!(alfalfa && alfalfa.data && Object.keys(alfalfa.data).some((k) => alfalfa.data[k] && alfalfa.data[k].length));
}

/**
 * The skin as Ears needs to see it: the working image plus the Alfalfa payload
 * encoded into its alpha. Always operates on a copy -- the working texture is
 * never touched.
 */
function composeForEars(imageData) {
	if (!hasPayload(state.alfalfa)) return imageData;
	const copy = new ImageData(new Uint8ClampedArray(imageData.data), imageData.width, imageData.height);
	return Bridge.writeAlfalfa(copy, state.alfalfa);
}

/**
 * Take Alfalfa out of an imported skin's alpha, now that we hold it separately.
 *
 * A freshly created texture is still loading its image in the background, and
 * when that finishes Blockbench repaints the canvas from the original data URL --
 * wiping this write. So rather than racing it, the strip is retried until the
 * alpha actually stays clean.
 */
function stripAlfalfaIfNeeded(texture, imageData) {
	if (!state.needsStrip) return false;

	// Nothing left to strip: we're done.
	const probe = new ImageData(new Uint8ClampedArray(imageData.data), imageData.width, imageData.height);
	if (Skin.stripAlfalfaAlpha(probe) === 0) {
		state.needsStrip = false;
		state.stripAttempts = 0;
		return false;
	}
	if (state.stripAttempts > 20) {
		// Give up rather than spin; the data is safe either way, the working
		// texture just keeps its original alpha.
		state.needsStrip = false;
		return false;
	}
	state.stripAttempts++;

	// Wait for the image to finish loading, or the write will just be undone.
	if (texture.img && texture.img.complete === false) {
		setTimeout(refresh, 80);
		return true;
	}

	state.suspend = true;
	let cleaned = 0;
	Skin.editTexture(
		texture,
		(data) => {
			cleaned = Skin.stripAlfalfaAlpha(data);
		},
		'Extract embedded Ears wing/cape data'
	);
	state.suspend = false;

	if (cleaned && state.stripAttempts === 1) {
		Blockbench.showQuickMessage(
			"Wing/cape data lifted out of the skin's alpha — re-applied on export",
			4000
		);
	}
	state.fingerprint = null;
	setTimeout(refresh, 60);
	return true;
}

/** Re-read the skin and rebuild both the panel state and the 3D preview. */
function refresh() {
	state.refreshQueued = false;
	if (!isSkinProject()) {
		vm.available = false;
		if (state.preview) state.preview.clear();
		return;
	}

	// Projects saved before pose.js existed have no original origins on their
	// bones, and Blockbench won't pose a bone without one.
	if (Format.id === Fmt.FORMAT_ID) {
		Pose.backfillOriginalOrigins(Group.all, Pose.originalOrigins(getModel(Project.skin_model).model));
	}

	const texture = Skin.getSkinTexture();
	if (!texture) {
		vm.available = false;
		if (state.preview) state.preview.clear();
		return;
	}
	vm.available = true;

	// The wing/cape payload is per project. Without this, opening a second skin
	// would inherit the first one's wing, skip the adopt-and-strip of its own
	// embedded data, and end up with neither.
	if (state.alfalfaProject !== Project.uuid) {
		state.alfalfa = { version: 1, data: {} };
		state.alfalfaProject = Project.uuid;
		state.needsStrip = false;
		state.stripAttempts = 0;
		// A skin imported through the setup dialog has already had its wing/cape
		// lifted out for us, along with a cleaned texture.
		const handed = Fmt.takePendingAlfalfa();
		if (handed) state.alfalfa = handed;
	}

	const imageData = Skin.readImageData(texture);
	if (!imageData) return;

	// Blockbench restores a texture's dimensions synchronously when a project is
	// opened but paints its bitmap asynchronously. Reading it too early gives a
	// blank canvas, which looks exactly like "this skin has no Ears data" -- and
	// nothing would ever re-trigger the read. Wait for the pixels.
	if (!Skin.hasAnyPixels(imageData)) {
		if (state.pixelWaits < 40) {
			state.pixelWaits++;
			setTimeout(refresh, 50);
			return;
		}
	} else {
		state.pixelWaits = 0;
	}

	// The magic pixels can be painted over like any others. A valid hand edit
	// should just show up in the panel; an invalid one is almost always an
	// accident, and Ears would silently reinterpret it as "off".
	if (!state.suspend && !checkHandEdits(texture, imageData)) return;

	vm.format = Codec.detectFormat(imageData);
	if (vm.format === 'v1') {
		const parsed = Codec.readFeatures(imageData);
		if (parsed) vm.features = parsed;
		vm.writeFormat = 'v1';
	} else if (vm.format === 'v0') {
		vm.features = CodecV0.readFeaturesV0(imageData);
		vm.writeFormat = 'v0';
	} else {
		vm.features.enabled = false;
	}

	vm.slim = detectSlim();
	vm.jacket = jacketVisible();
	vm.layered = Skin.isLayered(texture);
	// Our managed layers only work while nothing sits above them, and the user is
	// free to drag layers around. Put them back on top if they've moved.
	if (vm.layered && !state.suspend && Layers.raiseManagedLayers(texture)) {
		texture.updateLayerChanges(true);
	}

	// Alfalfa is NOT kept in the working texture. It rewrites the alpha of large
	// regions of the skin, which makes parts of it look half transparent while
	// you're drawing, and worse, painting in those regions would destroy the
	// embedded wing. Instead the payload is held separately and applied to a copy,
	// both for the preview here and at export.
	const previewImage = composeForEars(imageData);
	const { objects, alfalfa } = Bridge.buildQuads(previewImage, { slim: vm.slim, jacket: vm.jacket });

	// A skin opened from disk may still carry Alfalfa in its alpha. Adopt it once,
	// then clean the working texture so the artist sees a normal skin.
	if (!hasPayload(state.alfalfa) && hasPayload(alfalfa)) {
		state.alfalfa = alfalfa;
		state.needsStrip = true;
		state.stripAttempts = 0;
	}
	if (stripAlfalfaIfNeeded(texture, imageData)) return;

	vm.hasWing = !!state.alfalfa.data.wing;
	vm.hasCape = !!state.alfalfa.data.cape;
	vm.commonVersion = Bridge.commonVersion() || '';

	state.skinCanvas = Skin.cloneToCanvas(texture, state.skinCanvas);
	state.preview.setTexture('skin', state.skinCanvas);
	state.preview.setTexture('emissive_skin', state.skinCanvas);

	// Real Mesh elements are what make the geometry paintable, but they're only
	// available in formats that allow meshes. Elsewhere everything stays on the
	// read-only overlay.
	const useMeshes = !!(Format && Format.meshes);
	vm.paintable = useMeshes;

	// Keep the body bound to the skin texture -- adding the wing/cape textures
	// would otherwise leave the cubes untextured.
	if (!Format.single_texture) Skin.bindCubesToSkin(texture);

	// Geometry only depends on the Ears configuration, not on the pixels. Painting
	// changes the texture, which the meshes already reference -- so rebuilding on
	// every brush stroke would be wasted work that also throws away any manual
	// edits made to the generated geometry.
	// Keyed by project as well as config: two projects can share an identical Ears
	// setup, and without the uuid switching between them would skip the rebuild
	// and leave the newly-selected one with no geometry.
	// The explode toggle moves the cubes the geometry is built around, so it has
	// to be rebuilt then too, or the ears stay where the head used to be.
	const fingerprint = JSON.stringify([
		Project.uuid,
		!!Project.exploded_view,
		vm.features,
		vm.slim,
		vm.jacket,
		vm.hasWing,
		vm.hasCape,
		useMeshes,
	]);
	const firstPassForProject = state.fingerprint === null;
	let geometryChanged = fingerprint !== state.fingerprint;
	state.fingerprint = fingerprint;

	if (useMeshes) {
		// Geometry restored from a saved project comes back without our marker.
		// Claim it, and on that first pass treat it as already built, so reopening
		// a project keeps the geometry (and any hand edits) it was saved with
		// rather than silently regenerating it.
		const adopted = MeshBuilder.adoptOrphans();
		if (adopted && firstPassForProject) geometryChanged = false;

		// Everything that has a backing project texture becomes real geometry;
		// the overlay only covers whatever's left over.
		const textureFor = (group) => {
			if (group === 'skin') return texture;
			return Skin.getAuxTexture(group === 'wing' ? Skin.WING_TEXTURE_NAME : Skin.CAPE_TEXTURE_NAME);
		};
		state.preview.build(objects, (o) => !MeshBuilder.isMeshable(o, textureFor));
		if (geometryChanged) vm.meshStats = MeshBuilder.buildMeshes(objects, textureFor);
	} else {
		state.preview.build(objects);
		vm.meshStats = null;
	}
	vm.missingParts = Array.from(state.preview.missingParts);

	state.regions = Regions.computeRegions(objects);
	vm.regions = state.regions.filter((r) => r.texture === 'skin');
	vm.regionSummary = Regions.summarise(state.regions, imageData);

	updateNotices();
	syncAuxTextures().catch((e) => console.error('[Ears] syncAuxTextures failed', e));
	Canvas.updateView({ elements: [], selection: false });
}

/**
 * Compare the magic block against the last known-good one.
 *
 * Returns false when the edit was reverted, meaning the caller should stop --
 * the revert triggers its own refresh.
 */
function checkHandEdits(texture, imageData) {
	const block = Validate.snapshotBlock(imageData);

	// Nothing to compare against yet (new or newly-opened project): trust it.
	if (!state.magicSnapshot || state.magicProject !== Project.uuid) {
		state.magicSnapshot = block;
		state.magicProject = Project.uuid;
		return true;
	}
	if (Validate.blocksEqual(block, state.magicSnapshot)) return true;

	const { ok, problems } = Validate.validate(imageData);
	if (ok) {
		// A legitimate hand edit -- adopt it and let the panel follow along.
		state.magicSnapshot = block;
		return true;
	}

	const restore = state.magicSnapshot;
	state.suspend = true;
	const reverted = Skin.editTexture(
		texture,
		(data) => Validate.restoreBlock(data, restore),
		'Revert invalid Ears data'
	);
	state.suspend = false;

	if (!reverted) {
		// Couldn't write (layered texture, say) -- don't fight the user, just take
		// the new state so we're not stuck warning on every refresh.
		state.magicSnapshot = block;
		return true;
	}

	Blockbench.showMessageBox({
		title: 'Ears data reverted',
		message:
			"The Ears magic pixels were edited into something Ears can't read, so the change was " +
			'undone:\n\n' +
			problems.map((p) => `• ${p}`).join('\n') +
			'\n\nThose pixels at x 0-3, y 32-35 are the Ears configuration. Use the Ears panel to ' +
			'change settings, or Undo to get your edit back.',
	});
	queueRefresh();
	return false;
}

function queueRefresh() {
	if (state.suspend || state.refreshQueued) return;
	state.refreshQueued = true;
	setTimeout(refresh, 0);
}

/** Write the current panel state back into the skin's magic pixels. */
function commit(undoName = 'Edit Ears settings') {
	const texture = Skin.getSkinTexture();
	if (!texture) return;

	state.suspend = true;
	const ok = Skin.editTexture(
		texture,
		(imageData) => {
			if (!vm.features.enabled) {
				Codec.clearFeatures(imageData);
			} else if (vm.writeFormat === 'v1') {
				Codec.writeFeatures(imageData, vm.features);
			} else {
				CodecV0.writeFeaturesV0(imageData, vm.features);
			}
		},
		undoName
	);
	state.suspend = false;
	// Refresh either way: if the write was refused (layered texture), the panel is
	// showing a value the skin doesn't actually have, so re-read and snap back.
	if (!ok) state.fingerprint = null;
	refresh();
}

/**
 * Record a change to the wing/cape payload.
 *
 * Nothing is written to the skin here -- the payload only meets the alpha channel
 * at export. That keeps the working texture looking like a normal skin, and means
 * painting over the encode regions can't corrupt an embedded wing.
 */
function commitAlfalfa() {
	state.alfalfa.version = state.alfalfa.version || 1;
	state.fingerprint = null;
	refresh();
}

/**
 * Paint a placeholder into the Ears regions that are still fully transparent,
 * so every enabled feature becomes visible and can be painted over.
 */
function fillRegions(onlyEmpty) {
	const texture = Skin.getSkinTexture();
	if (!texture || !state.regions.length) return;

	let painted = 0;
	state.suspend = true;
	const ok = Skin.editTexture(
		texture,
		(imageData) => {
			painted = Regions.fillEmptyRegions(imageData, state.regions, { onlyEmpty });
		},
		onlyEmpty ? 'Fill empty Ears regions' : 'Fill Ears regions'
	);
	state.suspend = false;
	if (ok) {
		Blockbench.showQuickMessage(`Painted ${painted} pixel${painted === 1 ? '' : 's'}`, 2000);
		refresh();
	}
}

/**
 * Force the generated geometry to be rebuilt from the magic pixels. Needed
 * because the meshes are freely editable -- once you've moved or deleted some,
 * there has to be a way back.
 */
function rebuildGeometry() {
	state.fingerprint = null;
	refresh();
	const stats = vm.meshStats;
	if (stats) {
		Blockbench.showQuickMessage(
			`Rebuilt ${stats.faces} face${stats.faces === 1 ? '' : 's'} across ${stats.meshes} mesh${stats.meshes === 1 ? '' : 'es'}`,
			2000
		);
	}
}

/**
 * Export the skin as a single PNG -- the thing you actually upload to Mojang.
 *
 * Everything Ears needs is already in this one image: the magic pixels in the
 * 4x4 block, and the wing/cape PNGs in the alpha channel. So this is just the
 * skin texture, flattened.
 */
function exportSkinPng() {
	const texture = Skin.getSkinTexture();
	if (!texture) {
		Blockbench.showQuickMessage('No 64x64 skin texture to export', 2000);
		return;
	}
	if (Skin.isLayered(texture)) texture.updateLayerChanges(true);

	// This is the one moment the wing/cape payload is baked into the alpha
	// channel, so the exported PNG is a complete Ears skin while the project you
	// keep editing stays clean.
	const working = Skin.readImageData(texture);
	if (!working) {
		Blockbench.showQuickMessage('Could not read the skin texture', 2000);
		return;
	}
	const composed = composeForEars(working);
	const canvas = Skin.imageDataToCanvas(composed);

	const name = (Project.name || 'skin').replace(/\.(png|bbmodel)$/i, '') || 'skin';
	Blockbench.export({
		type: 'PNG',
		extensions: ['png'],
		name: `${name}.png`,
		content: canvas.toDataURL('image/png'),
		savetype: 'image',
	});
}

/** The open project's skin, shaped like an imported file so it can join a pack. */
function currentSkinAsFile() {
	const texture = Skin.getSkinTexture();
	if (!texture || texture.width !== 64 || texture.height !== 64) return null;
	if (Skin.isLayered(texture)) texture.updateLayerChanges(true);
	const working = Skin.readImageData(texture);
	if (!working) return null;
	// Bake the wing/cape payload in, exactly as a PNG export would.
	const canvas = Skin.imageDataToCanvas(composeForEars(working));
	const name = (Project.name || 'skin').replace(/\.(png|bbmodel)$/i, '') || 'skin';
	return { name: `${name}.png`, content: canvas.toDataURL('image/png') };
}

/**
 * Export a Bedrock skin pack from any number of Ears skins.
 *
 * Bedrock skin packs can only use the built-in wide or slim player model, so
 * the skins travel as textures and any Ears parts are reported as not shown.
 */
function exportSkinPack() {
	Blockbench.import(
		{
			extensions: ['png'],
			type: 'PNG',
			readtype: 'image',
			multiple: true,
			title: 'Choose the skins to package',
		},
		async (files) => {
			const results = [];
			for (const file of files || []) results.push(await SkinPack.inspectSkin(file));

			const own = currentSkinAsFile();
			if (own) results.unshift(await SkinPack.inspectSkin(own));

			const usable = results.filter((r) => !r.error);
			const rejected = results.filter((r) => r.error);
			if (!usable.length) {
				Blockbench.showMessageBox({
					title: 'Nothing to package',
					message: rejected.length
						? `None of those could be used:\n\n${rejected.map((r) => `• ${r.name} — ${r.error}`).join('\n')}`
						: 'No skins were selected.',
				});
				return;
			}

			const summary = usable.map((r) => `• ${r.name} — ${SkinPack.summarise(r)}`).join('\n');
			const skipped = rejected.length
				? `\n\nSkipped:\n${rejected.map((r) => `• ${r.name} — ${r.error}`).join('\n')}`
				: '';

			const dialog = new Dialog('ears_skin_pack', {
				title: 'Export Ears Skin Pack',
				width: 560,
				form: {
					pack_name: { label: 'Pack name', type: 'text', value: 'Ears Skins' },
					model: {
						label: 'Arm style',
						type: 'select',
						default: 'wide',
						options: { wide: 'Wide (Steve)', slim: 'Slim (Alex)' },
					},
					info: {
						type: 'info',
						text:
							`${usable.length} skin${usable.length === 1 ? '' : 's'}:\n${summary}${skipped}\n\n` +
							'Bedrock skin packs can only use the built-in wide or slim player model, so Ears ' +
							'parts (ears, tail, snout and so on) won\'t show on Bedrock. Arm style applies to ' +
							'the whole pack.',
					},
				},
				onConfirm(form) {
					dialog.hide();
					deliverPack(usable, { packName: form.pack_name, slim: form.model === 'slim' });
				},
			});
			dialog.show();
		}
	);
}

async function deliverPack(skins, options) {
	try {
		const { blob, notes, count, slug } = await SkinPack.buildPack(skins, options);
		Blockbench.export({
			type: 'Skin Pack',
			extensions: ['mcpack'],
			name: `${slug}.mcpack`,
			content: blob,
			savetype: 'zip',
		});
		if (notes.length) {
			Blockbench.showMessageBox({
				title: 'Skin pack exported',
				message:
					`${count} skin${count === 1 ? '' : 's'} packaged.\n\n` +
					'Bedrock skin packs only use the built-in player models, so these Ears parts ' +
					'won\'t show on Bedrock:\n\n' +
					notes.map((n) => `• ${n}`).join('\n'),
			});
		} else {
			Blockbench.showQuickMessage(`Packaged ${count} skin${count === 1 ? '' : 's'}`, 2500);
		}
	} catch (e) {
		console.error('[Ears] skin pack export failed', e);
		Blockbench.showMessageBox({ title: 'Export failed', message: String(e && e.message ? e.message : e) });
	}
}

function updateNotices() {
	const notices = [];
	const f = vm.features;
	if (f.enabled) {
		if (f.wingMode !== 'NONE' && !vm.hasWing) {
			notices.push('Wings are enabled but no wing texture is stored in this skin, so Ears will disable them. Import a 20x16 wing image below.');
		}
		if (f.capeEnabled && !vm.hasCape) {
			notices.push('The cape flag is set but no cape texture is stored in this skin.');
		}
		if (f.tailMode === 'NONE' && f.tailSegments > 1) {
			notices.push('Tail segments only apply when a tail mode is selected.');
		}
	}
	if (vm.missingParts.length) {
		notices.push(`This project has no bone for: ${vm.missingParts.join(', ')}. Those features can't be previewed.`);
	}
	if (vm.features.enabled && vm.regionSummary.empty > 0 && vm.regionSummary.empty === vm.regionSummary.total) {
		notices.push('None of the texture regions these features read from have been drawn yet, so nothing will show in game. Use "Fill empty regions" below to see where to paint.');
	}
	vm.notices = notices;
}

// --- wing / cape textures --------------------------------------------------

const AUX_ROLES = {
	wing: { role: Skin.WING_TEXTURE_NAME, label: 'Ears Wing' },
	cape: { role: Skin.CAPE_TEXTURE_NAME, label: 'Ears Cape' },
};

/**
 * Decode the stored wing/cape PNGs into preview textures. If the user has
 * opted into editing one as a project texture, refresh that too.
 */
async function syncAuxTextures() {
	let added = false;
	let recovered = false;
	for (const [key, { role, label }] of Object.entries(AUX_ROLES)) {
		let bytes = state.alfalfa.data[key];

		// The payload lives in memory, but the wing/cape textures are saved in the
		// project file. After reopening a .bbmodel the texture is back and the
		// payload isn't, so rebuild it from the texture rather than losing the wing.
		if (!bytes) {
			const surviving = Skin.getAuxTexture(role);
			if (surviving) {
				try {
					bytes = await Skin.encodePng(Skin.cloneToCanvas(surviving));
					state.alfalfa.version = state.alfalfa.version || 1;
					state.alfalfa.data[key] = bytes;
					recovered = true;
				} catch (e) {
					console.error(`[Ears] could not re-encode the surviving ${key} texture`, e);
				}
			}
		}

		if (!bytes) {
			state.preview.setTexture(key, null);
			state.preview.setTexture(`emissive_${key}`, null);
			continue;
		}
		try {
			const canvas = await Skin.decodePng(bytes);
			if (!canvas) continue;
			if (key === 'wing') state.wingCanvas = canvas;
			else state.capeCanvas = canvas;
			state.preview.setTexture(key, canvas);
			state.preview.setTexture(`emissive_${key}`, canvas);

			// In a mesh-capable project the wing/cape need to exist as project
			// textures for their geometry to have anything to map UVs against, so
			// add them automatically. In a plain skin project it stays opt-in.
			const existed = !!Skin.getAuxTexture(role);
			if (existed || (Format && Format.meshes)) {
				await Skin.upsertAuxTexture(role, canvas, label);
				if (!existed) added = true;
			}
		} catch (e) {
			console.error(`[Ears] could not decode the ${key} image`, e);
		}
	}
	vm.editingWing = !!Skin.getAuxTexture(AUX_ROLES.wing.role);
	vm.editingCape = !!Skin.getAuxTexture(AUX_ROLES.cape.role);
	Canvas.updateView({ elements: [], selection: false });

	// Decoding a PNG is async, so the textures only land after the geometry pass
	// has already run. If that pass had nothing to map the wing against, redo it
	// now that it does. Guarded so this can't loop.
	if (added || recovered) {
		state.fingerprint = null;
		queueRefresh();
	}
}

/** Add the wing/cape to the project as a paintable texture. */
async function editAuxInProject(key) {
	const bytes = state.alfalfa.data[key];
	if (!bytes) return;
	const canvas = await Skin.decodePng(bytes);
	if (!canvas) return;
	const { role, label } = AUX_ROLES[key];
	const texture = await Skin.upsertAuxTexture(role, canvas, label);
	texture.select();
	Blockbench.showQuickMessage(`${label} added to the texture list — paint it and the skin updates`, 3000);
	vm[key === 'wing' ? 'editingWing' : 'editingCape'] = true;
}

function stopEditingAux(key) {
	Skin.removeAuxTexture(AUX_ROLES[key].role);
	vm[key === 'wing' ? 'editingWing' : 'editingCape'] = false;
}

async function importAux(key) {
	const expect = key === 'wing' ? '20x16 (or a legacy 12x12)' : 'any size, 20x16 recommended';
	Blockbench.import(
		{ extensions: ['png'], type: 'PNG', readtype: 'buffer', title: `Import Ears ${key} image (${expect})` },
		async (files) => {
			if (!files.length) return;
			const bytes = new Uint8Array(files[0].content);
			const canvas = await Skin.decodePng(bytes).catch(() => null);
			if (!canvas) return Blockbench.showQuickMessage('Could not read that PNG', 2000);
			if (key === 'wing' && !((canvas.width === 20 && canvas.height === 16) || (canvas.width === 12 && canvas.height === 12))) {
				return Blockbench.showMessageBox({
					title: 'Wrong wing size',
					message: `Ears wings must be 20x16, or 12x12 for legacy skins. That image is ${canvas.width}x${canvas.height}.`,
				});
			}
			state.alfalfa.version = state.alfalfa.version || 1;
			state.alfalfa.data[key] = bytes;
			commitAlfalfa(`Import Ears ${key}`);
		}
	);
}

function removeAux(key) {
	delete state.alfalfa.data[key];
	Skin.removeAuxTexture(AUX_ROLES[key].role);
	commitAlfalfa(`Remove Ears ${key}`);
}

function exportAux(key) {
	const bytes = state.alfalfa.data[key];
	if (!bytes) return;
	Blockbench.export({
		type: 'PNG',
		extensions: ['png'],
		name: `ears_${key}`,
		content: bytes.buffer.slice(bytes.byteOffset, bytes.byteOffset + bytes.byteLength),
		savetype: 'buffer',
	});
}

/** Re-encode a painted wing/cape project texture back into the skin. */
async function pushAuxTexture(texture) {
	const key = texture.ears_role === Skin.WING_TEXTURE_NAME ? 'wing' : 'cape';
	const canvas = Skin.cloneToCanvas(texture);
	try {
		state.alfalfa.data[key] = await Skin.encodePng(canvas);
		commitAlfalfa(`Update Ears ${key}`);
	} catch (e) {
		console.error('[Ears] could not re-encode the painted image', e);
	}
}

// --- panel -----------------------------------------------------------------

const SELECT_OPTIONS = {
	earMode: [
		['NONE', 'None'], ['ABOVE', 'Above'], ['SIDES', 'Sides'], ['OUT', 'Out'], ['AROUND', 'Around'],
		['FLOPPY', 'Floppy'], ['CROSS', 'Cross'], ['TALL', 'Tall'], ['TALL_CROSS', 'Tall Cross'],
		['BEHIND', 'Behind (old, prefer Out)'],
	],
	earAnchor: [['CENTER', 'Center'], ['FRONT', 'Front'], ['BACK', 'Back']],
	tailMode: [
		['NONE', 'None'], ['DOWN', 'Down'], ['BACK', 'Back'], ['UP', 'Up'], ['VERTICAL', 'Vertical'],
		['CROSS', 'Cross'], ['CROSS_OVERLAP', 'Overlapping Cross'], ['STAR', 'Star'], ['STAR_OVERLAP', 'Overlapping Star'],
	],
	wingMode: [
		['NONE', 'None'], ['SYMMETRIC_DUAL', 'Symmetric Dual'], ['SYMMETRIC_SINGLE', 'Symmetric Single'],
		['ASYMMETRIC_L', 'Asymmetric Single (Left)'], ['ASYMMETRIC_R', 'Asymmetric Single (Right)'],
		['ASYMMETRIC_DUAL', 'Asymmetric Dual'], ['FLAT', 'Flat'],
	],
};

function buildPanel() {
	// Reloading the plugin (or loading it twice) would otherwise stack a second
	// panel on top of the first. The old one keeps its own dead module state, so
	// it just sits there looking broken -- drop it before building ours.
	const existing = Panels[PLUGIN_ID];
	if (existing) {
		try {
			existing.delete();
		} catch (e) {
			console.warn('[Ears] could not remove the previous panel', e);
		}
	}

	state.panel = new Panel(PLUGIN_ID, {
		name: 'Ears',
		id: PLUGIN_ID,
		icon: 'pets',
		growable: true,
		condition: { formats: FORMATS },
		default_position: { slot: 'right_bar', float_position: [0, 0], float_size: [340, 700], height: 560 },
		component: {
			name: 'ears-panel',
			data: () => ({ vm, options: SELECT_OPTIONS }),
			methods: {
				commit: (name) => commit(name),
				importAux: (key) => importAux(key),
				removeAux: (key) => removeAux(key),
				exportAux: (key) => exportAux(key),
				editAux: (key) => editAuxInProject(key),
				stopEditingAux: (key) => stopEditingAux(key),
				fillRegions: (onlyEmpty) => fillRegions(onlyEmpty),
				rebuildGeometry: () => rebuildGeometry(),
				flatten() {
					const texture = Skin.getSkinTexture();
					if (texture && Skin.flattenTexture(texture)) {
						Blockbench.showQuickMessage('Layers flattened', 2000);
						refresh();
					}
				},
				openManipulator: () => Blockbench.openLink('https://ears.y2k.diy/manipulator/'),
				toggleEnabled() {
					vm.features.enabled = !vm.features.enabled;
					commit(vm.features.enabled ? 'Enable Ears' : 'Disable Ears');
				},
				setFormat(fmt) {
					vm.writeFormat = fmt;
					commit('Change Ears data format');
				},
				bendLabel: (i) => `Segment ${i + 1}`,
				bedrockCode: () => Codec.bedrockCode(vm.features),
				copyBedrockCode() {
					Clipbench.setText(Codec.bedrockCode(vm.features));
					Blockbench.showQuickMessage('Code copied', 1500);
				},
			},
			template: `
				<div class="ears_panel">
					<div v-if="!vm.available" class="ears_empty">
						Open a 64x64 Minecraft Skin project to edit Ears data.
					</div>
					<template v-else>
						<div class="ears_row ears_header">
							<label class="ears_check">
								<input type="checkbox" :checked="vm.features.enabled" @change="toggleEnabled()"/>
								<span>Ears enabled</span>
							</label>
							<span class="ears_badge" :title="'Magic pixel format found in this skin'">
								{{ vm.format === 'none' ? 'no data' : vm.format }}
							</span>
						</div>

						<div v-if="vm.layered" class="ears_notice">
							Layers are on, so Ears data is kept in two managed layers
							(<b>Ears Data</b> and <b>Ears Alfalfa</b>) that must stay at the top of the
							stack. Everything else is yours to paint as usual.
							<div class="ears_row ears_buttons">
								<button @click="flatten()">Flatten layers</button>
							</div>
						</div>

						<div v-for="n in vm.notices" class="ears_notice">{{ n }}</div>

						<fieldset :disabled="!vm.features.enabled" class="ears_body">
							<h4>Ears</h4>
							<div class="ears_row">
								<label>Mode</label>
								<select v-model="vm.features.earMode" @change="commit('Change ear mode')">
									<option v-for="o in options.earMode" :value="o[0]">{{ o[1] }}</option>
								</select>
							</div>
							<div class="ears_row" v-if="vm.features.earMode !== 'NONE' && vm.features.earMode !== 'BEHIND'">
								<label>Anchor</label>
								<select v-model="vm.features.earAnchor" @change="commit('Change ear anchor')">
									<option v-for="o in options.earAnchor" :value="o[0]">{{ o[1] }}</option>
								</select>
							</div>

							<h4>Protrusions</h4>
							<div class="ears_row">
								<label class="ears_check">
									<input type="checkbox" v-model="vm.features.claws" @change="commit('Toggle claws')"/> Claws
								</label>
								<label class="ears_check">
									<input type="checkbox" v-model="vm.features.horn" @change="commit('Toggle horn')"/> Horn
								</label>
							</div>

							<h4>Tail</h4>
							<div class="ears_row">
								<label>Mode</label>
								<select v-model="vm.features.tailMode" @change="commit('Change tail mode')">
									<option v-for="o in options.tailMode" :value="o[0]">{{ o[1] }}</option>
								</select>
							</div>
							<template v-if="vm.features.tailMode !== 'NONE'">
								<div class="ears_row">
									<label>Segments</label>
									<input type="range" min="1" max="4" step="1" v-model.number="vm.features.tailSegments" @change="commit('Change tail segments')"/>
									<span class="ears_value">{{ vm.features.tailSegments }}</span>
								</div>
								<div class="ears_row" v-for="i in vm.features.tailSegments">
									<label>{{ bendLabel(i - 1) }}</label>
									<input type="range" min="-90" max="90" step="1"
										v-model.number="vm.features['tailBend' + (i - 1)]"
										@change="commit('Change tail bend')"/>
									<span class="ears_value">{{ Math.round(vm.features['tailBend' + (i - 1)]) }}&deg;</span>
								</div>
							</template>

							<h4>Snout</h4>
							<div class="ears_row">
								<label>Width</label>
								<input type="range" min="0" max="7" step="1" v-model.number="vm.features.snoutWidth" @change="commit('Change snout')"/>
								<span class="ears_value">{{ vm.features.snoutWidth || 'off' }}</span>
							</div>
							<template v-if="vm.features.snoutWidth > 0">
								<div class="ears_row">
									<label>Height</label>
									<input type="range" min="1" max="4" step="1" v-model.number="vm.features.snoutHeight" @change="commit('Change snout')"/>
									<span class="ears_value">{{ vm.features.snoutHeight }}</span>
								</div>
								<div class="ears_row">
									<label>Length</label>
									<input type="range" min="1" max="8" step="1" v-model.number="vm.features.snoutDepth" @change="commit('Change snout')"/>
									<span class="ears_value">{{ vm.features.snoutDepth }}</span>
								</div>
								<div class="ears_row">
									<label>Offset</label>
									<input type="range" min="0" :max="8 - vm.features.snoutHeight" step="1" v-model.number="vm.features.snoutOffset" @change="commit('Change snout')"/>
									<span class="ears_value">{{ vm.features.snoutOffset }}</span>
								</div>
							</template>

							<h4>Chest</h4>
							<div class="ears_row">
								<label>Size</label>
								<input type="range" min="0" max="1" step="0.05" v-model.number="vm.features.chestSize" @change="commit('Change chest size')"/>
								<span class="ears_value">{{ Math.round(vm.features.chestSize * 100) }}%</span>
							</div>

							<h4>Wings</h4>
							<div class="ears_row">
								<label>Mode</label>
								<select v-model="vm.features.wingMode" @change="commit('Change wing mode')">
									<option v-for="o in options.wingMode" :value="o[0]">{{ o[1] }}</option>
								</select>
							</div>
							<div class="ears_row" v-if="vm.features.wingMode !== 'NONE'">
								<label class="ears_check">
									<input type="checkbox" v-model="vm.features.animateWings" @change="commit('Toggle wing animation')"/> Animate wings
								</label>
							</div>
							<div class="ears_row ears_buttons">
								<button @click="importAux('wing')">{{ vm.hasWing ? 'Replace' : 'Import' }}</button>
								<button v-if="vm.hasWing" @click="exportAux('wing')">Export</button>
								<button v-if="vm.hasWing" @click="removeAux('wing')">Remove</button>
							</div>
							<div class="ears_row ears_buttons" v-if="vm.hasWing">
								<button v-if="!vm.editingWing" @click="editAux('wing')">Paint wing in Blockbench</button>
								<button v-else @click="stopEditingAux('wing')">Done painting wing</button>
							</div>

							<h4>Cape</h4>
							<div class="ears_row">
								<label class="ears_check">
									<input type="checkbox" v-model="vm.features.capeEnabled" @change="commit('Toggle cape')"/> Cape enabled
								</label>
							</div>
							<div class="ears_row ears_buttons">
								<button @click="importAux('cape')">{{ vm.hasCape ? 'Replace' : 'Import' }}</button>
								<button v-if="vm.hasCape" @click="exportAux('cape')">Export</button>
								<button v-if="vm.hasCape" @click="removeAux('cape')">Remove</button>
							</div>
							<div class="ears_row ears_buttons" v-if="vm.hasCape">
								<button v-if="!vm.editingCape" @click="editAux('cape')">Paint cape in Blockbench</button>
								<button v-else @click="stopEditingAux('cape')">Done painting cape</button>
							</div>

							<h4>Other</h4>
							<div class="ears_row">
								<label class="ears_check">
									<input type="checkbox" v-model="vm.features.emissive" @change="commit('Toggle emissive')"/> Emissive palette
								</label>
							</div>
							<div class="ears_row">
								<label>Write as</label>
								<select :value="vm.writeFormat" @change="setFormat($event.target.value)">
									<option value="v0">v0 (Pixelwise, matches the web tool)</option>
									<option value="v1">v1 (Binary)</option>
								</select>
							</div>
						</fieldset>

						<template v-if="vm.features.enabled && vm.regions.length">
							<h4 @click="vm.showRegions = !vm.showRegions" class="ears_clickable">
								Texture regions
								<span class="ears_badge">{{ vm.regionSummary.empty }} / {{ vm.regionSummary.total }} px undrawn</span>
							</h4>
							<div class="ears_hint">
								These are the pixels your current features read from — derived from the
								geometry, so it's exactly what Ears will sample.
							</div>
							<div class="ears_row ears_buttons">
								<button @click="fillRegions(true)" title="Paint a placeholder into regions that are still fully transparent">Fill empty regions</button>
								<button @click="vm.showRegions = !vm.showRegions">{{ vm.showRegions ? 'Hide list' : 'Show list' }}</button>
							</div>
							<ul v-if="vm.showRegions" class="ears_regions">
								<li v-for="r in vm.regions">
									<code>{{ r.x }}, {{ r.y }}</code> &mdash; {{ r.w }}&times;{{ r.h }}
								</li>
							</ul>
						</template>

						<template v-if="vm.features.enabled">
							<h4>Bedrock</h4>
							<div class="ears_hint">
								Bedrock can't read these settings from the skin. With the Ears for Bedrock
								addon on a world, type <code>/ears</code> in game and paste this code.
							</div>
							<div class="ears_row ears_buttons">
								<code class="ears_code">{{ bedrockCode() }}</code>
								<button @click="copyBedrockCode()">Copy</button>
							</div>
						</template>

						<template v-if="vm.features.enabled">
							<h4>Geometry</h4>
							<div class="ears_hint" v-if="vm.paintable">
								Built as real mesh elements, so you can paint them in 3D and select,
								hide, move or delete them like any other part. Changing a setting above
								regenerates them.
							</div>
							<div class="ears_hint" v-else>
								This project's format doesn't allow mesh elements, so the Ears geometry
								is a read-only preview. Create an <b>Ears Skin</b> project to paint it in 3D.
							</div>
							<div class="ears_row ears_buttons" v-if="vm.paintable">
								<button @click="rebuildGeometry()">Rebuild Ears geometry</button>
							</div>
							<div class="ears_hint" v-if="vm.meshStats && vm.meshStats.skipped">
								{{ vm.meshStats.skipped }} wing/cape quad(s) stay as a read-only preview —
								they sample a 20&times;16 texture, which doesn't fit this project's UV space.
							</div>
						</template>

						<div class="ears_footer">
							Geometry by ears-common {{ vm.commonVersion }} &middot;
							<a href="#" @click.prevent="openManipulator()">web manipulator</a>
						</div>
					</template>
				</div>
			`,
		},
	});
}

const PANEL_CSS = `
	/* Blockbench makes the panel wrapper a flex child with overflow hidden, so the
	   settings simply got clipped when the panel was shorter than its content --
	   which on a 1080p screen is always. min-height:0 is required as well, or a
	   flex item refuses to shrink below its content and never scrolls. */
	.ears_panel {
		padding: 8px;
		font-size: 13px;
		flex-direction: column;
		overflow-y: auto;
		overflow-x: hidden;
		min-height: 0;
	}
	.ears_panel > * { flex-shrink: 0; }
	.ears_panel h4 { margin: 12px 0 4px; padding-bottom: 2px; border-bottom: 1px solid var(--color-border); color: var(--color-light); }
	.ears_panel fieldset { border: none; margin: 0; padding: 0; min-width: 0; }
	.ears_panel fieldset[disabled] { opacity: 0.45; pointer-events: none; }
	.ears_row { display: flex; align-items: center; gap: 6px; margin: 4px 0; }
	.ears_row > label:first-child { flex: 0 0 72px; color: var(--color-text); }
	.ears_row select, .ears_row input[type=range] { flex: 1 1 auto; min-width: 0; }
	.ears_value { flex: 0 0 42px; text-align: right; color: var(--color-subtle_text); font-variant-numeric: tabular-nums; }
	.ears_check { display: flex; align-items: center; gap: 4px; flex: 0 0 auto; }
	.ears_header { justify-content: space-between; border-bottom: 1px solid var(--color-border); padding-bottom: 6px; }
	.ears_badge { background: var(--color-button); border-radius: 3px; padding: 1px 6px; font-size: 11px; color: var(--color-subtle_text); }
	.ears_notice { background: var(--color-back); border-left: 3px solid var(--color-accent); padding: 5px 7px; margin: 6px 0; font-size: 12px; color: var(--color-subtle_text); }
	.ears_warn { border-left-color: var(--color-warning, #e5a03c); }
	.ears_buttons { gap: 4px; }
	.ears_buttons button { flex: 1 1 auto; }
	.ears_empty { padding: 16px; text-align: center; color: var(--color-subtle_text); }
	.ears_clickable { cursor: pointer; display: flex; justify-content: space-between; align-items: baseline; gap: 6px; }
	.ears_hint { font-size: 11px; color: var(--color-subtle_text); margin: 2px 0 6px; }
	.ears_regions { margin: 4px 0 0; padding: 0 0 0 4px; list-style: none; max-height: 160px; overflow-y: auto; font-size: 12px; }
	.ears_regions li { padding: 1px 0; color: var(--color-subtle_text); }
	.ears_regions code { color: var(--color-light); font-variant-numeric: tabular-nums; }
	.ears_footer { margin-top: 12px; padding-top: 6px; border-top: 1px solid var(--color-border); font-size: 11px; color: var(--color-subtle_text); }
`;

// --- plugin lifecycle ------------------------------------------------------

const listeners = {};

function on(event, handler) {
	listeners[event] = handler;
	Blockbench.on(event, handler);
}

function onTextureEdited(data) {
	if (state.suspend) return;
	const texture = data && (data.texture || (data.textures && data.textures[0]));
	if (texture && texture.ears_role) {
		pushAuxTexture(texture);
		return;
	}
	queueRefresh();
}

/**
 * Save the normal layout even while "Explode Skin Model" is on. Blockbench
 * doesn't record the exploded state in a regular save, so without this the
 * pulled-apart positions become the model's real ones. See explode.js.
 */
function onSaveProject(data) {
	const model = data && data.model;
	if (!model || !Project || !Project.exploded_view) return;
	if (!Format || !FORMATS.includes(Format.id)) return;

	const generated = new Set(MeshBuilder.generatedMeshes().map((m) => m.uuid));
	Explode.unexplodeModel(model, {
		isGenerated: (uuid) => generated.has(uuid),
		anchorOf: (uuid) => {
			const mesh = Mesh.all.find((m) => m.uuid === uuid);
			const group = mesh && mesh.parent;
			if (!group || !Array.isArray(group.children)) return null;
			const cubes = group.children.filter((c) => c instanceof Cube);
			const cube = cubes.find((c) => !isLayerCube(c)) || cubes[0];
			return cube ? cube.uuid : null;
		},
	});
}

Plugin.register(PLUGIN_ID, {
	title: 'Ears Skin Editor',
	author: 'HoodedHacker',
	description:
		"Edit a skin's Ears magic pixels and see the ears, tail, snout, horns and wings as live 3D " +
		'geometry on the player model. Rendering is driven by Ears\' own common module, so the ' +
		'preview matches the mod exactly.',
	icon: 'pets',
	version: '1.0.0',
	variant: 'both',
	tags: ['Minecraft: Java Edition', 'Skins', 'Ears'],
	min_version: '4.10.0',

	onload() {
		state.css = Blockbench.addCSS(PANEL_CSS);
		if (!Bridge.init()) {
			Blockbench.showMessageBox({
				title: 'Ears Skin Editor',
				message: 'ears-common failed to initialise, so the 3D preview is unavailable. See the dev console for details.',
			});
		}
		state.preview = new EarsPreview();
		Fmt.registerFormat();
		Fmt.patchSkinActions();
		Pose.patchPoseProperties(Fmt.FORMAT_ID);
		Pose.installPoseFollow();
		buildPanel();

		state.exportAction = new Action('export_ears_skin', {
			name: 'Export Ears Skin',
			description: 'Save the skin as a single PNG, with the Ears data baked in',
			icon: 'pets',
			category: 'file',
			condition: { formats: FORMATS },
			click: () => exportSkinPng(),
		});
		MenuBar.addAction(state.exportAction, 'file.export');

		state.packAction = new Action('export_ears_skin_pack', {
			name: 'Export Ears Skin Pack…',
			description: 'Package one or more skins as a Bedrock .mcpack (Ears parts don\'t show on Bedrock)',
			icon: 'folder_zip',
			category: 'file',
			click: () => exportSkinPack(),
		});
		MenuBar.addAction(state.packAction, 'file.export');

		on('select_project', queueRefresh);
		on('load_project', queueRefresh);
		on('new_project', queueRefresh);
		on('finished_edit', queueRefresh);
		on('edit_texture', onTextureEdited);
		on('add_texture', queueRefresh);
		on('update_texture_selection', queueRefresh);
		on('undo', queueRefresh);
		on('redo', queueRefresh);
		on('update_visibility', queueRefresh);
		on('save_project', onSaveProject);

		queueRefresh();
	},

	onunload() {
		for (const [event, handler] of Object.entries(listeners)) Blockbench.removeListener(event, handler);
		Fmt.unpatchSkinActions();
		Pose.uninstallPoseFollow();
		Pose.unpatchPoseProperties(Fmt.FORMAT_ID);
		Fmt.unregisterFormat();
		if (state.exportAction) {
			MenuBar.removeAction('file.export.export_ears_skin');
			state.exportAction.delete();
			state.exportAction = null;
		}
		if (state.packAction) {
			MenuBar.removeAction('file.export.export_ears_skin_pack');
			state.packAction.delete();
			state.packAction = null;
		}
		if (state.preview) state.preview.dispose();
		if (state.panel) state.panel.delete();
		if (state.css && state.css.delete) state.css.delete();
		else if (state.css && state.css.remove) state.css.remove();
		state.preview = null;
		state.panel = null;
		state.css = null;
	},
});
