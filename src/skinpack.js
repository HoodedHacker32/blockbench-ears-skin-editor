// ---------------------------------------------------------------------------
// Exports a Bedrock skin pack (.mcpack) from one or more Ears skins.
//
// Bedrock skin packs can only use the game's two built-in player models,
// geometry.humanoid.custom (wide) and geometry.humanoid.customSlim (slim).
// A pack that ships its own geometry.json is not an error: the game quietly
// drops the custom model and draws the wide one, which stretches a slim skin.
// So the pack points every skin at a built-in model, and the export reports
// which Ears features won't show up on Bedrock.
// ---------------------------------------------------------------------------

import * as Codec from './codec.js';
import * as CodecV0 from './codec-v0.js';

/** Bedrock identifiers and .lang keys are far pickier than filenames. */
function slugify(name, fallback) {
	const slug = String(name || '')
		.replace(/\.png$/i, '')
		.replace(/[^A-Za-z0-9]+/g, '_')
		.replace(/^_+|_+$/g, '');
	return slug || fallback;
}

function uuid() {
	if (typeof crypto !== 'undefined' && crypto.randomUUID) return crypto.randomUUID();
	return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, (c) => {
		const r = (Math.random() * 16) | 0;
		return (c === 'x' ? r : (r & 0x3) | 0x8).toString(16);
	});
}

function decodeToImageData(dataUrl) {
	return new Promise((resolve, reject) => {
		const img = new Image();
		img.onload = () => {
			const canvas = document.createElement('canvas');
			canvas.width = img.naturalWidth;
			canvas.height = img.naturalHeight;
			const ctx = canvas.getContext('2d', { willReadFrequently: true });
			ctx.imageSmoothingEnabled = false;
			ctx.drawImage(img, 0, 0);
			resolve(ctx.getImageData(0, 0, canvas.width, canvas.height));
		};
		img.onerror = reject;
		img.src = dataUrl;
	});
}

/** Blockbench hands file content back in more than one shape; normalise it. */
function toDataURL(file) {
	const content = file && file.content;
	if (typeof content === 'string') {
		return content.startsWith('data:') ? content : `data:image/png;base64,${content}`;
	}
	if (!content) return null;
	const bytes = content instanceof Uint8Array ? content : new Uint8Array(content);
	let binary = '';
	for (let i = 0; i < bytes.length; i++) binary += String.fromCharCode(bytes[i]);
	return `data:image/png;base64,${btoa(binary)}`;
}

/** Read one skin: its pixels and its Ears configuration. */
export async function inspectSkin(file) {
	const dataUrl = toDataURL(file);
	if (!dataUrl) return { name: file.name, error: 'could not read the file' };

	let imageData;
	try {
		imageData = await decodeToImageData(dataUrl);
	} catch (e) {
		return { name: file.name, error: 'not a readable PNG' };
	}
	if (imageData.width !== 64 || imageData.height !== 64) {
		return { name: file.name, error: `${imageData.width}x${imageData.height}, needs 64x64` };
	}

	const version = Codec.detectFormat(imageData);
	let features = Codec.defaultFeatures();
	if (version === 'v1') features = Codec.readFeatures(imageData) || features;
	else if (version === 'v0') features = CodecV0.readFeaturesV0(imageData);

	return { name: file.name, dataUrl, version, features };
}

/** One-line description of what was found in a skin, for the export dialog. */
export function summarise(result) {
	const bits = earsParts(result);
	if (!bits) return 'no Ears data (plain skin)';
	return bits.length ? `${result.version} — ${bits.join(', ')}` : `${result.version} — nothing enabled`;
}

/** The built-in Bedrock player model for an arm style. */
export function builtInGeometry(slim) {
	return slim ? 'geometry.humanoid.customSlim' : 'geometry.humanoid.custom';
}

/** The Ears parts a skin turns on, or null if it carries no Ears data. */
function earsParts(result) {
	const { features, version } = result;
	if (!features || version === 'none' || !features.enabled) return null;
	const bits = [];
	if (features.earMode !== 'NONE') bits.push(`${features.earMode.toLowerCase().replace('_', ' ')} ears`);
	if (features.tailMode !== 'NONE') {
		bits.push(`${features.tailMode.toLowerCase().replace('_', ' ')} tail x${features.tailSegments || 1}`);
	}
	if (features.snoutWidth > 0) {
		bits.push(`snout ${features.snoutWidth}x${features.snoutHeight}x${features.snoutDepth}`);
	}
	if (features.claws) bits.push('claws');
	if (features.horn) bits.push('horn');
	if (features.wingMode && features.wingMode !== 'NONE') bits.push('wings');
	return bits;
}

/**
 * Assemble the .mcpack.
 *
 * @param skins    results from inspectSkin, already filtered to the valid ones
 * @param options  { packName, slim }
 */
export async function buildPack(skins, options) {
	const packName = options.packName || 'Ears Skins';
	const slug = slugify(packName, 'EarsSkins');
	const geometry = builtInGeometry(options.slim);
	const zip = new JSZip();

	const skinEntries = [];
	const lang = [`pack.name=${packName}`, `pack.description=${packName}`, `skinpack.${slug}=${packName}`];
	const notes = [];

	const used = new Set();
	skins.forEach((skin, index) => {
		let id = slugify(skin.name, `Skin${index + 1}`);
		while (used.has(id)) id = `${id}_${index + 1}`;
		used.add(id);

		const fileName = `${id}.png`;
		zip.file(fileName, skin.dataUrl.split(',')[1], { base64: true });

		skinEntries.push({ localization_name: id, geometry, texture: fileName, type: 'free' });
		lang.push(`skin.${slug}.${id}=${skin.name.replace(/\.png$/i, '')}`);

		const parts = earsParts(skin);
		if (parts && parts.length) notes.push(`${skin.name}: ${parts.join(', ')}`);
	});

	// `header.name` is the literal pack name, not a `pack.name` lang key. A key
	// there is what leaves an imported pack sitting in a folder called
	// "pack.name" with nothing to show for itself.
	zip.file('manifest.json', JSON.stringify({
		format_version: 2,
		header: {
			name: packName,
			uuid: uuid(),
			version: [1, 0, 0],
		},
		modules: [{ type: 'skin_pack', uuid: uuid(), version: [1, 0, 0] }],
	}, null, 2));

	zip.file('skins.json', JSON.stringify({
		skins: skinEntries,
		serialize_name: slug,
		localization_name: slug,
	}, null, 2));

	zip.file('texts/en_US.lang', lang.join('\n') + '\n');

	const blob = await zip.generateAsync({ type: 'blob', compression: 'DEFLATE' });
	return { blob, notes, count: skinEntries.length, slug };
}
