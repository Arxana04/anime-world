# 09 · Dragon Ball · The high road

[Issue 62](https://github.com/JayDev-27/anime-world/issues/62) calls for a valley-to-sanctuary round trip, camera clearance and a recovery point. The older numbering predates the current roster. On 27 December 2026 the checkout held placeholders in both Dragon Ball folders. This is an original free-roam geography during a quiet tournament morning. The anomaly is a piece of Snake Way hanging above the same valley that leads to the Lookout. A proposed campaign reward is a single altitude ring that recalls a missed jump to the last landing. This exploration build awards nothing and writes no campaign state.

## Visual study · reviewed 27 December 2026

| Source and credit | View | Evidence and limits |
| --- | --- | --- |
| [祥瑞旅行社, trip dated 15 March 2026](https://nicefly.voyage.com.tw/EW/GO/GroupDetail.asp?prodCd=260315KW260315A) | Elevated Li River view | Layered groups of steep wooded towers above pale water. Use for the valley silhouette only. |
| [Creeper, X, photo date unknown](https://x.com/Creeperbrine102/status/1545522622984687616) | Tropical house from shore | Pink walls, compact gable, tall palms. A fan interpretation, uncertain depth. |
| [Dragon Ball Wiki contributors, undated](https://dragonball.fandom.com/wiki/World_Martial_Arts_Tournament) | Court and tournament framing | Large open fight space and spectator enclosure. Stadium details inferred. |
| [Dragon Ball Official Site, feature 008](https://en.dragon-ball-official.com/news/01_551.html) | West City area | Urban landmark context, no surveyed dimensions. |
| [Blog do Madruga, September 2015](https://madruga2001.blogspot.com/2015/09/dragon-ball-z-templo-sagrado-de-kamisama.html) | Sanctuary model listing | Concept lead only. Dome profile, underside and rails designed independently. |

## Concept study and plan

Approximate overhead in metres. North is negative Z. These connections, materials and back elevations are design proposals. No extracted models, textures, or movie shots.

```
                    King Kai y164
    Red Ribbon      Snake Way       Namek
    West City       Lookout y132    Badlands
    Capsule         Korin y63       Paozu
                    Valley y4
    Tournament                       Kame Island
                      sea y0
```

At (0, −64), a fluted white spindle and a shaded observation crown mark the valley route. The floating bowl sits above the spindle. A raised rim, concentric gold circles and tiled inner floor frame the walk up to the temple. The valley recall, lower crown and upper landing form a three-way route. Fly across the seam beneath the upper deck, return at height, miss the rim and recover via map or descent. The tournament is around (−170, 180), island retreat at (178, 170), city around (−175, −20), wooded mountain home at (145, 0) and alien coast near (190, −214).

Match the collision and rendered ground grid, keep discs above their own undersides and preserve an open axis through each gate. Use layered sand, grass, horizontal strata, colored coastal shoals and a procedural sea. Preserve shading across grid boundaries. Check spawn, links, roofs, underflight, camera on approach, every fast-travel point and reload. Record native timing in the shared integration run.

## Local review

The standalone WebGPU camera pass captured 14 positions at 1040 × 585 under matching daylight in the ignored `references/09inspect/` folder. The valley approach needed a clearer path, the grove lacked a focal point and the Snake Way camera faced the temple wall. The next pass added a paved lamp route and grove gate, turned the camera toward the road and opened the cottage and dojo entrances with furnishings and collision. The integrated route checked the revised views with the traveler. Added ceiling ribs and suspended bells inside Korin Tower and separate upper and lower collision heights for the canopy and court.

Run `node --test test/dragon-ball.test.js` for stop, transfer and resident clearance, ascent and return, terrain beneath the sky road, sea boundary, side and underside flight collisions, landing and walking through the island cottage. City towers and most landmarks are exterior scenery with approximate roof landings. After a timeout during concurrent checks, the isolated [shared run](realm-preview-routes.md) reached all 15 destinations and 12 transfers, exercised flight and landed again.

## Planet approach review

The first integrated landing revealed flicker at the last step and a repeated beach house. Compare the overhead layout in [ShoAnime, author and date uncertain](https://www.shoanime.com/curiosidades/15-curiosidades-seguro-no-sabias-bills-2/) and [Pedro Padovan’s fan model on Behance, publication date unverified](https://www.behance.net/gallery/164513847/King-Kai-planet), reviewed 28 December 2026. Both support a small house grouped with two trees and a circular road. The new training lodge, curved roof, trim, interior, car details and scale are original design choices. Keep the road junction at (0, −264), the lodge at (−5, −293) and the vehicle at (8, −288). Separate the first and last stones from the terrace and lawn by six centimetres. Check the two ends and walk the rising path in both directions.

## West City finish · reviewed 28 December 2026

The [official West City travelogue, Dragon Ball Official Site, 22 September 2021](https://en.dragon-ball-official.com/news/01_551.html) shows the research campus from outside. Rounded shells, inset windows and greenery distinguish it from residential blocks. The [street perspective reposted on Pinterest, artist and date unknown](https://www.pinterest.com/pin/dragon-ball-west-city--252905335314511154/) shows suspended traffic, thin horizontal viaducts and tall, narrow cylinders. Neither view establishes interior dimensions or a road survey.

Original concept, north up, coordinates in metres. The plaza, interior, roof trim, bridge and transport route are design choices.

```
                  z −84   outer skyline
                  z −56   round laboratory, radius 15.5
                  z −40   open public entrance
 x −246 ───────── z −20 ───────────────────── x −104
                  z  −2   palms and signal lights
 x −200 ───────── z  20 ───────────────────── x −150   footbridge
                  z  32   arrival facing north
                  z  44   outer skyline
                 x −175
```

Keep both 12 m carriageways clear. Use an ivory shell, recessed blue windows with colored roof lips, a lit cutaway lobby, instrument bays and raised road edges. Match the curved landing height to the shell and keep air traffic above the highest antenna. Walk from the crossing through the door, fly under and onto the bridge, descend on a roof and return to the boulevard. Compare the same street, gate and skyline views at full scale. The first isolated Chrome run recorded 16.7 ms median and p95 at West City. The earlier consecutive realm run missed that target.

## Coast and northern base · 28 December 2026

[Behance, Kame House, artist and publication date unverified](https://www.behance.net/gallery/179157475/Kame-House) shows a raised oblique view with a very narrow grassy centre and pale shoreline. The [Creeper front view](https://x.com/Creeperbrine102/status/1545522622984687616) also shows the white trim and a roof window. [Ichiban Kuji visual sheet, artist and date unknown](https://www.kuji-collection.com/en/ichiban-kuji/dragon-ball/ichiban-kuji-dragon-ball-ex-showdown-the-red-ribbon-army/I/visual-sheet/7107) suggests a high, heavily banded complex among rock pillars. A [Kanzenshuu forum study, undated capture](https://www.kanzenshuu.com/forum/viewtopic.php?t=49928) shows a low domed outpost with aerials. The two bases may represent different locations. Use them for color and silhouette only.

Proposed rear and shore views, in metres. Fit shutters and a contrasting dormer on the cottage at (178, 167). Keep the path open. The resident mentions a fishing pier but no pier was visible. Add one extending from (185, 184) to (185, 204), with planks, mooring posts and high-visibility markers. Let the traveler run out along it, swim under it between the piles and walk back up the shore. Check light and camera clearance below deck. At (−160, −186) connect the sentry arch to a paved radar apron. Fit the bunker roofs and gate to their visible dimensions and leave the opening below clear for flight.
