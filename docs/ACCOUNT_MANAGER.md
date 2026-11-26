# Account and contributor manager
> Type: Reference · Status: Planned · Verified against: no-git

## 1. Purpose and scope
Defines account identity, roles and contributor access rules. OTP challenge/session state names are owned by `STATE_MACHINES.md`.

## 2. Definitions used in this file
| Term | Definition |
|---|---|
| Account | A unique contributor identity tied to a normalized email address. |
| Role | Permission grouping such as contributor, moderator or administrator. |
| Email OTP | Single-use short-lived code delivered to the account email. |
| Account status | Whether the account may authenticate and submit. |

## 3. Specification
| Field | Type | Required | Default | Constraints | Description | Example |
|---|---|---|---|---|---|---|
| `user_id` | UUID | Yes | generated | immutable | Account identifier. | `8b...` |
| `email_normalized` | text | Yes | none | unique, lowercase canonical form | Login identifier. | `tester@example.net` |
| `role` | enum | Yes | `contributor` | assigned by trusted server | Authorization role. | `contributor` |
| `status` | enum | Yes | `active` | `active`, `suspended`, `deleted` | Account state. | `active` |
| `created_at` | timestamp | Yes | server time | UTC | Creation time. | `2026-11-26T12:00:00Z` |
| `last_login_at` | timestamp/null | No | null | UTC | Most recent successful login. | `2026-11-26T12:05:00Z` |

No password field is planned. Email verification challenges and login sessions are separate records. Moderator/admin roles are never self-assigned.

## 4. Algorithms
Normalize email, apply request throttles, send an opaque OTP challenge, store only a keyed hash of the code, compare it in constant time, expire it and enforce attempt limits. Issue an HttpOnly, Secure, SameSite session cookie after successful verification.

## 5. Examples
A new contributor requests a code for `tester@example.net`, enters a valid code before expiry, and receives a session with role `contributor`. The same user cannot set their role to `moderator` by editing a request.

## 6. Forbidden
Do not store plaintext OTPs, log codes, return account-existence signals, store passwords, or trust client-supplied role fields.

## 7. Extension points
Email delivery adapters may be added without changing account identity or role semantics.

## Open items
none

## See also
See `00_DOCS_INDEX.md` for the documentation catalogue and reading order.
