# Operational logs, metrics and alerts
> Type: Reference · Status: Planned · Verified against: no-git

## 1. Purpose and scope
Defines operational telemetry for the application and workers. User-facing dashboard layout is owned by `DASHBOARD_SPEC.md`.

## 2. Definitions used in this file
| Term | Definition |
|---|---|
| Correlation ID | Identifier connecting an HTTP request and its tasks. |
| Structured log | Machine-readable event with stable field names. |
| Queue age | Time from task enqueue to worker start. |
| Security event | Event concerning unsafe upload, scan failure or policy denial. |

## 3. Specification
| Signal | Required labels | Purpose |
|---|---|---|
| `http_requests_total` | route, method, status | API traffic and error rate. |
| `http_request_duration_seconds` | route, method | API latency. |
| `upload_bytes_total` | result class | Intake volume without filename. |
| `scan_jobs_total` | engine, verdict, signature_version | Scanner outcomes. |
| `scan_incomplete_total` | reason | Detect limits and skipped files. |
| `parser_jobs_total` | frontend, parser_version, result | Parser success/failure. |
| `task_queue_age_seconds` | queue, task_type | Queue delays. |
| `benchmark_validation_total` | result, methodology_version | Measurement validation. |
| `moderation_age_seconds` | queue | Review backlog. |

Logs must include `timestamp`, `level`, `service`, `event`, `correlation_id`, `task_id` when applicable and safe identifiers. Do not log OTPs, session cookies, API keys, full raw log lines, absolute user paths or private artifact URLs.

## 4. Algorithms
Emit one structured event per lifecycle transition. Derive counters and latency histograms from events; use correlation IDs for cross-service traces. Alert on scanner unavailable/incomplete rates, queue age, repeated worker crashes, unexpected public storage access and sustained 5xx rates.

## 5. Examples
For one upload, the API request correlation ID is stored on the upload task; scan and parse tasks each have their own task IDs but retain the parent submission ID. An operator can trace the pipeline without reading the user’s full log content.

## 6. Forbidden
Never use email, raw filenames, file hashes, session IDs or user IDs as unbounded metric labels. Do not log private artifact content or secret material.

## 7. Extension points
OpenTelemetry-compatible traces and a local metrics exporter can be introduced without changing domain events.

## Open items
none

## See also
See `00_DOCS_INDEX.md` for the documentation catalogue and reading order.
