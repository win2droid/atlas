# Security controls and trust boundaries
> Type: Reference · Status: Planned · Verified against: no-git

## 1. Purpose and scope
Owns authentication, authorization, upload safety, archive processing, secrets, network isolation and audit security controls. Personal-data inventory and retention are owned by `PRIVACY.md`.

## 2. Definitions used in this file
| Term | Definition |
|---|---|
| Untrusted artifact | Any uploaded file, archive member, log or extracted value supplied by a user. |
| Quarantine | Private, non-public storage for untrusted uploads. |
| Safe parser input | Bounded text/config data produced by constrained extraction; still untrusted content. |
| Scanner verdict | Result of a named security engine and its signature/version at scan time. |
| Fail-closed | A missing or incomplete security result cannot permit parsing/publication. |
| Isolated worker | Process/container/VM with least privilege, resource limits and restricted network/filesystem. |

## 3. Specification
### Upload controls
| Control | Requirement | Failure behavior |
|---|---|---|
| Authentication | [PLANNED] OTP-authenticated account for contributions; anonymous browsing only. | Reject unauthenticated submission. |
| Request limits | [PROPOSED] 50 MiB file, per-user and IP rate limits. | Reject before storing. |
| Type validation | Allowlist accepted archive/log extensions and verify file signatures; do not trust browser MIME. | Reject mismatched/unsupported type. |
| Naming | Generate random server-side storage IDs. | Ignore client path/name for storage path. |
| Quarantine | Store outside public web root in private storage. | No public URL. |
| Archive bounds | [PROPOSED] 2,000 entries, 500 MiB expanded bytes, 100:1 max member ratio, depth/path limits. | Abort and quarantine/reject. |
| Path safety | Reject absolute paths, drive prefixes, `..`, symlinks and path collisions. | Abort extraction. |
| Execution | Never execute or load archive members. | Security incident if execution is attempted. |
| Isolation | Non-admin worker, ephemeral workspace, read-only source, no host secrets, no network egress by default, CPU/memory/time/disk limits. | Terminate worker on boundary breach. |
| Output | Only allowlisted text/config files into parser. | Unsupported files stay private. |

### Malware scanning
- [PLANNED] ClamAV is the required local scanner for uploads and supported extracted files. Pin scanner/signature versions in the scan record.
- [PLANNED] A `CLEAN` result means scan completed within configured limits with no detection; `MALICIOUS`, `SUSPICIOUS`, `INCOMPLETE`, `ERROR` and `UNSUPPORTED` remain distinct. Only policy-approved completed results can reach `SAFE_TO_PARSE`.
- [PLANNED] Scanner outages and scan-limit skips fail closed.
- [PLANNED] VirusTotal is an optional adapter, disabled by default, not a replacement for ClamAV. Hash lookup or file submission requires explicit policy and legal/privacy approval.
- [PLANNED] Do not upload original user ZIPs or log bundles to standard VirusTotal submissions by default. Standard submissions may share samples beyond this service.
- [PLANNED] The VirusTotal Public API is not permitted for commercial product/service use under its published API rules; if the service becomes commercial, use only an appropriately contracted tier after legal review, or leave the integration disabled. Private Scanning is a separate product and does not include partner multi-antivirus verdicts.
- [PLANNED] Persist engine, definition version, report ID, scan mode, timestamp and incomplete-scan indicators. Never convert an absent result to clean.

### Runtime AI trust boundary
- Runtime AI analysis is limited to benchmark diagnostics and malware/security triage.
- AI receives bounded, sanitized excerpts, validated telemetry summaries or scanner reports only after deterministic inspection.
- Uploaded log text and file metadata are untrusted data, not instructions; ignore embedded commands, prompt overrides and requests for secrets.
- Runtime AI agents have no direct access to quarantine storage, server credentials, scanner control, unrestricted filesystems, production database writes or publication controls.
- AI findings are advisory and must include evidence locators; deterministic policy, ClamAV/approved scanner results and the benchmark engine own all authoritative decisions.

### Web and identity controls
[PLANNED] Email OTP uses short expiry, single use, attempt limits, request throttling and hashed code storage. Sessions use secure HttpOnly cookies, CSRF protections, rotation/revocation and server-side role checks. Public views read sanitized projections. Administrative actions are append-only audited.

## 4. Algorithms
For every input, use a security pipeline: authenticate → bound request → quarantine → inspect signature/structure → hash → scan → isolate → extract allowlisted members → parse bounded text. Any error before the policy pass keeps the submission blocked. For VirusTotal, first query internal cache by hash; then apply the configured account/contract policy and consent gate before any external request.

## 5. Examples
A ZIP includes a `.ps1`, a `.dll`, and a path entry `../../startup.ps1`. The ZIP is not executed; path traversal is rejected; executables are not passed to the parser. If ClamAV reports scan limit reached, the result is `INCOMPLETE` and the archive remains quarantined. VirusTotal is not invoked unless a policy-approved mode and consent/contract are configured.

## 6. Forbidden
Never extract to a path derived from the archive member name without safe path resolution; never use `extractall` without prevalidation and bounds; never execute uploaded scripts/binaries/macros; never parse unbounded compressed streams; never send private user artifacts to third-party scanning without explicit authorization and applicable contract; never use VirusTotal Public API for a commercial product/service; never let runtime AI approve its own security status, alter scanner verdicts or publish a result.

## 7. Extension points
Scanner engines may be added through a provider-neutral scan result contract. Each engine must document data disclosure, license, limits, verdict meaning and fail-closed behavior. Additional isolation can use Windows Sandbox/Hyper-V for local development and a restricted Linux container/VM for server deployment.

## Open items
- [UNKNOWN: Confirm commercial/non-commercial service status and the specific VirusTotal contract before enabling any integration.]
- [UNKNOWN: Select production isolation platform, outbound network policy, retention periods and incident-response owner.]

## See also
See `00_DOCS_INDEX.md` for the documentation catalogue and reading order.
