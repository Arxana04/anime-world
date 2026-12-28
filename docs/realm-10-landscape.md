# Realm 10 landscape study and build plan

[Milestone #66](https://github.com/JayDev-27/anime-world/issues/66) covers a route over the wall and through the gate to open country. This study concerns only the terrain, roads and planting outside the town.

## Views checked on 28 December 2026

- [Jatin Pandey's district, 14 December 2026](https://github.com/JayDev-27/shiganshina-district/tree/2ad96de/docs). The gate and flight views show a winding lane with wheat on both sides, rolling green terrain and groups of broadleaf trees. Roof and canal views give the skyline in reverse. The supplied implementation sets the scale.
- [Episode 1, 2013, still indexed by IMDb](https://www.imdb.com/title/tt2825724/). The image preview from under a tree shows a light meadow and scattered flowers with the distant wall beyond. It gives no surveyed distances. The individual still photographer is uncredited.
- [Arete Hunt's retrospective, publication date unverified](https://medium.com/%40aretehunt/the-scapegoat-an-attack-on-titan-retrospective-with-ren%C3%A9-girard-part-1-3b50e429e067). The low foothill view toward windmills shows alternating bands of vegetation and the wall's vertical buttresses. The article author may differ from the still artist.
- [Abrakadabra landscape gallery, artist and publication date unverified](https://abrakadabra.fun/42194-ataka-titanov-pejzazhi.html). The distant hills in the preview suggest amber and green bands broken by dark conifers. This may include fan art. Use it only for palette.

## Concept plan from supplied coordinates

Looking south, increasing Z in world units. The diagram is a proposed camera route, with terrain and plant contact taken from the supplied map.

```
                 north wall Z -130
               district (0, -20)
               radius 174 units
                south gate Z 154
            field (-49, 335)
                            field (141, 381)
       field (-108, 497)
```

Retain the seeded rolling contours, crop patches, paths and collision heights. Use the source's texture and vertex colour layers with wind deformation in Three.js nodes. Keep high detail close to the camera and cull distant planting by bounds and the wall. Check the view out of the gate at eye level, grass and field edges close up, the skyline on ascent and the reverse approach. Test shared ground samples, visibility on both sides of the wall and backtracking. Runtime frame measurements belong to the integrated route.
