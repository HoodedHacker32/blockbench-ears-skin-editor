# Ears for Bedrock

A Bedrock addon that draws Ears features (ears, tail, snout, horn and claws) on players, textured from
each player's own skin, in the same skin regions the [Ears](https://ears.y2k.diy) Java mod reads.

## How it works

Ears reads two things from a skin: the artwork in unused regions of the 64×64 texture, and the
settings, stored as colours in a few "magic pixels". A Bedrock addon can use the first but not the
second. Nothing in a resource pack or script can read a texture's pixels.

So the two halves come from different places:

- **Shapes** come from the player. In game, `/ears` opens a settings menu. Players can set things by
  hand, or paste the short code the Ears Skin Editor shows for their skin (`EARS1-…`), which fills in
  everything at once. The settings are stored on the player as entity properties, which the game syncs
  to everyone, so each player sees everyone else's shapes.
- **Artwork** comes from each player's own skin. The added geometry samples the player's skin texture,
  and transparent pixels aren't drawn, so a player who hasn't painted the Ears regions shows nothing.

The geometry isn't hand-written. `build.mjs` runs Ears' own renderer (ears-common, the same code the
Blockbench plugin uses) and converts its output to Bedrock geometry. Before writing anything it checks
the result against ears-common: every snout size and offset, and every tail shape with positive,
negative, mixed and zero bends.

| Feature | Supported |
| --- | --- |
| Ears | all 9 shapes, all 3 positions |
| Tail | 7 shapes, 1–4 segments, bend per segment, gentle sway |
| Snout | every width, height, length and offset |
| Horn, claws | yes; claws follow slim or wide arms |
| Chest | no: its shape changes continuously with size |
| Wings, cape | no: Ears keeps those images in the skin's alpha channel, which Bedrock can't read |
| Emissive | no: needs a second texture |

Persona (Character Creator) skins have no 64×64 texture, so they can't take part.

## Building

```bash
node bedrock/build.mjs
```

Two files come from your installed game rather than from this repo: Minecraft's own
`player.entity.json` and `player.json`. They're long, version-specific and drive everything the player
does, so the build reads them from your game (including the `.brarchive` containers newer versions
ship) and adds to them. If the game isn't found, pass its `data` folder as an argument.

Output goes to `bedrock/dist`:

- `Ears for Bedrock.mcaddon`: open it to import both packs into Minecraft.
- `ears_rp/` and `ears_bp/`: the same packs unpacked, for `development_resource_packs` and
  `development_behavior_packs`.

Enable both packs on a world. No experiments are needed. Like any behaviour pack, the settings pack
turns off achievements for that world.

## Pieces

- `lib/earsnode.mjs` runs ears-common in Node.
- `lib/geometry.mjs` handles the coordinate mapping and turns quads into Bedrock poly meshes.
- `lib/features.mjs` builds every feature variant, with the checks.
- `lib/files.mjs` reads `.brarchive` files and writes PNG and ZIP files.
- `pack/scripts/` holds the in-game script: the menu, settings storage and code parser.
- `build.mjs` assembles the packs.

The coordinate mapping, the face winding and the rotation signs are documented at the top of
`lib/geometry.mjs`.

## Tradeoffs

- A resource pack that changes the player's client entity conflicts with other packs that change it
  too. Only one of them can win.
- The added parts only show in third person. Nothing is added to the first-person arm.
