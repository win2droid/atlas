# Background processing task lifecycle
> Type: Reference · Status: Planned · Verified against: no-git

## 1. Purpose and scope
Defines work items created for security scanning, extraction, parsing, enrichment and benchmark calculation. Canonical submission states remain in `STATE_MACHINES.md`.

## 2. Definitions used in this file
| Term | Definition |
|---|---|
| Task | Persisted unit of background work. |
| Attempt | One worker execution of a task. |
| Lease | Temporary ownership marker held by a worker. |
| Dead-letter | Terminal queue record requiring investigation. |

## 3. Specification
| Task type | Input | Output | Retry policy |
|---|---|---|---|
| `scan_artifact` | Quarantined artifact ID | Scan result | Bounded retry on scanner outage. |
| `extract_archive` | Safe-to-parse artifact ID | Private workspace manifest | No retry on deterministic archive violation. |
| `parse_frontend` | Extracted workspace + frontend key | Parse envelope | Retry only on infrastructure errors. |
| `enrich_device` | Parsed device facts | Match candidates | Idempotent; safe retry. |
| `calculate_metrics` | Raw samples + methodology version | Metric results | Idempotent by run/algorithm. |
| `ai_review` | Sanitized bounded evidence | Advisory findings | Optional; never blocks core safety gate. |

Task states: `queued`, `leased`, `running`, `succeeded`, `retry_wait`, `failed`, `cancelled`, `dead_letter`.

## 4. Algorithms
A worker atomically claims an eligible task with a lease, increments the attempt counter, executes with a timeout, commits output and state in one transaction, and releases the lease. An expired lease can be reclaimed with a new attempt.

## 5. Examples
A ClamAV connection timeout sets the scan task to `retry_wait` while the submission remains quarantined. It does not advance the submission to parsing.

## 6. Forbidden
Do not place raw uploaded file bytes or secret values in task payload JSON; store private artifact identifiers. Do not retry deterministic malware detections or invalid archive structure.

## 7. Extension points
Task handlers can be added by registering a typed task kind and idempotent handler.

## Open items
none

## See also
See `00_DOCS_INDEX.md` for the documentation catalogue and reading order.
