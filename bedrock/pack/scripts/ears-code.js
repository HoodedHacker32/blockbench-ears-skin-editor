// Ears codes: a skin's Ears settings as text.
//
// Kept free of Minecraft imports so it can be tested outside the game.

// A code is "EARS1-" followed by the skin's magic-pixel payload in base64url:
// the same 45 bytes Ears reads from the 4x4 block at (0,32). The parser below
// follows Ears' EarsFeaturesParserV1 and keeps the parts Bedrock can show.

const B64 = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-_';

function fromBase64Url(text) {
	const bytes = [];
	let buffer = 0;
	let bits = 0;
	for (const ch of text) {
		const v = B64.indexOf(ch);
		if (v < 0) throw new Error(`"${ch}" isn't part of an Ears code`);
		buffer = (buffer << 6) | v;
		bits += 6;
		if (bits >= 8) {
			bits -= 8;
			bytes.push((buffer >> bits) & 0xff);
		}
	}
	return bytes;
}

function bitReader(bytes) {
	let pos = 0;
	let data = 0;
	let index = -1;
	const bit = () => {
		if (index < 0) {
			data = pos < bytes.length ? bytes[pos++] : 0; // missing bytes read as zero
			index = 7;
		}
		return (data >> index--) & 1;
	};
	const read = (n) => {
		let v = 0;
		for (let i = 0; i < n; i++) v = (v << 1) | bit();
		return v;
	};
	return {
		read,
		bool: () => bit() === 1,
		samUnit: (n) => {
			const negative = bit() === 1;
			const v = read(n) / ((1 << n) - 1);
			return negative ? -v : v;
		},
	};
}

export function parseCode(code) {
	const match = /^\s*EARS1[-:]?([A-Za-z0-9_-]+)\s*$/i.exec(code);
	if (!match) throw new Error('Ears codes start with EARS1-');
	const r = bitReader(fromBase64Url(match[1]));
	r.read(8); // format version
	const s = {};
	s.ear = r.read(6);
	s.claws = r.bool();
	s.horn = r.bool();
	s.tail = r.read(3);
	if (s.tail !== 0) {
		s.tailSegments = r.read(2) + 1;
		for (let i = 0; i < 4; i++) s[`bend${i}`] = i < s.tailSegments ? Math.round(r.samUnit(6) * 90) : 0;
	}
	s.snoutWidth = r.read(3);
	if (s.snoutWidth > 0) {
		s.snoutHeight = r.read(2) + 1;
		s.snoutDepth = r.read(3) + 1;
		s.snoutOffset = r.read(3);
	}
	// Chest, wings, cape and emissive follow; Bedrock can't show them.
	if (s.ear > 27) s.ear = 0;
	return s;
}

