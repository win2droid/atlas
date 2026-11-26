# Resource limits, quotas and cleanup
> Type: Reference · Status: Planned · Verified against: no-git

## 1. Purpose and scope
Defines quotas, concurrency, temporary workspace budgets and cleanup rules. Archive-specific limits are detailed in `LOG_INGESTION_SPEC.md` and `SECURITY.md`.

## 2. Definitions used in this file
| Term | Definition |
|---|---|
| Quota | Maximum resource consumption allowed to an account or request class. |
| Workspace | Temporary isolated directory used while extracting/parsing a safe archive. |
| TTL | Time-to-live after which transient data is eligible for cleanup. |
| Backpressure | Refusing or delaying work when configured capacity is reached. |

## 3. Specification
| Resource | Proposed development limit | Scope | Exceeded behavior |
|---|---:|---|---|
| Upload file | 50 MiB | Per file | Reject before quarantine completion. |
| ZIP members | 2,000 | Per archive | Reject archive. |
| Expanded bytes | 500 MiB | Per archive | Abort extraction and quarantine. |
| Compression ratio | 100:1 | Per member | Reject or security-review archive. |
| Parser wall time | 60 seconds | Per file/task | Terminate worker and fail closed. |
| Parser memory | 512 MiB | Per worker | OS/container limit terminates worker. |
| Active uploads | 3 | Per account | Rate-limit further intake. |
| AI input | Bounded sanitized text | Per request | Truncate with explicit incomplete marker or skip AI. |

These are [PROPOSED] starting values, not measured safe maxima. Production values require load tests and threat modelling.

## 4. Algorithms
Reserve capacity before accepting work. Track actual bytes and elapsed time during extraction. Abort when any per-file or aggregate limit is crossed. Delete temporary workspaces after success/failure using a lease-aware cleanup task; retain only approved derived results and private artifacts according to privacy policy.

## 5. Examples
A ZIP that expands beyond 500 MiB is stopped even if the compressed upload is only 4 MiB. The original stays quarantined for a restricted review window; it does not become public.

## 6. Forbidden
Do not allow a user to raise their own quota, reuse abandoned workspaces, or treat a worker timeout as a successful parse.

## 7. Extension points
Limits are configurable by deployment profile and must be versioned in scanner/worker telemetry.

## Open items
none

## See also
See `00_DOCS_INDEX.md` for the documentation catalogue and reading order.
