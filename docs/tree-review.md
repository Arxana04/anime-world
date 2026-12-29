# Tree and streetscape review

28 December 2026 • [Travel continuity, #25](https://github.com/JayDev-27/anime-world/issues/25) and [Seoul, #65](https://github.com/JayDev-27/anime-world/issues/65)

## Reference views

Viewed 28 December 2026, with the publisher credited where the photographer or capture date was unavailable. The numbers identify local studies in the ignored `references/detail/canopystudy` directory. Climate and species outside the photographed street remain uncertain.

| Publisher and angle | Observation | Use |
| --- | --- | --- |
| [Travie, Jongno](https://www.travie.com/news/articleView.html?idxno=54280), 0, straight down a lane | Branches rise behind the curb, splitting into overlapping fans. Light still reaches the street. | Check pedestrian clearance and gaps from eye height. |
| [Republic of Korea Policy Briefing](https://www.korea.kr/news/policyNewsView.do?newsId=148858652), 1, near the curb | The trunk is centered in a slightly recessed grate beside tactile paving. | Check soil contact and street scale. |
| [Maeil Business Newspaper](https://www.mk.co.kr/news/realestate/9860543), 4, Seoul sidewalk | A row of street trees frames the route. Trunks thin towards the top and irregular crowns touch. | Vary tree profiles, preserve long views. |
| [LIVE JAPAN, Yanesen](https://livejapan.com/id/in-tokyo/in-pref-tokyo/in-ueno/article-a0000167/), 7, roof level from below | Taller evergreen masses extend behind tile ridges. | Preserve the height difference between shrines and roadside planting. |
| [Hiroshima Peace Tourism, Tsuruhane Shrine](https://peace-tourism.com/en/spot/entry-326.html), 13, upward through boughs and [Wood.jp, Saikōji](https://wood.jp/8-jumoku/kyoju/wakayama/202106-saikouji-kuromatu.html), 14, full height | Dark forks carry uneven, flattened clusters with open air between tiers. | Check branch contact, lean and directional separation. |

## Build plan

Review the default daylight camera in every entrance and expedition. Sample planted routes from eye height, below the canopy and above the roofs. Preserve indoor, ice and desert biomes. Work at the existing tree coordinates and radius. Anchor the root level to the existing ground or bed, support asymmetrical crown lobes with tapered forks, retain negative space, vary silhouettes by world position and keep the path clear at traveler height. Share procedural surfaces and geometry batches. Check the edge of the shadow, near and far repetition, collision and travel back. Compare motion and frame times at 2560 × 1440.

## Day and night comparison, 29 December 2026

The paired arrival frames in `references/menu-realms` cover the 19 primary entrances and nine expeditions. The original camera is clear of trunks in those views. Different biomes keep their own planting. The castle interior, high walls, open water and bare district approaches do not all have trees. These captures check the view from each arrival. They do not cover every tree on every route.

- [Seoul](urban-study.md) has 58 curb trees. The new shop pass was checked separately at 2560 × 1440 in `references/clock-on-live`. Grates, trunks and forks leave the approaches to both shops, the taxi and the station accessible. The street shadows still work when returning from the subway.
- [The south road](bleach-south-road.md) now has 182 additional trees, 40 of them near-road shadow casters. The view between the groves keeps the road open. At flight height it is still possible to pass the camera through the tips of a tree.
- [Tempest](tempest-entry.md) has a 615-tree placement scan. The post on the default sightline and the stall conflict are gone. A second pass caught the grass over the lake steps. The stair and water route now have their own geometry and travel checks.

`test/solo-avenues.test.js`, `test/bleach-south-road.test.js`, `test/tempest-entry.test.js` and `test/tempest-promenade.test.js` cover the specific placement and movement changes. See the [moving route results](urban-study.md#moving-camera-check) for timing and device limits.
