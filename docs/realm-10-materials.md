# Shiganshina surfaces and water

[Milestone 66](https://github.com/JayDev-27/anime-world/issues/66) covers a quiet visit to the intact district. These studies concern the environment. The traveler and controls come from Anime World.

## Views studied

* Jatin Pandey, 14 December 2026, [canal](https://github.com/JayDev-27/shiganshina-district/blob/2ad96de9e39eac365cadf55a126758c61ed0ff51/docs/canal.jpg). From just above the water, blue-green shallows reveal individual cobbles. Broken reflections cover only part of the surface. The wake is bright near the traveler. The image does not establish wave timing.
* Jatin Pandey, 14 December 2026, [roofs](https://github.com/JayDev-27/shiganshina-district/blob/2ad96de9e39eac365cadf55a126758c61ed0ff51/docs/roofs.jpg). An oblique roof view shows staggered courses, a sheen on the curved lips, irregular color, painted shutters and a darker masonry skyline. Sun elevation is uncertain.
* [Prime Video, L'Attacco dei Giganti](https://www.primevideo.com/-/it/detail/LAttacco-dei-Giganti/0J3OTJAN6KC2NV157JXI5G0TCD), publication date and individual artist unspecified. The embarkation scene places the stone quay well above the waterline with broad, gently broken reflections. The crowd and staging are outside this study.
* [Aerial view via Pinterest](https://www.pinterest.com/pin/614108099190528517/), original artist and publication date uncertain. The warm roofs read as clusters against a cooler wall, with a narrow, straight channel visible from above. This secondary illustration provides color and silhouette cues only.

## Plan and inferred angles

Distances follow the source repository in metres. The canal follows x = −32 from z = −130 to 78. Its bed is at −1.13 and its undisturbed water at −0.148. Five bridge crossings sit at z = −90, −30, 0, 30 and 70. The fountain is at the origin. Keep the original wave coefficients for the hulls and the visible sheet, and leave collision and traversal to the realm controller.

Concept section looking north from a bridge, inferred from the district code

```
timber and plaster       stone      10 m canal       stone
                            |      ~~~~~~~~~~~~       |
                            |______cobble bed_________|
```

Retain the seeded 512 texel material layers, normals, varying roughness, contact darkening, roof orientation and cloth motion. Preserve instanced cells and limit the reflected view to the canal vicinity. Compare cobbles from the bank and while entering the water, then view the market from a roof and the district from wall height. Move back across the bridge, exit and re-enter. Check shadow seams, scale, clipping and material disposal. Frame time goals and browser evidence belong to the coordinated route review.
