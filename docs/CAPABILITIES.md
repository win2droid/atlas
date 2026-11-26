# Frontend and telemetry capability vocabulary
> Type: Reference · Status: Planned · Verified against: no-git

## 1. Purpose and scope
Defines the vocabulary and rules for describing what each frontend version can export or what telemetry source can measure. It does not define per-frontend coverage, which lives in `FRONTEND_CONFIGURATION_MATRIX.md`.

## 2. Definitions used in this file
| Term | Definition |
|---|---|
| Export capability | Frontend can provide a setting in logs or an export. |
| Detection capability | Runtime evidence can confirm that a component was present or active. |
| Measurement capability | A source can measure a particular metric under documented conditions. |
| Coverage state | Current confidence that a capability is available and tested. |

## 3. Specification
| Capability category | Examples | Allowed values |
|---|---|---|
| `settings_export` | resolution, preset, env vars | `supported`, `partial`, `unsupported`, `unknown` |
| `runtime_detection` | Wine DLL, Vulkan layer, driver | `supported`, `partial`, `unsupported`, `unknown` |
| `telemetry` | FPS, frame time, temperature | `supported`, `conditional`, `unsupported`, `unknown` |
| `archive_format` | ZIP manifest, diagnostic JSON | `supported`, `partial`, `unsupported`, `unknown` |

Capabilities are scoped by frontend key, frontend version range, OS/Android range, runtime and evidence version. A capability without scope is not a guarantee.

## 4. Algorithms
Resolve capability by the most specific matching frontend/version/device scope. If there is no applicable entry, return `unknown`; do not treat missing metadata as unsupported.

## 5. Examples
DroidDeck 0.7.11 may export a FEX preset. That does not establish that the same file format or path exists in every DroidDeck version; the capability entry is version-scoped.

## 6. Forbidden
Do not publish universal claims such as "all Winlator settings are logged" without a versioned fixture and test proving coverage.

## 7. Extension points
A new frontend adapter adds capabilities through a reviewable manifest and parser test fixtures.

## Open items
none

## See also
See `00_DOCS_INDEX.md` for the documentation catalogue and reading order.
