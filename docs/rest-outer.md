# Eternal Rest · realm 07

[Issue 65](https://github.com/JayDev-27/anime-world/issues/65) predates the revised roster. This excursion continues [the free-roam breach study](realm-07.md) after a second opening appears above the water. A procession of empty suits still guards both shores. The missing light in the archive is visible over the opposite bank. This is an original anomaly for exploration. The proposed ring of passage belongs to the existing campaign plan. This map never awards a ring or touches journal data.

## Study · 28 December 2026

I compared the local barriers gallery (20, 22–24 and 26) and repose gallery including the Yen Press preview and Icelandic landscape studies. Dates below are review dates. The galleries do not establish original illustrators, photographers or publication dates for individual images.

| Source reviewed 28 December | View, evidence and uncertainty |
| --- | --- |
| [Epicstream](https://epicstream.com/article/solo-leveling-beru-vs-igris-who-is-stronger) and [GGWP](https://ggwp.id/entertainment/anime-manga/fakta-bellion-solo-leveling-00-4sdc9-g) | From low in the ranks, banks of black silhouettes break against lilac fire and pink cloud. The pictures do not confirm architecture here. |
| [Yen Press, comic volume 13](https://yenpress.com/titles/9798400902598-solo-leveling-vol-13-comic) | Tight human-scale panels contrast cool blue light and near-black shadow. No useful street plan. |
| [Chugong, chapter 265, translation mirror](https://www.novels.pl/novel/Solo-Leveling-WebNovel/265/Chapter-265-Part-1-Beru39s-memories.html) | A resident experiences darkness as a refuge. Translation provenance uncertain. I chose quiet pools and sheltered rooms between hostile spires. |
| [East Iceland, Stuðlagil](https://www.east.is/en/place/studlagil-canyon) and [Vatnajökull National Park, Svartifoss](https://www.vatnajokulsthjodgardur.is/en/areas/skaftafell/destination-svartifoss) | Gorge and frontal falls views suggest close-packed vertical joints and pale water framed by dark rock. The scale and symmetry here are invented. |

## Concept study and construction plan

One unit per metre. North is negative Z. Seed 7065. All elevations and missing angles below are original.

~~~
                   rear skyline of tapering lantern towers
  west archive        hall and open roof         east archive   z -120
      -84           -22 stairs   stairs 22            84
                         forecourt                              z -46
  basalt falls  ~~~~~~~ high bridge ~~~~~~~~~~ basalt falls      z  32
                       procession
                     split stone gate                            z 130
                        return                                  z 186

  section south to north
   gate     deck +3     ward       stairs from +3    roof +21
  _________========___________           /==========|
            lake -2                     /   hall    |
          ___bed -8___           ______/____________|
~~~

Use chipped hexagonal rock, masonry, metal fillets, inlaid paving, emissive crystal and windblown flowers. Frame the keep between the gate leaves. Look back through the high nave from the dais, west from the span into falling water, and south from the roof at both hours. Model stacked headroom under the bridge and roof. Register each solid and tread with the same transform used to draw it. Check the axis, both galleries, stairs, swimming under the span, landing and every atlas, shortcut and resident point with the shared movement controller. Browser review, reloads and device profiling coordinated with the other realms.

## Route review · 28 December

I compared the 12 default evening views in the local `references/rest-a/` and `references/rest-b/` runs. The first waterfall sat behind a bridge light and the traveler. A new spur from (-8,27) reaches the western lookout at (-58,27), with the wider cascade offset left of the traveler. The tree that covered the east stair has moved into the garden. The archives now have hanging lamp wheels, gilded book spines, two distinct backlit seals and candlelit desks. The hall has organ pipes, benches, candle rows and a blue lens. The gate frames the keep, and the eclipse appears to its left on the bridge.

The first movement pass found a pier on the swim line, stairs that cut off both archives and an extra lip at the roof edge. The center piers now stand 6 m downstream. The transverse walk goes through 6 m underpasses and the top tread meets the roof at Z -97. Seven tests in `test/rest-outer.test.js` cover these routes with the shared controller, including flight to the roof and walking back into the room below. The 12 atlas stops, nine residents and four shortcuts were checked for clearance.

The coordinating browser used Chrome 160.0.8195.19 with WebGPU on Apple M2 (Metal 3). The second evening pass at 1600 × 900 logged 16.7 ms median for each stop and 16.7–16.8 ms p95. Reported JS heap varied from 206 to 283 MB across navigations. There were no console errors in `references/rest-b/samples.json`. These short stationary samples leave sustained traversal, retained memory, mobile hardware and 1440p performance to the combined browser review. The cascades use animated surfaces, so close side views lack the depth of a fluid simulation. Contacts on the spires and ornamental blades use simplified collision shapes.

I also compared two fresh module loads on a four-metre grid over X/Z -320 through 320, sampling at heights 3, 21 and infinity. Floor and obstacle results agreed at all 77,763 samples. The simulation check does not cover persistence of campaign data.

The cycle starts at 19.6 hours, so the seven fixed-night shots in `references/rest-night/` look close to the default. I checked the separate six-shot noon series in `references/rest-day/` with the canvas light mode recorded as day. Brighter inlay, amber candles, pink foliage and the eclipse remain distinct. The noon run missed the frame target. At the same 1600 × 900 resolution, medians ranged from 16.7 to 33.3 ms with 33.3–33.4 ms p95 and JS heap of 186–244 MB. These timings are requestAnimationFrame intervals. The runs did not isolate GPU cost or control for other activity.

The morning views of the bridge, falls, nave and citadel in `references/rest-morning/` retain readable route silhouettes. Morning median intervals ranged from 16.7 to 33.3 ms, with p95 of 33.4 ms at three stops and 50.1 ms at the citadel. Reported heap spanned 206–241 MB. The timing target remains open.
