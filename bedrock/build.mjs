// Builds the Ears for Bedrock addon.
//
//   node bedrock/build.mjs [path to Minecraft's data folder]
//
// Two files come from your own game rather than from this repo: Minecraft's
// player.entity.json (resource pack) and player.json (behaviour pack). They're
// long, version-specific and drive everything the player does, so the build
// reads them from your installed game and adds to them, instead of shipping a
// copy that would go stale. Point it at the game's `data` folder if it isn't
// found on its own.
//
// Output, in bedrock/dist:
//   Ears for Bedrock.mcaddon   both packs; open it to import into Minecraft
//   ears_rp/, ears_bp/         the same, unpacked, for development folders

import { existsSync, mkdirSync, readFileSync, rmSync, writeFileSync, readdirSync, statSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { generate } from './lib/features.mjs';
import { readBrarchive, encodePng, zip } from './lib/files.mjs';

const HERE = path.dirname(fileURLToPath(import.meta.url));
const DIST = path.join(HERE, 'dist');
const VERSION = [1, 0, 0];
const MIN_ENGINE = [1, 26, 0];

// Fixed so a rebuilt pack replaces the old one instead of sitting beside it.
const UUID = {
	rpHeader: '5d0e2c3a-8b7f-4f43-9d61-2e7a4c1b9f01',
	rpModule: '1f6b9e4d-3a2c-4d85-b7e0-6c9a2d4e8f12',
	bpHeader: 'a4c3e2b1-7d6f-4e59-8a1b-3c2d4e5f6a23',
	bpData: '0b9a8c7d-6e5f-4a3b-9c1d-2e3f4a5b6c34',
	bpScript: 'c8d7e6f5-4a3b-4c2d-8e1f-9a0b1c2d3e45',
};

// --- vanilla files ------------------------------------------------------------

function findDataFolder() {
	const candidates = [
		process.argv[2],
		'C:/XboxGames/Minecraft for Windows/Content/data',
		'C:/Program Files/WindowsApps/Microsoft.MinecraftUWP_8wekyb3d8bbwe/data',
	].filter(Boolean);
	return candidates.find((p) => existsSync(path.join(p, 'resource_packs', 'vanilla')));
}

/**
 * The game layers versioned copies of its vanilla packs (vanilla_1.26.70 and so
 * on) over the base `vanilla` folder, and the newest one holding a file wins.
 * Taking an older copy would quietly undo newer vanilla changes, so this looks
 * through all of them and returns the file from the highest version.
 */
function vanillaFile(data, pack, folder, name) {
	const version = (dir) => (dir === 'vanilla' ? [0] : dir.slice('vanilla_'.length).split('.').map(Number));
	const newer = (x, y) => {
		for (let i = 0; i < Math.max(x.length, y.length); i++) if ((x[i] || 0) !== (y[i] || 0)) return (y[i] || 0) - (x[i] || 0);
		return 0;
	};
	const dirs = readdirSync(path.join(data, pack))
		.filter((d) => d === 'vanilla' || /^vanilla_\d+(\.\d+)*$/.test(d))
		.sort((x, y) => newer(version(x), version(y)));
	for (const dir of dirs) {
		const loose = path.join(data, pack, dir, folder, name);
		if (existsSync(loose)) return { from: dir, text: readFileSync(loose, 'utf8') };
		const archive = path.join(data, pack, dir, '__brarchive', `${folder}.brarchive`);
		if (existsSync(archive)) {
			const text = readBrarchive(archive, name);
			if (text) return { from: dir, text };
		}
	}
	return null;
}

// --- resource pack --------------------------------------------------------------

const VARIABLES = [
	['ear', 'ears:ear'],
	['horn', 'ears:horn'],
	['claws', 'ears:claws'],
	['slim', 'ears:slim'],
	['debug', 'ears:debug'],
	['tail', 'ears:tail'],
	['tail_segs', 'ears:tail_segs'],
	['bend0', 'ears:bend0'],
	['bend1', 'ears:bend1'],
	['bend2', 'ears:bend2'],
	['bend3', 'ears:bend3'],
	['snout_w', 'ears:snout_w'],
	['snout_h', 'ears:snout_h'],
	['snout_d', 'ears:snout_d'],
	['snout_off', 'ears:snout_off'],
];

const shortName = (identifier) => identifier.replace(/^geometry\./, '').replace(/\./g, '_');

function patchClientEntity(json, groups) {
	const desc = json['minecraft:client_entity'].description;
	for (const g of Object.values(groups)) {
		for (const m of g.models) desc.geometry[shortName(m.description.identifier)] = m.description.identifier;
	}
	desc.textures.ears_debug = 'textures/entity/ears/test_pattern';
	desc.animations.ears_pose = 'animation.ears.pose';
	desc.scripts.animate.push('ears_pose');
	// Without the behaviour pack the properties don't exist; every setting then
	// reads as off and nothing is drawn. Previews with no player behind them (the
	// dressing room, the pause screen) can't be asked for properties at all.
	desc.scripts.pre_animation.push(
		"variable.ears_on = query.is_in_ui ? 0 : query.has_property('ears:ear');",
		...VARIABLES.map(([v, p]) => `variable.ears_${v} = variable.ears_on ? query.property('${p}') : 0;`),
		// A gentle idle sway plus a swing while walking. Vanilla's own walk cycle
		// (variable.tcos0) divides by a value that can be 0, and one NaN angle hides
		// the whole tail, so this one is self-contained.
		'variable.ears_tail_sway = variable.ears_tail > 0 ? math.sin(query.life_time * 100) * 3 + math.cos(query.modified_distance_moved * 38.17) * query.modified_move_speed * 12 : 0;'
	);
	for (const [name, g] of Object.entries(groups)) {
		desc.render_controllers.push({
			[`controller.render.ears_${name}`]: `!variable.is_first_person && !variable.map_face_icon && variable.ears_on && (${g.condition})`,
		});
	}
	return json;
}

function renderControllers(groups) {
	const out = {};
	for (const [name, g] of Object.entries(groups)) {
		const array = `Array.ears_${name}`;
		out[`controller.render.ears_${name}`] = {
			arrays: {
				geometries: { [array]: g.models.map((m) => `Geometry.${shortName(m.description.identifier)}`) },
				textures: { 'Array.ears_texture': ['Texture.default', 'Texture.ears_debug'] },
			},
			geometry: `${array}[${g.index}]`,
			textures: ['Array.ears_texture[variable.ears_debug]'],
			materials: [{ '*': 'Material.default' }],
			part_visibility: [{ '*': false }, ...g.visibility.map(([bone, expr]) => ({ [bone]: expr }))],
		};
	}
	return { format_version: '1.8.0', render_controllers: out };
}

function animationFile(animation) {
	return {
		format_version: '1.10.0',
		animations: {
			'animation.ears.pose': { loop: true, bones: animation },
		},
	};
}

/** A loud 64x64 test pattern: every pixel opaque, so every shape shows. */
function testPattern() {
	const px = new Uint8Array(64 * 64 * 4);
	for (let y = 0; y < 64; y++) {
		for (let x = 0; x < 64; x++) {
			const i = (y * 64 + x) * 4;
			const checker = ((x >> 1) + (y >> 1)) & 1;
			// Hue by 8x8 cell so you can tell which part of the skin a face reads.
			const cell = ((y >> 3) * 8 + (x >> 3)) % 6;
			const base = [[255, 80, 80], [255, 200, 60], [90, 220, 90], [60, 200, 255], [140, 110, 255], [255, 110, 220]][cell];
			px.set([...base.map((c) => (checker ? c : c * 0.7)), 255], i);
			// A dark top-left pixel in every 4x4 block shows orientation.
			if (x % 4 === 0 && y % 4 === 0) px.set([20, 20, 20, 255], i);
		}
	}
	return encodePng(64, 64, px);
}

function packIcon() {
	const px = new Uint8Array(64 * 64 * 4);
	const ear = (x, y, cx) => Math.abs(x - cx) * 2 < y - 6 && y < 30;
	for (let y = 0; y < 64; y++) {
		for (let x = 0; x < 64; x++) {
			const i = (y * 64 + x) * 4;
			const inEar = ear(x, y, 18) || ear(x, y, 46);
			const inHead = y >= 22 && y < 58 && x >= 10 && x < 54;
			if (inEar || inHead) px.set(inEar && y < 26 && Math.abs(x - (x < 32 ? 18 : 46)) * 2 < y - 12 ? [255, 150, 200, 255] : [70, 60, 90, 255], i);
			else px.set([0, 0, 0, 0], i);
		}
	}
	return encodePng(64, 64, px);
}

// --- behaviour pack ----------------------------------------------------------------

const PROPERTIES = {
	'ears:ear': { type: 'int', range: [0, 27], default: 0, client_sync: true },
	'ears:horn': { type: 'bool', default: false, client_sync: true },
	'ears:claws': { type: 'bool', default: false, client_sync: true },
	'ears:slim': { type: 'bool', default: false, client_sync: true },
	'ears:debug': { type: 'bool', default: false, client_sync: true },
	'ears:tail': { type: 'int', range: [0, 7], default: 0, client_sync: true },
	'ears:tail_segs': { type: 'int', range: [1, 4], default: 1, client_sync: true },
	'ears:bend0': { type: 'int', range: [-90, 90], default: 0, client_sync: true },
	'ears:bend1': { type: 'int', range: [-90, 90], default: 0, client_sync: true },
	'ears:bend2': { type: 'int', range: [-90, 90], default: 0, client_sync: true },
	'ears:bend3': { type: 'int', range: [-90, 90], default: 0, client_sync: true },
	'ears:snout_w': { type: 'int', range: [0, 7], default: 0, client_sync: true },
	'ears:snout_h': { type: 'int', range: [1, 4], default: 1, client_sync: true },
	'ears:snout_d': { type: 'int', range: [1, 8], default: 1, client_sync: true },
	'ears:snout_off': { type: 'int', range: [0, 7], default: 0, client_sync: true },
};

function patchServerEntity(json) {
	json['minecraft:entity'].description.properties = { ...(json['minecraft:entity'].description.properties || {}), ...PROPERTIES };
	return json;
}

// --- build ------------------------------------------------------------------------

function manifest(kind) {
	const rp = kind === 'rp';
	return {
		format_version: 2,
		header: {
			name: rp ? 'Ears for Bedrock' : 'Ears for Bedrock (settings)',
			description: rp
				? 'Ears skin features, drawn from your own skin. Needs the settings pack.'
				: 'Per-player Ears settings. Type /ears in game.',
			uuid: rp ? UUID.rpHeader : UUID.bpHeader,
			version: VERSION,
			min_engine_version: MIN_ENGINE,
		},
		modules: rp
			? [{ type: 'resources', uuid: UUID.rpModule, version: VERSION }]
			: [
					{ type: 'data', uuid: UUID.bpData, version: VERSION },
					{ type: 'script', language: 'javascript', uuid: UUID.bpScript, entry: 'scripts/main.js', version: VERSION },
				],
		dependencies: rp
			? [{ uuid: UUID.bpHeader, version: VERSION }]
			: [
					{ uuid: UUID.rpHeader, version: VERSION },
					{ module_name: '@minecraft/server', version: '2.1.0' },
					{ module_name: '@minecraft/server-ui', version: '2.0.0' },
				],
	};
}

function write(file, data) {
	mkdirSync(path.dirname(file), { recursive: true });
	writeFileSync(file, typeof data === 'string' || Buffer.isBuffer(data) ? data : JSON.stringify(data));
}

function listFiles(dir, base = dir) {
	return readdirSync(dir).flatMap((name) => {
		const full = path.join(dir, name);
		return statSync(full).isDirectory() ? listFiles(full, base) : [path.relative(base, full).split(path.sep).join('/')];
	});
}

const data = findDataFolder();
if (!data) {
	console.error("Couldn't find Minecraft's data folder. Pass it as an argument: node bedrock/build.mjs <path to data>");
	process.exit(1);
}
const clientEntity = vanillaFile(data, 'resource_packs', 'entity', 'player.entity.json');
const serverEntity = vanillaFile(data, 'behavior_packs', 'entities', 'player.json');
if (!clientEntity || !serverEntity) {
	console.error(`Found ${data}, but not the player files inside it.`);
	process.exit(1);
}

console.log('generating geometry from ears-common and checking it...');
const { groups, animation, report } = generate();
console.log(`  ${report.snoutChecks} snout and ${report.tailChecks} tail checks passed`);
console.log(`  ${report.geometries} models, at most ${report.maxBones} bones each`);

rmSync(DIST, { recursive: true, force: true });
const RP = path.join(DIST, 'ears_rp');
const BP = path.join(DIST, 'ears_bp');

write(path.join(RP, 'manifest.json'), manifest('rp'));
write(path.join(RP, 'pack_icon.png'), packIcon());
write(path.join(RP, 'entity', 'player.entity.json'), patchClientEntity(JSON.parse(clientEntity.text), groups));
write(path.join(RP, 'render_controllers', 'ears.render_controllers.json'), renderControllers(groups));
write(path.join(RP, 'animations', 'ears.animation.json'), animationFile(animation));
write(path.join(RP, 'models', 'entity', 'ears.geo.json'), { format_version: '1.16.0', 'minecraft:geometry': Object.values(groups).flatMap((g) => g.models) });
write(path.join(RP, 'textures', 'entity', 'ears', 'test_pattern.png'), testPattern());

write(path.join(BP, 'manifest.json'), manifest('bp'));
write(path.join(BP, 'pack_icon.png'), packIcon());
write(path.join(BP, 'entities', 'player.json'), patchServerEntity(JSON.parse(serverEntity.text)));
for (const name of ['main.js', 'ears-code.js']) {
	write(path.join(BP, 'scripts', name), readFileSync(path.join(HERE, 'pack', 'scripts', name)));
}

const entries = [];
for (const [dir, prefix] of [[RP, 'Ears for Bedrock RP/'], [BP, 'Ears for Bedrock BP/']]) {
	for (const rel of listFiles(dir)) entries.push({ name: prefix + rel, data: readFileSync(path.join(dir, rel)) });
}
write(path.join(DIST, 'Ears for Bedrock.mcaddon'), zip(entries));
console.log(`built from ${data} (player files from ${clientEntity.from} and ${serverEntity.from})`);
console.log(`  ${path.join(DIST, 'Ears for Bedrock.mcaddon')}`);
