# 10 · Shiganshina District

[Milestone 66](https://github.com/JayDev-27/anime-world/issues/66) · 28 December 2026

## Site and evidence

A quiet day before the breach, with the district occupied and both gate roads usable. The owner supplied [Jatin Pandey’s district](https://github.com/JayDev-27/shiganshina-district/tree/2ad96de), MIT, snapshot 2ad96de. The roof and canal views in that repository and its layout are the primary evidence for scale, wall intersections, weir, bridge widths and house placement. Preserve its geometry and procedural finishes in the shared explorer. Keep the standalone hunt and its progression separate.

Additional views consulted on 28 December 2026.

- [Tsujihaneta, 8 March 2022](https://tsujihaneta.hatenablog.com/entry/2022/03/08/040751) shows the overhead relationship of the enclosure, smaller red roofs and inner walls. Perspective prevents a reliable measurement.
- [Ruliweb episode discussion](https://m.ruliweb.com/family/211/board/300075/read/17613703) shows contrasts between half timbering, light plaster and the stone wall from street level. Exact district, image author and date unverified.
- [Toyo Keizai, Nördlingen](https://toyokeizai.net/articles/photo/907133?pn=18) gives an overhead real-world comparison for tiled roofs and pale church masonry. Photographer and date unverified. This is a material analogue only.

## Build plan

One unit is one metre. North is negative Z. The district has a straight rear wall at Z −130 and a southern arc of radius 174 centred on (0, −20). Walkable wall crest at Y 50. Preserve the five bridge crossings at Z −90, −30, 0, 30 and 70 across the canal at X −32. The market (0, 0) connects to the chapel (26, −10), inn (14, −36), smithy (−79, −99), garrison (15, 126) and south gate (0, 154). Verify the stair from X −141 to −55 on Z −120, the lift at (24, −120), parapets, gate approaches, fields, landings and paths back.

Use seeded masonry, wood grain, roof tile, ironwork and plaster, cloud shade, animated grass, flowing water and footsteps. Gate and door motion must match their collision volumes. Keep ceilings and floor supports separate for walking below a bridge, passing indoors and landing on pitched roofs. Run the shared third-person and V camera at market height, along the canal, above a roofline and on both sides of the gate. Check travel, return, reload, combat, portals, frame intervals and resource cleanup.

For the campaign, a bell heard before it is struck could mark the anomaly and the Bellkeeper’s Ring could be the single reward. These are design proposals. Leave existing bonds, powers, rewards and saves unchanged in exploration.

The [episode listing on IMDb](https://www.imdb.com/title/tt2825724/) includes a long view of roof pitch and wall scale from a 2013 episode. The gallery photographer and upload date are unknown. This establishes relative size of the rows and the skyline. Use the owner’s map for dimensions.

### Canal and lift revision · 28 December 2026

The supplied flat bridges filled the space under their decks with solid collision. [Seattle Design Commission, Universal Design & Public Open Space, 18 August 2011, p. 27](https://www.seattle.gov/documents/Departments/OPCD/DesignCommission/ProjectArchive/SeattleDesignCommission-2011.08.18UniversalDesignampPublicOpenSpacepresentation.pdf#page=27) gives two oblique views of a Venetian pedestrian crossing, including stone stairs, a masonry arch, pale coping and dock posts. This is a construction analogue. The central channel, spoke-like joints, 1.52 m deck and seven 19 cm approach steps on each end are an invented retrofit to the five existing crossings. Check ascent, descent, head clearance, swimming through all five arches, bank exits, the lift to Y 50 and re-entry from above. Retain the original district and gate alignments.

### Western warehouse and roofline · 28 December 2026

[City of Nördlingen, administrative report 2021, p. 118](https://www.noerdlingen.de/fileadmin/noerdlingen/Noerdlingen_Stadt/Dokumente/Formulare_Verwaltung/Verwaltungsbericht_2021_28072022.pdf#page=118) shows a timber stair balustrade meeting stone and a longitudinal walkway seen from eye height. The [municipal visitor guide, 16 November 2023, p. 4](https://www.noerdlingen.de/fileadmin/noerdlingen/prospekte/pdf/2023-11-16_flyer-angebote-fuer-gruppen_Homepage.pdf#page=4) and [Komoot route photograph, date and photographer unknown](https://www.komoot.com/sv-se/smarttour/1424251298) show the half-timber brackets and scale of the adjoining tile roofs. These are construction references, not plans for the district.

The warehouse at (−124, −101) has a cargo canopy along its south side. Use the clear west lane for an invented service stair. From (−134.85, −92.6) run north for 11.88 m with 33 treads to a 6.42 m landing. Turn east at Z −105.56 and follow the existing tiles to the ridge at Y 15.775. Use worn oak, dark diagonal bracing, iron straps, masonry feet and a lantern. Preserve the canopy, chimney, gutters and randomly generated surrounding plots. Match each stair, guard and landing to its own solid. Test both directions with walking controls, flight landings, a view across the roofs and a Wall Maria camera above the adjacent parapet.
