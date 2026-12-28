# Automatic graphics and travel UI

Local verification plan, 28 December 2026. Related travel milestone [#9](https://github.com/JayDev-27/anime-world/issues/9).

## Starting observations

At 1440 × 810 Explore Realms had 502 px of content in a 470 px container. The centered list pushed the travelers up and hid the last row. At 568 × 320 the same problem hid the last destination and Back. Realm gates in the traveler menu used 1,726 px of height at 1440 × 810. The ivory loading screen used seven columns, separately positioned captions, and a hand-maintained seal order missing Infinity Castle.

## Plan

- Reflow the title into three columns on wide displays and two on tall phones, size each row from the space under the traveler, and keep the scenery fixed during keyboard navigation. Test the visible rectangles of every name, including first and last, after opening, closing, rotation and a return to title.
- Let the gates page alone widen inside the traveler drawer. Preserve its rail and focus return. Adapt the number of columns and keyboard movement to the viewport. Compose crossing art vertically with a central destination crest, place name, travel hint and a compact register of all destinations. Test every passage type, narrow screens, long names, reduced motion and touch.
- Keep High as the existing default. Auto is an explicit selection recorded in the version 2 preferences. Build the live renderer settings from the active location and saved choice. Keep the user's display preferences independent of local art direction. Switching presets, changing a graphics control and resetting must work without another page load. Preserve accessibility, time of day, FOV, HUD, input and sound.
- Start with native resolution, maximum sampling and detail, soft shadows, contact shading, bloom, atmospheric depth and the highest available reflections in the relevant scenes. Use local color grade, exposure, edge contrast, grain and glow informed by the environment studies. Check gameplay from shoulder height, close surfaces and skyline, including daylight and dark scenes. Monitor shader and memory costs on cold starts, fast travel and reversals. Keep local evidence in the existing references folder.

