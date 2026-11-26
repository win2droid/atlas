# HTTP API specification
> Type: Reference · Status: Planned · Verified against: no-git

## 1. Purpose and scope
Defines the planned public and authenticated Atlas HTTP API surface. Atlas endpoint payloads are defined with their route schemas; cross-service benchmark and analysis payloads are versioned in the owning companion repositories. Error meanings are owned by `ERRORS_AND_RECOVERY.md`.

## 2. Definitions used in this file
| Term | Definition |
|---|---|
| Public endpoint | Endpoint available without authentication, limited to public projections. |
| Contributor endpoint | Endpoint requiring a valid authenticated session. |
| Moderator endpoint | Endpoint requiring an explicit moderator role. |
| Idempotency key | Client-supplied unique request key used to prevent duplicate side effects. |

## 3. Specification
| Method | Path | Auth | Purpose | Status |
|---|---|---|---|---|
| GET | `/api/v1/health` | Public | API liveness response. | Scaffold |
| GET | `/api/v1/games` | Public | Search public games. | [PLANNED] |
| GET | `/api/v1/games/{slug}` | Public | Game overview and public runs. | [PLANNED] |
| GET | `/api/v1/devices` | Public | Search verified device catalogue. | [PLANNED] |
| POST | `/api/v1/auth/otp/request` | Public + rate limit | Request email OTP. | [PLANNED] |
| POST | `/api/v1/auth/otp/verify` | Public + rate limit | Verify OTP and issue session. | [PLANNED] |
| POST | `/api/v1/uploads` | Contributor | Create upload and receive private upload target. | [PLANNED] |
| POST | `/api/v1/submissions` | Contributor | Attach game/test metadata to upload. | [PLANNED] |
| GET | `/api/v1/submissions/{id}` | Owner/moderator | Read submission status. | [PLANNED] |
| POST | `/api/v1/submissions/{id}/confirm` | Owner | Confirm missing facts. | [PLANNED] |
| POST | `/api/v1/moderation/{id}/decision` | Moderator | Approve/reject with reason. | [PLANNED] |

### API behavior
- JSON request and response bodies use the versioned canonical contracts.
- File uploads are size-limited and written to quarantine; the API never extracts archives inline.
- Authenticated users can access only their own private submissions unless they have moderator role.
- List endpoints use bounded pagination and stable ordering.
- Mutation endpoints require an idempotency key where retry could create duplicate records.
- Public routes read sanitized public projections, never raw upload storage.

## 4. Algorithms
The API validates authentication, role, schema, request size and idempotency before creating a domain task. Long-running work returns a submission/task identifier; clients poll status rather than holding an HTTP request open during scanning.

## 5. Examples
Example: a contributor sends `POST /api/v1/auth/otp/request` with an email address. A rate-limited request creates an OTP challenge; it does not reveal whether an account already exists. Verification returns a session only after the OTP and challenge expiry checks pass.

## 6. Forbidden
Never expose raw artifact object keys, absolute server paths, OTP values, scanner signatures or moderation notes on public endpoints. Never accept a public `published=true` field from a contributor.

## 7. Extension points
Additional endpoint groups may be added under `/api/v1`; breaking payload changes require a new schema version or API version.

## 8. Suggested stack (non-binding)

[PROPOSED] The accepted project stack is Next.js + TypeScript, FastAPI + Python, PostgreSQL, Python workers, Tailwind CSS, shadcn/ui and Apache ECharts. This is a non-binding implementation choice; contracts and behavior in this file remain authoritative.

## Open items
- [UNKNOWN: Final API pagination format and exact auth cookie settings will be selected during implementation.]

## See also
See `00_DOCS_INDEX.md` for the documentation catalogue and reading order.
