# 08 · Chainsaw Man · Tokyo in the rain

The [roster](roadmap.md) replaced the old issue for Hunter × Hunter. Realm 08 has no dedicated issue yet. Reviewed [#43](https://github.com/JayDev-27/anime-world/issues/43) and the [#25 continuity acceptance](https://github.com/JayDev-27/anime-world/issues/25). This free-roam study preserves the ten ring slots and awards no progress. Both map and character folders were empty at inspection on feature/realm-06-village.

## Reference study · 27 December 2026

Dates below are publication dates where identifiable, otherwise this is the date of study. Treat a publisher credit as distinct from the photographer. The plan reinterprets place types from different districts together, with late Showa street textures, analog displays and warm lamps in a blue dusk. Contemporary street photos cannot establish exact 1990s storefronts.

| Author or publisher | Date | Viewpoint and use | Uncertainty |
| --- | --- | --- | --- |
| [Japaniche](https://japaniche.org/articles/pilgrimage-chainsaw-man-the-movie-reze-arc) | undated | Low street view up a sloping, wired side road. Offset signs and shallow roof lines. | Fan location guide. No matching street plan implied. |
| [Ebi Times](https://www.lemon8-app.com/%40ebi_times/7230451501687636485?region=jp) | undated | Axial view down Omoide Yokocho at night. Glowing red lamps hang at the edge of a deep slot of sky. | Exposure shifts colours. |
| [cicada](https://note.com/cicada_2025/n/n7f78f52106cb) | undated | Kasumigaseki offices from the lawn. Long window strips and squared concrete shoulders. | Interior layout unknown. |
| [Feelman](https://www.feelman.co.jp/media/2022/09/08/707) | 8 Sep 2022 | Oblique view of a housing block with repeated boxed balconies and opaque rail panels. | Use the rhythm only. |
| [Viewtabi](https://www.viewtabi.jp/articles/17020801) | undated | Oblique kissaten room with dark padded booths, table lamps, sconces and small pale portable menus. | Booth spacing estimated. |
| [Getty Images](https://www.gettyimages.com/) | undated | Arakawa rail bridge viewed across the river at dusk. Silhouette of trusses against cool clouds. | Only the publisher root was returned, so the photographer could not be established. |

## Concept study and build plan

All dimensions and unseen elevations are original. The north service side of the bureau is a vertical concrete spine with plant rooms above. Lamp wires bridge the alley. The western apartment court opens toward its street. At the waterfront, a steel through-truss carries a moving train past a separate pedestrian bridge. The far shore opens into industrial and supernatural spaces.

```
Scale in metres       +X east, +Z south
        −132       −88       −44         0         44          88        132
−88     burial     hospital  school      station   shops       cinema    stores
−44                           flats       hotel     shops
  0                            café       bureau    alley
 44                           mixed shop and apartment streets
 88                           loading and rail yards
122–144  river       footbridge           footbridge            footbridge
176                  shrine               warehouse             doors
```

Use 44 m street blocks with open central doorways, a wet procedural surface, overhead cables, enamel and painted signs and animated rain. Track walls and fixtures alongside their drawn dimensions. Walk through lit thresholds. Reserve F for transitions such as the hotel loop. Sample the boulevard, lamp line, bureau office, café booth, rails, water, graveyard, shrine and southern field. Require clear arrival positions and links, solid perimeter walls on buildings, reversible transitions, continuous banks and no hard perimeter wall.

## Local review

The standalone 640 × 360 Chrome study sampled the bureau and dispatch room, alley, coffee shop, apartment, hotel, cinema, hospital, cemetery, station, freight and river routes, shrine, warehouse, door field and coast. The static setup omitted the traveler, HUD and final postprocessing. Local captures are under the ignored `references/08-city/` directory.

The first views exposed a canopy cutting through the lettering, bare alley fronts and pale wet pavement. Moved the signs out to the canopy edge, set the storefront depth from the rotated buildings and reduced the pavement sheen. Added a camera ceiling inside the nine named buildings and moved the train loop beyond the accessible coast. The integrated review checked the open bureau entrance, alley signage, shop counter and railway. The later café pass added lamps, coffee cups, saucers and a brass footrest on the stools. The suspended doors over the field are intentional.

The four initial checks in `test/chainsaw-man.test.js` passed for 22 stops, portal arrival, residents, links, room access, crossings, banks and consistency of the rendered and collision layouts. Targeted ESLint passed. The eighth floor is a looping hall with an exit prompt. Background shops and upper floors remain exterior sets. See the [shared review](realm-preview-routes.md) for the integrated tests.

## Cinema and crossing study · 28 December 2026

| Author or publisher | Date | Viewpoint and use | Uncertainty |
| --- | --- | --- | --- |
| [Shinjuku Historical Museum, image 5282](https://www.regasu-shinjuku.or.jp/photodb/det.html?data_id=5282) | undated | Street queue at the Milano-za ticket windows. Use separate counters under the marquee. | Only the archive preview was available. Colours and proportions are inferred. |
| [Hondo Daiichi Eigeki](https://daiichieigeki.com/about/) | undated | View from the seats toward the screen. Dark seating with red trim, a low stage and curtains, framed wall displays. | A surviving theatre in Amakusa, used as a typology study. |
| [たっちゃん](https://ameblo.jp/tacchan-tetsuraku/entry-12676856043.html) | 2021 | Upstream views of the Sumida railway bridge. Silver cars and red belts behind truss members. | The game has a separate pedestrian crossing. Its orientation and clearances are invented. |

### Original elevation concepts and checks

In the pre-change Chrome views under `references/roam-full/`, Screen One was blank and there was no box office. The warehouse presented a bare concrete wall to the bridge. Keep the existing 22 stops and compare the same cinema, theatre and river cameras.

- At (88, −78), frame a 3.28 m central entry with ticket counters, brass trim and inset walk-up windows. Check both jambs, counter faces and the open return path.
- At (88, −97), frame a geometric dusk skyline, sun and passing rail silhouette with red curtains, warm aisle lights and a low plinth. This is an original program card for the last express. Keep the central aisle clear.
- Toward (0, 164), give the closed loading face a numbered shutter, warning stripes and high glazing. Keep the transfer on its interior side. Check the three deck crossings and banks, overhead clearances and solid fixtures. Use shared geometry batches and replace redundant flat terrain subdivisions with rows at changes of grade.

### Implementation and verification

Screen One now displays a static original program card built from sunset, skyline, rail and lettering geometry. Two ticket windows flank the same entrance. A second pass shortened the hotel light string to fit its support, stopped the rear plaster walls below the upper windows, added the warehouse shutter and pier bearings, and removed trees growing through the river. Open door leaves, chair backs, grave markers, shrine posts and loading bollards now have collision. The rain follows the traveler into shelter beneath the marquees and rail crossing. The pedestrian crossings now have separate deck and swimming layers, as described below.

Eleven focused tests and targeted ESLint passed. These include a simulated cinema round trip and checks on all 22 arrivals, transfers, ceiling clearance, shore grades and collision parity between dry and rendered layouts. An early surface test found that the old grid rounded the ocean depth cap between rows. Aligning rows directly to that grade change fixed the discrepancy. The intersecting river and coast slopes retain small triangular approximations.

| Static geometry | Before, triangles | After, triangles |
| --- | ---: | ---: |
| District, 88 batches | 347,992 | 360,340 |
| Land | 105,792 | 5,280 |
| Total | 453,784 | 365,620 |

The counts exclude sign faces, train, weather and shared actors. They measure geometry only. See the shared review for browser performance and any remaining visual risks.

### Pedestrian bridge section and route plan

The original deck had one height query for every approach. Model two layers at each of the three spans. Default travel and map queries follow the top. Below the slab, sample the riverbed and water, ignore only raised railings, and keep railway piers solid. Use the same geometry for the camera ceiling and swimmer clearance.

```
Cross-section, metres     X relative to −88, 0 or 88     Z 114…152
 +1.18                           rail             rail
  0.00                            ┌────────────────┐
 −0.51                            └────────────────┘
 −1.80             ~~~~~~~~~~~~~~~   waterline   ~~~~~~~~~~~~~~~
 −2.93                              swimming feet
 −4.50                             riverbed centre
                                −4.2              4.2
```

Walk the decks in both directions. Swim across the river mouth parallel to the rail bridge at Z 126.5, return and climb out. Check rail, pier, camera, low-ceiling jump and shallow-bank contacts separately.

The automated route starts on dry pavement at (−95, 111), enters the river, swims 192 m east under the three spans, then returns west and walks out. At 60 simulation steps per second it retained the swimming pose and −2.93 m foot height on every transverse step. Walking 44 m out and back on each deck kept the traveler dry and at street height. Separate checks verify that a swimmer cannot jump through a deck or pass through a railway pier and that the camera has clearance above water and below the concrete. These are simulation checks. In the coordinator’s later 2560 × 1440 WebGPU captures under `references/roam-detail/`, the swimmer and the piers ahead are visible between the waterline and the deck at X 0 and 88. Browser frame timing requires a separate run.

### Memorial routes · study and plan · 28 December 2026

The `references/roam-polish/` shrine and cemetery captures show the same hard edge between road and empty ground. The shrine has a clear rhythm of gates, but its path is unmarked. The cemetery has identical marker heights and no flower offerings. The following image previews inform the street-level approach. Dates are unknown unless stated. Publisher credit does not establish the photographer.

| Author or publisher | Date | Viewpoint and use | Uncertainty |
| --- | --- | --- | --- |
| [Omatsuri Japan](https://omatsurijapan.com/blog/inarimatsuri/) | undated | Walking beneath the Kyoto gates. Lacquered black feet, upright inscriptions and a narrow paved path. | Use the rhythm and material contrast. The layout here is shorter and straight. |
| [GetYourGuide](https://www.getyourguide.jp/kyoto-l96826/kyoto-fushimi-inari-private-night-hiking-tour-t864093/) | undated | After dark, looking along a stone ascent framed by vermilion and deep shadow. | Keep the existing route level for walking. |
| [Yoshidah](https://yoshidah.exblog.jp/17550083/) | May 2012, image path | Kasuga-style lantern among shrubs. Broad eaves over the light chamber, tapered pedestal and layered stone foot. | Heights and window design estimated. |
| [Club World](https://www.club-world.jp/mu-kumano201510mu-tanba) | 2015 tour | Facing the worship hall. A heavy rope hangs between wooden uprights. | The location and photograph date are uncertain. |
| [Trip To Japan](https://www.triptojapan.com/places/yanaka-cemetery/X3U1hQQOQG6TS2RP3kdcVQ) | undated | Yanaka graves seen across the rows. Slender timber memorial tablets, stone markers and spring foliage break up the skyline. | The seasonal planting and offerings here are original. |

Plan the shrine at X −88 from Z 204 to 179 and cemetery at X −132 from Z −70 to −104. Keep at least 3 m clear along the centre. Use low stone paving with dark joints, weathered lanterns, seeded planting and granite plinths. Fit the low entrance lamps beside the gates, keeping Kyo and Yuri clear. Compare the existing shoulder-height cameras toward the central aisles. Test each walk out and back, check headroom and collisions, and count geometry in the existing batches.

### Memorial route checks

The two new paths sit 42 mm above grade. They use the existing paving material with granite edges, inset stones, rubble drains and scattered ochre leaves. At the gates, brass-framed dedications read 奉納. The worship hall has timber lattice windows and hanging paper folds. At the cemetery, the vertical panels read 先祖代々之墓, a conventional ancestral inscription. Wood tablets stand behind selected monuments, with pale or pink flowers at the front.

The path tests simulate a round trip down the centre and two more at offsets of ±1.4 m. Each shrine run covers 43.2 m and each cemetery run covers 64 m. All six runs passed at the intended walking height. Other tests check the two residents' spawn points, the station transfer, gate lantern clearance, rain cover, grave tablets and stone fittings. Separating the random angle from the optional drawing call kept the planted positions identical in collision-only and displayed builds. The post-change triangle totals above include these gardens. No extra district draw batches were needed.

## The Door Field, second study, 28 December 2026

The original distant camera showed 53 upright panels in the rain. The commuter viaduct dominated the horizon. I compared the low foreground and the perspective overhead in the [analysis by Prakhar Mishra](https://medium.com/%40prakharmishra2002/chainsaw-man-the-darkness-devil-and-the-fear-of-the-unknown-5b0c5ea44cd1) and [chapter commentary by む](https://note.com/fair_oxalis348/n/nb10d9085cd59). These show the same illustration, so they give no reliable reverse view. The distinctive cues are repeated rectangular recesses overhead, a grassy floor and a luminous transition at the horizon. [A shared color interpretation](https://x.com/Warhammer40kW/status/2033959852175745033) suggests steel blue with occasional warm highlights. [An independent landscape exercise on Behance](https://www.behance.net/gallery/208428919/3D-Stinger-Transitions) provides a separate low perspective on the flowers. All inspected 28 Dec, original publication dates and colorist unverified. Copies remain in the ignored study folder `references/detail/silentfield`.

Concept, looking back toward the coast. A suspended vaulted arcade follows the old rail alignment over a pocket of meadow. An open central seam casts light between two banks of inset panels. The arcade clears the highest standing door. The palette warms at sunset and cools to deep blue at night. Build a single instanced coffer, wind-bent flowers, local light and dry grass. Fade rain and the arcade at the edge of the clearing. Retain the interactive return at (88,175), the open run from (88,202) and the exit to the warehouse. Check the encounter approach at shoulder height, looking back toward the city, a full turn and both transfers. This illustration of a parallel district has its own architecture. No copied artwork or characters.

