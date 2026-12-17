// Ears for Bedrock: per-player settings.
//
// Nothing in a Bedrock addon can read a skin's pixels, so the magic pixels an
// Ears skin carries can't be decoded here. Instead each player tells the addon
// their settings once, by menu or by pasting the code the Ears Skin Editor shows
// for their skin. The settings are stored on the player as entity properties,
// which the game syncs to everyone's screen, and the resource pack draws the
// matching shapes textured from each player's own skin.
//
//   /ears              open the settings menu
//   /scriptevent ears:menu   the same, for worlds where custom commands are off

import { world, system, CommandPermissionLevel, CustomCommandStatus } from '@minecraft/server';
import { ModalFormData } from '@minecraft/server-ui';
import { parseCode } from './ears-code.js';

const EAR_SHAPES = ['None', 'Above', 'Sides', 'Behind', 'Around', 'Floppy', 'Cross', 'Out', 'Tall', 'Tall cross'];
const EAR_ANCHORS = ['Centre', 'Front', 'Back'];
const TAIL_SHAPES = ['None', 'Down', 'Back', 'Up', 'Vertical', 'Cross', 'Cross (overlap)', 'Star'];

/** Every setting, its entity property and its allowed range. */
const SETTINGS = {
	ear: { property: 'ears:ear', min: 0, max: 27, fallback: 0 },
	horn: { property: 'ears:horn', bool: true, fallback: false },
	claws: { property: 'ears:claws', bool: true, fallback: false },
	slim: { property: 'ears:slim', bool: true, fallback: false },
	tail: { property: 'ears:tail', min: 0, max: 7, fallback: 0 },
	tailSegments: { property: 'ears:tail_segs', min: 1, max: 4, fallback: 1 },
	bend0: { property: 'ears:bend0', min: -90, max: 90, fallback: 0 },
	bend1: { property: 'ears:bend1', min: -90, max: 90, fallback: 0 },
	bend2: { property: 'ears:bend2', min: -90, max: 90, fallback: 0 },
	bend3: { property: 'ears:bend3', min: -90, max: 90, fallback: 0 },
	snoutWidth: { property: 'ears:snout_w', min: 0, max: 7, fallback: 0 },
	snoutHeight: { property: 'ears:snout_h', min: 1, max: 4, fallback: 1 },
	snoutDepth: { property: 'ears:snout_d', min: 1, max: 8, fallback: 1 },
	snoutOffset: { property: 'ears:snout_off', min: 0, max: 7, fallback: 0 },
	debug: { property: 'ears:debug', bool: true, fallback: false },
};

const STORE = 'ears:settings';
const WELCOMED = 'ears:welcomed';

function clean(settings) {
	const out = {};
	for (const [key, spec] of Object.entries(SETTINGS)) {
		const v = settings[key];
		if (spec.bool) out[key] = typeof v === 'boolean' ? v : spec.fallback;
		else out[key] = Number.isFinite(v) ? Math.max(spec.min, Math.min(spec.max, Math.round(v))) : spec.fallback;
	}
	// Ears keeps the snout inside the face.
	out.snoutOffset = Math.min(out.snoutOffset, 8 - out.snoutHeight);
	return out;
}

function load(player) {
	try {
		const raw = player.getDynamicProperty(STORE);
		if (typeof raw === 'string') return clean(JSON.parse(raw));
	} catch {
		// Fall through to defaults.
	}
	return clean({});
}

function apply(player, settings) {
	for (const [key, spec] of Object.entries(SETTINGS)) {
		try {
			player.setProperty(spec.property, settings[key]);
		} catch (e) {
			console.warn(`[Ears] couldn't set ${spec.property}: ${e}`);
		}
	}
}

function save(player, settings) {
	player.setDynamicProperty(STORE, JSON.stringify(settings));
	apply(player, settings);
}

// --- menu ---------------------------------------------------------------------

async function showMenu(player) {
	const s = load(player);
	const earShape = s.ear === 0 ? 0 : Math.floor((s.ear - 1) / 3) + 1;
	const earAnchor = s.ear === 0 ? 0 : (s.ear - 1) % 3;

	const form = new ModalFormData()
		.title('Ears')
		.textField(
			'Paste the Ears code from the skin editor to fill everything in, or leave it empty and set things below.',
			'EARS1-...',
			{ defaultValue: '' }
		)
		.toggle('My skin has slim (3 pixel) arms', { defaultValue: s.slim })
		.dropdown('Ears', EAR_SHAPES, { defaultValueIndex: earShape })
		.dropdown('Ear position', EAR_ANCHORS, { defaultValueIndex: earAnchor })
		.toggle('Horn', { defaultValue: s.horn })
		.toggle('Claws', { defaultValue: s.claws })
		.dropdown('Tail', TAIL_SHAPES, { defaultValueIndex: s.tail })
		.slider('Tail segments', 1, 4, { defaultValue: s.tailSegments, valueStep: 1 })
		.slider('Tail bend 1', -90, 90, { defaultValue: s.bend0, valueStep: 1 })
		.slider('Tail bend 2', -90, 90, { defaultValue: s.bend1, valueStep: 1 })
		.slider('Tail bend 3', -90, 90, { defaultValue: s.bend2, valueStep: 1 })
		.slider('Tail bend 4', -90, 90, { defaultValue: s.bend3, valueStep: 1 })
		.slider('Snout width (0 = no snout)', 0, 7, { defaultValue: s.snoutWidth, valueStep: 1 })
		.slider('Snout height', 1, 4, { defaultValue: s.snoutHeight, valueStep: 1 })
		.slider('Snout length', 1, 8, { defaultValue: s.snoutDepth, valueStep: 1 })
		.slider('Snout height from chin', 0, 7, { defaultValue: s.snoutOffset, valueStep: 1 })
		.toggle('Test pattern instead of my skin (to check shapes)', { defaultValue: s.debug })
		.submitButton('Save');

	const response = await form.show(player);
	if (response.canceled || !response.formValues) return;
	const v = response.formValues;
	const num = (i) => Number(v[i]) || 0;
	const flag = (i) => v[i] === true;
	const code = typeof v[0] === 'string' ? v[0].trim() : '';
	const slim = flag(1);
	const debug = flag(16);
	const shape = num(2);

	/** @type {Record<string, any>} */
	let next = {
		slim, debug,
		ear: shape === 0 ? 0 : (shape - 1) * 3 + num(3) + 1,
		horn: flag(4), claws: flag(5),
		tail: num(6), tailSegments: num(7),
		bend0: num(8), bend1: num(9), bend2: num(10), bend3: num(11),
		snoutWidth: num(12), snoutHeight: num(13), snoutDepth: num(14), snoutOffset: num(15),
	};
	if (code) {
		try {
			next = { slim, debug, horn: false, claws: false, ...parseCode(code) };
		} catch (e) {
			player.sendMessage(`§cThat Ears code didn't work: ${e.message}. Nothing was changed.`);
			return;
		}
	}
	save(player, clean(next));
	player.sendMessage('§dEars§r saved. Press F5 to have a look, and run §f/ears§r again to adjust.');
}

function openMenu(player) {
	// Forms can't open from inside a command or event callback; wait a tick.
	system.run(() => {
		showMenu(player).catch((e) => console.warn(`[Ears] menu failed: ${e}`));
	});
}

system.beforeEvents.startup.subscribe(({ customCommandRegistry }) => {
	customCommandRegistry.registerCommand(
		{
			name: 'ears:ears',
			description: 'Set up your Ears features (ears, tail, snout, horn, claws)',
			permissionLevel: CommandPermissionLevel.Any,
			// Custom commands need cheats unless they opt out; this one changes nothing
			// but the player's own looks, so it works in survival worlds too.
			cheatsRequired: false,
		},
		(origin) => {
			const player = origin.initiator ?? origin.sourceEntity;
			if (!player || player.typeId !== 'minecraft:player') {
				return { status: CustomCommandStatus.Failure, message: 'Only players have ears to set up.' };
			}
			openMenu(player);
			return { status: CustomCommandStatus.Success };
		}
	);
});

system.afterEvents.scriptEventReceive.subscribe(
	({ id, sourceEntity }) => {
		if (id === 'ears:menu' && sourceEntity && sourceEntity.typeId === 'minecraft:player') openMenu(sourceEntity);
	},
	{ namespaces: ['ears'] }
);

world.afterEvents.playerSpawn.subscribe(({ player, initialSpawn }) => {
	// Properties are re-applied on every spawn, so they survive respawns and
	// anything that resets them.
	apply(player, load(player));
	if (initialSpawn && !player.getDynamicProperty(WELCOMED)) {
		player.setDynamicProperty(WELCOMED, true);
		player.sendMessage('§dEars§r is on in this world. Type §f/ears§r to set up your ears, tail and snout.');
	}
});
