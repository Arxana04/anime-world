# Tokyo Ghoul • after the rain

Realm 11 extends the ten existing map slots. The owner's location list calls the setting 10. Existing realm IDs and campaign saves stay in place. [Milestone #25](https://github.com/JayDev-27/anime-world/issues/25) calls for distinct ring rewards in the campaign. This exploration route grants no rings or powers.

## Visual study

Reviewed 28 December 2026. Source dates below are publication dates where available. The images inform the original street and room layouts. All runtime geometry, surface treatments and signs are procedural.

| Source and date | View, evidence and limits |
| --- | --- |
| [Anime Madness discussion on Goodreads](https://www.goodreads.com/topic/show/2036744-anteiku), undated | Anteiku at street level. Trees flank a two-storey red brick frontage with pale stone trim, recessed shop windows, a tiled pitch, chimneys and a dormer. The rear is hidden. |
| [Dove on IMDb](https://www.imdb.com/title/tt3875484/), episode from 2014 | Tight counter-level view. Warm wood and close seating inform the room. Its depth and furniture spacing are estimates. |
| [MvpLau on ZCOOL](https://www.zcool.com.cn/work/ZNTA5NzQ3MjQ%3D.html?lng=zh), undated | Fan illustration of the :re frontage. Narrow framing, quiet signage over double doors, greenery and tall glass against a cooler adjoining façade. It gives no floor plan. |
| [Anime Madness discussion on Goodreads](https://www.goodreads.com/topic/show/2036734-ccg-headquarters), undated | Low-angle CCG exterior. Long pale window grid above deeply shadowed piers, dark central mark. The interior here is an invented public records lobby. |
| [Animecomzone](https://animecomzone.blogspot.com/2015/01/anggota-aogiri-tree.html), January 2015 | Aogiri group silhouetted against angular industrial edges. The hideout location and structure are unclear. |
| [Moe Sucks](https://moesucks.com/2015/01/16/tokyo-ghoul-root-a-ep-2-tokyo-charts-and-meetings/), 16 January 2015 | Elevated view of a block-scale study. Useful for contrasting ranks of city buildings with the ruin, uncertain scale. |
| [Tokyo Ghoul Wiki contributors](https://es.tokyoghoul.wikia.com/wiki/Cochlea), undated | Aerial monochrome prison view. Segmented circular footprint and radial divisions suggest a drum of galleries. The central visitor route is original. |
| [Anime Bankoku Jouhoukan archive](https://aniban.ldblog.jp/archives/43344917.html), undated | Teal passage and suspended rectangular lights above railings. Exact location unconfirmed. |
| [Steam Community workshop](https://steamcommunity.com/sharedfiles/filedetails/?id=3127754263), undated | Dusk skyline fan study. Color and contrast only. |
| [Shai Pal on Unsplash](https://unsplash.com/photos/people-crossing-tokyo-crosswalk-Iu4aaGvNrgs), 22 October 2019 | Street-level Shinjuku intersection. Broken reflections of red signs and shop lights across wet white stripes. A real street lighting reference. |
| [Project Design](https://www.projectdesign.jp/articles/news/cfc3640a-dd45-4e69-b1e9-d8720bb204d2), November 2024 | Ground-level view across a flood control reservoir. Tall rows of concrete piers inform the invented 24th Ward descent. |

## Original layout study and build plan

Each column and row below spans 44 metres. North is negative Z. This compact route joins separate locations and periods for play. The two cafés can be visited in one session.

```
                X    -88    -44       0      44      88
 Z   -132             ·      ·        ·       ·       ·
      -88           drum     ·        ·  |    ·     ruin
      -44             ·      ·        ·  |    ·       ·
        0             ·      ·   Anteiku |    ·     CCG
       44             ·      ·        ·  |    ·       ·
       88            :re     ·        ·       ·       ·
```

Enter Anteiku looking north from (0, 21). The wood counter faces a clear central aisle framed by brass pendants, cup shelves, café stools and booths. At (−88, 88) the second shop uses lighter timber, stone and a cool plant palette. The CCG public concourse sits below the elevated office slab at (88, 0). At (88, −88), a stripped concrete frame exposes the 11th Ward freight yard. Across town at (−88, −88), the approach passes through a break in the prison drum. Independent levels below the north avenue at X 22 connect back to the street and prison via marked lifts. The shore slopes to open water beyond the last buildings.

Use seeded districts, one sign atlas and static batches. Vary the roughness of wet asphalt and split lamp streaks with fine ripples. Keep overhead and side collision in the same coordinates as the geometry. Test the central aisles, prison entry, both ends of the lower passage, blocked walls and coastal swimming with the shared movement controller. Compare the opening shot, counter view, prison skyline, yard and moving flood hall views under the same night lighting. Frame time and resident motion still need browser validation at native 2560 × 1440.

## Second study and movement plan

Consulted on 28 December 2026 after the first browser pass.

- [Animeeicons](https://x.com/animeeicons/status/829003246492545024), date unverified. The street view frames the café with overhanging trees, strong pale masonry bands and glazing between brick piers. The room behind the glass is largely obscured.
- [Café interior at night](https://www.pinterest.com/pin/tokyo-ghoul-cafe-interior-at-night--141441244543362702/), original illustrator and date unknown. Counter-level fan study showing small pendant lights, gold reflections and a dark timber ceiling. Treat as a lighting suggestion.
- [Cochlea exterior](https://es.tokyoghoul.wikia.com/wiki/Cochlea), community gallery of Sui Ishida’s manga, publication date of this view unverified. Elevated view of the long approach, outer buttresses, arched portal and terraces. The compact round visitor hall is an original interpretation.
- [Trip To Japan, Rainbow Bridge](https://www.triptojapan.com/places/rainbow-bridge/G62IeDAXTrW4XMPmHJtXog), date and photographer unverified. Distant real-world view across Tokyo Bay. Twin illuminated towers, sagging main cables, vertical hangers and reflected lights guide a new waterfront crossing.
- [Lantern street in Tokyo on Unsplash](https://unsplash.com/de/fotos/japanische-strasse-mit-leuchtenden-laternen-in-der-abenddammerung-f0Mm_Ld-kF8), photographer and date unverified. Close real street view for repeated eaves, layered signs, wooden slats and warm lamps in an otherwise cool street.

The bay crossing and foot pier are original extensions. Two open approaches at X ±154 climb from Z 196 to Z 260. A ten-metre deck crosses between the piers at Z 266. Keep water continuous under deck and ramps with real foundations, rail gaps and a clear swimming channel. The pier at X 22 extends the central promenade. Compare these places at a low swimming height and in flight. Indoors check the moving café doors, windows, booth access, table supports and overhead clearance. Add a daylight-independent street reflection, street furniture, traffic furniture and moving foliage while checking for additional GPU passes and frame stalls.

### Waterfront extension · 28 December 2026

[GO TOKYO, Tokyo Convention & Visitors Bureau, Odaiba](https://www.gotokyo.org/en/destinations/southern-tokyo/odaiba/), publication date uncertain, describes the view from the pier, illuminated bridge and glass-sided water buses. Use this as a lighting and construction reference only. Lay out two graded approaches at X ±154 from Z 196 to 260 for the 10 m promenade at Z 266. Put an open timber pier at (22, 202–230). Test the same surface from both above and below, and retain open water beyond the span. The dimensions and placement relative to the wards are original.

### Water bus, pump gallery and public counter · 28 December 2026

Additional studies viewed on 28 December.

- [GO TOKYO, Tokyo Cruise Hinode Pier](https://www.gotokyo.org/en/spot/357/index.html) and [Rinrin Beruberu, 4travel](https://4travel.jp/travelogue/11721889), dates unverified. Oblique shore views of water buses show the low roof, dark horizontal window strips, waterfront steps and dock edges. [Flyctory, 21 November 2023](https://flyctory.com/2023/11/21/suijobus-tokyo-cruise/) offers passenger and embarkation perspectives. Exact freeboard unknown.
- [GO TOKYO, Odaiba](https://www.gotokyo.org/en/destinations/southern-tokyo/odaiba/), [Japan National Tourism Organization, Odaiba Seaside Park](https://www.japan.travel/en/spot/1642/) and [Madame Cecilia on Tabelog](https://tabelog.com/tokyo/A1313/A131306/13040677/dtlrvwlst/B115700651/), dates unverified. Dusk views across open water inform bridge lights above the silhouettes of piers, towers and wakes. The geography and ferry route are condensed and invented.
- [Chibiko, note.com](https://note.com/yatchi/n/n0d3891663c63), date unverified. Oblique view across the underground detention tank, with wet floor, flared capitals, dark recesses and oval pillar edges. A reference for an invented maintenance level.
- [Rian Ihara Design Office](https://rian.jp/%E6%9D%B1%E4%BA%AC%E9%83%BD%E5%BA%81%E8%88%8E.html), undated, and [Tokyo Metropolitan Government, 2026 visitor guide](https://www.zaimu.metro.tokyo.lg.jp/documents/d/zaimu/2026-en#page=2). Interior sign bands and the relationship of lobby reception to circulation. Materials and layout of the records counter are a new design.

#### Concept study and construction plan

The existing quay at Z 202 runs out to the pier (22, 219). A commuter vessel follows X 29.5 to Z 308, passing under the bridge at Z 266. The return trip uses the same jetty lane. Place a narrow public terminal at Z 322–344 with views north across the bay. Use an original navy and pearl double-ended hull, metal rub rails, passenger windows, navigation lights, tie-offs, waves and foam. Walk the gangway on the same deck plane as the pier, Y 0.16. Keep the boat below the lowest girder at Y 8.53. Navigation, deck height, railings, swim clearance, wake positions and camera obstruction queries must follow one transform. Test a trip both ways, cancel by map, land on the cabin, swim between piers and fly beyond the terminal. Keep one mirror and follow the water plane outside the city. Capture the bay, deck and bridge soffit under matching dusk light.

At the 24th Ward flood chamber (22, −95.5, Y −14), preserve the two working lifts and the six-metre central lane. Add pump lines, flared concrete, hazard markings and wayfinding under the existing service lights. At the records hall (88, 0), keep the counter accessible and add timber and metal detail, reception signs, public seating, filing bays, plants and small desk equipment. Test views facing each wall, the entry, the windows, stair and ceiling clearances and a return to the café.

## Freight hall encounter study

Checked 28 December 2026. [Apple TV, High Spirits](https://tv.apple.com/jp/episode/high-spirits/umc.cmc.4w9zc10aoibcwk35e6by3a91p?l=en&showId=umc.cmc.3oybw7vv3nt0p7qj941r6bhge) identifies the captivity in episode 11, released in 2014. [Lost in Anime, 2014 review](https://lostinanime.com/2014/09/tokyo-ghoul-11-2/) supplies another view of the industrial setting. Neither establishes physical dimensions. The 11th Ward placement follows the owner's brief. The training duel and its cast are original work.

Side view concept. Put an open freight shutter at (88, −79), a painted ring at (88, −89), an overhead service bridge at 9.44 m and truss work above it. Keep a clear 12 × 15 m fighting floor, with lit danger marks only during the swing warning. The Night Foreman is a worker in a teal jacket and brass wrist guards, 1.12 times the Morphora base height. Mount protective pieces on the forearm bones. Inspect the rig at conversation distance and in motion. There are three attack patterns. Check early misses, sidestepping, jumping, melee, retained powers, loss, retry and abandonment via flight, travel and leaving the yard. No campaign writes.
