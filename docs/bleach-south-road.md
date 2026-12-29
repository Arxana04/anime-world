# Realm 05 • South road to Seireitei

[Issue 63](https://github.com/JayDev-27/anime-world/issues/63) · [Soul Society plan](bleach-plan.md) · 28 December 2026. Arrival before the investigation, facing north. The original portal remains at (0, 1000), 6.8 m behind the player. The baseline daylight capture in references/clock-primary/bleach-start.jpg shows a dirt strip across bare turf. The existing 80 yard placements and the forest beyond the boundary leave a wide wedge unplanted.

## Reference review before construction

Private image studies in references/south-road, reviewed on 28 December 2026. Unknown dates and creators are marked below. Nothing downloaded goes into the build.

| View and publisher | Observation and limits |
| --- | --- |
| 0-0 [Rukongai street repost](https://www.pinterest.com/pin/rukongai--519039925795754375/), unattributed, undated. 0-2 [Nova Era RPG community](https://www.novaerarpg.com/t548-cenario-do-jogo-mapas-e-caracteristicas), undated | Two low street views, dark projecting roofs above warm shoulders and a pale central line. They show a settled district, not the open approach. |
| 0-3 [Bleach Wiki, Ryoka Invasion](https://bleach.fandom.com/wiki/Ryoka_Invasion), frame artist and date unknown | Looking up the pale perimeter. Keep the high wall visible down the centre. No reliable tree heights. |
| 2-0 [KCP Japanese Language School](https://www.kcpinternational.com/2013/10/travelling-the-tokaido-road/), October 2013, original photograph undated | Looking down a historic road under irregular canopies. Broad branches overlap without closing every gap. |
| 2-1 [Houzan, Ise road](https://ameblo.jp/houzan3/entry-12901357652.html), undated. 2-3 [4travel, Fujikawa pines](https://4travel.jp/dm_shisetsu/11869512), contributor and date unknown | Side view of a shaped pine beside a lantern and a long view with lower brush. Landscape analogies only. |
| 2-2 [Ozin0523, Rakuten](https://plaza.rakuten.co.jp/ozin0523/diary/202402010000/), 1 February 2024 | Eye-level approach with staggered shade and light across the road. Different location and weather. |

## Original layout and section

One metre per unit. A walk from z 993.2 to z 440 passes between loose pine and blossom groups. The reverse-view concept is a series of short cedar railings, occasional tiled roadside notice boards and low planting revealing the houses through gaps. Leave the south gate apron and the return portal open.

```
north  z 440   city gate
         468   first existing paired lanterns
      470–990  staggered stands and open gaps to east and west
         993   arrival
        1000   return arch
south   1060   boundary radius

west   district    trees     road shoulder   centre   shoulder   trees    district
                     −15          −7            0         7       15
```

Use seeded world coordinates, existing cutout foliage and close shadow casters. Keep distant stands in cheaper instanced cells. Timber rails, bronze ties, tiled caps, granite footings and banner cloth use the existing architecture batches. Share trunk, railing and post locations with the spatial collision index. Check daylight from the landing, the reverse view and a midpoint. Test the complete walk in both directions, border clearance, camera obstacles, flight and neighboring district residents.

## Build and review

Added 182 trees to this approach, including 40 shadow-casting trees on its inner shoulders. Twenty-four short railings with grass, seven roofed boards and the original sixteen lanterns share the collision index with the trunks. The new trees use the existing wind material and cell culler. This does not change the other approaches.

The coordinating chat captured five WebGPU views on Apple Metal 3 at 1600 × 900 in references/bleach-road-check. At the landing, the staggered cherry crowns and pine trunks frame the gate without hiding it. The reverse view keeps the path clear. At flight height near (−8, 844), pine needles cross the lens. The collision model stops the body at trunks but treats branch tips as permeable.

| First pass | Median ms | p95 ms | Max ms | Heap MB |
| --- | ---: | ---: | ---: | ---: |
| Landing | 50.0 | 83.3 | 83.3 | 445.1 |
| Toward gate | 33.4 | 66.6 | 66.6 | 449.2 |
| Toward portal | 33.3 | 33.4 | 50.0 | 446.3 |
| Through pines | 33.4 | 66.6 | 66.6 | 433.5 |
| Landing again | 33.3 | 50.0 | 66.7 | 374.9 |

The short samples missed the 16.67 ms target. They do not establish sustained 1440p performance or memory stability. After the capture, a railing moved away from a board at z 938. Shadow-casting street trees now change to lighter crowns when the camera is more than 224 m from the cell, restoring full detail inside 192 m. Node measurements of those trees at the landing went from 165,136 triangles to 113,204 before frustum culling. This is a geometry count, not a GPU timing.

[test/bleach-south-road.test.js](../test/bleach-south-road.test.js) covers three southbound and northbound tracks, tree matrices and shadow policy, clearance, shelter roof contact, camera collision and repeated detail changes. All 36 Bleach tests passed locally, including gate openings, parapet visibility and sampled sightlines against the actual wall segments. Windows, mobile and non-Apple GPUs remain untested here.

## Exterior sightlines

A low camera outside Seireitei used to submit distant cells hidden on the other side of its stone perimeter. The lens now tests all four corners of a cell footprint against the near arc of the wall, retaining any cell that might cross a gate or appear above the parapet. Tangencies and cells containing the wall itself are retained. Only layer 0 changes. The sun and pond cameras retain their own visibility. The randomized test checks supposed occlusions against the actual straight chords of the modeled wall, including points between the corners.

A Node probe at (0, 2, 993), 57° vertical field of view and due north compared the same low eye with and without this test. The following triangle counts are before the GPU, excluding landmarks, ground and characters. They describe occlusion savings only.

| Group | Before | After |
| --- | ---: | ---: |
| Rukongai | 983,166 | 661,364 |
| City blocks | 142,202 | 29,106 |
| Trees | 806,664 | 494,852 |

## Native moving check

The coordinator recorded a daylight WebGPU route on Apple Metal 3 at 2560 × 1440. Two round trips followed x = 0 between z = 993.2 and 760, covering 933 m total. The sampled path stops short of the south gate. The complete gate route is covered by the separate movement tests. Measurements are per leg. Draw and triangle counters are snapshots at the end of each leg.

| Run | Median ms | p95 ms | Max ms | Frames over 20 ms | Draws | Triangles | Heap MB |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| Before wall culling, out 1 | 16.7 | 33.3 | 33.5 | 136 / 1421 | 342 | 2,502,873 | 929 |
| Back 1 | 16.7 | 33.3 | 33.5 | 152 / 1403 | 358 | 2,519,787 | 969 |
| Out 2 | 16.7 | 33.3 | 33.4 | 135 / 1417 | 340 | 2,484,549 | 981 |
| Back 2 | 16.7 | 33.4 | 50.0 | 303 / 1250 | 358 | 2,519,787 | 405 |
| With wall culling, out 1 | 16.7 | 16.8 | 33.4 | 61 / 1497 | 233 | 1,639,289 | 935 |
| Back 1 | 50.0 | 83.3 | 133.3 | 491 / 525 | 253 | 1,649,879 | 925 |
| Out 2 | 33.4 | 66.6 | 83.3 | 584 / 678 | 231 | 1,620,965 | 942 |
| Back 2 | 16.7 | 33.4 | 50.1 | 419 / 1136 | 253 | 1,649,879 | 378 |

Chrome 160.0.8195.19. Both runs reached every endpoint without browser errors. The final return submitted 34.5% fewer triangles and 105 fewer draws than before. Frame times varied substantially despite similar counts. The 133.3 ms stall on the first return and 66.6 ms p95 on the second outbound leg preclude a sustained frame-budget claim. The cause is undetermined. Heap fell after the second trip in each run, which is insufficient evidence to rule out leaks. The private logs and images are in references/bleach-road-perf and references/bleach-road-run2.

## Matched daylight views with wall culling

Checked the new 2560 × 1440 stills under references/bleach-road-wall against the earlier five views. The gate and roofs visible between the trees remained in place. No new gaps were evident in these captures. The aerial camera still passes through branches.

| Camera (x, z) | Draws | Triangles | Median ms | p95 ms |
| --- | ---: | ---: | ---: | ---: |
| Arrival (0, 993.2) | 252 | 1,648,727 | 16.7 | 33.3 |
| North (0, 745) | 208 | 1,286,901 | 16.7 | 33.3 |
| South (0, 745) | 75 | 382,037 | 16.7 | 33.4 |
| Flight (−8, 844), y 10 | 215 | 1,355,193 | 16.7 | 33.4 |
| Return (0, 993.2) | 252 | 1,648,727 | 16.7 | 33.4 |

The reverse view drew under one quarter of the landing geometry yet had similar frame times. These measurements alone cannot isolate a rendering bottleneck.

## Repeat and memory plan, 29 December 2026

The [two-lap repeat](urban-study.md#moving-camera-check) reached all four endpoints at 2560 × 1440. A separate Chrome trace showed five 33.4 ms intervals on the first leg. The CPU work of the game frame in those samples was 3–5 ms. A 23.6 ms V8 major collection on the last leg coincided with a drop from roughly 988 MB to 376 MB of reported heap. The frame callbacks briefly ran late. This collection does not explain the earlier slow frames.

The arrival view submits 661,364 district triangles from 62 batches. The construction pass retains the source vertex lists for all 640 furnished houses together. Keep the existing 180 m cells, draw sequence, local transforms and collision faces. Queue each house's local build until the corresponding cell is materialized. Compare all vertex attributes and indices in order, check the height field at fixed intervals and repeat the same camera run. Keep the camera and shadow detail unchanged.

### District batching check

The builder now queues house placements per district. A request for immediate drawing in that district first emits its queued geometry, preserving the original face order. Completed cells release their temporary builders. `test/bleach-south-road.test.js` covers mixed immediate and queued draws, transformed attributes, indices and landing heights.

A standalone Node 24.12.0 comparison built the same 133 outer and 33 city meshes and constructed the flight lookup. The original and all three repeats returned the same digest for ordered mesh attributes, indices, bounding spheres, shadow flags and heights sampled every 11 m from (−1020, −1020) through the district grid. All had 1,246,370 triangles. Peak process RSS fell from 779 MB to 578–586 MB. This is a construction measurement. The retained arrays were still 148 MB in both implementations. See the local `references/house-size.mjs` and `house-batched-*.json`.

Two more return trips at the original camera and Auto quality on the M2, Chrome 160.0.8195.19, WebGPU, 2560 × 1440, are saved in `references/post-houses`. All four legs reached their targets. Median frame interval was 16.7 ms and p95 was 16.8 ms. Three of 6,215 intervals exceeded 20 ms, all on the first outbound leg. The longest was 33.4 ms. The first turnaround used 468 MB of reported JS heap, down from 881 MB in the earlier run. The final return used 394 MB. The submitted draws and triangle counts at all four endpoints matched the previous run. The sample still includes missed refreshes. Frame pacing varies between runs and the change in heap alone cannot explain every delay.
