# Sakura from Morphora Studio

This is the earlier Sakura study. See the [seven-character comparison](morphora-cast.md) for the current exports.

[Milestone 5, issue 13](https://github.com/JayDev-27/anime-world/issues/13) covers character views and rig motion. The [earlier study](shinobi-study.md) and [old game portrait](captures/motion/sakura-portrait.jpg) document the previous character.

## Source and export

On 18 December 2026 the owner requested the complete native export. The source was the local [Arxana04/Morphora checkout](https://github.com/Arxana04/Morphora/tree/5e71cc46ba3f26f21e8774b2c22736bac1a45647/apps/creator/src/animeModels) on feat/home-anime-models with unpublished Studio changes. The commit identifies the base only. Individual artist and original date unknown. The reference is the default gallery project for cast_female_sakura_body 0.1.0. It opens with original eyes and all six accessories. Optional Sakura Jade eyes, saved projects and user sculpt overrides were not selected.

The [GLB](../src/world/naruto/character/morphora/Sakura.glb) comes from the creator's exportCurrentCharacterGlb. It contains 12 skinned meshes, 32,495 vertices, 56,666 triangles, 62 bones and 13 body morph channels. The game uses this requested export in place of the earlier approximation. No preview image is used for rendering.

The companion [binding data](../src/world/naruto/character/morphora/Sakura.json) restores full precision bone transforms and inverse matrices, 18 normal components and three weights changed by glTF round-tripping. It also records the eye batch boundaries. The [runtime directory](../src/shared/studio) includes the creator's anime and illustrateCharacter material hooks, sakuraEyes helper, hair solver and wind controller in JavaScript. The outline viewport follows the active render target. A standalone GLB viewer cannot reproduce those live effects. The original GLB has no baked animation clips.

## Game motion

Preserve the Studio height of 1.671 m. The gameplay controller still uses the same hip, torso, head and limb controls, collision and travel speeds. Counteract the outer actor scale at the model mount. Map joint rotations to Morphora's own bones and shift the pelvis down 30 mm to bring the exported soles into contact. Use the native hands for technique effects. Game blinks and dialogue deform the exported face dynamically. Hair follows the animated skeleton. The village adds its own light, wetness and transformation effects.

## Matched comparisons

Each pair shows the live creator assembly on the left and the game on the right. Both use the neutral Studio lights, orthographic framing, 640 × 800 pixels per panel and the same Chrome renderer. For motion the script records the game's joint transforms at 60 Hz, replays them on the original creator rig and advances each hair simulation independently. Only the image pixels enter the comparison. Captions are added afterward.

| Rest views | Gameplay poses |
| --- | --- |
| [Front](captures/sakura/front.png) | [Idle](captures/sakura/idle.png) |
| [Portrait](captures/sakura/portrait.png) | [Walk](captures/sakura/walk.png) |
| [Profile](captures/sakura/profile.png) | [Sprint](captures/sakura/sprint.png) |
| [Rear](captures/sakura/rear.png) | [Jump](captures/sakura/jump.png) |

[Pixel results](captures/sakura/comparison.json) show zero differing pixels in all eight pairs. These samples do not cover every frame, device, lighting setup or expression. Both rigs show sleeve stretching toward the torso during arm swings and shorts clipping through the split skirt on high knee lifts. Some sleeve vertices carry spine and chest weights. The export preserves those weights for fidelity.

The 1600 × 900 village captures show the [portrait](captures/sakura/portrait.jpg), [body](captures/sakura/body.jpg) and [Strength of a Hundred](captures/sakura/strength.jpg). The production smoke check covered Sakura selection, form activation, jumping, switching in the air and reselection with no page errors. Tests also cover water motion, shoe contact, isolated instances, story overrides and disposal.

Headless Chrome 159.0.8154.60, Apple M3 via ANGLE Metal, 2560 × 1440 drawing buffer. In 50 stationary Market Street frame intervals after switching back to Sakura the median was 16.7 ms and p95 and maximum were 33.4 ms. The JS heap was about 156 MB. This short sample did not sustain the 16.67 ms target. Repeated travel memory, GPU memory, mobile and other devices remain untested.

## Reproduction

Start the matching Morphora creator in development mode. Both scripts read MORPHORA_URL, defaulting to http://localhost:5173. Run from the anime-world root.

- `node scripts/export-cast.mjs references/sakura/repeat` writes a separate export for inspection. Omitting the directory replaces the runtime GLB and binding data. A change to the creator's shaders or hair solver also requires updating the matching JavaScript modules.
- `node scripts/verify-morphora.mjs` renders the two projects independently and fails on any pixel difference or missing mesh.
- `npm run check` runs lint, tests and the production build without Morphora running.
