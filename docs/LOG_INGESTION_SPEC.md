# Upload and log-ingestion specification
> Type: Reference · Status: Planned · Verified against: no-git

## 1. Purpose and scope
Defines the upload-to-parser pipeline, file/artifact handling and canonical ingestion result. Security policy is owned by `SECURITY.md`; submission states are owned by `STATE_MACHINES.md`.

## 2. Definitions used in this file
| Term | Definition |
|---|---|
| Upload | Contributor event that introduces an artifact. |
| Artifact | Content-addressed private file with SHA-256. |
| Archive member | Individual file entry in a ZIP. |
| Ingestion manifest | Safe inventory of archive paths, sizes and file signatures. |
| Parser adapter | Frontend-specific implementation of the canonical parser contract. |

## 3. Specification
| Stage | Input | Output | Invariant |
|---|---|---|---|
| Intake | Authenticated request + bounded stream | Private artifact + upload row | No public path; generated key. |
| Hash | Stored artifact bytes | SHA-256 | Digest recomputed server-side. |
| Duplicate | SHA + session metadata | Existing artifact/run links or new candidate | Upload event preserved. |
| Inventory | ZIP central directory/file signatures | Member manifest | Bounds checked before extraction. |
| Scan | Quarantined bytes and eligible member stream | ClamAV report + optional VT result | Incomplete/error never clean. |
| Extract | Scan-approved archive | Ephemeral private workspace | Safe path, size and count controls. |
| Detect | Manifest + versioned signatures | Frontend candidate + confidence | Ambiguous matches remain unknown. |
| Parse | Allowlisted text/config members | `ParseEnvelope` | No code execution, no unrestricted network. |
| Validate | Parse envelope | Valid/partial/invalid facts | Schema and provenance validated. |

### Frontend detection
The initial DroidDeck detector looks for a diagnostics manifest and expected report/log inventory. Detection must be versioned and fixture-tested. A filename alone is insufficient when content signatures disagree.

### Parse output

The canonical output envelope and fact fields are owned by the pinned `win2droid-benchmark-engine` release, schema ID `https://win2droid.invalid/schemas/parse-envelope.v1.json`. Atlas validates against that published schema and does not redefine the fact shape here. Parser warnings use the same envelope's `warnings` field.

## 4. Algorithms
Stream upload to private storage while calculating SHA-256. Read ZIP metadata under limits before extraction. Scan archive and supported extracted members according to policy. Extract only safe paths into an ephemeral workspace; reject absolute paths, traversal, symlinks, collisions and disallowed member types. Dispatch the matching parser. Validate and persist its envelope transactionally with source locators. Clean the workspace after the task lease ends.

## 5. Examples
A DroidDeck ZIP contains `diagnostics-manifest.json`, `device.txt`, `app.log`, `session.log` and `events.jsonl`. The parser records FEX/driver/resolution facts where evidence exists, and separately marks handwritten graphics settings as `user_reported`. A `DXVK_LOG_LEVEL` variable is not proof DXVK loaded; the parser records the environment variable as a configuration fact and uses loaded-library/runtime evidence for the active graphics path.

## 6. Forbidden
Never execute scripts, EXEs, DLLs, installers, macros or archive members. Never trust client MIME or filenames. Never unzip into a public directory. Never drop truncation or unsupported-file warnings. Never send raw log contents to an AI or external scanner by default.

## 7. Extension points
Each frontend adds a versioned detection signature, parser and golden fixture set in the companion benchmark-engine repository. Atlas owns the safe intake, quarantine, extraction and orchestration boundary.

## Open items
none

## See also
See `00_DOCS_INDEX.md` for the documentation catalogue and reading order.
