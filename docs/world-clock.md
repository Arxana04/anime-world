# Daylight arrivals and the world clock

28 December 2026 • [Travel continuity, #25](https://github.com/JayDev-27/anime-world/issues/25)

## Reference and interaction study

The original shared Day / Night setting pauses the solar cycle at one of four times. Seoul, Tokyo Ghoul and Chainsaw Man had separate late arrivals. The port and desert have private solar schedules, and some regions pause simulation while a dialog is visible. The [original controls](playing.md) assigned the physical key below Escape to the traveler menu.

Reviewed twice on 28 December 2026. The screenshots show the front view of the time picker. Individual screenshot dates and artists were unavailable. The links credit the publishers. Study copies are kept in the ignored `references/detail/timearc/` directory.

| View | Evidence | Limits |
| --- | --- | --- |
| [GameWith, courtyard walkthrough](https://gamewith.net/genshin-impact/article/show/34280), 2 | The scene remains visible. A dial separates noon and midnight by half a turn. A later time can fall tomorrow. | Still frames do not show drag thresholds or how the game models time. |
| [HoYoLAB, day view](https://www.hoyolab.com/article/32295408), 10 and [night view](https://www.hoyolab.com/article/16305893), 11 | The chosen time is distinct from the current one. Confirm and close are separate actions. The controls need contrast in sun and moonlight. | No inference about saved progress, touch input or resource costs. |
| [Gamerch editorial team, seaside quest](https://gamerch.com/genshinwiki/845889), 0 | The bright horizon is still readable behind the control. | Crop and aspect ratio vary. |

## Original design and test plan

Use the existing gold, indigo and parchment palette. Draw a 24-hour astronomical dial with a separately painted sky, cloud bands and stars in SVG. The face runs clockwise through 12, 18, 00 and 06. Indicate the departure time and sweep to the next occurrence of the selected minute. A second turn can extend the wait up to 48 hours. Provide minute nudges, keyboard and touch operation, cancel and explicit confirmation. Keep a full view of the changing light during the forward transition. Respect reduced motion.

Keep the original Traveler menu on tilde, backquote and the compass. Show the local hour in a labeled World Clock button below the portrait. Keep the nine shortcuts together, with Characters focused first. Restore the menu and focus on Clock after a cancellation. Resume play directly after an accepted wait. Trap modal input, release movement and pointer lock, clean up on travel and leave fixed-light preferences and campaign progress untouched. The clock affects one visit. New maps start by day in Cycle. A fixed preference or an explicit time link remains intentional.

Check morning, midday, sunset, midnight, rollover, cancellation, local port and desert time, reduced motion, fixed-light recovery and return trips. Check a narrow touch screen and a full 2560 × 1440 frame. Use the same starting camera at each gate and expedition in Auto, and daylight detail shots at tree, canopy and skyline distances.


## Verification on 28 December 2026

Chrome for Testing, Apple Metal 3, WebGPU, Auto graphics, display scale 1. The first run used a direct keyboard shortcut, since replaced by the original Traveler menu. Tests canceled sunset, waited past midnight and returned to daylight. The first destination of each desktop run also dragged through midnight into the second day and back. Check with `node scripts/verify-clock.mjs` against a running server using `ORIGIN` and `SHOTS`. The menu supports an emulated touchscreen through `--touch` and a WebGL 2 fallback through `--gl`.

| Coverage | Browser evidence in ignored references | Result |
| --- | --- | --- |
| 17 entrances plus all 9 outer maps | clock-primary, clock-outlying at 1600 × 900 | All reported day on entry. All completed the night and daylight round trip. |
| Chainsaw Man, Solo Leveling, Tokyo Ghoul | clock-1440 at 2560 × 1440 | All completed the same sequence. |
| WebGL 2 | clock-gl at 1280 × 720 | Solo Leveling and Tokyo Ghoul passed. |
| Emulated touch | clock-mobile1 at 568 × 320 and clock-touch at 812 × 375 | Chainsaw Man, Hidden Leaf, Solo Leveling and Tokyo Ghoul passed without dialog overflow. Real phones remain untested. |

Day refers to solar time. Indoor lanterns, cave light and the outer void retain their own atmosphere. These controls tests are separate from sustained performance measurements.

### Traveler menu correction

The first shortcut displaced the existing panel. The corrected version keeps both backquote and Shift+backquote on the Traveler menu. The compass opens that same panel. A World Clock row under the portrait shows the local time above the original nine shortcuts. The clock only appears when a realm has supplied a time source. Arrow Up from Characters selects it. Cancel restores Clock focus in the menu. Confirm returns directly to the scene.

The updated browser check asserts that the first key opens the menu, the clock does not cover it, all nine shortcuts remain, the time label fits, and cancel, reopen, keyboard navigation and confirmation work. The earlier capture sets above describe the original lighting pass. The corrected flow passed at 2560 × 1440 in all three priority cities (`menu-review-1440`), on WebGL 2 in Solo Leveling and Tokyo Ghoul (`menu-review-gl`), and via touch at 568 × 320 and 812 × 375 (`menu-touch-try`, `menu-review-touch`). All captures and browser reports stay under ignored `references/`.

The title now mounts only the meadow canvas before choosing a traveler. The interface test follows that canvas through story and free roam. On WebGPU it passed 18 automated accessibility checks, including the clock slider, and the keyboard round trip from Characters through World Clock and on to Realm gates. The photo check produced a nonempty PNG. The story checkpoint was unchanged.
