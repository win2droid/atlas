# Submission and processing state machines
> Type: Reference · Status: Planned · Verified against: no-git

## 1. Purpose and scope
Owns state names and allowed transitions for uploads, scan jobs, parser jobs, benchmark submissions and publication. Operational details live in lifecycle documents.

## 2. Definitions used in this file
| Term | Definition |
|---|---|
| State | Persisted lifecycle position for one entity. |
| Transition | A permitted state change caused by an event and guard. |
| Terminal | A state with no normal outgoing transition. |
| Fail-closed | Failure or uncertainty keeps data from advancing to a more trusted state. |

## 3. Specification
### Submission states
| State | Meaning | Terminal? |
|---|---|---|
| RECEIVED | Request and metadata registered. | No |
| QUARANTINED | Private original artifact saved. | No |
| DUPLICATE_CHECK | Hash/session duplicate detection running. | No |
| SCANNING | Local security scan running. | No |
| SECURITY_REVIEW | Scan is suspicious, incomplete or unavailable. | No |
| SAFE_TO_PARSE | Security policy passed for static parsing. | No |
| PARSING | Safe extractor/parser running in isolation. | No |
| PARSED | Canonical facts produced. | No |
| NEEDS_INFORMATION | Contributor confirmation is required. | No |
| BENCHMARK_VALIDATION | Measurement and methodology checks running. | No |
| PENDING_REVIEW | Awaiting moderator decision. | No |
| APPROVED | Authorized for publication. | No |
| PUBLISHED | Public result visible. | Yes |
| REJECTED | Submission rejected with reason. | Yes |
| FAILED | Processing failed and requires retry or support. | No |
| WITHDRAWN | Contributor withdrew before publication. | Yes |

### Transition table
| From | Event | Guard | To | Side effects |
|---|---|---|---|---|
| RECEIVED | persist_upload | Auth and quota pass | QUARANTINED | Store private object and hash. |
| QUARANTINED | start_duplicate_check | Artifact persisted | DUPLICATE_CHECK | Create idempotent check job. |
| DUPLICATE_CHECK | no_duplicate | No exact/session duplicate | SCANNING | Queue scanner. |
| DUPLICATE_CHECK | duplicate_found | Existing artifact/run matched | PENDING_REVIEW | Link duplicate and avoid second public run. |
| SCANNING | scan_passed | ClamAV completed and policy satisfied | SAFE_TO_PARSE | Write signed scan result. |
| SCANNING | uncertain | Incomplete/error/suspicious | SECURITY_REVIEW | Keep in quarantine. |
| SECURITY_REVIEW | cleared | Authorized reviewer/policy clears | SAFE_TO_PARSE | Record decision and evidence. |
| SCANNING | detected | Malware detected | REJECTED | Retain restricted evidence per policy. |
| SAFE_TO_PARSE | parse_started | Isolated worker available | PARSING | Mount read-only extraction workspace. |
| PARSING | parse_success | Contract validation passes | PARSED | Persist facts and provenance. |
| PARSING | parse_partial | Required fields missing | NEEDS_INFORMATION | Ask targeted questions. |
| PARSED | confirm_needed | Conflicts or user-only fields | NEEDS_INFORMATION | Present confirmation form. |
| PARSED | no_confirmation_needed | Required inputs complete | BENCHMARK_VALIDATION | Queue validator. |
| NEEDS_INFORMATION | user_completed | Inputs validated | BENCHMARK_VALIDATION | Add user-reported facts. |
| BENCHMARK_VALIDATION | valid | Metrics and method checks pass | PENDING_REVIEW | Create review package. |
| BENCHMARK_VALIDATION | invalid | Evidence insufficient or invalid | NEEDS_INFORMATION | Report exact missing evidence. |
| PENDING_REVIEW | approve | Moderator authorized | APPROVED | Record moderation event. |
| APPROVED | publish | Public sanitization passes | PUBLISHED | Publish public projection. |
| Any nonterminal | fail | Retryable processing failure | FAILED | Capture error and retry metadata. |

## 4. Algorithms
Every transition is a compare-and-swap database update inside a transaction. The event handler validates the source state, guard, actor and idempotency key before writing the target state and side effects.

## 5. Examples
A ClamAV timeout is `SECURITY_REVIEW`, not `SAFE_TO_PARSE`. A parser successfully extracting a settings file produces `PARSED`, not `PUBLISHED`. A moderator can approve a validated submission, and the publication process still runs the public-data sanitizer.

## 6. Forbidden
No direct transition from RECEIVED, QUARANTINED, SCANNING, SECURITY_REVIEW, PARSING or FAILED to PUBLISHED. AI cannot perform state transitions or moderation decisions.

## 7. Extension points
Additional states may be introduced through an ADR and backward-compatible migration. Every new state requires an owner, entry guard, exit transition or terminal declaration.

## Open items
none

## See also
See `00_DOCS_INDEX.md` for the documentation catalogue and reading order.
