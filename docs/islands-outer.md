# Realm 02 · Outer island circuit

28 December 2026 · [Issue 58](https://github.com/JayDev-27/anime-world/issues/58) · Separate exploration route. Water Seven, the railway, Enies Lobby and the campaign save stay on their existing routes. These new islands do not close the outstanding shipyard, railway or story checks.

## View register

Reviewed 28 December 2026 in two passes, first comparing silhouettes on a private contact sheet, then inspecting paired details at larger scale. Host or community credit follows each link. Original artists, exact frame provenance and publication dates are unverified unless given. These are secondary visual references, including fan material, so neither spacing nor scale is authoritative. The copies and contact sheets stay under ignored references/outer-02. No image is sampled in the map.

| Views | Visible relationship | Original interpretation |
| --- | --- | --- |
| [HiTekno](https://www.hitekno.com/geek/2022/06/11/154233/) (11 June 2022 URL) and [IMDb](https://www.imdb.com/title/tt13020782/) | Wano across the avenue and over pink haze. Colored tile rows frame a tree curling above the roof line. | A cedar customs court and a flowering crook around a stepped keep |
| [Deltia’s Gaming](https://deltiasgaming.com/article/5-one-piece-islands-everyone-remembers-5-that-are-easy-to-forget/) and [One Piece Anthem forum](https://onepiece-anthem.forumactif.com/t164-fiche-d-ile-de-skypiea) | Skypiea horizon and illustrated street. Cloud banks below shell forms, mills and domes. | A suspended bell conservatory with a cloud apron. Height compressed for flight |
| [Wallpapers.com](https://wallpapers.com/wallpapers/marineford-aftermath-1280-x-720-wallpaper-u4ci6kj169ymla2k.html) and [Bilibili](https://www.bilibili.tv/en/video/2043402732) | Marineford frontal and low waterline approaches. Tapering outposts flank a massive white wall under red trimmed roofs. | A navigators’ fortress with a survey chamber and signal flags |
| [Street image index](https://storage.googleapis.com/dhnixdmmxywpce/one-piece-dressrosa-king.html) and [aerial image index](https://storage.googleapis.com/dfclhjxsgokrle/one-piece-dressrosa-arc-opening.html) (Google Storage mirrors, authors unknown) | Dressrosa round battlements, tall stucco streets, aqueduct crossing the town behind a circular arena. Mirror captions unreliable. | Bell court, raised watercourse and open games ring |
| [Everyeye](https://anime.everyeye.it/articoli/speciale-one-piece-5-isole-belle-rotta-maggiore-nuovo-mondo-49789.html) and [One Piece Wiki](https://onepiece.fandom.com/wiki/Whole_Cake_Chateau) | Whole Cake shoreline and tower. Oversized sponge drums, slumping icing and striped upper layers. | Confectioners’ salon, iced rotundas and fruit ornaments |
| [One Piece Wiki](https://onepiece.fandom.com/wiki/Egghead) and [Spanish wiki](https://onepiece.fandom.com/es/wiki/Incidente_de_Egghead) | Egghead overview and between ships. Green cliffs sit well below an orbital shell and cloud belt. | Split research dome over a magnetic instrument lab |
| [IMDb](https://www.imdb.com/title/tt1384341/) and [One Piece RPG Forum](https://onepiece-rpgforum.forumieren.de/t5260-sabaody-archipel) | Sabaody grove and offshore canopy. Open space under the prop roots, soap bubbles, observation wheel, crowns high above roofs. | Tidal nursery, root islets and a pearl wheel |

## Concept studies and scale plan

Invented overhead study, in metres. North is −Z. Each settlement uses local offsets from its listed centre.

```
                             Whole Cake (0,−320)
Dressrosa (−296,−172)                              Egghead (296,−172)
                              Skypiea (0,0)
Marineford (−296,160)                              Sabaody (296,160)
                                 Wano (0,260)
```

Invented section looking west across a typical landing

```
    north     skyline       crown or bell
               40–75 m            |
                hall             town     waterfront     vessel
 local Z        −28               16         66            111
 surface      ───────── walk ────────────────┬──── deck ──────
 sea −2 m                                     ╲____ waves ____
```

Give Skypiea an independent elevated walking surface over navigable sea. Elsewhere use an irregular low shelf transitioning to sand and submerged rock. Keep a clear axial walk, break the street wall for cross streets and give each town a distinct secondary landmark. Layer metre-scale tile, cut stone, plaster, metal, timber and glass, with colored cloth, lamp pools and deep eaves. Register decks, door jambs, roof clearance, tree trunks, furniture and pier edges in the shared collision model. Use named stops and two-way adjacent links so traversal also works without flight. Check each pier approach, doorway, interior turnaround and adjacent return in Node. Browser review should compare deck to skyline, side street, threshold and reverse approach at matching sun, then repeat after dark. Profile the full circuit and return at 1440p before claiming frame or memory targets.

## Implementation and test notes

Launch `?realm=water-seven&journey=outer&stop=wano`. Other harbour keys are `dressrosa`, `whole-cake`, `egghead`, `sabaody`, `marineford` and `skypiea`. Append `-street` or `-hall` to any key to compare the promenade and the interior. The two signs toward the far end of each landing offer forward and reverse travel. Links transfer directly. Berthed ships are static and the windmills, wheel and drifting bubbles are decorative. Skypiea is a solid cloud island 84 m above the datum with open water below. Travel through the sea-level islands also works by swimming and flight.

The first comparison at references/islands-a showed repeated rows of houses, similar rooms and a cloud bulging through Skypiea’s landing. The second pass lowered the cloud bank, gave each room a different work or exhibition area and changed the street section for each island. In Wano, compare the bridge and hanging signs against the earlier flat street. In Dressrosa, follow the flags west to the arena. Egghead uses overhead service lines, Marineford has gun batteries and a signal parade, Whole Cake has a candy arcade, Sabaody uses a timber walk and root houses, and Skypiea has a sequence of gold-banded arches. Check the new sight lines in both directions before packing a public preview.

`node --test test/islands-outer.test.js` covers 21 arrivals, the return portal, seven resident positions, 14 reciprocal links, movement into every hall and back at a simulated 60 Hz, the sea under the elevated deck, Wano canal depth and a round trip through the arena arch. A failed approach at Sabaody exposed a drop before the gangway. Extending the island shelf removed that drop. An offline scene construction probe with stubbed canvas checked finite geometry attributes. Neither probe measures frame time or camera clipping.

Only the principal hall on each island is open. Skyline outposts and shops are exterior volumes. Trunks, rock and solid buildings have physical boundaries. Some high canopy, thin rail, crown, hanging ornament and cloud shapes have approximate or decorative collision. Compare the operating device and browser samples separately. Windows and physical phones were not tested here.

The second review covered the same 21 viewpoints in references/islands-b. The cloud no longer crossed the elevated pier, Wano’s red bridge connected both banks, and the new street silhouettes and interiors were visible in each district. Chrome at 1600 × 900 using WebGPU on Apple Metal reported per-stop medians of 16.6–16.7 ms, p95 of 16.7–33.4 ms and JS heap samples of 212–287 MB. No errors were reported. These are short arrival samples, below the target resolution and insufficient to judge long returns. The centered traveler obscured some displays, so the final hall spawns moved left and the counters received themed props after these captures. Node tests check camera clearance and the doorway path from the revised positions.

## Second island study and build plan, 28 December 2026

I compared the daytime pier and street checks with four opposing aerial views per island. The gaps were visible at different scales. The grove read as dark blocks from above, most of the port skyline was bare masonry, the research district repeated a single trim color and every island shared the same horizon. Study copies are in the ignored `references/detail/blueports/` folder. The dates below are observation dates. Publishers generally do not credit individual background painters or give a reliable original painting date. Secondary reposts support silhouette and color comparisons only.

| Studies inspected 28 Dec | Visible cues | Interpretation for this world |
| --- | --- | --- |
| [IMDb, harbor in storm light](https://www.imdb.com/title/tt1789622/) and [Pinterest repost, frontal approach](https://es.pinterest.com/pin/863424559795832894/) | Fleet in front of a broad, stepped white fort with dark lettering and a red roof | Signal masts and paired moored vessels outside the walking pier, an original compass device and port lettering |
| [IMDb, grove floor](https://www.imdb.com/title/tt1384341/) and [Everyeye, offshore view](https://anime.everyeye.it/articoli/speciale-one-piece-5-isole-belle-rotta-maggiore-nuovo-mondo-49789.html) | Mint light, immense numbered trunks, arched roots, a wheel and thin bubbles | Branch off from the roots, add numbered bark, a green high canopy and leaf clusters. Keep paths between the roots open |
| [Sportskeeda, high oblique](https://www.sportskeeda.com/anime/eiichiro-oda-s-words-proved-wrong-one-piece-set-last-well-beyond-2025) and [Duniaku, dark skyline](https://duniaku.idntimes.com/anime-manga/one-piece/luffy-sampai-ke-egghead-di-one-piece-episode-1091-00-6y84z-znmdxg) | Contrasting trim colors, curved housings and vivid luminous windows | Rounded pods with contrasting bands, terminal identifiers, lateral service tubes, cool light |
| [One Piece Anthem, street](https://onepiece-anthem.forumactif.com/t164-fiche-d-ile-de-skypiea) and [Deltia’s Gaming, cloud bank](https://deltiasgaming.com/article/5-one-piece-islands-everyone-remembers-5-that-are-easy-to-forget/) | Bright cloud shoulders, blue channels and thin towers | Scalloped cloud ledges around the floating island and light at altitude. Retain navigable sea below |
| [IMDb, frontal city](https://www.imdb.com/title/tt13810872/) and [Wallpaper Engine Space, interpreted skyline](https://www.wallpaperengine.space/wallpaper/one-piece-vibrant-wano) | Varied roof colors, a high loop of timber and a second canopy in green | Branch forks, distant green masses through pink foreground petals and warm daylight |
| [Gear5World, street roofs](https://gear5world.com/blogs/one-piece-actualites-tops-analyses/20-lieux-les-plus-insolites-one-piece) and [IMDb, close facade](https://www.imdb.com/title/tt9162254/) | Warm candy colors, curled icing and wafer texture | Scalloped icing, chocolate roof accents, raspberry and peach sky |
| [Image index credited to Gerald Murdock, street](https://storage.googleapis.com/dhnixdmmxywpce/one-piece-dressrosa-king.html) | A cool sky over pastel roofs and masonry. Repost provenance uncertain | A Mediterranean blue horizon, patterned upper gallery and flower boxes |

Local positions are relative to each island centre in the first plan. Keep the promenade centre x = 0 open from z = 103 to −31. Test the 14 ferry links and the walk in both directions. Place harbor vessels to either side beyond z = 85. Keep the numbered trunks at x = ±35 and on the 88 m ring. Build forms in the existing shared material batches. Let daylight, sunset and night tint the local gradients continuously. Avoid seven simultaneous sky shaders or background image assets. Check the weather in transit and on the ocean under the high island, plus the pier, hall, shoulder and orbit views again.

