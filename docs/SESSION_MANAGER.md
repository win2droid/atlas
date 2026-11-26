# Authentication session manager
> Type: Reference · Status: Planned · Verified against: no-git

## 1. Purpose and scope
Defines authenticated browser session storage, validation, expiry and revocation. It does not define submission task states.

## 2. Definitions used in this file
| Term | Definition |
|---|---|
| Session | Server-recognized authenticated browser context created after OTP verification. |
| Session token | Random opaque bearer value delivered in a secure cookie. |
| Revocation | Invalidating a session before its normal expiry. |

## 3. Specification
| Field | Type | Required | Default | Constraints | Description | Example |
|---|---|---|---|---|---|---|
| `session_id` | UUID | Yes | generated | immutable | Internal session key. | `...` |
| `token_hash` | bytes | Yes | generated | unique | Hash of opaque token. | `<hash>` |
| `user_id` | UUID | Yes | none | FK account | Session owner. | `...` |
| `created_at` | timestamp | Yes | server time | UTC | Issue time. | `2026-11-26T12:00:00Z` |
| `expires_at` | timestamp | Yes | policy | greater than created | Absolute expiry. | `2026-11-26T20:00:00Z` |
| `revoked_at` | timestamp/null | No | null | UTC | Early revocation. | null |
| `last_seen_at` | timestamp | Yes | server time | UTC | Activity time. | `2026-11-26T12:15:00Z` |

Cookie flags: `HttpOnly`, `Secure` in deployed HTTPS environments, `SameSite=Lax` or stricter where compatible, and path scoped to the app. CSRF protection is required for cookie-authenticated mutation endpoints.

## 4. Algorithms
On request, hash the cookie token and load a non-expired, non-revoked session. Enforce account status and role. On logout or security event, set `revoked_at`; periodic cleanup removes expired session rows according to privacy policy.

## 5. Examples
An OTP-verified user has session token `S`; only its hash is stored. Logout revokes the row; replaying `S` then fails authentication.

## 6. Forbidden
Never store session tokens in localStorage, expose them to JavaScript, or use unbounded sessions without rotation/expiry.

## 7. Extension points
Session lifetime, concurrent-session policy and cookie domain are configurable policy decisions.

## Open items
none

## See also
See `00_DOCS_INDEX.md` for the documentation catalogue and reading order.
