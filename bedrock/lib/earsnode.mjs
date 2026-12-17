// Runs ears-common (the TeaVM build of Ears' `common` module) under Node.
//
// ears-common expects the web Manipulator's page: a 64x64 <canvas id="skin">
// and two checkboxes. A small shim stands in for those, so the real Ears
// renderer can produce the geometry this addon ships, instead of a
// hand-written copy of it.

import { readFileSync } from 'node:fs';
import { fileURLToPath, pathToFileURL } from 'node:url';
import path from 'node:path';
import vm from 'node:vm';

const REPO = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', '..');
const { writeFeatures, defaultFeatures } = await import(pathToFileURL(path.join(REPO, 'src', 'codec.js')).href);

const blank = () => ({ width: 64, height: 64, data: new Uint8ClampedArray(64 * 64 * 4) });
let skin = blank();

const ctx = {
	getImageData(x, y, w, h) {
		const out = { width: w, height: h, data: new Uint8ClampedArray(w * h * 4) };
		for (let j = 0; j < h; j++) {
			for (let i = 0; i < w; i++) {
				const src = ((y + j) * 64 + x + i) * 4;
				out.data.set(skin.data.subarray(src, src + 4), (j * w + i) * 4);
			}
		}
		return out;
	},
	putImageData(img) {
		skin.data.set(img.data);
	},
	clearRect() {},
	drawImage() {},
};
const canvas = { width: 64, height: 64, getContext: () => ctx };
const elements = {
	skin: canvas,
	'slim-enabled': { checked: false },
	'torso2-enabled': { checked: true },
};

const sandbox = {
	console, Math, Date, performance, setTimeout, clearTimeout, JSON, Reflect, Symbol, Promise,
	Object, Array, String, Number, Boolean, Error, TypeError, RangeError, Map, Set, WeakMap, BigInt,
	ArrayBuffer, DataView, Int8Array, Uint8Array, Uint8ClampedArray, Int16Array, Uint16Array,
	Int32Array, Float32Array, Float64Array, BigInt64Array,
};
sandbox.window = sandbox;
sandbox.self = sandbox;
sandbox.globalThis = sandbox;
sandbox.document = { getElementById: (id) => elements[id] || null, createElement: () => canvas };
vm.createContext(sandbox);
vm.runInContext(
	readFileSync(path.join(REPO, 'vendor', 'ears-common.js'), 'utf8') + '\n;this.initCommon = initCommon;',
	sandbox
);
sandbox.initCommon([]);

/**
 * The quads Ears draws for a feature set. Every pixel is made opaque first, so
 * no geometry gets skipped for having nothing painted on it.
 */
export function quads(features, { slim = false } = {}) {
	skin = blank();
	for (let i = 0; i < skin.data.length; i += 4) {
		skin.data[i] = 128;
		skin.data[i + 3] = 255;
	}
	writeFeatures(skin, { ...defaultFeatures(), enabled: true, ...features });
	elements['slim-enabled'].checked = slim;
	sandbox.rebuildQuads();
	const objects = Array.from(sandbox.renderObjects || []);
	sandbox.renderObjects = undefined;
	sandbox.alfalfaData = undefined;
	// Wings and capes come from images hidden in the skin's alpha channel, which
	// Bedrock has no way to read. Only skin-textured quads can come across.
	return objects.filter((o) => o.type === 'quad' && o.texture === 'skin');
}

export { defaultFeatures };
