# Two cities, two scales

Design review, 28 December 2026. Follow [#65](https://github.com/JayDev-27/anime-world/issues/65) for seeded Seoul, gate access and reversible dungeon travel. Follow [#43](https://github.com/JayDev-27/anime-world/issues/43) for the Tokyo stop and [#25](https://github.com/JayDev-27/anime-world/issues/25) for continuity. See [Seoul](realm-07.md), [Tokyo](realm-08.md), [underground route study](solo-depth.md) and [interior study](chainsaw-interiors.md).

## Observations

The first full route in Chrome is under `references/districts7-start` and `references/districts8-start`, with a second set at noon. Blue-gray bands and floating directory boards are shared by buildings that ought to read as different uses. At several Tokyo arrivals the camera can only see a section of the door. Both city approaches need human-scale surface breaks, atmospheric separation and recognizable rooflines.

Downloaded studies are for comparison only, in ignored `references/detail/`. The last column gives the local folder and still number. The date for each entry is the 28 December 2026 viewing date. Unknown original photography or publication dates are left unattributed. Links identify the poster or publisher. No stills are textures.

| Source | View and feature | Limits | Study |
| --- | --- | --- | --- |
| [Kumi / D_Kumii on X](https://twitter.com/D_Kumii/status/1578038335599087617) | Low corner of Public Safety. Broad wings taper away from vertical piers, recessed entry and an arch. | Background repost. Height estimated from windows. | tokyostudy/0 |
| [Kumi / D_Kumii](https://twitter.com/D_Kumii/status/1578038335599087617) | Pencil development of the same corner. Separate central piers and cheek walls, tall fanlight and clipped hedges. | Variants differ in trim. | tokyostudy/8 |
| [CGWORLD / MAPPA](https://cgworld.jp/article/202303-chainsawman4.html) | Rail approach. Overhead cabling, retaining walls, beige commuter cars, depth of alleys. | Shot specific. Track radius cannot be measured. | tokyostudy/6 |
| [Anime! Anime!](https://animeanime.jp/article/2025/10/14/93181.html) | Café exterior and street. Planted approach, dark boards above a pale door. | Contemporary visit. | tokyostudy/12 |
| [タムぅ on note](https://note.com/tamro/n/na130cbdb5e45) | Oblique café and public phone views. Arched multipane trim, textured ochre, compact boundary. | Location cues, shop depth unknown. | tokyostudy/14 |
| [本能ブログ](https://www.honknowblog.com/entry/2025/10/30/110739) | Telephone kiosk among shrubs. Red crown above silver frames, arcade rail and green handset. | Review still. | cinematokyo/14 |
| [nbhnbh02 on Bahamut](https://home.gamer.com.tw/artwork.php?sn=6286696) | Street-level pilgrimage. Gray square pavers and the narrow glass booth. | Rebuilt street furniture possible. | cinematokyo/17 |
| [Ponpokonwes](https://ponpokonwes.com/archives/89333806.html) | Flat seen across the street. Off-white slabs, darker handrail and service runs. | Exterior rhythm only. | cinematokyo/21 |
| [ぐんぐるブログ](https://www.gummaumaimono.info/entry/2022/05/26/230654) | From below the eaves. Tight overlap of lightboxes and warm paper lanterns. | Modern street. | tokyostudy/28 |
| [Hello! Tokyo Tours](https://hellotokyotours.com/blog/discover-the-charm-of-omodie-yokocho-food-tour-tokyo) | Reverse look down the restaurant alley. Awning depths and bottle crates. | Real alley, different period. | tokyostudy/32 |
| [missile_120130 on Naver](https://blog.naver.com/missile_120130/223389981134) | Gate seen across a cordon. Bright irregular central aperture, wide blue penumbra, low barriers. | Review, exposure uncertain. | seoulstr/2 |
| [IDN Times](https://www.idntimes.com/hype/entertainment/10-istilah-di-anime-solo-leveling-yang-wajib-kamu-tahu-artinya-00-sd4vv-2yhzbv) | Portal from a distance. Dark storm rim around a much brighter interior. | Projection and scale unclear. | seoulstr/3 |
| [FtWeezerd on X](https://x.com/SoloLevelingGuy/status/1877050903267623140) | Station street entrance looking into the stair. A modest sign, two raised sides and a rail. | Repost, exact exit unspecified. | seoulsets/11 |
| [Wello](https://www.welfarehello.com/community/hometownNews/25e35aab-90db-45bd-b3ff-1421235a5539) | Street and district approach near Hapjeong. Recesses, tiled edges and shop glazing. | Real district today. | seoulsets/29 |
| [Seoul Metropolitan Government](https://mediahub.seoul.go.kr/archives/2012146) | Near pavement view. Tactile route, Green Line identifiers and handrail proportions. | Municipal reference for detailing only. | seoulsets/31 |
| [JCDecaux Korea](https://www.jcdecaux.co.kr/en/gangnam-digital) | Gangnam at pedestrian level. Long steel shelter, plantings, separated bus lane and repeating advertising bays. | Current installations. | seoulstr/26 |
| [Mindtrip](https://mindtrip.ai/attraction/seoul-south-korea/gangnam-gu-office-station/at-bVIgXyRF) | View along station approach. Vertical shop signs, offset curbs and traffic furniture. | Photographer not identified. | seoulstr/30 |
| [KOMPAS](https://kompastour.com/kz/ukr/excurs/south_korea/golden_autumn_korea/) | Tower against a wooded ridge, thin shaft, dark observation ribbon and antenna. | Long-lens skyline. | seoulstr/20 |
| [Storyblocks](https://www.storyblocks.com/video/search/seoul-night) | Night skyline. Stronger lights below a separated beacon. | Multiple photographers, no exact scale. | seoulstr/24 |
| [Anime Corner](https://animecorner.me/solo-leveling-episode-3-review-game-start/) | Hospital sequence colour and material family. Pale, cold finish and deep blue shadows. | Hospital façade is a design inference. | seoulsets/16 |

## Build plan and missing-angle concepts

Scale is in metres. Each 44 m Tokyo cell has one ground-level opening 2.9 m wide, a ceiling at 4.5 m and an approach on its south (+Z) side. The following profiles and all unseen sides are original concept studies. They preserve the street grid, indoor navigation, both riverbanks and existing transfers.

```
                 west              centre               east
  z = -88   clinic / school       station              cinema
      -44   concrete flats        tall hotel
        0   café + phone          civic corner         lantern alley
      133                       railway + river
      177    shrine               freight hall         field
      233                    open coast / lighthouse
```

* From the south, articulate the public building at (0, 0) with angled returns, paired vertical cuts, a recessed radiating arch and bronze lights. From the rear, carry the heavier masonry, service shafts and restrained cornice through the block. Leave the northbound walk through the central doorway open.
* The café at (−44, 0) needs a warm stucco storefront, hand-painted trim, casework, planting and a silver phone box with a red cap. Above (−44, −44), divide the balconies into domestic spaces with individual shades, washing and AC compressors. Use repeatable construction pieces with low-cost distant detail. Separate the school clock, ward, railway and cinema silhouettes.
* In Seoul, look north from (0, 24) through the luminous cordon to the distant tower. Give (−22, −22) curved institutional glass and a fluted entrance, (22, −22) a white emergency wing, (−66, −66) a guild hall, (66, −66) a green-trimmed subway stair, (66, 22) an awning market and (−66, 66) a residential block. Use opaque service cores behind layered metal and glass. Make the city readable at noon as well as in the wet neon evening.
* Connect the stone galleries to a cartway at (−577, 60) and crystal seam at (−533, 22). Check the turns, both exits, new atmosphere in each pocket and the route back. Match structure and ground collisions to their visible footprints and preserve 2 m headroom.
* Recheck the arrival camera, three oblique sides, a close view and moving entries with Auto. Compare the same landmarks by day and at night. Check for clipping, lighting loss, floating props, repeat visits, water and border access. Measure frame timings on a 2560 × 1440 drawing buffer and label slow frames and untested hardware.

### Supplemental evening survey · 28 December 2026

* [Bus Nostalgia, 4 May 1990](https://journey1990.blog.fc2.com/blog-entry-66.html) shows the south exit at Haijima from the taxi queue. Slim green band, small white light box and narrow upper windows. A period comparison, different station.
* [鉄道 and bus archive, 絶対！乗り物中心主義](https://japanese-transport.seesaa.net/article/201811article_7.html) shows a private railway entrance in low light. Corrugated canopy silhouette, luminous interior behind the frame. Exact height unknown.
* [over 141, Musashinokan visit](https://ameblo.jp/childragon/entry-12273902172.html) shows the cinema frontage, three light-box posters, warm bulbs and dark horizontal canopy. Design cues only, poster content original.
* [Get Up And Go!](https://ameblo.jp/secondflight-0814/entry-11972803730.html) records the older Milano marquee from close below. The warm letter edge and packed listings support a lit blade sign. No exact reconstruction.
* The [night building still on Dailymotion](https://www.dailymotion.com/video/x8e53iq) is unverified. Only the vertical rhythm of the projecting hotel sign is used as an idea. The school yard, hospital roof, hotel side and tower equipment are concept designs.

### Additional Seoul street views · 28 December 2026

* [Kwangjang Market night study, Behance](https://www.behance.net/gallery/183356423/SEOUL-Kwangjang-Market-Night) and [Henry Port, Ameblo](https://ameblo.jp/henry-port/entry-12573766907.html) show separate market approaches. One is a light arched portal and the other a high brick entrance with lamps. The walk-in market at (66, 22) combines both types with contrasting food counters. It is an original district.
* [eToday](https://www.etoday.co.kr/news/view/1861073) and [K-Build News](https://k-buildnews.com/news/view/1065576006103415) show and discuss housing across the Han. Compare a broad slab with a curtain of balconies against newer stepped towers. Use the rhythm, not the number of towers.
* [FtWeezerd, second search](https://x.com/SoloLevelingGuy/status/1877050903267623140) confirms the same stair view as study 11 above, rather than another independent angle. Concept section for the additional entrance at (22, −96) descends to a platform beneath the road. Retain the separate 2호선 hall at (66, −66). No platform view is implied by this still.
* Rejected the high-cross building in sample 5, an unrelated comic, and samples 3 and 9 from a different story. The Association entrance is an original design based on civic materials, a curved glazed lobby, staggered columns, dark circular emblem and raised lateral stone beds. No assets from other games or shows are used.

### Repeat comparison · 28 December 2026

The initial 08 public entrances are in `references/urban8-public-a` and `urban8-public-noon`. The field under the camera was speckled blue. Compare `urban8-road-a` after the paving change. The following views were downloaded from a new search, checked as contact sheets and reopened individually.

* [Chosun, 17 April 2024](https://www.chosun.com/national/welfare-medical/2024/04/17/FEY3XLJ42ZFVFECQA4TCJF54GI/) against [NPR / LAist, looking straight into the emergency drop-off](https://laist.com/npr-news/south-korea-launches-legal-action-to-force-striking-doctors-back-to-work). Seoul National University Hospital is a physical reference for a wide cantilever with metal ribs and a curved band of light glazing. No claim that the fictional hospital is this building.
* [Think of Seoul, September 2019](https://thinkofseoul.blogspot.com/2019/09/how-to-go-to-lab-5gam-131label-from.html) shows the view out towards a Hapjeong crosswalk. Allow an open corner and tactile paving beside the stair.
* [Honknow Blog, 30 October 2025](https://www.honknowblog.com/entry/2025/10/30/110739) against [ACGNLA, from the sidewalk](https://www.acgnla.com/zx/dm/14894.html). The live kiosk has a metal top and the film study shows a red cap. Take the red cap and the live rail and hedge spacing.
* [Kumi, corner concept](https://twitter.com/D_Kumii/status/1578038335599087617) confirms the steep returns and a secondary light building set at the side. Compare the arch, compact lettering and proportions of the windows. [Ponpokonwes, across the balcony](https://ponpokonwes.com/archives/89333806.html) supports pale handrails, pale slabs and compact condensers high on the wall. This is a repeated source, not another view.

## Second walk, Hapjeong and Gangnam

Follow-up to [#65](https://github.com/JayDev-27/anime-world/issues/65), 28 December 2026. Full street and overhead passes in `references/urban7-revisit` showed a mottled rectangle of overlapping pavement at the station roof, a row of empty hanging rods above the platform and solid featureless end walls. The subway stopped at a train with no dungeon access. Daylight also highlighted the blank sides and identical retail ground floors of several towers.

All listed images were studied at thumbnail and enlarged scales on 28 December. Credits name the publisher if photographer or date is unknown. The contact sheets are in ignored `references/detail/hapjeongstudy` and `metrostudy`.

| Source | View and evidence | Uncertainty |
| --- | --- | --- |
| [LERK, 21 November 2018](https://commons.wikimedia.org/wiki/File%3ASeoul-metro-Hapjeong-station-entrance-2-20181121-084458.jpg), entrance 2, and [Wikitree, exit 4](https://www.wikitree.co.kr/articles/921969) | Head-on canopy ribs and wayfinding pylon. Cream wall tile, dark sign, Line 2 green and Line 6 ochre, exit number on the right. | These are different exits. Use the first for materials only. |
| [이경준, 31 August 2009](https://commons.wikimedia.org/wiki/File%3A%ED%95%A9%EC%A0%95%EC%97%AD_%EC%8A%B9%EA%B0%95%EC%9E%A5.jpg) and [LERK, 21 November 2018](https://commons.wikimedia.org/wiki/File%3ASeoul-metro-238-Hapjeong-station-platform-20181121-084030.jpg) | Along the two platforms. Full height glazed screen doors, strong ceiling strips, warning line, tactile path and a separate line identifier. | The game compresses both levels into one island. |
| [박준한, Railway Economy](https://www.redaily.co.kr/news/articleView.html?idxno=2524), concourse, and [Asan Best exit guide](https://asanbestent.com/info) | Green column casings, line bands, suspended yellow and black guides above the landings. | These are interchange details, not exact positions for a smaller plan. |
| [FtWeezerd, entrance still](https://x.com/SoloLevelingGuy/status/1877050903267623140) and [Alpha Coders, stair view](https://wall.alphacoders.com/big.php?i=1347905) | The street cut reads as a simple high contrast threshold. Cool practical strips lead down into a dim, tiled side passage with exposed conduits. | Unofficial captures. Use the lighting relationship only. |
| [Thrillophilia, Gangnam](https://www.thrillophilia.com/destinations/seoul/places-to-visit) and [Wikimedia Commons, Gangnam bus stop](https://commons.wikimedia.org/wiki/File%3AGangnam_Station_Bus_Stop.jpg) | Wide street-level views. Window bays continue around most tower corners. Canopies, trees, bus shelters and freestanding lights break the line at walking height. | Buildings and seasons vary. |

### Original route plan

The city uses a 44 m street pitch. Stay within the existing 4 m stair opening at (22, −96). Keep the platform at −5.4 m. Set the top of the ceiling slab below the road, anchor signs, articulate tile seams and crowns, add light spill, glazing, utility cabinets, route symbols and a continuous tactile route. Split the east wall at (38, −114). A pair of low flights descends east behind the route sign, turns from white enamel to dark brick and reaches an abandoned underground hall at height −8.6 m. The original chamber runs from x 54 to 82 and z −128 to −100, with a fractured track bed, a luminous seal, an accessible side recess and a return along the same path. Separate overhead street collisions and water from the lower level. Preserve atlas stops and all portal pairs.

Test the route in both directions under the city without using flight or the map. Raycast the roof, walls, props and bearings. Check the daylight street from above, the platform edge at standing height, the corridor from both directions, the side recess and the sweep back to the street. Check the same stops at night. On the skyline, preserve each footprint and height, articulate the glazing around corners and keep pedestrian paths clear.

## Window and shoulder pass

A second review of the Seoul street revealed gray panels that read as closed shops and full-height blank side piers on otherwise glazed towers. The hospital's existing six stations had little distinction from the desks in other buildings. The platform door into the signal room was aligned with a structural pillar.

Reviewed twice on 28 December 2026 in `references/detail/sidewalks`. Credits are to the publisher when the photographer or publication day was unavailable.

| View | Observation and limit |
| --- | --- |
| [Coffee Bean Korea, front elevation](https://www.coffeebeankorea.com/store/store_mobile_popup.asp?StoreNo=277) and [Trend Traveller, 26 June 2018, street corner](https://trend-traveller.com/2018/06/26/retail-notes-from-seoul-a-new-era-of-beauty-retail-boots-chicor-lalavla-olive-young/) | Continuous windows, structural uprights, window graphics and a deeper shop jamb. Use varied generic businesses, without store trademarks. |
| [Kyunghyang Shinmun, 5 October 2023, Gangnam crossing](https://www.khan.co.kr/article/202310051500001) and [sylphy97delightful, pedestrian refuge](https://ameblo.jp/sylphy97delightful/entry-12908622408.html) | Contrasting rounded and square towers, deep street trees, outward lamp arms, tactile paving and a shade canopy. True lens and lane widths unknown. |
| [Arum Journal, 23 January 2024, side of a ward](https://arumjournal.com/2024/01/23/solo-leveling-episode-3-review-from-loser-to-player/) and [The Cinemaholic, inside a room](https://thecinemaholic.com/solo-leveling-episode-3-recap/) | Off-white plastic railings, warm inserts, a low table, padded bedding and side lighting. Establish an original six-bed ward within the existing footprint. |

Plan the ward around (22, −22), each bed inside 5 × 3 m, all amenities behind the walking line. Keep a 4 m clear middle aisle at each landmark entrance. The ticket and platform deck meets the original street at (22, −96). Move a vault column to x 69.08, leaving the signal door at x 71.6 open. Match the 24 divisions in the lock to the World Clock. In the city, keep existing block footprints, crosswalks and route coordinates. Check signs from two approaches, side elevations from the air, shop windows at pedestrian height, the ward, and a repeat after setting the clock to night.


## Blue Gate side streets

The first street-level capture in `references/city-baseline` showed two flat runs of blue metal over most of the lower half of the screen. The side view showed no depth behind the letters. The following street studies were viewed again at window scale on 28 December 2026. Publication dates are unknown unless noted, with publishers credited where no photographer is identified. Local comparison frames are in `references/detail/booklane`. These are real city references. Neither shop is claimed as a story location.

| Study | View and use | Limits |
| --- | --- | --- |
| [Wonder Korea](https://www.wonderkorea.kr/en-us/articles/213), 1, and [Seoul Metropolitan Government](https://mediahub.seoul.go.kr/archives/2003132), 2 | Street-facing bookshops in low and high light. Wood shelving behind a small bright window, contrasting wall returns, setback door and deep lintel. | Different shop widths. Infer the stock room from the existing building footprints. |
| [Korea travel blog, waimanalobeach](https://ameblo.jp/waimanalobeach/entry-12863950232.html), 5, and [Sangdo store page on Daangn](https://www.daangn.com/kr/local-profile/cu-%EC%83%81%EB%8F%84%ED%8F%AC%EC%8A%A4%EC%BD%94%EC%A0%90-f4aj8std6mh5/), 7 | Oblique and front views. Long light panels, closely spaced cooler doors and colorful shelves visible through the front. | Ignore branding. The number of aisles is a design choice. |
| [Xiefuzi travel blog](https://vakantio.de/en/blog/xiefuzi-reise-blog/gangnam-style), 10, and [KoreaToDo](https://www.koreatodo.com/sinsadong-garosu-gil), 11 | Along and across a tree-lined street. High forks, repeated opening in paving at the curb, mixed narrow and spreading crowns. | Seasonal color and branch heights vary. |

Retain the tower roof boxes and seeded heights at (±22, 22). Open the west street elevation at x ≈ −9.26 into a bookshop, and the east one at x ≈ 8.45 into a corner market. Both run 8.6 m into the building behind a 2.5 m clear door at z = 22. Keep the existing counters and landmarks elsewhere. Add layered windows and shelves behind the sealed side elevations. Build the same front, side, rear and soffit boundaries for movement and for the rendered shell. Keep shelving either side of a clear middle aisle. Use the same seeded layout for curb scenery, avoiding vehicle doors, the rail station, portal cordons and every landmark approach. Capture through each doorway, from the counter looking out, from across the road and after sunset. Check walking and sprinting, the wall, glass, ceiling and roof on both sides.


## Daylight and return trips, 29 December 2026

The view down the middle of Blue Gate now shows two open shop fronts. The west entrance leads between bookcases, the east entrance to the market and its refrigerated shelves. The taxi was moved away from the walking line. The first sign pass repeated across the facade. The next comparison from the opposite side of the road showed one centered title on each shop and a visible opening at z = 22. Check the day and night sets under the ignored `references/seoul-shop-b` and `references/seoul-shop-dark`. The six ward beds, stools, two shop entrances, side walls, glass and ceiling have geometry and traversal checks in `test/solo-avenues.test.js`.

The subway roof hides the street from the main camera in the covered section. Shadow casters stay available. Turning back through the open stair still reveals the skyline. On matching views, triangle counts fell from 164,703 to 82,571 looking east, 150,639 to 76,661 at the rune and 193,627 to 76,589 at the booth. See the `seoul-underpass-c` and `seoul-visibility` captures and `test/solo-platform.test.js`.

### Moving camera check

Chrome for Testing 160.0.8195.19 on an Apple M2 with 16 GB, WebGPU Metal 3, Auto, 2560 × 1440 drawing buffer at scale 1. After a 120-frame warmup, two laps used held movement keys. Only the initial viewpoint was placed by the test. The table shows the range of per-leg animation-frame intervals and the last reported JS heap. Travel loading and screenshots are outside the timed segments.

| Path | Legs | Frames | Median ms | p95 ms | Worst ms | Over 20 ms | Final JS heap MB |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| Blue Gate to mart, across to bookstore and back | 6 | 1,513 | 16.7 | 16.7–16.8 | 16.8 | 0 | 234 |
| Hapjeong stairs, Platform Zero, signal room and back | 12 | 4,165 | 16.7 | 16.7–16.8 | 16.8 | 0 | 216 |
| Chainsaw Man festival approach and return | 4 | 790 | 16.7 | 16.7–16.8 | 16.8 | 0 | 257 |
| Tokyo Ghoul Lantern Alley and return | 4 | 582 | 16.7 | 16.7 | 16.8 | 0 | 228 |
| Bleach south road and return | 4 | 6,199 | 16.7 | 16.7–16.8 | 50.0 | 17 | 379 |

Every leg reached its target with no browser errors. An earlier measurement stopped during the second subway lap. The table uses the complete repeat. The Bleach outliers and the earlier [south road runs](bleach-south-road.md) show why a 60 Hz median alone is insufficient. Other hardware and total GPU memory were untested.

To repeat on a running development server, set `ORIGIN` to the local URL and run `REALMS=shops,solo-leveling,chainsaw-man,tokyo-ghoul,bleach LAPS=2 WIDTH=2560 SHOTS=references/city-bench-complete node scripts/verify-city-routes.mjs`. The report and start, turn and return frames stay in the capture folder. See [Tempest](tempest-entry.md) for the separate water route.
