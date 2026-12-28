# Bleach • The borrowed river

28 December 2026 · [#63](https://github.com/JayDev-27/anime-world/issues/63) · realm 05 in the [current roster](roadmap.md). Free exploration during the boundary failure. The anomaly is a river crossing that leads to three climates. A matching brass seal in each hall hints at a single source. Campaign reward proposal for #25–27 is a single Ring of Passage keyed to the existing Bleach slot. No grant, new save slot or campaign edit in this map.

## Observations before construction

Private study files under ignored references/outer-05, viewed 28 December 2026. Numbers identify thumbnails in study.jpg. Dates below refer to publications where available. Unless specified the individual frame artist and posting date are unknown. Reposts and fan interpretations give composition clues only. No images, frame layouts or named characters enter the game.

| View and source | Evidence and limits |
| --- | --- |
| 2-1 [Bleach Wiki contributors](https://bleach.fandom.com/wiki/Karakura_Town), 2-2 [Polish wiki contributors](https://pl.bleach.wikia.com/wiki/Karakura) | Opposing aerial views show a broad straight river, multiple crossings and dense low streets with scattered mid-rise blocks. Bank spacing uncertain. |
| 3-0 [Ji-Nero-Kendrick, fan study](https://www.deviantart.com/ji-nero-kendrick/art/3D-Anime-Bleach-Karakura-Town-Pic-2-679676819), 3-3 [Spanish wiki contributors](https://es.bleach.wikia.com/wiki/Tienda_de_Urahara) | Low residential view with bent streetlamps and a front view with deep tiled eaves. Neighborhood adjacency unknown. |
| 0-2 [uncredited repost](https://www.pinterest.com/pin/hueco-mundo-in-2022--943856034380999130/), 0-1 and 0-3 [Las Noches, Lucas Olvra and Daniel Dallagnol, Behance fan study](https://www.behance.net/gallery/91732949/Las-Noches) | Low dunes, sparse forked trunks, narrow crescent. Oblique view suggests a large difference in scale between shelters and towers. |
| 1-0 [uncredited front view](https://www.pinterest.com/pin/128774870568434255/), 1-1 [Comic Vine discussion](https://comicvine.gamespot.com/forums/gen-discussion-1/how-big-is-las-noches-bleach-1944814/), 1-2 [Bleach Fox community](https://bleachfox.forumeiros.com/t61-palacio-las-noches) | Flared cylindrical towers around a low crown. The elevation and side view disagree on their apparent height. No reliable interior measurements. |
| 4-1 [Jay Gibbs, Anime Corner, 30 November 2022](https://animecorner.me/bleach-thousand-year-blood-war-episode-8-calm-before-the-storm/), 5-0 [WRA, 30 November 2012](https://weareawesomeness.wordpress.com/2012/11/30/bleach-manga-breakdown-the-return/), 5-3 [DragonFall019](https://twitter.com/DragonFall019/status/1597469400734789632) | Low angle on suspended discs, axial columns, inverted tiered spindle against bright sky. 4-2 [Daily Anime Art, 28 May 2015](https://dailyanimeart.com/2015/05/28/wahrwelt-shinigamis-invasion-bleach-628/) shows a changed state. Avoid combining their layouts. |
| 6-1 [Bleach Wiki contributors](https://bleach.fandom.com/wiki/Wandenreich/Image_Gallery), 6-0 [monochrome repost](https://www.pinterest.com/pin/wandenreich--882142645738029037/), 7-1 [FFXIAH community](https://www.ffxiah.com/forum/topic/24197/dual-wield-sam/) | Ice blades and broken arcs over stacked rectangular volumes. The long blue interior suggests converging ribs but its attribution is uncertain. |

## Concept studies and scale plan

Original section and top view for missing angles. One unit is a metre, north is negative Z. The existing Soul Society has a 440 m wall radius and keeps its own coordinates. This separate 960 m province compresses the route onto one island.

```
north
-196   Las Noches (-240)       sky galleries           ice palace (+240)
-114         |                 palace (0)                     |
             |                    /                           |
  74   white dunes -------- stair crossing ------------- frost road
 164   ~~~~~~~~~~~~~~~~~~~~ river bridge ~~~~~~~~~~~~~~~~~~~~
 256                      Karakura, shops
 330                        exit gate

side view looking west
64.8    disc ===== landing -80
                         \\  320 x 0.19 rise, 0.55 going
 4      ground ___________\\ +96 ________ bridge ____ street
```

* Reverse street concept looks from the river through overhead wires to flat roofs, blue tile and striped crossings. A walk-in bookshop gets a recessed doorway, stocked shelves and service counter.
* Dune section uses curved wind ridges and quartz branches for parallax. A low gate frames a shadowed arcade and brass sun under a drum. Pale plaster over dark footings and recessed slots separate scales.
* Side section of the palace uses stepped stone, gilt collars, deep red timber and suspended platforms. Register each flight and landing, allow passage below the deck and test the return. The winter route uses fractured blue stone, snow and silver blades around a nave with a dark runner.
* Check each atlas pose and link at traveler radius, walk from town over the bridge, cross to each hall, climb and reverse the stair, inspect ceilings, contact and elevated returns. Compare captures at the five main approaches, shop threshold and top landing under matched light. Browser, reload and 1440p profiling belong to the integrated review.

## Route review

The 18 atlas poses use explicit ground levels inside roofed spaces. The exit is at (0, 330). The eastern and western halls stand 480 m apart, and the direct walk beneath the staircase is just over a kilometre by way of the two approaches. At (0, 101) turn 9 m either way to walk around the foot of the stairs. Continue north to z = 74 and follow that road to x = ±240. The alternative is to start at (0, 96) and take all 320 treads to (0, −80). The garden bridges run from the pavilion centre at (0, −114) to x = ±75. The stair and its lower crossing have separate physical floors.

[test/bleach-outer.test.js](../test/bleach-outer.test.js) checks all pins, all twelve residents, link destinations and both walking directions with the same movement code as play. Tests caught a utility pole in the bookshop approach and a pedestal obstructing the back of the eclipse hall. Both moved before the final check. A separate Node scene probe built the mesh batches, checked finite attributes, ticked all 18 camera locations and compared a downward ray to the visible elevated decks.

Initial third-person views in the private bleach-a review exposed a bookcase occluded by its own collision box, near-identical street corners, weak lighting cues and the repeated wall medallion dominating all four rooms. The revised shop uses an invisible shelf collider, stocked tables, lamps, signs and a cloth runner. The plaza approaches have distinct shopfronts and vending machines. A suspended stone and measuring lines occupy the desert hall, a paper screen and lanterns frame the sky bell, and a faceted prism faces the winter nave. Compass stamps remain small clues at the entrances. The western climate fades in between x = −65 and −158 and fades out towards the river. Its crescent follows sky direction rather than moving against the skyline as a nearby object would.

Reviewed all 18 private bleach-b views against bleach-a. The stocked shelves are readable, the sky has a visible crescent over the dunes, and the three hall entrances now lead to different silhouettes. The second set still showed falling snow in the nave, a branch through the bookshop and two central camera angles where the traveler hid part of the hanging object. Afterward the snow radius was shortened, one tree omitted, eclipse and bell stops moved off-axis, and the grassy stair approach paved. Repeated all five movement tests, ESLint and the finite-mesh probe after those adjustments. The final offsets and weather cutoff need another visual pass. No independent 1440p, moving camera, memory-loop or device measurements claimed here. Decorative flying details such as the exterior ice arcs still use simplified contact volumes.
