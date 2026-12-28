# Realm 08 · After class and the lantern trail

This work extends the walkable city in [the original study](realm-08.md) and preserves [#25 continuity](https://github.com/JayDev-27/anime-world/issues/25). The starting build at b69e34f has a classroom under an ordinary roof with plant machinery and an antenna. The west side of the shrine opens onto grass between the river and the coastal street. No new rewards, saves or map markers.

## Visual references reviewed on 28 December 2026

The review date applies where a publication date is unknown. Photographs establish materials and framing. Distances, architecture and routes below are original concept studies.

| Source | Angle and visible evidence | Uncertainty |
| --- | --- | --- |
| [Minato Kōnan Junior High School](https://konan-js.minato-tky.ed.jp/%E5%AD%A6%E6%A0%A1%E6%96%BD%E8%A8%AD) | From poolside, white-and-blue lane bed, wire fence against the skyline, red lane lines. | Translate into a shorter rooftop tank. |
| [Tokyo Metropolitan Minorigaoka High School](https://www.metro.ed.jp/minorigaoka-he/activities/2022/05/news.html), May 2022 | Across the school pool, concrete deck, light fixtures and building beyond. | A contemporary reference for a fictional earlier school. |
| [Japan Anime Maps](https://www.lemon8-app.com/%40japan_anime_maps/7557976247565845048?region=jp) | Location guide for the film with the coast and hillside. | Fan interpretation. Geography is condensed here. |
| [Nishi](https://x.com/nishiedogawa/status/1968987589890679202) | View from a green slope towards fireworks over a distant town. | Only the relationship of skyline, greensward and bursts is used. |
| [aumo](https://aumo.jp/articles/17689) | Approach to a temple shopping street, warm hanging lamps, repeated awnings. | Festival stalls, drum platform and prizes below are imagined. |
| [Getty Images](https://www.gettyimages.com/) | Trained pine against a plain sky with angled trunks and asymmetric pads of needles. | Image search returned a publisher root without a photographer credit. |

## Scale and routes

| Approach | Geometry and camera plan |
| --- | --- |
| West side of school at −61, −100 | Climb an exterior staircase east to the unfenced opening at the top. Keep the classroom entrance and roof clock clear. |
| School at −44, −89 | Roof at 14.70 m. White tile, drain grates, lane stripes, buoys, entry steps, transparent animated water, metal perimeter, floodlights and time board. Test walking, swimming, flying and landing independently of the classroom below. |
| Pact Shrine at −88, 204 | Follow a side trail west between the trees to a lantern gateway. Verify the torii approach and bridge route still work. |
| Festival at −133, 178 | Enter from the south through a double row of food and game stalls. Circle a raised drum tower and head north to see the river through fireworks. Test overhead clearance, landing on awnings, the return walk and wet/dry collision agreement. |

Replace the uniform perimeter crowns with seed-stable branches carrying groups of irregular leaves. Frame the cemetery and shrine with darker, cultivated pines. Keep changes in the existing spatial batches except for the rippling pool and the shared burst geometry. Review a beach-side comparison and school, festival and approach angles by day and after dark.

## Third discovery · the forester's ledger

Same review date. [Kanabun](https://ameblo.jp/elbanzarahc06/entry-12772217191.html) discusses the humble bread motif. An original meal and debt ledger can suggest this story without a cast member. [Eddie on YAMAP](https://yamap.com/activities/2386941) shows a woodland hut from the track with shallow eaves and a deep ridge above light timber cladding. [B-class specialist on Tabelog](https://tabelog.com/nagano/A2004/A200403/20000740/dtlrvwlst/B320097550/) provides an oblique view of a warm timber room with a metal heating stove. The latter is a café. Use it as a material reference only.

In the gap north of the graveyard, a forking trail leads to a work shed at −144, −137. Plan a walk-through entrance facing positive Z, a sawbuck, split timber, sheet-metal roof over the worktable, lit stove and an old account book. Verify the passage from cemetery to back wall and return, light through the slats, shelter and landing.

## Mechanics review

The pool uses the same world-space ripple field as the sea with a separate translucent sheet at 16.29 m. The 80 treads are measured from the back of the school, where the player can reach the deck without flight. The 20 m tank has four marked lanes. Both ends have steps. The ordinary classroom stays on its own layer below. The firework tails share one dynamic draw and stop outside the square. Shop displays, bread, ledger, drum and tools are scenery.

The six tests in `test/chainsaw-discoveries.test.js` cover the walk and swim back down the stair, landing in the pool from above, the shrine to festival and back, the cemetery to cabin and back, firework range and buffer reuse, and aerial landings on the cabin and festival roofs. The pre-existing access and terrain tests still pass.

## Visual review · 28 December 2026

In Chrome for Testing with Apple Metal 3 WebGPU, the default cycle started in daylight. The keyboard run from the west end of the school steps passed the halfway mark at 10.69 m, stepped onto the 16.45 m deck, entered the water at 15.16 m with swim active and reached the opposite dry deck at 16.45 m. Movement is functional, though the traveler still looks upright in the water. Day and night views exposed upside-down lane markers and lanterns losing light at dark. The follow-up views show readable numbers from the deck and warm lanterns, cabin lights and stove at night. The cabin trail now shares edges between turns. Local comparison captures are under `references/market-a` through `references/market-e`.

The daytime `market-c` pass sampled 48 animation-frame intervals per settled view on a 2560 × 1440 canvas at automatic quality. School, pool deck, water, hut, stove, shrine, festival entry, drum, coast and the return to school all measured 16.7 ms median and 16.7–16.8 ms p95 with a 16.8 ms maximum. JS heap ranged from 244 to 655 MB, ending at 248 MB after the return. Timing excludes travel and loading. These are short stationary browser samples before the final footpath change. They do not establish sustained GPU throughput, native internal resolution on automatic quality, or performance on other devices.
