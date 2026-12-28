# Realm 07 · Seoul and the broken gates

[Issue 65](https://github.com/JayDev-27/anime-world/issues/65) predates the revised roster and calls this realm 09. The current roadmap assigns 07. The empty map directory has no geometry to preserve. This preview uses the existing traveler, leaves journal data alone, and stages an original moment after simultaneous breaches. A blue gate shows a hidden second threshold and several other breaches coexist. Proposed campaign reward is one ring of passage keyed to realm 07, pending journal integration with #25–27. Free exploration cannot award a ring or change bonds.

## Visual study · 27 December 2026

Image publication dates and photographers were not identified in the search gallery. Dates below refer to review. Runtime material and geometry will be procedural.

| View and publisher | Evidence and limits |
| --- | --- |
| [DVDPrime, Gangnam crossing](https://dvdprime.com/g2/bbs/board.php?bo_table=comm&wr_id=15944222), 27 December | Elevated evening view. Contrast of amber roads and blue offices, broad crosswalks, luminous tenant signs, narrow street walls. Exact traffic patterns unknown. |
| [Rescene Studio, Gates](https://rescenestudio.com/blogs/news/solo-leveling-ranks-gates-explained), 27 December | Distant suspended glow above a broad urban approach. Color and scale cue only. |
| [IDN Times, second dungeon](https://www.idntimes.com/hype/entertainment/kenapa-sung-jin-woo-harus-kembali-ke-double-dungeon-solo-leveling-01-p9lb7-yxywps), 27 December | Temple study. Monumental carved stone, red fissures and blue shadow. No complete floor plan. |
| [Comic Natalie, episode 13](https://natalie.mu/comic/gallery/news/606175/2498316), 27 December | Wooded snowfield. Light scattering through trunks, blue snow shadows and red entrance contrast. Forest route invented. |
| [Smart Travel Korea, Jeju](https://smart-travelkorea.com/seoul-and-jeju-tour-package), 27 December | Coastal view. Green on dark volcanic ledges over turquoise water. The underground hive is conjectural. |
| [Demon castle concept reference, Pinterest repost](https://www.pinterest.com/pin/scenery--255157135128514922/), 27 December | Unverified creator. Fire-lit towers and a high central silhouette, no direct layout evidence. |

## Concept study · missing angles and scale plan

One unit is one metre. North points up. Each branch puts its return gate south of arrival. The unseen rear façades, subway, association desks, hospital bays, shops and dungeon exits are original designs. The city is about 400 metres across. The four satellite locations are separated by navigable water.

~~~text
                     Citadel 0,-600
                           |
Dungeon -600,0  ←  Seoul 0,0  → Snowfield 600,0
                           |
                      Jeju 0,600
~~~

Keep a pedestrian axis through each district. Position municipal blocks at 44 m centres. The gate plaza lies between the association and the hospital. The street leads south over the river. Small signs, canopy frames and launch markers support close views. Glazed façades use procedural occupancy over rough stone and steel. The blue gate opens into a seeded series of pillared halls with a second sanctuary. Seed 70065 fixes the route, pillars, ruins, crystals and exit on reload. Preserve a clear path through the centre of each room. Solid architecture and props enter a spatial lookup. Water depth follows interpolated shore vertices. Check the street, each gate in both directions, the bridge, shoreline, indoor sightlines and the skyline in the browser at 1440p.

## Free-roam review

The 23 destinations include four separate arrivals back in Seoul. Six city ground floors have open approaches. The upper windows depict offices, with no upper-floor access. The linked sanctuaries use distinct palettes, moving particles and gates. A procedural seabed connects the regions. The field atlas and breach routes provide alternatives to swimming.

Chrome at 960 × 540 captured all 23 stops in `references/07/host-*.jpg`. The plaza framed the gate against the observation tower, the temple and fire arches retained a clear central path, and the snowfield and Jeju landing zone had distinct silhouettes. The Chrome run recorded all eight expected link destinations using F. It also exposed a missing Math.hypot binding during tile creation. The binding is fixed. The integrated 2560 × 1440 run repeated the eight crossings. After inspecting the camp, added tent numbers, reinforced storage cases, a light line and floodlights beside the pad. See the [shared review](realm-preview-routes.md).

Run `node --test test/solo-leveling.test.js` for the approach paths, arrival clearances, river crossing and shoreline checks. All three checks passed along with scoped ESLint. The campaign ring, durable dungeon progress and character-specific quests remain outside this exploration preview.

## Second pass · 28 December 2026

The street, temple and nest captures in `references/roam-full/solo-*.jpg` show blank approach paving and the same doorway on six very different destinations. The hospital and association sit so close to the corner light poles that the poles meet their façades. The configured wall heights also disagree with both the lobbies and towers.

| Image source reviewed 28 December | Viewpoint, cues and uncertainty |
| --- | --- |
| [cognos57, Gangnam Station after dark](https://cognos57.tistory.com/15978330) | Pavement height across a broad crossing. Layered signs, warm shop spill and cool window light. Exact location and publication date unconfirmed. |
| [Newsis, 27 May 2026, Manjanggul](https://mobile.newsis.com/view/NISX20260527_0003645559) | Along a visitor path. Dark irregular volcanic strata catch low amber light. The raid cave is an original extrapolation. Photographer unconfirmed. |
| [Viky Nursyafira, Duniaku, arc overview](https://duniaku.idntimes.com/anime-manga/anime-lain/viky-nursyafira/daftar-semua-arc-solo-leveling) | Elevated blue temple view. Concentric stone rings and deep azure shadows. Exact dimensions, artist and publication date unconfirmed. |

### Build plan and concept section

At x = −22 m, approach the association from z = 5 m. Cross the canopy at z = −5.3 m and the 4 m opening at z = −8 m. Allow for suspended strips under the 5 m ceiling. Track overhead slabs separately from props so the camera can follow the traveler through the doorway. Keep the path between x = ±2 m local clear. Add tactile sidewalk bands, recessed entry mats, backed signs and individual entrance features. Use the existing batched material and grain to vary paving blocks, road edges and light pools. At x = −600 m keep stone rings flush, and at x = 0 m add basalt strata around the Jeju opening at z = 616 m. Test ground routes in both directions, side walls and overhead clearance at flight height, then compare the original street, temple, nest and hive views in the integrated browser run. All unseen sections are design proposals.

### Second-pass verification

The six city entrances now carry individual markings, awning lights and threshold mats. A light pole on the Jeju approach would have intersected the rotating gate, so that corner stays open. The three thrones have individual step and seat colliders. The temples gained graduated blue floor light, brass inlays and a radial floor mosaic. The Jeju chambers use dark volcanic shelves, amber fissures and segmented shields around the eggs. Geometry goes into the existing street batches. Distant gates stop updating beyond the fog cutoff.

All seven Solo Leveling tests and scoped ESLint passed on 28 December. Tests exercised 23 destinations, eight link ends, the shore, bridge decks, walking into and back out of six buildings, climbing three thrones and checking all lamp footprints. Upward raycasts matched the camera limits at 11 room centres and six canopy centres. The collision approximation uses rectangular sections for sloped braces and cave ledges. This pass checked generated geometry and player movement in Node. Browser captures and frame times in the earlier section predate these changes.

### Gangnam vehicle close-up · 28 December 2026

`references/roam-polish/solo-gate.jpg` frames a van’s front and a taxi’s rear at eye height. Straight vertical glass and a flat body made these two very different vehicles look alike. The following references guide original meshes. Their exact dimensions and liveries are not being reproduced.

| Publisher, reviewed 28 December | Angle and observations |
| --- | --- |
| [Autofork via Daum](https://v.daum.net/v/ZxvLSs3Ixl?f=p) | Front three-quarter, Korean emergency van. Tall white cab, yellow belt, split lower intake, paired emergency beacons and an inclined windscreen. Photographer and publication date unconfirmed. |
| [Wikimedia Commons, 2012 LPi taxi](https://commons.wikimedia.org/wiki/File%3A2012_Hyundai_Sonata_%28YF%29_LPi_Taxi_Rear.JPG) | Rear three-quarter. Sloped rear glass, short trunk, red corner lights, yellow plate and a roof lamp. 2012 is a model year. Photographer and publication date unconfirmed. |
| [Konest, Gimpo travel guide](https://www.konest.com/contents/airbus_kimpo.html) | Curbside front and flank. Orange body, thin swept lamps, glazed pillars, door line and metallic wheels. Photographer and publication date unconfirmed. |

Keep the van at (−4.34,17) m facing +z and the taxi at (4.45,19) m facing −z. Fit both inside their existing 2.12 m width with lengths 5.64 and 4.47 m. Build bevelled cross-sections in the existing material batch, test the four tyre contacts, light heights and footprint, then repeat the gate view. Side trim and unseen rear details are design studies.

The eighth scoped test found all four tyre contacts on the ground and all body geometry within the existing colliders for all 31 vehicles. Each van uses 2,184 indexed vertices and 1,128 triangles, previously 2,848 and 1,040. Each taxi uses 2,036 vertices and 1,054 triangles, previously 2,708 and 970. The wheels share corners within each face. Taxi lamps reuse one sign atlas tile. All eight tests and scoped ESLint passed. The 1440p log in `references/roam-polish.log` predates the vehicle change.

### Red Gate and Jeju silhouette study · 28 December 2026

The 1440p captures `solo-red-gate.jpg` and `solo-frost.jpg` under `references/roam-polish/` show repeated conical bands on the trees and an empty expanse of snow below the crystals. `solo-hive.jpg` and `solo-throne.jpg` show the same rectangular light strips, columns and processional path around different props.

| Source reviewed 28 December | Observed view and limits |
| --- | --- |
| [Comic Natalie, episode 13 still](https://natalie.mu/comic/gallery/news/606175/2498316) | Snow and dark conifers behind figures. Use clustered silhouettes and blue-white haze. Exact branch structure and original artist unknown. |
| [Getty Images, snowy branch search gallery](https://www.gettyimages.com/photos/snow-covered-spruce-branch) | Close view of drooping, powder-heavy evergreen boughs with gaps below. Individual photographer and date unconfirmed. |
| [GGWP, Jeju raid](https://ggwp.id/media/geek/anime-manga/jeju-island-raid) | Silhouette study of sharp insect limbs against red haze. The gallery did not establish an interior plan or identify an environment artist. |
| [Sina Technology, 2 April 2022](https://finance.sina.com.cn/tech/2022-04-02/doc-imcwiwss9530565.shtml) | Walter Tschinkel with an exposed nest cast. Interconnected broad pockets and tiered, uneven outlines. Photographer unconfirmed. |

Keep the route at x = 600 m from z = 94 to −86 m. Vary bough length and settling angle with each tree, split shadow and snow faces, and add broken tracks on a wind-scoured path. Keep all snow detail below the step limit. On Jeju, build a conjectural ribbed chamber around the 52 m long queen’s room centred at (0,525). Use layered dark cuticle, amber veins and a sealed brood chamber on the far wall near z = 500 m. Preserve headroom on the central axis and carry the collision bounds into the rib supports. Compare the same four views and retest traversal in both directions.

The winter route now has staggered snow-bearing boughs, split heel and toe marks, wind drifts and icicles. The Jeju rooms now have swept chitin ribs with branching spurs, asymmetric clutches, floor veins and a sealed brood recess. Local geometry projections showed the crown silhouette, visible dark bough undersides, an open aisle between the clutches and a centred orange recess. These projections omit lighting, postprocessing and the player.

All ten focused tests and scoped ESLint passed on 28 December. The new movement tests walked 180 m through the frost route and 122 m through the caves and back, and checked all ten rib crowns. Static prop batches measured 75,152 triangles in the snowfield and 31,068 on Jeju. These counts exclude terrain, gate effects, shared actors and signs. The prior browser timing covers the old tree and hive geometry. Overhead rib collisions use small box sections, and soft branches do not stop movement.

## Han River clearances · 28 December 2026

[lee7295's Oksu river panorama on Tistory](https://lee7295.tistory.com/571), publication date unverified, shows the warm-colored side of the girder above paired vertical supports. The [KB Land walk across Dongho Bridge](https://kbland.kr/se/otd/879010), photographer and publication date unconfirmed, shows rail posts, horizontal rails and lights alongside the pavement. Neither view gives navigable clearances. The three short crossings are original compressed layouts.

At X −88, 0 and 88, raise the deck from Y 0 at Z 94 and 126 to Y 1.44 between Z 104 and 116. Leave 1.60 m between the water at −0.68 and the soffit at +0.92. Keep the posts, girders and cap rails in contact at both changes of slope. Verify upper road motion in both directions, lower swims along Z 110, head and lens clearance at water level, and collisions with the piers. Keep the road paint clear around the gate arrival.
