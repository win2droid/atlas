# HTTP request lifecycle
> Type: Reference · Status: Planned · Verified against: no-git

## 1. Purpose and scope
Defines the path of one API request through validation, authorization, idempotency and task enqueueing. Endpoint details belong to `API_SPEC.md`; cross-repository payload ownership is described in `INTEGRATIONS.md`.

## 2. Definitions used in this file
| Term | Definition |
|---|---|
| Request correlation ID | Server-generated ID joining logs for one request. |
| Idempotency record | Persisted association between actor, route, key and result. |
| Domain command | Validated intent passed to the application layer. |

## 3. Specification
| Stage | Required action | Failure behavior |
|---|---|---|
| Receive | Apply body-size and timeout limits. | Reject oversized request. |
| Authenticate | Validate session if required. | Return 401 without leaking account state. |
| Authorize | Check role and resource ownership. | Return 403/404 according to disclosure policy. |
| Validate | Validate schema and allowed values. | Return field errors; no mutation. |
| Idempotency | Claim or replay request key. | Return prior result or conflict. |
| Execute | Commit state and enqueue durable task. | Roll back partial transaction. |
| Respond | Return stable response and correlation ID. | Do not expose stack traces. |

## 4. Algorithms
Use a single database transaction for idempotency claim, domain row creation and durable task enqueue. If the task system is external, use an outbox table and an idempotent publisher.

## 5. Examples
A duplicate `POST /api/v1/uploads` request with the same idempotency key returns the original upload ID rather than creating another upload row.

## 6. Forbidden
Never perform ZIP extraction, AV scanning, model calls or long-running benchmark processing synchronously inside an HTTP request.

## 7. Extension points
Middleware can add tracing, request metrics and rate limiting while preserving the stage order.

## Open items
none

## See also
See `00_DOCS_INDEX.md` for the documentation catalogue and reading order.
