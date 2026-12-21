# Studio cast transfer

Use the [form continuity checks for issue 15](roadmap.md) and [character study](shinobi-study.md). Source views are the local Morphora creator gallery and neutral Studio front and side renders from Arxana04/Morphora at 0b2e4e8 plus local revisions. Individual authors and dates are unspecified. The gallery configuration takes precedence over thumbnails.

Keep the supplied skinned parts, material colors, portrait atlas, hair and native proportions. Use the existing hip, shoulder, knee and hand controls for movement, preserve collision and compare the source and game with fixed light at front, profile and portrait distances. Preserve the party order with Neji in the second slot, migrate old Sasuke references and check story scenes, transformations and travel. Keep Alex shared and leave Anya untouched.

## Source and reproduction

The local Morphora checkout changed branches during verification. The recovery snapshot at `cece00d` (local ref `refs/local-backup/primary`) retains the gallery presets used for the transfer. The independent reference was served from that snapshot, without changing Morphora's working tree. A different branch may lack those presets.

Use the matching Creator development server with its assembled packages and set `MORPHORA_URL` to its origin. Run `node scripts/export-cast.mjs references/cast/repeat` to inspect a separate export. Omitting the output directory updates the six village characters and shared Alex. Run `node scripts/verify-morphora.mjs` to compare against independently assembled Studio models. The game runs from local assets without a Creator server.

The GLBs supply the visible meshes and skinning. Companion files preserve the exact joint transforms, inverse matrices, normalized attribute corrections, portrait settings and original hair control points. The shared runtime drives the native hair, materials and expressions. Hinata's sleeve and hood use Studio's arm elevation correction. Alex uses the default male v2 preset with a tee, shorts and bare feet. Neji inherits Sasuke's bond and remaining timer, with Byakugan and Eight Trigrams Rotation for his forms.

## Evidence

Each pair shows Studio on the left and Anime World on the right. The comparison checks mesh counts, indices by count and skeleton sizes, then compares RGBA values at 640 × 800 under matching lights. Motion uses the same recorded joint tracks on each model. Profile, rear, idle, walk and jump measurements are in the result files alongside the three saved views.

| Character | Front | Portrait | Sprint | Results |
| --- | --- | --- | --- | --- |
| Sakura | [Front](captures/morphora/Sakura/front.png) | [Portrait](captures/morphora/Sakura/portrait.png) | [Sprint](captures/morphora/Sakura/sprint.png) | [Metrics](captures/morphora/Sakura/comparison.json) |
| Kakashi | [Front](captures/morphora/Kakashi/front.png) | [Portrait](captures/morphora/Kakashi/portrait.png) | [Sprint](captures/morphora/Kakashi/sprint.png) | [Metrics](captures/morphora/Kakashi/comparison.json) |
| Hinata | [Front](captures/morphora/Hinata/front.png) | [Portrait](captures/morphora/Hinata/portrait.png) | [Sprint](captures/morphora/Hinata/sprint.png) | [Metrics](captures/morphora/Hinata/comparison.json) |
| Naruto | [Front](captures/morphora/Naruto/front.png) | [Portrait](captures/morphora/Naruto/portrait.png) | [Sprint](captures/morphora/Naruto/sprint.png) | [Metrics](captures/morphora/Naruto/comparison.json) |
| Itachi | [Front](captures/morphora/Itachi/front.png) | [Portrait](captures/morphora/Itachi/portrait.png) | [Sprint](captures/morphora/Itachi/sprint.png) | [Metrics](captures/morphora/Itachi/comparison.json) |
| Neji | [Front](captures/morphora/Neji/front.png) | [Portrait](captures/morphora/Neji/portrait.png) | [Sprint](captures/morphora/Neji/sprint.png) | [Metrics](captures/morphora/Neji/comparison.json) |
| Alex | [Front](captures/morphora/Alex/front.png) | [Portrait](captures/morphora/Alex/portrait.png) | [Sprint](captures/morphora/Alex/sprint.png) | [Metrics](captures/morphora/Alex/comparison.json) |

The production village run switched through all five party members and eight forms and returned to [Neji](captures/morphora/village/neji-portrait.jpg) without browser errors. The run preceded the final hair and shoulder corrections. Headless Chrome 159.0.8154.110 on Apple M3 via ANGLE Metal at 2560 × 1440 measured 33.3 ms median, 33.4 ms p95 and 33.4 ms maximum across 50 stationary frame intervals. Reported JS heap was 348 MB after switching. This misses the 16.67 ms target. Extended travel, other GPUs and mobile devices were not measured. Exact sample matches can still reproduce source clipping, including the [previously observed Sakura skirt overlap](sakura.md) at high knee lifts.

All 56 sampled pairs matched with zero differing pixels in the final run.
