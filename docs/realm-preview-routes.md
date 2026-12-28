# Free-roam routes for realms 07–09

Follow the current [roster](roadmap.md), [#65](https://github.com/JayDev-27/anime-world/issues/65), [#25](https://github.com/JayDev-27/anime-world/issues/25) and [#62](https://github.com/JayDev-27/anime-world/issues/62). The issue numbers and historic save slots differ from the current order. These previews leave story rings, alliances and bonds untouched. Each realm owns its geometry, source studies, scale diagram, original layout and waypoint data. The shared preview controller owns the traveler and portal controls.

| Study | Additional integration reference viewed 27 Dec 2026 | Camera check |
| --- | --- | --- |
| [Solo Leveling](realm-07.md) | [Seoul Metropolitan Government, June 2023 upload](https://mediahub.seoul.go.kr/archives/2008458) | Look across the river toward the lit skyline. Use the color separation between bank and towers. The image does not establish road dimensions. |
| [Chainsaw Man](realm-08.md) | [one_president, 4 March 2024](https://one-president.hatenablog.jp/entry/2024/03/04/023257) | At shoulder height check awnings, lanterns and the strips of sky between shops. A modern image cannot establish period signage. |
| [Dragon Ball](realm-09.md) | [Wulingyuan gallery, UNESCO World Heritage Centre](https://whc.unesco.org/en/list/640/gallery/), Ko Hon Chiu Vincent, date unknown. Also reviewed the Yuanjiajie panorama by R. Scapinello. | From above compare the separation of rock columns, tree crowns and receding hills. The flying route is an original concept. |

## Shared movement plan

Use metres, Y up, a 0.32 m traveler radius, and a swept step no longer than 0.14 m. A portal opens along local +Z. Its arrival is 6.8 m from the centre. Each navigation stop provides a heading and optional floor hint. At the tower use the hint to tell a lower platform from a sanctuary directly overhead. On the ground, steps and wall checks use the traveler's current elevation. In flight, gravity resumes on a second double tap. Open sea, landing, swimming, diving, the climb back out and missed landings all need routes back. The atlas and links share the same stop IDs.

Keep the established HDR and lighting stack. Use the same body, party, controls, combat, V view and returning residents. Verify direct loads, every atlas stop, local passage pairs, key prompts, gate returns, the shared companion, phone landscape controls and reloads. Measure at 2560 × 1440 and record the limits separately from the campaign checklists.

## Integrated review · 28 December 2026

[Explore Realms](captures/realm07/selection.jpg) opens all three previews. Choose a numbered pin to preview it or use a destination row for immediate travel. Leader lines preserve the exact destination where markers overlap. Each realm has an open sea beyond its chart. Maps and travel do not modify story progress or character ownership.

| Realm | Stops | Residents | Local links | Views checked |
| --- | ---: | ---: | ---: | --- |
| 07 | 23 | 9 | 8 | [Gangnam](captures/realm07/solo-gate.jpg), [Double Dungeon](captures/realm07/solo-dungeon.jpg), [castle](captures/realm07/solo-castle.jpg), [Jeju](captures/realm07/solo-jeju.jpg) |
| 08 | 22 | 10 | 6 | [Bureau](captures/realm08/chainsaw-bureau.jpg), [alley](captures/realm08/chainsaw-alley.jpg), [café](captures/realm08/chainsaw-coffee.jpg), [shrine](captures/realm08/chainsaw-shrine.jpg) |
| 09 | 15 | 12 | 12 | [Flight](captures/realm09/dragon-flight.jpg), [tower](captures/realm09/dragon-korin.jpg), [Lookout](captures/realm09/dragon-lookout.jpg), [Snake Way](captures/realm09/dragon-snake.jpg), [planet](captures/realm09/dragon-planet.jpg) |

Chrome traveled to all 60 stops through the atlas. The check placed the traveler near each of the 26 local transfers and pressed F to verify destination, position and level. It also exercised dialogue with a resident, V view changes, Q combat, swimming out past the chart and traveling back in each realm. Double-tapping Space started flight in Palm Valley. Holding C landed the traveler. Separate movement tests walk the full sky road in both directions and check dashes, diving, climbing out and platform and ceiling collisions.

The [WebGL 2 fallback](realm-preview-gl.json) used selected cameras and all 26 local transfers. The [production touch check](realm-preview-touch.json) at 844 × 390 used Chrome touch emulation. It selected the first realm through the title menu and opened the others directly. It checked the settings panel, opening, closing and using the atlas, jumping and double-tap flight. An earlier view had the camera and jump controls over the atlas. The [updated touch view](captures/realm09/touch.jpg) keeps the controls behind it.

### Native frame times

Apple M2, Chrome 159.0.8154.113, WebGPU, High, 100% render scale, 4× MSAA. Chrome captured 90 consecutive requestAnimationFrame intervals at each of the 60 stops and three returns. The script held forward after the camera settled and checked the 2560 × 1440 drawing buffer. [All samples](realm-preview-frames.json) include distance traveled, interval and submission timing, triangle and draw counts and JS heap estimates. A short approach may end at a wall. This check does not include loading time.

The table shows the range of per-route measurements. The over-budget column counts browser intervals longer than 20 ms. Submission intervals measure time between renderer events and can vary even on a steady display cadence. No hardware GPU timer or physical display capture was used.

| Realm | Samples | Median ms | p95 ms | Longest ms | Over 20 ms | Submission p95 ms | JS heap MB |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| Solo Leveling | 24 | 16.7 | 16.7–16.8 | 16.8 | 0 | 17.1–17.9 | 185–245 |
| Chainsaw Man | 23 | 16.7 | 16.7–16.8 | 16.8 | 0 | 17.3–17.7 | 177–587 |
| Dragon Ball | 16 | 16.7 | 16.7–16.8 | 16.8 | 0 | 17–17.6 | 655–676 |

The [initial run](realm-preview-initial.json) and [first combined run](realm-preview-before.json) show sensitivity to system load. West City fell from 606,097 triangles in the isolated street view to 473,465 on the new route. Its framing and geometry also changed. The [longer walk](realm-preview-details.json) measured 16.7 ms median and p95 over 420 intervals. The full sweeps include occasional misses. These samples do not establish sustained 60 FPS on every route. The phone run used touch emulation. Physical phones, Windows and discrete GPUs remain untested.

### Visual checks and limits

- Seoul now has [clearance under the Han River spans](captures/realm07/solo-river-water.jpg), shaped emergency vehicles, [snowy boughs and tracks](captures/realm07/solo-red-gate.jpg) and a [ribbed hive](captures/realm07/solo-hive.jpg). The script crossed beneath all three decks before returning to the local gates. The upper office façades remain exterior scenery and the dungeons use a fixed seed.
- Tokyo has a [lit cinema](captures/realm08/chainsaw-theater.jpg), [memorial path](captures/realm08/chainsaw-graveyard.jpg), and separate upper and [lower river routes](captures/realm08/chainsaw-below-0.jpg). Chrome walked each bridge and swam below it. The doors suspended over the field are intentional. The hotel loop uses a travel link.
- In [West City](captures/realm09/dragon-west.jpg) the cross street stays open. The [lab](captures/realm09/dragon-lab.jpg) has sliding doors, a moving orbital model and a [curved roof landing](captures/realm09/dragon-roof.jpg). A [pier](captures/realm09/dragon-pier.jpg) leads out from [Kame Island](captures/realm09/dragon-island.jpg). Chrome walked it, dropped into water, [swam beneath](captures/realm09/dragon-piles.jpg) and reached the bank. [Northern Command](captures/realm09/dragon-ravine.jpg) has a marked approach and radar array. Tower shells use a radial landing profile. Small projecting trim, vegetation and sloped props have approximate contact shapes. Most city towers are exterior scenery.

### Portal returns

The [six crossing test](realm-preview-crossings.json) starts in Seoul, visits Tokyo and Palm Valley, returns to Seoul, then reverses the route. All six trips used the in-game portal menu. The browser checked the traveler’s exit position 6.8 m in front of the gate. Heap values after garbage collection were measured between trips, separately from the timing run. They do not include all GPU allocations.

| Return | Destination | JS heap MB before collection | JS heap MB after collection | Array buffers MB |
| ---: | --- | ---: | ---: | ---: |
| 1 | chainsaw | 266.8 | 30.0 | 145.8 |
| 2 | dragon | 481.3 | 34.3 | 172.0 |
| 3 | solo | 458.6 | 35.6 | 145.1 |
| 4 | dragon | 217.5 | 34.9 | 172.0 |
| 5 | chainsaw | 459.4 | 33.0 | 147.0 |
| 6 | solo | 437.0 | 36.3 | 145.1 |

### Reproduction

Use the dev server on port 5174 for the first four runs. The touch run uses a production preview on 4319. Run the checks one at a time. Set ORIGIN when using other ports.

```sh
SHOTS=references/roam-native node scripts/verify-roam.mjs --sweep
SHOTS=references/roam-detail node scripts/verify-roam.mjs --details
SHOTS=references/roam-cross-after node scripts/verify-roam.mjs --cross
SHOTS=references/roam-gl-after node scripts/verify-roam.mjs --gl
ORIGIN=http://127.0.0.1:4319 SHOTS=references/roam-touch-after node scripts/verify-roam.mjs --touch
```
