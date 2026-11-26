# Application configuration reference
> Type: Reference · Status: Planned · Verified against: no-git

## 1. Purpose and scope
Defines file-based configuration and configuration precedence. Environment variables are owned by `ENV.md`.

## 2. Definitions used in this file
| Term | Definition |
|---|---|
| Local configuration | Developer-specific settings in untracked `.env`. |
| Example configuration | Safe placeholder values committed as `.env.example`. |
| Deployment profile | Named set of safe resource/security defaults. |

## 3. Specification
| Setting | Type | Required | Default | Constraints | Description | Example |
|---|---|---|---|---|---|---|
| `app.environment` | enum | No | `development` | development/test/production | Runtime mode. | `development` |
| `upload.max_bytes` | integer | No | 52428800 | positive, bounded | Max archive upload. | `52428800` |
| `upload.max_entries` | integer | No | 2000 | positive, bounded | Max archive members. | `2000` |
| `upload.max_expanded_bytes` | integer | No | 524288000 | positive, bounded | Expanded byte ceiling. | `524288000` |
| `scanner.clamav_required` | boolean | No | true | fail closed when true | Require local scanner. | `true` |
| `scanner.virustotal_mode` | enum | No | `disabled` | disabled/hash_lookup/private_scanning | Optional gated enrichment mode. | `disabled` |
| `publication.require_moderation` | boolean | No | true | true for MVP | Moderation gate. | `true` |

Precedence: safe built-in defaults < committed example values copied into local `.env` < process environment variables. Secret values are supplied only at runtime and are never committed.

## 4. Algorithms
Parse configuration once at process startup, validate types/ranges and fail startup when a required secret or safety dependency is missing. Do not dynamically downgrade security defaults after startup.

## 5. Examples
A developer sets `CLAMAV_REQUIRED=true`; if ClamAV is unreachable, the worker reports scanner unavailable and leaves the upload quarantined.

## 6. Forbidden
Do not commit `.env`, API keys, SMTP credentials, OTP secrets or VirusTotal credentials. Never set VirusTotal mode to enabled solely because an API key exists.

## 7. Extension points
Deployment-specific profiles may override resource limits after threat modelling and load testing.

## Open items
none

## See also
See `00_DOCS_INDEX.md` for the documentation catalogue and reading order.
