# Environment variable reference
> Type: Reference · Status: Planned · Verified against: no-git

## 1. Purpose and scope
Defines every supported process environment variable. Configuration files and precedence are owned by `CONFIGURATION.md`.

## 2. Definitions used in this file
| Term | Definition |
|---|---|
| Environment variable | Process-level setting read at startup. |
| Secret | Credential that grants access to a provider, service or account. |
| Empty optional value | Disabled/unconfigured integration, not an implicit default credential. |

## 3. Specification
| Name | Type | Required | Default | Effect | Example |
|---|---|---|---|---|---|
| `APP_ENV` | enum | No | `development` | Runtime mode. | `development` |
| `APP_PUBLIC_BASE_URL` | URL | No | `http://localhost:3000` | Public web origin. | local URL |
| `API_BASE_URL` | URL | No | `http://127.0.0.1:8000` | Browser API origin. | local URL |
| `DATABASE_URL` | DSN | API required for DB operations | empty | PostgreSQL connection. | `postgresql+psycopg://...` |
| `OTP_DELIVERY_MODE` | enum | No | `console` | Local console or configured email provider. | `console` |
| `OTP_TTL_SECONDS` | integer | No | 300 | OTP expiry. | `300` |
| `OTP_MAX_ATTEMPTS` | integer | No | 5 | Attempt ceiling. | `5` |
| `UPLOAD_STORAGE_ROOT` | path | No | `./storage/quarantine` | Private quarantine root. | `./storage/quarantine` |
| `UPLOAD_MAX_BYTES` | integer | No | 52428800 | Compressed upload limit. | `52428800` |
| `UPLOAD_MAX_ARCHIVE_ENTRIES` | integer | No | 2000 | ZIP member limit. | `2000` |
| `UPLOAD_MAX_EXPANDED_BYTES` | integer | No | 524288000 | Expanded size limit. | `524288000` |
| `UPLOAD_MAX_COMPRESSION_RATIO` | integer | No | 100 | Per-member compression ratio. | `100` |
| `CLAMAV_HOST` | hostname | When scanner required | `127.0.0.1` | ClamAV daemon host. | `127.0.0.1` |
| `CLAMAV_PORT` | integer | When scanner required | 3310 | ClamAV daemon port. | `3310` |
| `CLAMAV_REQUIRED` | boolean | No | true | Fail closed if unavailable. | `true` |
| `VIRUSTOTAL_MODE` | enum | No | `disabled` | Disabled unless explicitly approved. | `disabled` |
| `VIRUSTOTAL_API_KEY` | secret | Only for approved integration | empty | VirusTotal credential. | `<SET_LOCALLY>` |
| `VIRUSTOTAL_PRIVATE_API_CONTRACT_CONFIRMED` | boolean | No | false | Required approval gate for production adapter. | `false` |
| `PUBLIC_SUBMISSIONS_REQUIRE_MODERATION` | boolean | No | true | Publication policy. | `true` |
| `LOG_LEVEL` | enum | No | `INFO` | Operational verbosity. | `INFO` |

The committed `.env.example` contains placeholders only. The application does not load API keys from project files by default.

## 4. Algorithms
Load and validate settings at process startup. Secret values must be absent from logs and exception messages. For OpenClaude, note that its own provider settings may be stored as plaintext in the user’s home configuration; never copy that file into this repository.

## 5. Examples
A local developer leaves `VIRUSTOTAL_MODE=disabled` and `VIRUSTOTAL_API_KEY` empty. ClamAV remains the mandatory scanner when `CLAMAV_REQUIRED=true`.

## 6. Forbidden
Never commit populated `.env`; never place secrets in sample configs; never log full DSNs or API keys; never enable VirusTotal Public API in a commercial service.

## 7. Extension points
New variables require a type, required/default rule, validation, example and documentation update.

## Open items
none

## See also
See `00_DOCS_INDEX.md` for the documentation catalogue and reading order.
