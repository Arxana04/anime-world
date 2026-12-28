# Lantern roads • [issue 59](https://github.com/JayDev-27/anime-world/issues/59)

An exploration route before damage to the district. A traveler follows the silk down to town, crosses to a recovery garden and climbs through the flower canopy. The imagined circuit compresses disconnected places into one mountain basin. No journal mutations or second realm reward. The [Swordsmith Valley proposal](swordsmith.md) still owns the anomaly and ring.

## Source study, 28 December 2026

Reviewed the original ufotable episode previews on the official anime site as a contact sheet, then at a larger scale in selected groups. Local sheets, stills and indexing aids stay in ignored references/outer-03. Frame numbers below follow the page order.

* Mount Natagumo, ufotable 2019. [15, frame 3](https://kimetsu.com/anime/risshihen/story/?story=15) shows a triangular peak rising above successive cool forest bands. [17, frame 3](https://kimetsu.com/anime/risshihen/story/?story=17) looks between thick vertical trunks at dark, nearly bare soil. [18, frame 4](https://kimetsu.com/anime/risshihen/story/?story=18) gives a close view of narrowly spaced silver threads. The locations of abandoned structures and extent of the silk are speculative.
* Fujikasane, ufotable 2019. [4, frame 1](https://kimetsu.com/anime/risshihen/story/?story=04) puts violet flower clusters at head height. [5, frames 1–3](https://kimetsu.com/anime/risshihen/story/?story=05) show warm paving viewed from above, a cool field of pale blue flowers in daylight and steps bordered by grass. The west ridge and shelter are inventions.
* Butterfly Mansion, ufotable 2019. [25, frame 2](https://kimetsu.com/anime/risshihen/story/?story=25) faces dark boarding, small square panes and rounded pale roof edges. [24, frames 1 and 4](https://kimetsu.com/anime/risshihen/story/?story=24) contrast wood flooring with mats, shadowed painted partitions and a sunset patch on wood. [26, frame 4](https://kimetsu.com/anime/risshihen/story/?story=26) shows the circular pull. No surveyed floor plan.
* Entertainment District, ufotable December 2021. [2, frame 2](https://kimetsu.com/anime/yukakuhen/story/?id=ep2) looks up toward amber lamps at the eaves under dark blue sky. [3, frame 2](https://kimetsu.com/anime/yukakuhen/story/?id=ep3) shows a low corridor view with luminous gridded paper high above dark planks. [4, frames 2 and 4](https://kimetsu.com/anime/yukakuhen/story/?id=ep4) show a red wall and gilded floral screens from a high angle. These angles leave street width and roof heights uncertain.

## Scale and missing views • original concepts before construction

Metres, north is decreasing Z. Each long leg is about 320 m. Bound the high ridges with terrain triangles and blend their feet into the graded trails. Maintain a clear central walk through all four sites.

    N       flower shelter                        silk lodge
     −156   Fujikasane (−156, 60 m up)  ───  Natagumo (+156, 60 m up)
                       │                            │
                       │     central massif         │
                       │                            │
     +168   Mansion (−156, 6 m up)     ───  District (+156, 6 m up)
                                               south approach

    Reverse elevation concept, district lane
        /===\             +16 ridge
       |▥▥▥▥|   o o o      lamps over cross street
       |====|              +3.6 beam
       |▥  ▥|____________  3 m opening, 15 m carriageway

    Side concept, west ascent
        arbor   arbor   terrace
        ╭─╮     ╭─╮    ┌───┐
        │ │─────│ │────┘   │   +60
                 ╲
                  ╲____ garden  +6

Use slate hips with metal caps, lacquered railings, layered paper and timber lattice, stone thresholds, flowers graded from violet to lilac, cool pale webbing over cedar bark. Give roofs, furniture, walls and trunks collision. Use low floor lips with open doors. Keep overhead decorations out of the walking volume. Probe centerlines, interior returns and camera clearances. Compare the district entry northward at dusk and day, turn back from the summit at dawn and inspect both rooms at eye level. Check repeat travel, lighting, memory, median and p95 at 1440p in browser separately.

## Local review • 28 December 2026

Open `?realm=demon-slayer&journey=outer`. Add `&stop=silk`, `&stop=ward`, `&stop=arbor` or `&stop=lanterns` for the fixed views. All 19 entries live in [journeys.js](../src/world/demon-slayer/maps/journeys.js). Six shortcuts join the road ends. Enter the twelve salons on the main avenue from the street. The side streets and tower use exterior shells. The ward, dispensary, pavilion, refuge and lodge are open on the ground floor. The western ascent detours behind the ward via x = −173.

The [movement suite](../test/demon-outer.test.js) runs the shared controller at 60 Hz. The first circuit stopped at the rear wall of the dispensary and a bed let the traveler stand inside the quilt. A second opening in the dispensary and a raised contact surface on each quilt fixed those failures. The full loop in both directions, 17 room trips, arrivals, shortcut levels and resident clearance now pass. A local Node probe constructed the Three.js scene, checked finite geometry and updated the camera at each stop with an inert canvas. That probe exercises construction only.

Reviewed the coordinator's initial 19 WebGPU captures in ignored `references/trails-a/`. At 1600 × 900 on Apple Metal 3 the short stationary samples spanned 16.6–16.7 ms median and 16.7–16.8 ms p95 across views. JS heap readings ranged from 217 to 287 MB across separate navigations. These are baseline samples before the final detail pass. They say little about sustained travel, memory retention or 1440p. The silk view had grass across the lens and pine boughs across the high webs. Raised the camera, moved the trees back and reduced the first row's scale. The lane had bare end walls and the rooms shared a single backdrop. Added side lattice, carts, floorboards, hanging scrolls, alternating floral and moon screens, ceramic arrangements and folding ward curtains. Added four local showers of folded petals and drifting leaf fragments. Verify foliage intersections in motion, night exposure and return memory with the coordinator's browser checks. Phone and Windows performance remains untested here.

The second set in `references/trails-b/` covered all 19 views at 1440 × 810 on WebGPU, Apple Metal 3. Stationary per-view medians were 16.7 ms, p95 was 16.7–16.8 ms, maximum 16.8 ms and JS heap was 227–305 MB. No errors appeared in the sample log. The two runs used different resolutions. Silk now reads against the trees and above the traveler's head. The arbor view clears the grass, the ward shows the rail curtains and the street entrance has gridded side windows. The descent still draws the camera close because of the grade. Some grass extends onto the dirt paths and the large webs use regular radial spacing. The Orchid backdrop switched to the refuge's moon motif after these captures to distinguish it from Peony. There is no final capture of that specific change here.
