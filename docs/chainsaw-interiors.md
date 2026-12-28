# Realm 08 · Rain district interiors

This is a detailing pass on the free-roam route from [the city study](realm-08.md) and [#25](https://github.com/JayDev-27/anime-world/issues/25). Checked the existing district, shared builder and third-person views under `references/districts8-start/`. Dispatch has blank CRTs, the coffee bar needs equipment, the apartment back wall is empty, the ward curtain track lacks supports and the eighth floor corridor repeats without a visible lift. The cinema already has a large train panorama.

## Photographic study · 28 December 2026

Dates are dates of review. Publication dates and individual photo credits are uncertain unless identified. These are reference angles for original drawn fixtures. Later equipment is interpreted for an imagined 1990s street.

| Publisher or photographer | Angle | Visible detail and interpretation |
|---|---|---|
| [Job Journey](https://media.job-journey.persol-hrpartners.co.jp/blog/Education-System-for-children-in-Japan) | back row towards teacher | Clock high above a broad chalkboard and desks in ranks. Invent a geometry lesson. |
| [Lyle Saxon via Livedoor](https://news.livedoor.com/article/detail/11276575/) | arriving at Shinjuku gates | Gate canopy, information band and a bright ticket office. Use machine gates already on site. |
| [Kyoto Kogyo](https://note.com/kyouto_kogyo/n/n197d8d8431ca) | across a data-entry floor | Paper stacks, chunky cream terminals and low partitions. Office date uncertain. |
| [BringYou](https://www.bring-you.info/zh-tw/mugiwaraboshi-coffee) | across the coffee bar | Paired siphon vessels and reflective stems. Use stylised stepped glassware. |
| [Tokyo Cowboy](https://www.tokyocowboy.co/articles/tokyo-style-raw-tokyo-living) | across a tatami room | Floor-level storage, scattered books and paper screens. Interpret at apartment scale. |
| [University Portraits](https://up-j.shigaku.go.jp/department/category09/00000000262901020.html) | view along a patient bay measured from the footboard | Bed rails and bedhead controls. May be a teaching room. |
| [Enjoy Niigata](https://enjoyniigata.com/en/spot/14441) | inside the projection room | Twin reels and metal shoulders. Rear gallery and lens position are imagined. |
| [Sera](https://note.com/serainparis/n/n2ef2c6e7fec7) | long view down the corridor | Repetition of warm lamps, mouldings and dark carpet. Contemporary styling. |
| [Tokyo Fact](https://tokyo-fact.com/detail%3D5785) | along freight aisle | Longitudinal steelwork and transverse beams. Sealed door and warnings are fictional. |

## Local plan

All dimensions in metres. Enter from positive Z facing the back wall. Preserve a path within one metre either side of X = 0. Keep access to F prompts from the corridor centre. Use existing daylight, textile, metal and timber surfaces and batch with the district atlas. New standing fixtures feed the shared wall index.

| Room | Local concept view |
|---|---|
| Bureau | Four rows across X ±4 and ±9. Add terminal controls and a case board at the back. |
| Café | Bar at X 4, booth line at −4.8. Siphons and a listening counter below records. |
| Apartment | Mat room at X 3, tea and books, rear shoji panels and a stereo. |
| Ward | Pairs at X ±7 under suspended tracks. Install bedside controls and charts. |
| Hotel | Recessed side doors at ±2.2, service call light and brass details around an endless carpet. |
| School | Board at Z −9.57 with clock and lesson diagrams. Add student notebooks and timetables. |
| Station | Departure headers at Z 0, paths to each gate and a network chart. |
| Warehouse | Braced overhead spans at Z −9 to +8 and marked freight. |
| Cinema | Screen at Z −9.57. Add proscenium and projection hardware near entrance. |

Inspect stationary and reverse views on the shared route. Check all local dimensions, supported solids, deterministic calls, link access, residents and camera clearance. Preserve the old portal return and leave performance reporting to the integrated measurement.

## Fixture checks

Targeted ESLint and both tests in `test/chainsaw-interiors.test.js` passed. The tests replay the fixture calls for all nine buildings, check rotated dimensions against each room and check new solids against the central walking path, residents and transfer points. A temporary in-memory integration with the district generator confirmed matching dry and rendered collision lists, finite vertex positions and valid indices. The shared browser run is responsible for the final views, camera behavior, movement and frame timing.
