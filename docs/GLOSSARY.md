# Win2Droid Atlas glossary
> Type: Reference · Status: Planned · Verified against: no-git

## 1. Purpose and scope
Defines the domain vocabulary used by the project. It does not define database columns or API payloads; those belong to `IDENTITY_MODEL.md`, `API_SPEC.md` and the versioned cross-repository contracts described in `INTEGRATIONS.md`.

## 2. Definitions used in this file
| Term | Definition | Is not | Avoid |
|---|---|---|---|
| Game build | A specific distributable game version plus selected patches/modifications and identity evidence. | A game franchise or title alone. | — |
| Frontend | An Android application used to configure and launch a Windows-compatible game runtime. | The game itself or only the renderer. | — |
| Runtime stack | The active compatibility, CPU translation, graphics translation and driver components used by a test. | A list of installed components that did not run. | — |
| Configuration | User-selected or detected values that describe a test setup. | Proof that every selected component became active. | — |
| Benchmark run | One bounded test execution with a defined scenario, conditions and evidence. | A reusable configuration profile. | — |
| Artifact | An uploaded source file or retained derived evidence object. | A public benchmark result by itself. | — |
| Canonical fact | A normalized value with source, extraction method and verification state. | An unsupported guess. | — |
| Effective setting | A setting reported as in effect by the frontend/runtime. | A user selection without runtime confirmation. | — |
| Verified metric | A metric calculated from validated raw measurement samples using a versioned method. | An LLM-generated estimate. | — |
| Recommendation profile | A game/device/frontend configuration with linked supporting runs and scope. | A universal optimal setting for every device. | — |

## 3. Specification
| Concept | Rule |
|---|---|
| Identity | Game title, game build, device, frontend, configuration and run are separate identities. |
| Evidence | Every extracted value retains its source and evidence location. |
| Unknown | Missing values remain explicit unknowns; defaults are not inferred. |
| Publication | Only sanitized, validated records may become public. |

## 4. Algorithms
Normalize a source observation into a canonical fact while preserving provenance. The canonical value is not detached from its evidence.

## 5. Examples
A diagnostic line reports `FEX preset = PERFORMANCE_TSO`; store the value as an observed/configured fact with the exact artifact and line/JSON path, then map it to the canonical `cpu_translation.preset` field.

## 6. Forbidden
Do not use "tested" to mean only launched; do not use "best" without specifying device, frontend version, game build, scenario and optimization objective; do not use a frontend component name as proof it was active.

## 7. Extension points
New frontends may add aliases and values through versioned parser mappings. Canonical terms remain stable; source-specific spelling belongs in parser metadata.

## Open items
none

## See also
See `00_DOCS_INDEX.md` for the documentation catalogue and reading order.
