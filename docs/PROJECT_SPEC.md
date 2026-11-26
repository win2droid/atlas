# Win2Droid Atlas project specification
> Type: Explanation · Status: Planned · Verified against: no-git

## 1. Purpose and scope
Defines the product goals, non-goals, requirements and success criteria for a community-maintained PC-game-on-Android compatibility and benchmark database. Implementation details are owned by `ARCHITECTURE.md` and subsystem references.

## 2. Definitions used in this file
| Term | Definition |
|---|---|
| Public benchmark | A reviewed and sanitized record visible to anonymous visitors. |
| Contributor | An authenticated account that submits test evidence. |
| Submission | The upload and review envelope for one proposed benchmark run. |
| MVP | The first useful release, initially based on DroidDeck parser support. |

## 3. The explanation
[PLANNED] The product lets visitors search PC games and inspect Android device/frontend compatibility, runtime configuration, game settings, test methodology, measured performance and scope-limited recommendations. Authenticated contributors sign in using email OTP, upload diagnostics and submit evidence for validation and moderation.

### Goals
- [PLANNED] Normalize different frontend logs into one canonical configuration model while preserving per-field provenance.
- [PLANNED] Separate game identity/build, device/environment, frontend/runtime, game settings, test methodology and measured results.
- [PLANNED] Detect repeated uploads without erasing upload ownership or merging separate runs that happen to share a configuration.
- [PLANNED] Make benchmark comparisons reproducible and explicitly mark non-comparable tests.
- [PLANNED] Protect uploaded archives through private quarantine, local antivirus scanning and isolated parsing.
- [PLANNED] Support anonymous public browsing, email-OTP contributor accounts and moderated publication.

### Non-goals for the first release
- [PLANNED] No server-side execution of games or uploaded binaries.
- [PLANNED] No hosting or distribution of game installers, ROMs, copyrighted game files or user game binaries.
- [PLANNED] Restricted runtime AI analysis for benchmark diagnostics and malware/security triage; no AI-generated metrics or AI-only security/publication decisions.
- [PLANNED] No universal best-settings profile independent of device, frontend, game build and scenario.
- [PLANNED] No Docker requirement for local development; container deployment is deferred until server readiness.

### Requirements
| ID | Requirement | Acceptance evidence |
|---|---|---|
| REQ-001 | [PLANNED] Public visitors can search games and browse published results. | Web/API integration test. |
| REQ-002 | [PLANNED] Contributors authenticate with email OTP only. | Auth tests; no password flow. |
| REQ-003 | [PLANNED] Raw uploads remain private by default. | Storage access-control tests. |
| REQ-004 | [PLANNED] Exact-file and session duplicates are detected without merging distinct runs. | Deduplication and concurrency tests. |
| REQ-005 | [PLANNED] Unsafe or incompletely scanned uploads cannot reach parsers. | Security state-transition tests. |
| REQ-006 | [PLANNED] Parsers emit canonical facts with provenance and explicit unknown states. | Parser fixtures and schema validation. |
| REQ-007 | [PLANNED] Benchmark metrics are calculated deterministically from raw samples. | Golden metric fixtures. |
| REQ-008 | [PLANNED] Publication requires validation and moderation policy gates. | Authorization and workflow tests. |
| REQ-009 | [PLANNED] DroidDeck is the first complete parser. | Sanitized IGI 2 fixture coverage report. |
| REQ-010 | [PLANNED] Other frontend parsers share versioned canonical contracts. | Contract compatibility tests. |

## 4. Alternatives considered
A simple wiki or spreadsheet was rejected because it cannot reliably represent multiple game builds, runtime stacks, per-run evidence, deduplication and moderation. A single universal benchmark row per game was rejected because results depend on device, frontend, runtime and test conditions. An AI-only ingestion workflow was rejected because it cannot provide deterministic malware verdicts or reproducible performance measurements.

## 5. Worked example
A contributor uploads a DroidDeck ZIP and handwritten IGI 2 settings. The artifact is quarantined, hashed and scanned. A safe parser extracts frontend/runtime facts with evidence locators; the handwritten graphics settings remain user-reported. The user confirms missing charger/Game Assistant conditions. If no valid frame-time telemetry exists, FPS remains unavailable instead of being inferred. Only sanitized, validated and moderated metadata and measurements are published.

## Open items
- [UNKNOWN: Confirm whether the project may become commercial; this controls VirusTotal product eligibility.]
- [UNKNOWN: Confirm the public domain and email delivery provider before launch.]
- [UNKNOWN: Select production retention periods and hosting region before accepting public uploads.]
