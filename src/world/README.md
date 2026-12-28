# Realm folders

The [campaign order](../../docs/roadmap.md#ten-great-realms) defines the ten main directories. Additional free-roam settings follow those ten in the menu. Keep the map layout, structures, navigation, local lighting and environmental art for each realm in its own `maps/` folder. Its `character/` folder owns local NPCs, cast, costumes and behaviors. Empty folders reserve planned work only.

- [Naruto](naruto/main.js) loads the Hidden Leaf campaign. Keep its entry named `main.js` for the production launch and recovery checks.
- [One Piece](one-piece/game.js) loads Water Seven and Enies Lobby via `?realm=water-seven`.
- [Demon Slayer](demon-slayer/maps/) contains the Swordsmith Village study and preview implementation, and the [Infinity Castle](demon-slayer/maps/infinity-castle/) behind its ruined hall (`?realm=infinity-castle`, entry `demon-slayer/infinity-castle.js`).

- [Bleach](bleach/game.js) is the realm 05 slot. It loads the first Soul Society pass, via `?realm=bleach`, with [study](../../docs/bleach-study.md), [plan](../../docs/bleach-plan.md) and [review](../../docs/bleach-review.md).

- [Jujutsu Kaisen](jujutsu-kaisen/game.js) opens Cedar Hollow and the adjoining districts with `?realm=jujutsu-kaisen`. Add `&stop=station` for the entrance or `&stop=subway` for B5. See the [study and route checks](../../docs/realm-06.md).

- [Solo Leveling](solo-leveling/game.js) opens Gangnam at `?realm=solo-leveling`. Try `&stop=jeju` or `&stop=dungeon`.
- [Chainsaw Man](chainsaw-man/game.js) opens at Public Safety via `?realm=chainsaw-man`. Try `&stop=alley` or `&stop=coffee`.
- [Dragon Ball](dragon-ball/game.js) opens Palm Valley via `?realm=dragon-ball`. Try `&stop=korin` or `&stop=lookout`. Double-tap jump to fly.

- [Attack on Titan](attack-on-titan/game.js) opens Shiganshina at `?realm=attack-on-titan`. Try `&stop=gate` or `&stop=wall`.
- [Tokyo Ghoul](tokyo-ghoul/game.js) opens the 20th Ward at `?realm=tokyo-ghoul`. Try `&stop=anteiku` or `&stop=underground`.
- [Fullmetal Alchemist](fullmetal-alchemist/game.js) opens at `?realm=fullmetal-alchemist`. [Study](../../docs/realm-12.md).
- [Tensura](tensura/game.js) opens at `?realm=tensura`. [Study](../../docs/realm-13.md).
- [Frieren](frieren/game.js) opens at `?realm=frieren`. [Study](../../docs/realm-14.md).
- [My Hero Academia](my-hero-academia/game.js) opens at `?realm=my-hero-academia`. [Study](../../docs/realm-15.md).

Realms 07–11 share [controls and rendering](roam.js), [movement](../shared/roam-motion.js) and [route verification](../../docs/realm-preview-routes.md). These are free-roam previews with no campaign rewards.

Keep launch selection in `src/entry/` and campaign continuity in `src/story/`. Shared low-level geometry, procedural surface functions and the independent preview traveler live in `src/shared/`. A world can import those helpers without loading another world. Keep runtime references local to the source tree and keep external studies in `references/`.

Run `npm run check` after moving modules. Exercise the launch and recovery paths with `npm run verify:launch`. To check the One Piece preview, run a Vite server and point `SEA` at its base URL when running `node scripts/verify-follow.mjs`.

## Scope of each chat

All ten local project chats use this same checkout. The realm folder is the boundary for its maps and character work. Coordinate shared changes before editing the same file in two chats.

| Realm | Map code and assets | Character code and assets |
| --- | --- | --- |
| 01 Naruto | [maps](naruto/maps/) | [character](naruto/character/) |
| 02 One Piece | [maps](one-piece/maps/) | [character](one-piece/character/) |
| 03 Demon Slayer | [maps](demon-slayer/maps/) | [character](demon-slayer/character/) |
| 04 Black Clover | [maps](black-clover/maps/) | [character](black-clover/character/) |
| 05 Bleach | [maps](bleach/maps/) | [character](bleach/character/) |
| 06 Jujutsu Kaisen | [maps](jujutsu-kaisen/maps/) | [character](jujutsu-kaisen/character/) |
| 07 Solo Leveling | [maps](solo-leveling/maps/) | [character](solo-leveling/character/) |
| 08 Chainsaw Man | [maps](chainsaw-man/maps/) | [character](chainsaw-man/character/) |
| 09 Dragon Ball | [maps](dragon-ball/maps/) | [character](dragon-ball/character/) |
| 10 Attack on Titan | [maps](attack-on-titan/maps/) | [character](attack-on-titan/character/) |
| 11 Tokyo Ghoul | [maps](tokyo-ghoul/maps/) | [character](tokyo-ghoul/character/) |
| 12 Fullmetal Alchemist | [maps](fullmetal-alchemist/maps/) | [character](fullmetal-alchemist/character/) |
| 13 Tensura | [maps](tensura/maps/) | [character](tensura/character/) |
| 14 Frieren | [maps](frieren/maps/) | [character](frieren/character/) |
| 15 My Hero Academia | [maps](my-hero-academia/maps/) | [character](my-hero-academia/character/) |

The Naruto rescue imports the Titan animator from Attack on Titan. Cross-realm actors reuse the existing ensemble rig. The shared intro film and license texts remain in public. A folder can exist before its realm is playable.
