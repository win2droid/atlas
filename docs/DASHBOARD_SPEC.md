# Public and contributor dashboard specification
> Type: Reference · Status: Planned · Verified against: no-git

## 1. Purpose and scope
Defines public pages and authenticated contributor/moderator screens. Exact metric calculations and validity grades are owned by the companion benchmark-engine repository.

## 2. Definitions used in this file
| Term | Definition |
|---|---|
| Game explorer | Search and filter page for public games. |
| Compatibility matrix | Comparison of a game’s public run status by frontend/device. |
| Configuration detail | Full scoped frontend/runtime/game/environment configuration. |
| Submission timeline | Private contributor view of ingestion and moderation states. |

## 3. Specification
| Page | Audience | Primary fields | Filters/actions |
|---|---|---|---|
| Home/game explorer | Public | title, cover, genre/platform metadata, tested frontend/device counts | search, genre, frontend |
| Game detail | Public | releases/builds, compatibility outcomes, known issues, recommendation profiles | build, frontend, device, status |
| Device detail | Public | model variants, SoC, GPU, Android build ranges, verified runs | SoC, GPU, frontend |
| Run detail | Public sanitized | game build, device, frontend version, stack, test conditions, metrics, evidence grade | compare, report issue |
| Submit test | Contributor | game/build, frontend, upload, test scene, user-reported settings | create submission |
| Submission review | Contributor | status, extracted facts, unknown/conflicts, next action | confirm facts, withdraw |
| Moderation queue | Moderator | security state, parser report, duplicate matches, metric checks, risk signals | approve, reject, request changes |
| Admin catalogue | Admin | device aliases, frontend versions, parser coverage, source provenance | verify/update catalogues |

Public charts: FPS distribution, frame-time distribution, repeat-run variance, temperature/clock trend where valid. Every chart displays sample count, measurement method, device/frontend/game-build scope and comparability caveats.

## 4. Algorithms
Build page data from public projections only. Apply the same query filters to table and chart. A comparison view must group only runs with compatible game build/scenario and disclose differences in resolution, renderer, driver and thermal/power conditions.

## 5. Examples
A future IGI 2 game page may show a DroidDeck 0.7.11 configuration on a Legion Tab Gen 2. Until a sanitized fixture, persisted test record and validated FPS samples exist, treat this only as a design example; do not imply that a public IGI 2 run is already seeded.

## 6. Forbidden
Do not show raw user files, contributor email, private moderation notes, unverified values as facts, or a universal `best settings` badge without device/frontend scope and supporting runs.

## 7. Extension points
Additional page sections can be introduced by feature modules; keep metric definitions out of UI components.

## 8. Suggested stack (non-binding)

[PROPOSED] The accepted project stack is Next.js + TypeScript, FastAPI + Python, PostgreSQL, Python workers, Tailwind CSS, shadcn/ui and Apache ECharts. This is a non-binding implementation choice; contracts and behavior in this file remain authoritative.

## Open items
none

## See also
See `00_DOCS_INDEX.md` for the documentation catalogue and reading order.
