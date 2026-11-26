# Errors and recovery behavior
> Type: Reference · Status: Planned · Verified against: no-git

## 1. Purpose and scope
Defines application error categories and retry behavior. HTTP endpoint/status mapping is owned by `API_SPEC.md`.

## 2. Definitions used in this file
| Term | Definition |
|---|---|
| Transient error | Failure likely to clear after bounded retry. |
| Permanent error | Invalid input or policy violation that retry cannot fix. |
| Security uncertainty | Scan/extraction could not prove the input safe. |
| Correlation ID | Identifier used to find related request/task logs. |

## 3. Specification
| Code | Trigger | Retryable | Caller action | System action |
|---|---|---|---|---|
| `UPLOAD_TOO_LARGE` | File exceeds configured limit. | No | Upload a smaller valid archive. | Reject before processing. |
| `ARCHIVE_INVALID` | Invalid ZIP structure/path. | No | Re-export logs. | Keep private; block extraction. |
| `SCAN_UNAVAILABLE` | ClamAV unavailable/time out. | Yes | Wait or contact support. | Keep quarantine; bounded retry. |
| `SCAN_INCOMPLETE` | Scanner skipped content/limit reached. | No automatic clean path | Provide supported artifact or request review. | Quarantine. |
| `MALWARE_DETECTED` | Scanner detection. | No | Do not re-upload same payload. | Reject/quarantine per incident policy. |
| `PARSER_UNSUPPORTED` | Unknown frontend/log version. | No | Submit supported export. | Preserve source; request adapter update. |
| `FACT_CONFLICT` | Sources report incompatible values. | User action | Confirm or provide evidence. | Mark conflicted facts. |
| `METRIC_INVALID` | Bad sample units/order/range. | Usually no | Capture a new trace. | Do not publish metric. |
| `RATE_LIMITED` | User/IP quota exceeded. | Yes after retry-after | Retry later. | Apply backoff. |
| `INTERNAL_ERROR` | Unhandled service failure. | Maybe | Use correlation ID. | Log redacted details; alert. |

## 4. Algorithms
Classify errors at the boundary. Retry only transient infrastructure failures with bounded exponential backoff and jitter. Deterministic validation/security failures are not retried as if they were temporary. Every terminal response includes a safe public code and correlation ID.

## 5. Examples
A ClamAV timeout returns `SCAN_UNAVAILABLE`; the task retries up to its policy limit. The submission remains quarantined until a completed scan or authorized review resolves it.

## 6. Forbidden
Do not return stack traces, scanner signatures, local filesystem paths, environment variables or provider credentials to users.

## 7. Extension points
Subsystems can add stable error codes under their domain prefix without reusing existing meanings.

## Open items
none

## See also
See `00_DOCS_INDEX.md` for the documentation catalogue and reading order.
