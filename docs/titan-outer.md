# Beyond the gate · 28 December 2026

[Realm 10, issue 66](https://github.com/JayDev-27/anime-world/issues/66) · See [the supplied map](realm-10.md) for Shiganshina. This additional free-roam journey imagines a peaceful shipping day with the wall gates intact and a packet service already crossing the strait. The campaign's overlap brings the Underground beneath Trost and shortens the voyage to Marley. The mainland port is an invented composite. These are design choices, with no implied canon date. The second bell heard below ground before the surface clock strikes can continue the existing Bellkeeper proposal. No changes to Annie’s earlier appearance, bonds, powers or ring inventory.

## Visual register

Viewed 28 December 2026. The names identify publishers or accounts. Individual artists and posting dates unknown unless stated. Private study copies in the ignored references/outer-10 directory, ordered by the keys below. No runtime imagery.

| Keys and sources | Viewpoint and evidence | Uncertainty |
| --- | --- | --- |
| trost7 [Pinterest, Trost District](https://www.pinterest.com/pin/trost-district-anime--713046553504612714/), trost4 [Zerochan 3383538](https://www.zerochan.net/3383538) | Aerial canal offset from the centre, repeated bridges, street-level timber braces and high gate recess | Reposts, the second district is uncertain |
| cave0 [The Otaku-Don, 21 July 2018](https://otakudonblog.wordpress.com/2018/07/21/attack-on-titan-ova-no-regrets-part-1-2-review/), cave1 [Quotev](https://www.quotev.com/story/8796810/Underground-World-Levi-Ackerman/2), cave7 [Norma Editorial](https://www.normaeditorial.com/ficha/manga/ataque-a-los-titanes/ataque-a-los-titanes-no-regrets-color/ataque-a-los-titanes-no-regrets-1-color) | Cavern panorama with ochre towers and tapering columns, awnings at street level and narrow masonry alleys | Mixed media, illumination and heights estimates |
| island0 [Zefirka](https://zefirka.club/3454-ataka-titanov-pejzazhi.html), island1 [IMDb, series began 2013](https://www.imdb.com/title/tt2560140/mediaviewer/rm1275343873) | Farm approach and view across sloped wildflower beds toward the wall | First location unconfirmed, used as a mill construction analogue |
| sea1 [Duniaku](https://duniaku.idntimes.com/anime-manga/anime-lain/fakta-pulau-paradis-attack-on-titan-1-00-b8vrp-4qvt38), sea4 [Pinterest](https://www.pinterest.com/pin/background--744360644677285362/) | Elevated grassy brink, reverse angle across a sandy cove to dark vertical strata | Coastline and tide invented |
| port2 [縄文人☆たがめ☆, episode 84](https://ameblo.jp/177wind/entry-12731057340.html), port8 [Anime Atelier](https://www.anime-atelier.com/attack-on-titan-last-attack-movie-final-chapters-specials-anime-differences-changes/) | Hillside overview and high oblique pier view. Parallel sheds, trussed loading cranes, deep water beside vessels | Harbour analogues from different locations |
| liberio5 [縄文人☆たがめ☆, episode 74](https://ameblo.jp/177wind/entry-12664883473.html), liberio6 [Everyeye, attributed to Studio Kusanagi](https://anime.everyeye.it/notizie/attack-on-titan-citta-liberio-fantastico-background-studio-kusanagi-630593.html), liberio0 [Spanish wiki contributors](https://shingeki-no-kyojin.fandom.com/es/wiki/Liberio) | High view beside a square campanile, city panorama and pavement view. Pale apartment cornices, enclosure and wide cobbles | District boundaries and street widths unmeasured |

## Proposed section and route before construction

Metres, negative Z north. Original concept section through the east stair looking west. The 50 m wall matches the owner’s existing scale.

    90  ┃ wall crest ┃                                 ┃ wall crest ┃
    40  ┗ north gate ┛━━━━━━ roof and shops ━━━━╱━━━━━━┗ south gate ┛
    30       hanging stone and light towers   ╱
    16                market street         ╱  180 treads
     4           ━━━━━━━━━━━━━━━━━━━━━━━━━╱
    -2                                                      sea

- Trost centred at (−220,−180), stone quays to the west, clay tiles over oak and lime, paired arched gates at Z −272 and −88. Check the street looking north, western stair and a downward view from the parapet. Separate pitch, threshold and bridge supports.
- Underground market along X −220, 36 m below grade. Descend north at X −188 from Z −136 to −208. Keep an opening through the street deck and lower ceiling clear of the camera. Compare the glow towers from the stair and from a shop interior.
- Paradis road south to a mill near (−240,88), then the cove and pier around (−120,216). Cut steep rock faces into the terrain away from the road. Check blade clearance, flower edges and the beach looking seaward.
- Ferry to the opposite pier near (140,216), cargo sheds inland, avenue north along X 260 into Liberio, centred near (260,−74). Check rigging from the deck and clock silhouette past the entrance. Use brick, iron, oxidised copper and dressed stone.
- Test both directions with the shared motion controller, stop and resident placement, headroom and landing contact. Browser review, repeated travel, save/reload and 1440p profiling belong to the integrated run.

## Inspection and tests · 28 December 2026

The trip has 23 named stops and 12 original returning residents. The southern gate opens straight through the arch. Follow the mill road to the pier and use the packet interaction to cross the strait. The ships are moored. The walkable route down to the Underground starts at (−188,−136), and the west stair to the crest starts at (−306,−167). Stand on the Survey Room ridge at Y 49.26 or the wall at Y 90. The archive, flour store, lamp shop, mill shop, two harbour offices, telegraph office and café have open doorways. Other roof rows form closed buildings.

The first movement probe caught a buttress and a lantern blocking access. The next found a bank too wide for the mantle animation and insufficient clearance below the bridge. The revised [motion checks](../test/titan-outer.test.js) run both directions on the 250-step wall ascent and 180-step lamp stair, through the gates, across all three bridges, along both roads, into the shops and onto both moored steamers. They check placement at all stops, links and residents, under-bridge swimming, both bank exits and flight landings. The seven tests and scoped ESLint passed locally.

The coordinator’s first browser sweep of all stops is in the ignored references/paradis-a folder. Chrome, WebGPU, Apple Metal 3, 1600 × 900. Short stationary samples after each travel gave per-stop medians of 16.6–16.7 ms, p95 of 16.7–16.8 ms and a peak interval of 16.8 ms. Observed JS heap ranged from 222.5 to 267.4 MB. No page errors in that pass. These numbers exclude transfer stalls and GPU memory. They do not establish 1440p performance. No Windows or phone run here.

Compared with the reference angles, Trost still has wider streets and fewer rooftops. The Underground silhouettes read clearly, but the stone overhead is flatter than the panoramic study. The first views exposed a resident in front of the mill, wildflowers inside its shop and a grove masking the sea. Changes moved the resident and camera, excluded the planting and opened a sandy approach to a broken reef. The hall variants now include a bakery hearth, café seating, mail parcels and a row of copper lamps. The service crossings and story timeline are invented. No campaign rewards, saves, music or previously supplied Shiganshina assets were changed.

The second Chrome pass (references/paradis-b, same size and backend) again covered 23 stops with zero reported page errors. All medians were 16.7 ms, p95 ranged from 16.7 to 16.8 ms and JS heap from 221.8 to 310.4 MB. The mill is unobstructed, the bakery floor clear and the coast opens to the sea. The clock face and descent sign now fit the camera. The horizon looks pale from the packet deck. A final 18 narrow houses along the cross streets and canal reduce gaps visible from Wall Rose. The three dry crossings and all other controller tests still pass after that change. Those last roof rows have not had another browser capture.
