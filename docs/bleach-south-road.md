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
