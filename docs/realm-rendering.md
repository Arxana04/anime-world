# Rendering and traversal review

Local work for [Demon Slayer #59](https://github.com/JayDev-27/anime-world/issues/59) and [Bleach #63](https://github.com/JayDev-27/anime-world/issues/63), 26 December 2026. Scope covers the two preview environments and the common renderer. Campaign rewards and cast are unchanged.

**The [short tests](#native-high-results-on-apple-m2) held 60 FPS at native 1440p. Both [longer traversals](#longer-traversals-and-system-load) dropped frames.** The [wall repair](#rukongai-wall-repair-and-1440p-follow-up) passed geometry and camera checks. Earlier measurements below document the preceding builds.

## Visual references and plan

The existing [castle study](infinity-castle-study.md) and [city study](bleach-study.md) supply the room and district plans. Additional online views checked 26 December follow. These are visual guides only. Original publication dates and individual background artists are unverified.

| View | Observation | Design inference |
| --- | --- | --- |
| [Castle interior, posted by Jamxei](https://x.com/jamxei/status/1807916882919322006) | Diagonal stairs overlap amber rooms across a dark gap | Cross distant flights at different depths beyond the eastern rail. Keep landings and ferry lanes open. |
| [Castle overview, OFF BLXXK](https://www.offblxxkmag.com/anime-reviews/7d7kpeo9rpi8gs1loxrar5jvstoiop) | Window banks recede in different orientations | Face shoji and railings outward, vary brightness by pane and add inverted floors above the sight line. |
| [Hill and prison, Bleach Wiki image repost](https://www.pinterest.com/pin/skyoku-hill--389209592812046084/) | A flared white crown above a narrow shaft, horizontal bands and deep rock faces | Refine the tower silhouette at (−104, 0) and frame it with the mesa from the plaza. |
| [Seireitei aerial, Bleach Wiki image repost](https://www.pinterest.com/pin/748864244274124617/) | White walls, terraced skyline and concentrated central landmarks | Keep existing compressed city radii and street colours. Garden dimensions are artistic estimates. |

One metre per unit. Follow the [castle plan](infinity-castle-plan.md) and [Bleach plan](bleach-plan.md). Align a segmented timber arch, stone thresholds, rail collision and foot height with the garden pond at (154, 114). Test the deck in both directions. Use shallow-water caustics, a reflected camera and a fallback on low quality. Compare gate, garden, plaza, deck and temple shots. Check atlas, stairs, ferries, falls, indoor movement and return trips in Chrome.

## Checklist against the running code

The project uses Three.js 0.188.0 with WebGPURenderer and a WebGL 2 fallback. This is a project-level inventory. A feature in one scene does not imply coverage of every prop or realm. Links point to the implementation, including the changes in this branch.

| # | Feature | Status and scope |
| --- | --- | --- |
| 1 | Procedural noise | Present. [Castle](../src/world/demon-slayer/maps/infinity-castle/nodes.js) uses MaterialX noise on panels, rush mats, timber, mist and water. [Bleach](../src/world/bleach/maps/nodes.js) samples procedural grain at multiple scales for masonry, paving and clouds. |
| 2 | Normal mapping | [Linear normal maps](../src/render/detail.js) add fine, tileable relief to the procedural joints and carvings on castle timber and masonry, Bleach stonework, cliffs, tiles and props. Their gradients wrap at the texture edges. |
| 3 | Roughness maps | The [same height field](../src/render/detail.js) drives a roughness map sampled in the green channel. Modulate the existing material-specific roughness and preserve metalness and wood grain. The water keeps a separate Fresnel response. |
| 4 | Subsurface scattering | Thin-surface approximation. Reverse wrap lighting on Bleach banners and shoji, light through castle lotus tips and [transmission through foliage](../src/world/black-clover/maps/surface-nodes.js). This simulates the requested effect without simulating diffusion through thick solids. |
| 5 | Soft directional shadows | Present. [Castle](../src/world/demon-slayer/maps/infinity-castle/air.js) and [Bleach](../src/world/bleach/game.js) use fitted orthographic shadow cameras with bias and normal bias. [Finish](../src/render/finish.ts) sets resolution and PCF radius by quality. The installed Three.js source deprecates PCFSoftShadowMap and removes its node filter, so keep PCFShadowMap. |
| 6 | Planar reflections | [Mirror](../src/render/mirror.js) clips each reflected camera to the water plane. The [Bleach garden](../src/world/bleach/maps/pond.js) and [castle pond](../src/world/demon-slayer/maps/infinity-castle/house.js) have independent saved switches in Settings → Graphics. Low skips both passes. Stationary views reuse reflections for a short interval. |
| 7 | Caustics | Bleach animates moving light on submerged gravel. The castle water refracts the eye ray to an implied floor 1.6 m below the surface, with crossing wave fronts and a separate band around pillars. It does not simulate light transport through arbitrary submerged meshes. |
| 8 | Fresnel rim light | [Optics](../src/render/optics.js) derive grazing highlights from depth for nearby opaque geometry, including the traveler, equipment and props. [Portal veils](../src/shared/material-nodes.js), roof rims, crystals, water and the barrier use shader normals. The depth filter rejects large discontinuities to avoid bright outlines around gaps. |
| 9 | Volumetric fog | [Height haze and sun shafts](../src/render/air.js) supplement exponential fog and drifting particles. Bleach uses pale blue fog at 0.00036 per metre and sakura petals. Infinity Castle uses 0.0038 per metre with moving embers and mist. Its key light still casts shadows, while outdoor shaft rendering is omitted. |
| 10 | Emissive bloom | Present via the Three.js TSL bloom node in shared optics. The initial threshold is 0.92 and radius 0.54. Strength follows the bloom slider. Low disables it. |
| 11 | ACES filmic | [ACES filmic](../src/render/finish.ts) is the default in both reviewed realms. The exposure slider scales 0.84× daylight and 1.12× lamplight. Use &tone=neutral or &tone=agx for comparisons. The TSL pipeline converts graded HDR to sRGB once. Other realms keep their previous default. |
| 12 | Ambient occlusion | Present. Shared optics use half-resolution depth sampling with distance and edge rejection. The renderer also projects a [traveler shadow](../src/render/traveler-shadow.ts). Low disables the screen-space pass. |

## Repeatable checks

Run npm ci, npm run check and npm audit --audit-level=high. Start Vite on port 5174, then use these commands from another terminal. The two gameplay scripts require the development server for camera and movement hooks. The renderer script uses the production build.

```sh
mkdir -p references/castle references/bleach
SHOTS=references/castle node scripts/verify-infinity-castle.mjs
SHOTS=references/bleach BLEACH_URL=http://localhost:5174/ node scripts/verify-bleach.mjs
node scripts/verify-renderer.mjs --quality=high --height=1440 --route=seireitei,threshold,overlook,lotus --laps=1 --seconds=3 --tag=map-review --shots
```

## Findings from the local build

[Threshold before](captures/realm-rendering/old-threshold.jpg) and [after](captures/realm-rendering/threshold.jpg) use the same position. The previous window planes faced inward in the surrounding city, with balcony rails inside the rooms. Lit screens now face out. Each screen keeps a stable intensity as rooms move. The lotus pads use the supplied instance colours, eliminating a missing vertex attribute warning. The pond mirror updates from the presentation camera, including interpolated motion.

[Open Deck before](captures/realm-rendering/old-deck.jpg) and [after](captures/realm-rendering/open-deck.jpg) show the change in arrival position from x = 53 to x = 87. The new stop frames crossing stairs and hanging galleries beyond the east rail. The stairs in the void are scenery. The eleven existing stops and two moving rooms remain the playable route.

[North gate](captures/realm-rendering/north-gate.jpg) shows the prison's rebuilt gallery crown above the city. In the [Kuchiki garden](captures/realm-rendering/garden.jpg), a 24.4 m bridge now connects two dry approaches. Its 24 planks and walking profile use the same rise. The formerly flat collision surface left the traveler underneath the arch. The pond outline was flipped relative to its boulders. The elevated bridge no longer triggers indoor hearth lighting.

The Bleach portal was constructed but lacked a frame update, so approaching it never offered travel. The new test also exposed Escape opening Settings over the atlas. The atlas now uses the same modal structure as the other realms. Chrome verified crossing to Infinity Castle and back, gate selection, Escape, walking both ways over the bridge, reflections near the pond and a disabled mirror away from it, atlas travel, a furnished house and collision. Zero page or console errors on the final run.

The Bleach camera previously checked every house on every sample. A 32 m spatial index now narrows the candidates. A local comparison against 9751500 sampled 6,780 points around buildings, walls and radial routes. Collision, camera obstacles and floor heights matched at the sampled points outside the changed garden. Tests cover every Rukongai doorway and both bridge rails.

### Scope and limits

These are interpretations of multiple views. The castle's scenic galleries and flights do not constitute additional traversable floors. Bleach retains the original compressed district layout, skyline-only Soul King Palace and exterior-only Seireitei halls. The reference images do not establish precise distances or unseen faces. No new quests, copyrighted character assets or external reference art were added.

### Measurements before the optimization pass

On 26 December 2026, npm ci and npm run check completed with 507 passing tests. The dependency audit reported zero vulnerabilities. After the atlas markup fix, the affected files passed ESLint, the production rebuild passed and the extended Bleach browser script passed. Vite warned that the main JavaScript chunk exceeds 500 kB.

All nine castle checks passed across separate Chrome runs. These covered walking, ramps both ways, recovery after a fall, the atlas and all stops, two corridor laps, both moving rooms, village entry and return, repeated trips, and a [touch viewport](captures/realm-rendering/phone.jpg). An earlier screenshot timed out under heavy system load. The rerun completed. Castle heap and backing storage measured 50 MB and 188 MB on each of three visits after garbage collection. Valley backing storage went from 202 to 201, 200 and 261 MB. The increase on the last visit was within the script's limit. Longer sessions remain unverified.

[Production measurements](captures/realm-rendering/benchmark.json) came from Chrome 159 on macOS, Apple M2, WebGPU, High, 2560 × 1440. Each sample used one three-second out-and-back movement after warmup. The frame intervals measure submissions on the browser timeline. Load times include initialization. Other work on the machine varied during the run.

| View | Ready (s) | Mean FPS | Median (ms) | p95 (ms) | Max warm (ms) | Tracked GPU (MB) |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Seireitei | 18.0 | 39.5 | 33.2 | 33.4 | 50.0 | 410 |
| Threshold | 28.5 | 42.6 | 16.7 | 33.4 | 33.5 | 256 |
| Open Deck | 7.8 | 44.0 | 16.7 | 33.4 | 33.5 | 212 |
| [Lotus Pond Pier](captures/realm-rendering/lotus.jpg) | 14.1 | 49.6 | 16.7 | 33.4 | 33.4 | 233 |

Before optimization the renderer missed the 16.67 ms target. The longest early frame interval was 146 ms at the overlook. No production console warnings or errors were recorded. The phone check used Chrome emulation. This initial run did not cover physical mobile devices, Windows, other browsers or the WebGL 2 fallback.


### Native 1440p optimization

Keep the High preset at 100% resolution with 4× MSAA, 4096 shadow maps, bloom, contact occlusion, haze and the original scene detail. Measure the same out-and-back motion from the north gate, threshold, open deck and lotus pier. Review matched screenshots with the updated exposure, compare submission counts and check for errors on both camera paths. A 60 Hz frame budget is 16.67 ms. Frame intervals of about 33 ms indicate missed refreshes even when the median is 16.7 ms.

* The city now uses indexed faces and bounded groups of houses, gatehouses, residences, trees and landmarks. Terrain tiles share the original vertex attributes and normals. A conservative [wall visibility check](../src/world/bleach/maps/visibility.js) retains the four gate sight lines and falls back to ordinary frustum culling at elevated and exterior viewpoints.
* [Castle visibility](../src/world/demon-slayer/maps/infinity-castle/visibility.js) tests each distant hall against the lens and compacts only the transforms to draw. The pond camera selects from the same immutable originals. The main selection is restored in a finally block. Lit windows are grouped by height and distance. The key shadow relies on the fixed architecture and refreshes when its snapped anchor changes. The traveler has a separate projection every frame. Revisit shadow invalidation if moving halls become casters.
* Both skies draw after opaque surfaces to allow early depth rejection. The castle skips the outdoor shaft texture and bilateral filtering. Daylight keeps them. The renderer still uses the original cinematic and photo settings.

```sh
node scripts/verify-renderer.mjs --quality=high --height=1440 --route=seireitei,threshold,overlook,lotus --laps=2 --seconds=4 --tag=native --shots
node scripts/verify-renderer.mjs --quality=high --height=1440 --route=manor,rukongai,hill,corridor,crimson --laps=1 --seconds=5 --tag=districts --shots
node scripts/verify-renderer.mjs --quality=high --height=1440 --route=crimson,corridor,hill,threshold --laps=1 --seconds=7 --tag=stress
node scripts/verify-renderer.mjs --backend=webgl2 --quality=high --height=900 --route=seireitei,lotus --laps=1 --seconds=2 --tag=fallback --shots
```

#### Initial four-second measurements

[Native WebGPU timing log](captures/realm-rendering/native.json) from Chrome 159 on Apple M2, High at 2560 × 1440. Each lap reloads the realm and samples four seconds after warmup. The baseline used a single three-second sample. Compare these short runs as observations, since system load and shader caches vary. A late interval is longer than 16.87 ms, allowing 0.2 ms for browser timestamp rounding.

| View | Before FPS | Lap 1 FPS | Lap 2 FPS | Median ms | p95 ms | Late intervals | Peak triangles | GPU MB |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| [North Gate](captures/realm-rendering/native-seireitei.jpg) | 39.5 | 60.0 | 60.0 | 16.7 / 16.7 | 16.7 / 16.8 | 0 of 479 | 1,730,491 | 285 |
| [Threshold Room](captures/realm-rendering/native-threshold.jpg) | 42.6 | 60.0 | 57.7 | 16.7 / 16.7 | 16.7 / 16.8 | 9 of 468 | 1,112,462 | 246 |
| [Open Deck](captures/realm-rendering/native-overlook.jpg) | 44.0 | 60.0 | 60.0 | 16.7 / 16.7 | 16.7 / 16.7 | 0 of 479 | 390,114 | 207 |
| [Lotus Pond Pier](captures/realm-rendering/native-lotus.jpg) | 49.6 | 60.0 | 60.0 | 16.7 / 16.7 | 16.8 / 16.7 | 0 of 480 | 902,124 | 225 |

The two laps recorded 1,906 warm intervals. Nine exceeded the threshold, all during the second Threshold Room visit. Its slowest one-second window averaged 55 FPS. All four locations stayed at or below 16.8 ms p95 on both laps. There were no console warnings or errors. Ready time ranged from 2.7 to 11.4 seconds. The longest interval during the first visible second was 19.7 ms. This is a browser submission measurement, so it cannot certify display scanout or long-session performance.

At the north gate, peak geometry fell by 61% and tracked GPU memory by about 125 MB. Smaller groups increased draw calls from 61 to 237. Castle triangle counts fell by 30% at the threshold, 48% on the deck and 49% at the pier. The second optimization pass also indexed castle architecture, grouped pond flowers, reused the ink taps for sharpening, avoided sorting the entire lamp list and waited for the first WebGPU submission before opening the controls. The exposure and rim changes intentionally affect the final colours. Compare the linked frames above with the earlier views.

That build passed 513 tests, type checking, lint and production bundling. The large chunk warning remains. The dependency audit reported zero vulnerabilities. The new tests cover shared vertex data, visibility through the gates, independent reflection cameras, settings persistence and map channels. Castle walking, climbing, falls, views, corridor, rides and gates passed during the first optimization pass. The memory and emulated phone checks also passed. Castle backing storage was 180 MB on three visits, with 49, 51 and 53 MB of heap after collection. This short sequence does not rule out growth over longer play.


#### Earlier drops on the extended route

**The earlier build missed 60 FPS on both maps.** The four-second samples above show the best repeated route. The following [five-second samples](captures/realm-rendering/districts.json) and [seven-second follow-up](captures/realm-rendering/stress.json) used the same High settings. The longer route travels about 12 metres from the starting camera and can expose more expensive angles. The machine was on battery for these WebGPU checks and plugged in for the pre-optimization baseline. Reported frame rates depend on the scene and on other activity on the machine.

| View | Five seconds, FPS | Seven seconds, FPS | Seven seconds, p95 ms |
| --- | ---: | ---: | ---: |
| Kuchiki Manor | 60.0 | — | — |
| Rukongai NE 1 | 60.0 | — | — |
| Sōkyoku Hill | 56.0 | 43.3 | 33.4 |
| Endless Corridor | 49.8 | 50.8 | 33.4 |
| Crimson Hall | 47.4 | 48.1 | 33.4 |
| Threshold Room | — | 43.1 | 33.4 |

A [separate shader experiment](captures/realm-rendering/tuned.json) restricted material channels and split the cliff draw. All four longer samples still measured 33.4 ms at p95, and Crimson Hall slowed to 41.8 FPS. Those experimental changes were removed. Render scale, AA, shadow resolution, post effects and scene density stayed at their High settings throughout.

That Bleach playthrough completed with zero page or console errors, including the garden switch, bridge traversal and castle round trip. Both maps passed the [WebGL 2 smoke test](captures/realm-rendering/fallback.json) in Chrome at **1600 × 900**, averaging 60 FPS for two seconds each. This does not establish 1440p performance on that backend. The browser checks cover the sampled paths and the listed devices only.

## Rukongai wall repair and 1440p follow-up

The [wall builder](../src/world/bleach/maps/houses.js) used the plaster's starting elevation (1.55 m) for the board height. Starting the boards 0.40 m above ground made them extend to 1.95 m. Two coplanar faces competed in the depth buffer across that 40 cm band. The boards now end at the joint. The side walls and foundation meet the front and rear runs at butt joints, the header fits the doorway, and trim projects clear of the wall. The tests cast 111 rays per oriented house across 640 houses, including six heights, three lateral positions, the transom and the open door. Compare [straight on](captures/realm-rendering/wall-front.jpg) and [18 cm right](captures/realm-rendering/wall-right.jpg). The [reference study](bleach-study.md) records the street, compound and hill comparisons.

The hill now has a dedicated rock surface, a closed lip, broken ledges and a street-level terrain sheet under the cliff. The walker and camera respect the same flared base. Low views skip only cells entirely behind an inscribed section of the mesa. Main, reflected and directional light cameras retain independent visibility. Avenue details and large monuments now have local bounds.

The castle caches the gradients for 2D procedural grain in a 512 × 512 repeating lattice. Interpolation still runs at each fragment. The pattern can differ beyond the original central 512 cells. Water and 3D mist retain their own animated noise. Both realms retain four-sample MSAA, full HDR colour, shadow quality, scene detail, reflection controls, bloom, contact shading and tone mapping. Only the resolved colour and multisampled depth are needed after the scene draw. Discarding transient multisample colour avoids storing up to 118 MB per frame at 2560 × 1440. This is a theoretical bandwidth saving. AO and light shafts keep their two data channels at half precision. Standard materials bypass point lights at zero contribution.

### Repeatable test

The [production browser test](../scripts/verify-renderer.mjs) checks the backend and actual drawing-buffer dimensions. Each seven-second sample moves forward and back, then settles. Startup and screenshots are excluded. The optional `--require-60` switch fails after saving the report if any measured route falls below 59.9 FPS or any warm interval exceeds 16.67 ms plus 0.2 ms for timestamp rounding. Results measure submitted browser frames. They cannot verify physical display scanout.

```sh
npm run check
node scripts/verify-renderer.mjs --quality=high --height=1440 --route=crimson,corridor,hill --laps=2 --seconds=7 --tag=steady-repeat --require-60 --shots
node scripts/verify-renderer.mjs --quality=high --height=1440 --route=threshold,seireitei,overlook,lotus,manor,rukongai --laps=1 --seconds=7 --tag=district-repeat
node scripts/verify-renderer.mjs --quality=high --height=1440 --route=crimson,corridor,hill --laps=1 --seconds=20 --tag=long-traversal --require-60
node scripts/verify-renderer.mjs --backend=webgl2 --quality=high --height=900 --route=crimson,corridor,hill --laps=1 --seconds=2 --tag=fallback-repeat
```

The [first run](captures/realm-rendering/steady.json) averaged 50.57 FPS in [Crimson Hall](captures/realm-rendering/steady-crimson.jpg), 51.55 FPS in [Endless Corridor](captures/realm-rendering/steady-corridor.jpg) and 40.96 FPS at [Sōkyoku Hill](captures/realm-rendering/steady-hill.jpg). Each view had a 33.4 ms p95. For the repeat, the renderer also skips the outdoor edge filter beyond its 18 m fade, skips aerial haze inside its 40 m onset and checks offscreen casters against the light frustum. The machine had a different background load across runs. This comparison cannot isolate the effect of any one change.

### Native High results on Apple M2

[Two laps](captures/realm-rendering/steady-repeat.json) ran in Chrome 159.0.8154.113 on macOS arm64 with WebGPU, AC power, low power mode off, 2560 × 1440 at 100% scale, 4× MSAA and 4096² PCF shadows. Both laps passed the frame-budget assertion. All 2,517 warm intervals were at most 16.8 ms. Across these six launches, time to ready ranged from 2.13 to 3.87 seconds. The separate first visible second reached 22 ms on one arrival.

| View | FPS both laps | Median ms | p95 ms by lap | Late / total | Peak triangles | GPU MB | Post-GC heap MB by lap |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| [Crimson Hall](captures/realm-rendering/steady-repeat-crimson.jpg) | 60 | 16.7 | 16.7 / 16.8 | 0 / 839 | 483,924 | 207.2 | 42.32 / 40.03 |
| [Endless Corridor](captures/realm-rendering/steady-repeat-corridor.jpg) | 60 | 16.7 | 16.7 / 16.7 | 0 / 839 | 395,142 | 205.93 | 41.37 / 41.25 |
| [Sōkyoku Hill](captures/realm-rendering/steady-repeat-hill.jpg) | 60 | 16.7 | 16.8 / 16.7 | 0 / 839 | 1,188,677 | 230.56 | 27.40 / 27.30 |

A [second route](captures/realm-rendering/district-repeat.json) visited the Threshold Room, Seireitei North Gate, Open Deck, Lotus Pond Pier, Kuchiki Manor and Rukongai. All six seven-second samples averaged 60 FPS. The median was 16.7 ms throughout, p95 ranged from 16.7 to 16.8 ms, and none of the 2,520 measured intervals ran late. Tracked GPU memory ranged from 204 to 275 MB.

The functional browser runs covered entering a furnished house, wall collisions, the map and fast travel, both water switches, the garden bridge, the two-way Bleach gate, walking, climbing, falls, viewpoint changes, two gallery wraps, both moving rooms and castle exits. During three castle returns, backing storage measured 181 MB each time and collected heap measured 50, 52 and 52 MB. The phone check emulated an 844 × 390 touch viewport. Physical phones, other GPUs and long-session memory behaviour remain unverified. The full castle playthrough preceded the final distance-filter edits. The Bleach playthrough passed again on the final build with no console or page errors, including the [garden reflection and crossing](captures/realm-rendering/kuchiki-pond.jpg). All production measurements in this section use the final renderer.

Type checking, lint, all 517 tests and the production bundle passed. Vite still warns about large chunks. The dependency audit found zero vulnerabilities.

The [WebGL 2 compatibility run](captures/realm-rendering/fallback-repeat.json) used 1600 × 900, High, two seconds per problem area. It recorded 359 warm intervals with no late frames, page errors or console warnings. WebGL 2 at 1440p remains untested.

### Longer traversals and system load

The [20-second route](captures/realm-rendering/long-traversal.json) used the same final build, browser, settings and native resolution. The camera moved 33–35 m per area, compared with about 12 m on each shorter pass. **The longer run failed the 60 Hz assertion.** There were no console or page errors.

| Area | FPS | Median ms | p95 ms | Maximum ms | Intervals above 50.1 ms |
| --- | ---: | ---: | ---: | ---: | ---: |
| Crimson Hall | 49.04 | 16.7 | 33.4 | 33.5 | 0 |
| Endless Corridor | 39.78 | 16.7 | 50.0 | 66.7 | 9 |
| Sōkyoku Hill | 26.67 | 33.4 | 50.0 | 66.7 | 11 |

In a [separate diagnostic](captures/realm-rendering/frame-diagnostic.json), the Crimson Hall camera returned to the same position and stayed still for five seconds. Frame rate remained below 30 FPS there. Individual GPU time samples also exceeded 16.67 ms. With the test browser closed, six subsequent macOS GPU readings ranged from 10% to 55%. This suggests competition for GPU time. The readings were taken after the run and cannot determine the exact cause of each drop.

The [reverse run](captures/realm-rendering/reverse-traversal.json) started after 65 background GPU readings ranging from 49% to 71%, median 54%. It ran the same 20-second movement in the order hill, corridor, hall. The hill averaged 59.00 FPS (16.8 ms p95), the corridor 46.89 FPS (33.4 ms p95) and the hall 21.95 FPS (66.7 ms p95). Crimson Hall had 69 intervals longer than 50.1 ms, with a maximum of 83.4 ms. No page or console errors were recorded. Reversing the order also reversed which area had the worst timing. These runs establish a sustained performance problem under the observed conditions. They do not identify a single slow landmark or guarantee 60 FPS in ordinary play.

```sh
node scripts/verify-renderer.mjs --quality=high --height=1440 --route=hill,corridor,crimson --laps=1 --seconds=20 --tag=reverse-traversal --require-60
```
