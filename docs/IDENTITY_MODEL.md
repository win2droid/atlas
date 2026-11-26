# Domain identity model
> Type: Reference · Status: Planned · Verified against: no-git

## 1. Purpose and scope
Defines domain entities, IDs, relationships and ownership. It does not define API JSON payloads or database column types.

## 2. Definitions used in this file
| Entity | Definition | Stable identity |
|---|---|---|
| User | Email-OTP-authenticated contributor or moderator. | UUID. |
| Game | A canonical PC game title. | UUID plus unique slug. |
| GameRelease | Store/edition identity such as GOG or Steam release. | UUID plus source identity. |
| GameBuild | Exact version, patch/mod set and executable evidence. | UUID plus build fingerprint. |
| Frontend | Android launcher/compatibility frontend. | UUID plus key. |
| FrontendVersion | A released frontend build. | UUID plus frontend/version. |
| Device | Physical Android device model/variant. | UUID plus normalized model key. |
| DeviceVariant | RAM, region or hardware revision variant. | UUID plus variant key. |
| RuntimeComponent | Wine/Proton, FEX, Box64, DXVK, VKD3D, driver or related component. | UUID plus component/version. |
| BenchmarkConfiguration | Canonical setup for a game build on a device/frontend. | UUID plus configuration fingerprint. |
| TestScenario | Repeatable route, scene, duration and procedure. | UUID plus versioned scenario key. |
| BenchmarkRun | One actual execution of a scenario. | UUID plus session fingerprint when available. |
| Artifact | Original file or derived evidence blob. | UUID plus SHA-256. |
| Upload | A user’s submission event, even when it references an existing artifact. | UUID. |
| Submission | Review envelope containing a run, artifacts and attestations. | UUID. |
| BenchmarkMetric | A named value computed by a versioned algorithm. | UUID plus metric/run/version. |
| Recommendation | Scope-limited settings profile supported by approved runs. | UUID plus revision. |

## 3. Specification
| Relationship | Cardinality | Ownership rule |
|---|---|---|
| Game → GameRelease | 1:N | Release belongs to one game. |
| GameRelease → GameBuild | 1:N | Build belongs to one release. |
| Frontend → FrontendVersion | 1:N | Version belongs to one frontend. |
| Device → DeviceVariant | 1:N | Variant belongs to one base device. |
| BenchmarkConfiguration → BenchmarkRun | 1:N | A configuration may be used by multiple distinct runs. |
| TestScenario → BenchmarkRun | 1:N | Each run references one scenario revision. |
| BenchmarkRun → Artifact | N:M | Join records artifact role and provenance. |
| User → Upload | 1:N | Upload owner is retained even if artifact is deduplicated. |
| Submission → BenchmarkRun | 1:1 initially | One submission proposes one run for review. |
| BenchmarkRun → BenchmarkMetric | 1:N | Metrics record algorithm version and source samples. |
| Recommendation → BenchmarkRun | N:M | Recommendation records supporting runs and scope. |

## 4. Algorithms
For each entity, create a UUID. Create a fingerprint for duplicate detection only from normalized identity inputs with an explicit fingerprint version. Never use a configuration fingerprint as a run ID. A same-configuration new execution remains a new run.

## 5. Examples
Two users upload byte-identical ZIPs: both `Upload` rows retain separate owners, but the content-addressed `Artifact` can be shared privately. If the normalized session fingerprint also matches, the new submission is linked as a duplicate candidate. If the configuration matches but a new session ID/timestamp and new telemetry establish a separate run, create a separate `BenchmarkRun`.

## 6. Forbidden
Never merge users because of shared artifacts; never merge benchmark runs solely because configurations are equal; never expose private artifact ownership from a public benchmark page.

## 7. Extension points
Frontend identities, runtime component categories, game editions and hardware aliases can be extended through curated registry entries. Breaking identity changes require a migration and fingerprint version increment.

## Open items
none

## See also
See `00_DOCS_INDEX.md` for the documentation catalogue and reading order.
