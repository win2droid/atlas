# Android device catalogue specification
> Type: Reference · Status: Planned · Verified against: no-git

## 1. Purpose and scope
Defines device name resolution, specification provenance, hardware variants and runtime enrichment. Actual device observations remain separate from curated catalogue specifications.

## 2. Definitions used in this file
| Term | Definition |
|---|---|
| Marketing name | Consumer-facing product name. |
| Model code | Manufacturer hardware identifier. |
| Device variant | Region/RAM/storage/revision variant. |
| SoC | System-on-chip containing CPU/GPU and other blocks. |
| Catalogue fact | Curated spec with source and verification metadata. |
| Runtime fact | Value observed on a particular test run. |

## 3. Specification
| Property | Source priority | Required evidence |
|---|---|---|
| Manufacturer/model code | Frontend diagnostics, Android Build properties, manufacturer support data | Exact raw model properties when available. |
| SoC | Verified manufacturer/specification source plus device build evidence | Source URL and verification date. |
| GPU | SoC/device specification and runtime renderer/driver report | Separate hardware GPU from active driver/renderer. |
| RAM capacity | Android diagnostics and device variant specs | Distinguish physical, available and process usage. |
| Display | Device catalogue plus Android display diagnostics | Physical panel capability vs session render resolution. |
| Android version/build | Runtime diagnostic | Exact release, SDK and build fingerprint; redact identifiers if needed. |
| Kernel | Runtime diagnostic | Exact kernel release. |
| GPU driver | Runtime/frontend diagnostic | Selected and loaded driver/version kept distinct. |
| Battery/temperature/clocks | Session telemetry | Timestamp and measurement source. |

### Resolution result
Device lookup returns `exact`, `ambiguous`, `partial` or `unmatched`, plus candidate IDs and evidence. A marketing name without model code cannot establish regional variant, exact RAM or current software build.

## 4. Algorithms
Normalize the user-entered alias and search verified aliases. If one exact model code matches, return the device/variant. If multiple variants match, ask for a model code or diagnostics. Enrich static catalogue facts from trusted sources and runtime facts from diagnostic logs; do not overwrite static facts with a one-session observation.

## 5. Examples
User enters `Lenovo Legion Tab Gen 2`. The catalogue suggests TB320FC. The uploaded diagnostic report confirms the model code and actual Android build. Hardware specifications remain linked to the catalogue source; current GPU driver and battery status come from the run artifact.

## 6. Forbidden
Do not invent chipset/GPU/RAM from marketing name; do not treat available RAM as installed RAM; do not expose serial number, IMEI, advertising ID or private build identifiers publicly; do not confuse display panel resolution with game render resolution.

## 7. Extension points
A companion Android collector, OEM database importer or user-submitted model alias can be added with consent and source metadata.

## Open items
none

## See also
See `00_DOCS_INDEX.md` for the documentation catalogue and reading order.
