# Dragon Ball • Sky courts

This is a local environment extension to [#62](https://github.com/JayDev-27/anime-world/issues/62). The current roster uses 09, despite 06 in the older ticket. Keep the main valley, tower and sanctuary trip intact. The new route visits three remote courts during repairs. A red hour hand races ahead while sand still falls. This is a visual anomaly only. Ring grants and save progression remain in the campaign.

## Study • 28 December 2026

Private study thumbnails in ignored references/outer-09. Dates below are access dates where the original post is undated. No photos or fan art enter the game.

| View | Credit and date | Visible cues and limits |
| --- | --- | --- |
| [30 • oblique arena](https://wall.alphacoders.com/big.php?i=838529) | Sadman Sakib, accessed 28 Dec 2026 | Bronze edge, cool radial stripes, luminous spectator belt and cylindrical timer. Fan interpretation, size unknown. |
| [31 • low arena](https://wallpapercave.com/wp/wp1428775) | Wallpaper Cave, artist unverified, accessed 28 Dec 2026 | Broken rock and floating fragments silhouetted against a berry-coloured star field. Damage varies. |
| [41 • planet from below](https://dragonball.fandom.com/fr/wiki/Plan%C3%A8te_Beerus) | Wiki Dragon Ball contributors, accessed 28 Dec 2026 | Tapered square steps, wooded ledges and a pale tree branching above pink cloud. Rear of trunk hidden. |
| [45 • lakeside](https://wall.alphacoders.com/big.php?i=677268) | lwisf3rxd, accessed 28 Dec 2026 | Cyan still water, overlapping dark blue shrubs, bare trunks in haze. Palette reference only, placement uncertain. |
| [50 • overhead chamber](https://dragon-ball-official.com/news/01_597.html) and [57 • portico](https://dragon-ball-official.com/news/01_1957.html) | Akira Toriyama, Dragon Ball Official, accessed 28 Dec 2026 | Rounded apron, paired vessels, fluted supports and a hanging globe. Related crops of the same panel. |
| [54 • high colour view](https://thedaoofdragonball.com/blog/spirituality/room-spirit-time-explained/) | The Dao of Dragon Ball, accessed 28 Dec 2026 | Green sand and gold caps contrast with the white void. No reliable room depth. |

## Build plan and missing-angle concepts

Coordinates are in metres as (x,z) with north toward negative z. Original sections below extrapolate hidden interiors and flight angles.

    Arena (-240,180)       Garden (226,156)       Chamber (0,-226)
       timing drum             dry crown              clock dome
      /    |    \             / |hall| \             /    |    \
    == r 62 at 106 ==       128 m at 102         sand -- foyer -- sand
       \___|___/             \_______/             white floor at 4
            V                    V

Build radial inlay and stepped spectator bays, a northern covered gallery and an exposed approach from the south. Split the garden between an axial root sanctuary and two side orchards with a reflective basin. Use violet stone, blue leaves, pale bark, turquoise ornaments and gold joints. Put storage and bedding under the clock, pale tiles underfoot and tracking rings out in the white field. Use separate sky and haze blends. Give the floating courts walkable decks, shaped undersides, column and furniture collision, interior headroom and a solid recovery surface far below. Connect each pair by return pads and leave flight open.

Check launch heading from the south, the timer from under the gallery, the tree from the basin and the clock from outside and inside. Walk out and back, check every stop, resident and link for floor, headroom and clearance, then review flight, camera contact, transitions and repeated-trip frame times in the integrated browser.

## Local review • 28 December 2026

Open `?realm=dragon-ball&journey=outer&stop=arena`. Other principal stops are `beerus` and `chamber`. The 14-stop atlas includes three chamber interiors. Paired rings near the approaches connect each area. From the arena gallery, take the centre ring to the seats. On the lower floor, either fly back or follow the marked circle to one of four recovery points beneath each court.

Seven cases in `test/dragon-outer.test.js` exercise the shared motion controller. They sample fog colour along the complete flight circuit, check all 14 stops, six residents, 16 transfers and portal emergence, walk through the gallery, garden, tree hall and three clock rooms in both directions, verify upper and lower surfaces, then deliberately miss the arena landing and fly back from a 102 m fall.

The first local browser run at 1600 × 900 on WebGPU (adapter reported as Apple metal-3) recorded 16.6–16.7 ms medians and 16.7–16.8 ms p95 across the 14 individual stops. See ignored `references/cosmos-a/samples.json` and the matching JPGs. The samples were short and stationary. Reported heap varied from 193 to 252 MB. These figures precede the polish pass and cannot establish sustained 1440p or repeated-trip performance.

Review found a streaked pink sky at the timer, a root inside the sanctuary, unsupported orchard fruit, bare bedroom and archive walls and low chamber contrast. The revision blends noise on three projections, shifts the trunk 9 m north, connects fruit to branches, lightens chamber haze and adds desk lamps, book stacks, bedside drawers, cloth, metalwork, timer markings and radial inlay. The round upper profiles of the clock and sand vessels now drive their own landing heights. The decorative orbiting fragments and narrow branch tips have no individual collision. The pools are shallow reflecting sheets, with walkable stone beneath.

A second pass (`references/cosmos-b`, same resolution and adapter) confirmed improved contrast in the chamber, a clear view behind the suspended sanctuary stone, support for the orchard fruit and a continuous star field behind the inlaid arena. All 14 views returned a 16.7 ms median. Individual p95 ranged from 16.7 to 16.8 ms, with reported heap from 212 to 272 MB. The spectator camera sits close because the seats are immediately behind the deck. The revised garden verges, wall pendulums and floor dial were added after this run. The clock hands and sand are visual mechanisms only. The deep chamber intentionally fades to white.
