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
