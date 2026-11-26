# Background task scheduler
> Type: Reference · Status: Planned · Verified against: no-git

## 1. Purpose and scope
Defines admission, ordering, concurrency, retries and resource budgets for background tasks. Task state meanings belong to `TASK_LIFECYCLE.md`.

## 2. Definitions used in this file
| Term | Definition |
|---|---|
| Admission | Accepting a task into the durable queue. |
| Concurrency limit | Maximum active tasks of a class. |
| Backoff | Delay before retrying a transient failure. |
| Fairness key | Tenant or user key used to prevent one contributor monopolizing resources. |

## 3. Specification
| Queue | Priority | Initial concurrency | Max attempts |
|---|---:|---:|---:|
| `security` | 100 | 2 | 3 |
| `extraction` | 80 | 2 | 2 |
| `parsing` | 60 | 2 | 3 |
| `benchmark` | 50 | 2 | 3 |
| `ai_advisory` | 10 | 1 | 2 |

[PROPOSED] These initial concurrency numbers are conservative development defaults and must be tuned after resource profiling. Queue claims use a row lock or atomic update; each task has an execution timeout and bounded input/output size.

## 4. Algorithms
At enqueue, verify idempotency key and queue capacity. At dispatch, select highest-priority eligible task whose tenant, queue and worker limits allow execution. On transient failure, apply capped exponential backoff with jitter. On max attempts, move to dead-letter and leave the submission fail-closed.

## 5. Examples
If three parsing tasks are queued while the parsing concurrency is two, the first two are leased and the third remains queued. If a worker crashes, its lease expires and the task can be reclaimed.

## 6. Forbidden
Do not let AI advisory jobs outrank security scanning; do not allow unbounded task payloads, retries or per-user queue consumption.

## 7. Extension points
A production broker may replace the PostgreSQL job table after measured throughput requirements justify it.

## Open items
none

## See also
See `00_DOCS_INDEX.md` for the documentation catalogue and reading order.
