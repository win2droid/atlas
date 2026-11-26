# Privacy and data retention
> Type: Reference · Status: Planned · Verified against: no-git

## 1. Purpose and scope
Defines personal data collection, visibility, purpose, retention and deletion. Technical security controls are owned by `SECURITY.md`.

## 2. Definitions used in this file
| Term | Definition |
|---|---|
| Personal data | Information associated with an identifiable account or device owner. |
| Raw artifact | Original uploaded ZIP/log/screenshot/video. |
| Derived benchmark | Sanitized configuration, metrics and compatibility data. |
| Public projection | Data intentionally displayed to anonymous visitors. |

## 3. Specification
| Data | Purpose | Default visibility | Retention |
|---|---|---|---|
| Email address | OTP login and account notices. | Private | [UNKNOWN: policy to be defined] |
| OTP challenge/hash | One-time authentication. | Private | Short-lived; expire and delete. |
| Session token hash | Authentication. | Private | Until expiry/revocation + cleanup. |
| Raw uploaded ZIP/logs | Parse evidence and dispute resolution. | Private | [UNKNOWN: policy to be defined] |
| Scanner reports | Security and audit. | Private | [UNKNOWN: policy to be defined] |
| Extracted raw logs | Parser input/evidence. | Private | [UNKNOWN: policy to be defined] |
| Canonical configuration | Public comparison after sanitization. | Public after approval | Long-lived with correction history. |
| Benchmark metrics | Public performance comparison after approval. | Public after approval | Long-lived with algorithm version. |
| Moderation notes | Abuse prevention and decisions. | Moderator-only | [UNKNOWN: policy to be defined] |
| Device telemetry | Validate test conditions. | Private until sanitized and approved | [UNKNOWN: policy to be defined] |

Usernames, absolute filesystem paths, serial numbers, advertising IDs, Wi-Fi SSIDs, private IPs and unrelated app/process data must be redacted or excluded from public projections unless a documented purpose and consent exist.

## 4. Algorithms
Before publication, construct a field allowlist rather than trying to redact a full raw object. Remove account identifiers, private artifact locators, absolute paths and unrelated diagnostic values. Provide account export/deletion workflows subject to legal retention obligations and benchmark integrity requirements.

## 5. Examples
The public IGI 2 result can show device model, SoC, frontend/runtime settings, game build, measured FPS and compatibility status while hiding the contributor email, original ZIP, crash dumps with private paths and full scanner report.

## 6. Forbidden
Never make raw logs public by default; never send files to external AI/scanning services without appropriate disclosure and consent; never promise a retention period that has not been selected and implemented.

## 7. Extension points
Retention values must be configured per artifact category and recorded at creation. A production privacy notice and deletion process require human legal review.

## Open items
- [UNKNOWN: Decide raw upload retention, account deletion handling, moderation evidence retention and external processor disclosure before public release.]

## See also
See `00_DOCS_INDEX.md` for the documentation catalogue and reading order.
