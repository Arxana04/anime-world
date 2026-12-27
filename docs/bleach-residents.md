# Soul Society residents · #63

## Study and plan · 27 December 2026

- [BLEACH animation production team, character index](https://bleach-anime.com/en/character/), undated, consulted 27 December. Squad affiliations and portraits inform the distinction between court duty, relief work and research. No individual likeness is used. The distribution of staff is a design choice.
- [The Fashiongton Post, Hakama](https://fashiongtonpost.com/hakama/), consulted 27 December. The standing front view shows overlapping lapels, pleats, broad leg openings and the waist tie. Back construction and movement are inferred.
- [The Metropolitan Museum of Art, Japanese kosode with cherry blossoms and butterflies](https://www.metmuseum.org/art/collection/search/61835), Edo period, maker unknown, consulted 27 December. Flat garment view informs the small repeating accents on dyed fabric. Historic clothing is a material reference only.

Keep the existing 1.77 m rig with shoulders around 1.39 m, hips at 0.957 m and ankle pivot at 0.07 m. Model crossed collars, bound cuffs, layered sashes, split trousers, leg wraps, cloth shoes and role-specific equipment in vertex colours. Use original faces and hairstyles with the project's shared skinning and lighting. Check the four approaches near radius 400, all barracks at 300, the academy at (−170,332), the four central landmarks and all 80 yards from radius 500 to 980. Keep the travel lanes free. Validate patrol clearances against the map and ground heights throughout each route. Check near and distant models, greetings, injuries, departure, return and resource cleanup. Compare the north gate in third person with the prior build and test at native 1440p.

## Review

[Previously at the gate](captures/bleach-residents/before-gate.jpg) and [the new watch](captures/bleach-residents/after-guard.jpg) use the same traveler position and camera. [Closer watch detail](captures/bleach-residents/final-guard.jpg), [medical post](captures/bleach-residents/final-medic.jpg), [research post](captures/bleach-residents/final-researcher.jpg), [class](captures/bleach-residents/school.jpg), [trainee](captures/bleach-residents/final-student.jpg), [grower](captures/bleach-residents/final-gardener.jpg) and [elder](captures/bleach-residents/final-elder.jpg) show original costumes. Residents share silhouettes and some equipment. Students now use four different appearances. A clearance check moved the end of the class line away from the wall.

There are 216 residents in 18 occupations. Their short patrols pause for greetings. Combat uses the realm's existing bystander rules and residents stay outside the playable roster. Close models switch to simpler geometry at 32 m. The 16 closest residents within 125 m are eligible to draw. Clothing is built during loading and released with the realm. Characters use soft contact shadows. The figures do not cast moving full-length shadows into the cached daylight map.

Chrome visited all roles at 1440 × 960. A separate movement check walked through the north gate watch and revisited the academy, Rukongai and the watch twice using the developer camera. Nine rigs sufficed on both circuits. There were no page or console errors. Automated tests sample the routes, check both geometry levels, exercise damage and return, and verify scene cleanup.

### Native 1440p

[Production measurements](captures/bleach-residents/bleach-residents.json) on Apple M2, Chrome 159, WebGPU, High, 2560 × 1440, one five-second movement sample per stop. The earlier flight run measured 48.6–57.2 FPS. This run was slower across all four stops. The runs were separate and do not isolate the cost of the residents. One hill frame reached 50.1 ms. Stable 60 FPS remains unresolved. Other devices were not tested.

| Stop | FPS | Median ms | p95 ms | Post-GC heap MB |
| --- | ---: | ---: | ---: | ---: |
| Seireitei | 38.08 | 33.3 | 33.4 | 34.39 |
| Hill | 40.40 | 16.7 | 33.4 | 31.58 |
| Rukongai | 43.11 | 16.7 | 33.4 | 31.55 |
| Manor | 37.20 | 33.3 | 33.4 | 32.15 |
