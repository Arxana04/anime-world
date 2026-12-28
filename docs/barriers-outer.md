# 06 · Barrier districts

[Issue 61](https://github.com/JayDev-27/anime-world/issues/61) and [Cedar Hollow](realm-06.md) supply the campaign context. This free-roam branch enters the two colonies after evacuation. A guide remembers a theatre that used to face a city and now opens toward a flooded shrine. The expedition has no inventory writes or extra rewards. The silent bell and single ring remain with the existing investigation.

## Views checked 28 December 2026

The numbered studies are local to references/detail. Undated means the publication date could not be established.

- Colonies 0, [Oricon News](https://www.oricon.co.jp/news/2435881/photo/6/), February 2026. Cloud-level view of twin cylindrical curtains. Infer a ragged, permeable hem to avoid obscuring walkers.
- Colonies 15, [KINTO](https://ppap.kinto-jp.com/spot/2676), undated. Eye level on a circular plaza with illuminated suspended ribs. Colonies 17, [Nishi-ikeblog](https://ameblo.jp/nishi-ikeblog/entry-12928239715.html), undated, looking down into the stage. Use a round canopy and open seats as an architectural analogy, without claiming this is a surveyed episode location.
- Colonies 20 and 21, [Sendai Pics](https://wadai.sendaipics.com/2020/01/16/post-6530/), January 2020, and [station view](https://today.sendaipics.com/2019/05/10/post-1656/), May 2019. Broad paths above road lanes and tight rectangles of advertising. [Sendai City](https://www.city.sendai.jp/ryokuchihozen/reiwa100sen/ichiran/012.html), undated, describes the west exit trees, seating and avenue sightline. Deck connections and damage are inventions.
- Barriers 0, [MrBoss on World Anvil](https://www.worldanvil.com/w/jjverse-mrboss/a/malevolent-shrine-article), and 5, [FinhJ](https://www.deviantart.com/finhj/art/Sukuna-Yuji-Ryoki-Tenkai-Fukuma-Mizushi-by-FinhJ-1024842166), undated fan interpretations. Axial and low water views suggest flaring ribs, light roof tips, dark water and saturated red. Invent a bell house with a pierced gable.
- Barriers 10 and 11, [eclipse](https://ph.pinterest.com/pin/domain-expansion-infinite-void--280208408060330181/) and [horizon](https://www.pinterest.com/pin/241505598763375664/), undated reposts, artists unknown. Frontal blue spiral and edge-on horizontal streak. Build an original orbital lens with suspended mineral fragments. No source imagery enters the game.

## Concept plan before construction

One metre per unit. Negative Z faces north. All elevations are metres. These invented sections fill unseen angles.

    −168   Malevolent Shrine (−168)        Unlimited Void (+168)
             bridge over moat                radial instrument
                |                                 |
    +104   =====+==== east-west service path =====+=====
                |                                 |
    +168   Tokyo No. 1                       Sendai
             theatre canopy                  station deck
    +260     exit

    Tokyo section    10 m lit hoops / 2 m banks of seats / 0 m plaza
    Sendai section   concourse / 5 m crossing / 0 m lanes
    Shrine section   swept tile / bell / stone deck / water −2 m

City ground sits at +4 m. Register solid curtain-wall buildings with rooftop decks, accessible lobbies, piers, stage seats and stairs. Use low risers, uninterrupted north routes and deep water with a sloping bank. Keep spectral effects permeable. Combine painted steel, timber, paving, procedural facade glass and separate evening lamps. Check entrance, street, stage, balcony, shrine threshold and eclipse from fixed stops, then reverse on foot, swim out and re-enter. Browser capture and timings belong to the coordinated run.

## Walk and review log

The fixed route starts at `tokyo` and proceeds through `theatre`, `market`, `curtain`, `sendai`, `deck`, `concourse`, `fracture`, `shrine`, `bell`, `void` and `lens`. A pedestrian can also leave either portal road at Z 104 and cross 336 m to the other side. The two stair flights on each side of Sendai rise five metres in 25 steps. Use the outer walkways to reach the covered concourse. The four road and shrine transfer pairs work in both directions.

The first coordinated review of all twelve stops in `references/barriers-a` showed empty market counters and repetitive blank tower ends. The second pass added wares, lanterns, canopy lights, side cladding, station planting and clockwork, crumpled beams, fallen signs and horned votive masks. The six-centimetre gap below the first seat originally prevented movement from the stage. The new seating test walks both banks from the stage and returns.

`node --test test/barriers-outer.test.js` exercises the shared controller at 60 Hz. Eight checks cover every named landing, portal, guide and link, the two 420 m approaches and return walks, elevated and surface paths, moats, stair treads, guardrails, market counters, a flight landing, the market interior and the shrine ceiling. A separate CPU batch check found finite positions, colours, normals, skin IDs, UVs and indices for all four sites. The eclipse and moving shards are spectral. The curved roof surface is sampled analytically for landing. Horn tips and small hanging decorations have no separate climbing surfaces.

## Coordinated browser checks

Chrome 160.0.8195.19 on M2, WebGPU (Apple Metal-3), Auto, 1600 × 900. Short stationary frame samples after travel on 28 December 2026, before the final camera offsets and light bands.

| Local run | Stops | Median | p95 range | Maximum | JS heap range |
| --- | ---: | ---: | ---: | ---: | ---: |
| `references/barriers-b/samples.json` | 12 | 16.7 ms | 16.7–16.8 ms | 16.8 ms | 186–260 MB |
| `references/barriers-night/samples.json` | 7 | 16.7 ms | 16.7–16.8 ms | 16.8 ms | 183–262 MB |

Neither run recorded a page error. These measurements omit transition frames. They cannot establish sustained performance at 1440p, total GPU memory or long-trip retention. Phone hardware, Windows and 1440p were untested in this scoped run. The second review found a handrail in the upper left of the deck view and foreground lantern posts in the shrine and bell views. The revision moved the three starts inward and added evening light bands in the lanterns.

Final day and night retests at the same size in `references/barriers-c` and `references/barriers-d` show the station clock and both shrine silhouettes clear of the foreground rail and lantern posts. The traveler still obscures part of the station lettering from some angles. Lantern bands remain visible in the dark. The four starts in both runs were deck, shrine, bell and market. Day medians were 16.7, 33.3, 16.7 and 16.7 ms respectively. Day p95 reached 33.4 ms and JS heap sampled 199–207 MB. Night medians were 16.7, 16.7, 33.3 and 33.3 ms, with 33.4 ms p95 at the first three stops and 50 ms p95 and maximum in the market. Night JS heap sampled 199–206 MB. The repeat runs missed the 16.67 ms target. These samples alone do not identify the bottleneck.
