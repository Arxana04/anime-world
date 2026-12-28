# Four border roads · Black Clover

[Issue 64](https://github.com/JayDev-27/anime-world/issues/64) uses the historical numbering. The current roster assigns 04 to Clover. The existing capital, Kikka, Hage, Kiten and Raque remain on the main map. This is an optional survey trip before open fighting, when the passes are still safe. It changes no ring, bond or quest state. The anomaly and reward remain campaign work.

## Visual evidence

Inspected 28 December 2026. Private copies and contact sheets in ignored references/outer-04. Publication dates and uploaders unknown unless given. Chapter numbers identify Yūki Tabata's art, not a date for any repost. All images are for planning only.

* Heart, from the river. The [Studio Pierrot wide shot via Deltia's Gaming](https://static.deltiasgaming.com/2025/02/1-29-1920x1080-1.jpg) (H0, February 2025 asset path) layers dark framing trees, blue mist, waterfalls and bright uplands. [Tabata, chapter 228](https://loinew.com/images/Black%20Clover/Xu820DFJA5dCoOdBmsDH3oMbshVs1z1765979871.jpg) (f0) shows the frontal approach between columns and a large open interior. No measured water level.
* Spade. [Tabata, chapter 216](https://hot.planeptune.us/manga/Black-Clover/0216-006.png) (a0) gives the snowy basin, wooded ridges and tiered skyline. [Chapter 274](https://cdn.theblackclovermanga.com/Black-Clover/Chapter-274/08.jpg) (a2) shows timber frames from above and a low frontal view of flared battlements. [Tall interior](https://static.wikia.nocookie.net/blackclover/images/f/f6/Nacht_vs_Lilith_and_Nahamah.png/revision/latest?cb=20210704140124) (a8, wiki revision July 2021) suggests an upper window arcade. Monochrome leaves colours open.
* Diamond. The [shawnfrostmax colour study](https://www.deviantart.com/shawnfrostmax/art/The-Diamond-Kingdom-Black-Clover-810272977) (b1) looks down past cliff dwellings to compact pale roofs. Its ochres are an interpretation. [Tabata, chapter 227](https://cdn.theblackclovermanga.com/Black-Clover/Chapter-227/13.jpg) (k6) shows a ground-level view of a broken rocky frontier and distant folded mountains. This does not identify a palace or confirm its position.
* Witches' Forest. [Tabata via the wiki](https://static.wikia.nocookie.net/blackclover/images/2/28/Witches_Forest_inside.png/revision/latest?cb=20170718205916) (d0, July 2017 revision) shows a high winding street with roofs tucked among limbs. [Another panel sequence](https://i.pinimg.com/736x/78/34/bd/7834bd60c5d9a87f03f154249312b8d9.jpg) (d1, unverified repost) adds a ground view of a tall gate and a closer look at branching paths. [Black Clover EN](https://x.com/BlackClover_EN/status/1295563571087044613) (W0) shows a deep green understory. Elevations and the interior of the tree are conjecture.

## Original layout and missing-angle studies

One unit per metre. North points toward negative z. Compress distances to keep a continuous running loop. Place the western forest between the waters and the snow country. The mountain pass east of it leads down into a dry ravine. These relationships serve traversal, not geographic accuracy.

    x                -176                         +176
    z -176      Witches +22  --- pass ---      Spade +62
                       |                            |
         through the water hall             through the assay hall
                       |                            |
    z +176        Heart +2    --- vale ---     Diamond +20
                       |
    z +280        portal

Concept sections for unseen backs and interiors, looking north from each junction. Each hall sits 36 m north of its junction, with a second exit to the north. Keep 5 m clear between door jambs. Give interior floors a separate support plane, overheads a solid underside, and exterior towers radial collision. Use the same lattice for footfall and terrain. Keep both cross streets open.

    Heart    falling water  | column | basin aisle | column | falling water
    Spade    keep + finial  | high glass / ribs / high glass | watch tower
    Diamond  ore stockyard  | brass drive / sample benches | quarry face
    Forest   high cottages  | forked roots / book hall | branch walk

Use stone courses and slate over plaster, bronze bands, glazing and cloth. Use local mist, a snow belt with pale roofs, sunlit ochre cuts and shade beneath the tree crowns. Reuse the shared light cycle and characters. Inspect south approach, courtyard, room, roof silhouette and reverse travel. Test simulated runs both ways, stop and resident clearance, heights at the falls and collision beneath roofs. Browser views, reload, GPU timing and memory belong to the integrating review.

## Build and review · 28 December 2026

Open `?realm=black-clover&journey=outer&stop=heart`. The 18 destinations include four main roads, four through halls, five enterable workshops (the paired apothecaries share a street stop), two viewpoints at the pass and cut, and additional courtyard, hoist and waterfall views. Sixteen residents use the shared encounter system. The bridge at z 240 has two navigable spans. The forest street has two 48-tread stairs rising 9.6 m to a deck with a walkable underpass. A 352 m crossing separates each pair of neighbouring junctions. The highest northern peak exceeds 180 m.

[Motion checks](../test/clover-outer.test.js) run around the full loop in both directions, through each hall and workshop, up and down both stairs, under the bridge and back to shore using Jump. They also test two rounds of stop, resident and link placement. The first run found a road obstruction at x 124, z 176. The west opening in the quarry now clears it. All five tests pass. The base Clover and shared journey tests also pass.

The integrating Chrome captures in ignored `references/clover-a` and `references/clover-b` covered all 18 stops twice. The first West Falls shot saw nearly all foliage. The revised stop at (−225, 171) frames the fall from lip to pool. The second pass also shows side windows and plank lines along Branch Street, individual ceramic and herb displays, a clear floor in the archive, rock buttresses around both pass openings and loaded rail carts flanking the mineral exchange. The Spade gate frames the court towers between standards on both runs.

The second run reported no page errors at 1600 × 900 on WebGPU, adapter string `apple metal-3`. Its short stationary samples in `references/clover-b/samples.json` had a 16.7 ms median at every stop, p95 16.7–16.8 ms and maximum 16.8 ms. Reported JavaScript heap ranged from 214 to 291 MB, ending at 246 MB. Peak scene counts were 145 draws at Branch Street and 655,678 triangles at Heart. This sample excludes loading, long traversals, GPU memory and 1440p motion. Phone hardware, Windows and long-run memory have no separate sign-off here.

Concentrated detail belongs to the traveled streets. Secondary homes, towers and industrial hoists are exterior scenery. The boat at anchor is decorative, as are the ore carts. The workshops share a shell and some furniture. The high forest bridge is straighter than the serpentine paths in the drawings. The river temples and cliff walls are more widely spaced than the reference compositions. The main tree canopy, distant ridge surfaces and shadows remain dependent on shared detail settings.
