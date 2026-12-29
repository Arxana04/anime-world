# Tempest entrance and forest floor

28 December 2026 · Realm 13 · [#16, third-person collision and camera](https://github.com/JayDev-27/anime-world/issues/16) · [original study](realm-13.md)

The acceptance check here is an unobstructed arrival near a wall, a clear path out and back, and a repeat of the same camera after the change. This is a local follow-up to the existing camera milestone. It adds no campaign reward.

## Views examined

The local files and their source links are in ignored `references/tempest-entry/`. The game loads none of them. Dates refer to publication where known.

| File | Source | Observation and limit |
| --- | --- | --- |
| town0 | [Yes, Anime Collector](https://animecollector.com.mx/2024/09/09/onoce-la-ciudad-jura-tempest/), 9 September 2024 | High oblique over the city. A broad open route passes between dense blocks to a wooded circle. No detail of individual planting pits. Frame artist unknown. |
| town3 | [Cultture](https://www.cultture.com/aquella-vez-que-me-reencarne-en-una-baba-10-cosas-que-la-diferencian-de-otros-animes-isekai), undated, artist unknown | Along a market at sunset. Lanterns hang above projecting awnings and dark frames. Location uncertain. Use for the layering of details only. |
| plant1 | [Flora Conservation, Busto Arsizio](https://www.floraconservation.com/progetti/BUSTO-ARSIZIO-Le-vie-del-centro/), photographer and date unlisted | Along a paved lane. Pale transverse courses divide planted bays from the uninterrupted passage. Young trees give little guidance for mature spread. |
| plant2 | [Jens Kalaene, picture alliance, in Katharina Petzholdt's article](https://www.myhomebook.de/pflanzen/baumscheibe-stadt-bepflanzen), 17 March 2023 | Street level in Berlin. A low radial stone ring frames mixed blooms around a broad trunk. Dimensions estimated. |
| plant3 | [Kreisstadt Unna](https://klima-unna.de/), photographer and date unlisted | Close side view. Two staggered stone courses, exposed dark soil and sparse flowering clumps. A raised variant, too high for the main route. |
| wood1 | [Diane Barker, The Understory](https://emergencemagazine.org/essay/the-understory/), undated | Looking down into mossy roots with leaves trapped between ridges. Species uncertain. |
| wood3 | [Visit Epping Forest, Essex Way](https://www.visiteppingforest.org/things-to-do/the-essex-way-p1389431), photographer and date unlisted | Low view across backlit bracken. Ground plants catch light in irregular patches between trunks. No scale reference. |

## Build plan and original concept angles

In `references/clock-primary/tempest-start.jpg` the viewer looks west from about (9.17,79) at the traveler (4.2,79). The near lamp at (8.03,78.68) occupies much of the view and its partner lines up with the traveler. Keep the entire approach free. World distances below are metres.

```
West-facing section, z = 79, ground y = 4
shop       stall          traveler    camera  portal
−15.5      −10.47            4.2        9.17    11

Reverse view toward south gate, positive z
  71.68   street trees x ±12, low stone rims and blooms
  79      portal crossing
  84–86   shaded verges beyond pavement, paired lamps x ±8.03
  88      gatehouse inner faces with timber and shaded windows
  93      gateway axis x 0, keep the 14 m opening
```

These reverse angles and planting positions are design choices. Add a border to the paving, backed timbers and soft amber lanterns to the market side of the gate. Plant into dark soil with low segmented stone edges. Keep the trunk collision and add a walkable lip where needed. Keep fresh trees after the seeded scatter so distant placements remain stable. In Jura Forest at (−256,19), retain the path, arch and standing trees. Run tapered roots and folded leaves along the inner tree row on the flat pad. Batch fine details at short range.

Test the actual portal emerge direction, lateral camera clearance, both ways through the gate, trunk contact, ground heights and free forest aisle. Compare the arrival, market approach and forest at matching daylight. Coordinating QA handles browser captures and performance.

## Eurazania follow-up

An audit of the 614 planned tree centres found four amber trunks inside the houses at x 229 and 283. In the earlier `references/tempest-ultra/tempest-eurazania.jpg` the leaves appear above the roofs. [Comic Natalie, episode 25](https://natalie.mu/comic/gallery/news/411860/1516402), artist and publication date unverified, shows an elevated view of rectilinear roads in a warm valley. The lone foreground tree has a yellow crown. The image (`lion1`) supports the palette only. The actual trees in this plaza are an original design. The other search hits were unrelated coastal film views.

Move the two rows into the paved space between the columns and houses, 17.24 m either side of x 256. Use offsets −2, 6.5 and 19.6 from z 256. Keep the span between the columns free and retain all six tree slots. Use the low market rims and check every trunk against ground-level walls and the sightline from (256,287).

## Canopy check

A second local probe projects level-one broadleaf vertices into collision volumes above 1.9 m, ignoring the tree trunks themselves. This catches leaves inside frontages that the test at ground level misses. Compare the first run in `canopies-before.json` to the follow-up `canopies.json` under the study directory. Test shorter alley trees centred in Falmuth's 5.54 m gaps and move the two eastern pond oaks toward the bank. Keep Falmuth's two rows of buildings, the lake steps and every fast-travel target. The [realm study](realm-13.md) has the Falmuth skyline and pond references.

## Changes after the first comparison

The first daylight run (`references/tempest-road-check`) showed the traveler clearly but exposed the eastern herb counter covering part of the portal on the return. Its centre now sits at (10.47,73.15). The crossing at z 79 has 0.62 m of tested clearance to either side of the camera line. The last lamps are at (±8.03,85.1). The gatehouse now faces the market with a second set of windows, timber bracing and hanging lights.

The first row of trees brushed the shop awnings. The ten trees now stand at x ±10, generally 4.08 m north of each shop centre. Their rims are 15 cm high. The last eastern bed has extra separation from the shifted stall. The local `check.mjs` probe sampled 24,920 market tree vertices against the façades, awnings, stalls and banners with no overlaps after the adjustment. In `references/tempest-road-final/close.jpg` the market bed sits between the banner and the shop. In the corresponding forest image, irregular grass, leaf litter and mushrooms break up the straight lines seen in the first run. The broad central path stays open.

The map-wide follow-up moved the Falmuth trees into the centre of the alleys, reduced the sanctuary and gate crowns, and kept the nearest orchard row clear of the balconies. Three wild willows grew into the outer corners of Blumund. A rectangular exclusion follows the homes. Three extra sampling attempts preserve the rest of the seeded positions. The first clean scan covered 611 trees. The final scan includes four more at Falmuth. In the ignored study folder, `audit.json` records no submerged trees or trunk intersections with other ground-level solids. The near and distant probes in `all-canopies.json` and `distant.json` found no sampled vertices above 1.9 m inside the remaining collision volumes. These are still geometry samples. They cannot rule out clipping between vertices, in the wind, or against decorations without collision.

All 57 checks passed in `test/tempest-entry.test.js`, `test/province.test.js`, `test/roam.test.js` and `test/realm-rules.test.js`. ESLint passed for the Tensura maps and new test.

## Last street comparison

The daytime pond view in `references/tempest-more` showed a single strip of exposed stair paving with an abrupt transition into lawn. Add low lamps beyond the two stair corners and flowering margins at (−60,−53 ± 5.5). In the Falmuth arrival view the alley trees are entirely behind the houses. Keep them, and try two pairs of small street trees in the gaps between lamps at x ±10, z 266 and 277. Check the resulting crowns before retaining them. These foreground plantings are inferred.

Retained the pond lamps, flowers and four oaks after repeating the same views. The second scan includes 615 trees. The daylight images in `references/tempest-last` show the lake approach between the flowers and the red banners still visible above the street trees. The landing itself remains a narrow strip of paving. Further down the slope the existing steps disappear under grass before reaching the water.

## Browser check

Chrome for Testing 160 on macOS, WebGPU reporting Apple Metal-3, automatic quality, 2560 × 1440 canvas. All eight shots in `references/tempest-last/samples.json` reported daylight. The entry is in `gate.jpg`, the opposite side of the arch in `gate2.jpg`, and the slightly lower return camera in `repeat.jpg`. Both the original post and the herb-stall overlap are gone. With only 32 frame intervals per shot these are short checks. The arrival median and p95 were 16.7 and 16.8 ms. The return gave 16.7 and 33.3 ms.

The first moving pass in `references/tempest-walk/results.json` used W and S from (0,104) to (0,68) and back through the gate, then (−256,19) to (−256,−25) and back through the forest arch. The traversal screenshots, overhead shot, market bed and return to the camera at (4.2,79) are beside the report. Gate p95 was 16.8 ms on entry and 16.7 on return. Forest p95 was 16.8 and 33.3 ms. All four medians were 16.7 ms. The largest frame interval was 33.4 ms. Reported JS heap was 232.6 MB after the forest return. The pond and Falmuth additions were made while that session was open.

The repeat on the final planting layout (`references/tempest-walk-final/results.json`) completed both round trips without browser errors. Each leg had a 16.7 ms median. Gate p95 reached 33.4 ms both ways, forest p95 reached 33.3 ms both ways and the slowest frame took 33.5 ms. The final JS heap sample was 228.5 MB. These frame intervals miss the 16.67 ms target in the tail. GPU memory, Windows and physical phones were untested.

## Lake Promenade correction

28 December 2026. The final pond shot showed the lawn hiding all except the top course. The deck collisions were there, but the higher terrain won the floor query. Review the high bank and straight flights on [Izhevsk's waterfront](https://iz-article.ru/article/1145/ehsplanada-i-naberezhnaya-pruda-v-izhevske) and the oblique [Ulsoor Lake edge from Explore Bangalore](https://www.explorebangalore.com/gardens-parks/ulsoor-lake). These real parks suggest broad masonry treads, paired edges and submerged lower courses. The photographers, publication dates and original dimensions are uncertain. See the second inspection of ignored `references/detail/parksteps` frames 0 and 2.

Keep the upper landing at (−55, −53) and the pond at y = −2. Use the terrain grid under the steps to lower a tapered strip under the entire stair, with 35 steps of run 0.54 m and rise 0.218 m. Keep an open central approach between the two lamps. Check every tread at both edges and the middle, then walk and sprint to the lake and return through the same flights. Compare the original camera, a side look over the rail, the waterline and the view up from the lake.


### Stair and swimming verification, 29 December 2026

The upper view initially hid most of the steps behind the landing. With the camera pitched down by 0.45 radians, both lamps still frame the path and the waterline is visible past the treads. The side view shows continuous paving. Looking uphill from the lake shows the entrance between the buildings. The new inlaid edge is flush along both sides. The dark line on each riser is a vertical face, removing the projecting lip that crossed the step below.

`test/tempest-promenade.test.js` casts 525 vertical rays against the built geometry at five lateral positions and three distances across every step. It checks the bank remains below that surface and the live floor agrees within 1 mm. Walking and sprinting down three lanes and back registered no blocking or air frames.

Run `REALMS=tensura LAPS=2 WIDTH=2560 node scripts/verify-city-routes.mjs` against a development server using `ORIGIN`. Both trips went from (−53, −53) through deep water beyond x = −79 and returned to the upper landing at y = 4.03. Swimming rose above 0.99 in the lake and returned to zero on land. The four legs covered 1,396 frames in Chrome for Testing 160.0.8195.19, WebGPU Metal 3 on the Apple M2, Auto, native 2560 × 1440. The median was 16.7 ms, p95 was 16.7–16.8 ms, peak was 16.8 ms and the final JS heap sample was 238 MB. The browser recorded no errors. See the local `references/post-houses` and `references/pond-angles` sets. This short water route is separate from the earlier gate and forest results.
