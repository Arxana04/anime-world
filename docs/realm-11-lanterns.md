# Tokyo Ghoul • Lantern Alley

28 December 2026. Extension of [the waterfront and ward study](realm-11.md). Use the sightline and recovery criteria from [#17](https://github.com/JayDev-27/anime-world/issues/17) as a traversal check here. An overhead approach and a street arrival should both lead to a discovery. Each room must allow backtracking without a jump, map transfer or checkpoint reset. This exploration map still grants no campaign rewards under [#25](https://github.com/JayDev-27/anime-world/issues/25).

## Observations

Downloaded planning views to ignored references/detail/ward11 and references/detail/ward11-jazz. No images or character designs enter runtime.

| View | Evidence and limits |
| --- | --- |
| [HySy ArtMask entrance](https://tokyoghoul.fandom.com/wiki/HySy_ArtMask_Studio), Sui Ishida panel via Tokyo Ghoul Wiki, date unknown | Frontal shop view. A pale wall with barred window, timber entrance, vertical sign, plants and containers. No interior visible. |
| [Bingoya visit](https://www.kurashichie.com/entry/2016/11/27/122006), Kurashi Chie, 27 November 2016 | Oblique interior close-up of a real folk craft shop. Twin dark rails carry lacquered masks at varied heights. Useful for mount depth and contrasts. No individual mask copied. |
| [Helter Skelter discussion](https://midnightintown.home.blog/2018/04/18/to-walk-the-rope-as-a-fool-on-stage/), Indochine, 18 April 2018, art by Sui Ishida | Seated view against a dark brick wall with bottles at shoulder level. The far end of the room is obscured. |
| [Jazz kissa photograph](https://www.pinterest.com/pin/tokyo-jazz-kissa-15-jazz-bars-founded-in-the-1960s-and-1970s--187110559508946349/), attributed to In Sheep’s Clothing, date and photographer uncertain | Standing view across a long counter. Deep shelves with warm backlighting, framed artwork and narrow pendants. Reference for materials only. |
| [Golden Gai Golden Tips](https://en.japantravel.com/tokyo/golden-gai-golden-tips/35248), Lisa Wallin, 16 October 2024 | Daytime street view. Pots, utility conduits, overhead wires and hanging signboards lead the eye along a narrow alley. Width estimated. |
| [Shinjuku guide](https://www.triptojapan.com/guides/how-to-spend-a-day-at-teamlab-planets-tsukiji-fish-market-and-shinjuku/fXgqjs2dTZ-tuhUs1NpRYw), Trip To Japan, date uncertain | Evening alley with projecting square signs and lanterns against cool recesses. Specific street uncertain. |

Before work, the ward and cycle-proof captures show isolated café trees, panels of solid window colour and broad pools of neon even at midday. The grid west of the café contains four solid shop blocks with no doors players can enter.

## Concept study and build plan

Invented layout and dimensions. North is negative Z. Metres, one 44 m block centred at X −44. These places are brought together for exploration. The source views establish no adjacency.

```
             −59       −47    −41      −29
Z −16        rear shops    ↑    rear shops
   −4        trees     court    trees
    1        ┌─────────┐   ↑   ┌─────────┐
    7        │ masks   ← lane  → counter │
   13        └─────────┘   ↑   └─────────┘
   19                  lanterns            → Anteiku
```

Turn the room fronts toward each other. Keep 3 m wide walk-in entrances, upper floors above 4 m and a continuous centre lane. Put the workshop rails opposite the doorway with lacquer, gilded accents, pigment jars and a work surface. Build a contrasting brick and timber listening bar with backlit bottle shelves, vinyl and upholstered seats. Original symbols on hanging signs, lantern strings and entrance placards must be visible from both ends. Use the existing two interior lights, static batches, atlas, wind and wet-road reflection pass. Add sidewalk tree beds clear of crossings and shop signs. Reduce artificial light in daylight and use the shared sky-aware façade material.

Inspect the opening shot, (−44,19) north, (−44,7) both directions, (−49,7) west, (−39,7) east and the roofline. Repeat in daylight and evening. Trace both aisles and the north exit with shared movement. Check wall, worktop, planter and roof collisions, stops, residents, doors, lifts, duel, ferry and finite geometry. Browser performance is tracked by the coordinating pass.

## Follow-up review • 28 December 2026

Follow the sign in front of Anteiku for 36 m west. From the street marker `lanterns` walk north under the gate and turn left for the studio at (−53,7), right for the bar at (−35,7). The courtyard opens on both sides, with a north exit between two slate-roofed homes. There are no transfer triggers here. The two interiors, furnishings and planted route are original interpretations. The listening equipment is scenery only.

- In `references/lantern-a`, the studio and bar roofs showed black patches where two surfaces met. A central lantern also obscured both signs. Separated the roof faces, added rooftop air handlers, opened the central gap and raised the café sign. Shifted the direction board into the opening frame. Added diffuse furniture contacts, potted plants, wall displays and collision under suspended lamps.
- In `references/lantern-night`, additive glow from indoor shelf signs turned most of the alley yellow. Limited spill to the exterior signs and shortened the falloff. The matched `references/lantern-night2` and `references/lantern-sunset` captures show individual warm and cool reflection bands. Both 1600 × 900 auto runs had no console errors and per-view p95 at most 16.8 ms in 12-frame samples.
- The keyboard route in `references/lantern-route.log` moved continuously from the entrance to Z 7, through the studio to X −56.08, across to the bar at X −34.88, back to the lane and on to Z −7.08 before returning to Z 18.04. The first 5.2 s test timeout expired at Z 17.88 on the final 25 m leg. An 8.2 s allowance completed it at the same walking speed. The controller tests also cover the aisle behind the bar, both courtyard exits and the return to Anteiku at 30 and 120 Hz.
- Chrome 159.0.8154.113 on macOS with WebGPU reporting Apple Metal 3, 2560 × 1440 Ultra. The 12 repeated route views in `references/lantern-route/samples.json` had 42 frame intervals each, median 16.7 ms, maximum per-view p95 16.8 ms, final JS heap 234 MB. In `references/lantern-final/samples.json` the 16 daylight views had 36 intervals each. Median 16.7 ms throughout. Ward, alley arrival, aerial and avenue p95 reached 33.3–33.4 ms. Other p95 values were 16.7–16.8 ms. Final heap 249 MB. No page errors. These short browser frame intervals include presentation pacing. Occasional missed frames mean the 16.67 ms target is still open. Heap snapshots alone cannot verify GPU memory stability. Windows and mobile were untested in this pass.
- Final daylight captures under `references/lantern-final` include `ward`, `gate`, `studio`, `details`, `bar`, `drinks`, `garden`, `bird`, `arcade`, `bay`, `duel` and `underground`. The new gate and both doorways remained clear. The duel prompt and underground return were visible. Repeated shop silhouettes and window grids remain visible in the skyline. The original transport, fight and arrival checks and the new tests passed with 45 tests across the five selected suites. Whole-project checks belong to the shared integration pass.
