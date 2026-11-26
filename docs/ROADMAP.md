# Project roadmap
> Type: Explanation · Status: Planned · Verified against: no-git

## 1. Purpose and scope
Explains planned delivery phases and what is intentionally out of scope. Exact implementation sequence is in `IMPLEMENTATION_GUIDE.md`.

## 2. Definitions used in this file
| Term | Definition |
|---|---|
| MVP | First release that supports one complete frontend workflow. |
| Parser coverage | Verified log fields for a frontend/version from fixtures. |
| Verified benchmark | Run with valid methodology, evidence and measurements. |

## 3. The explanation
### Phase 0 — Repository foundation
[PLANNED] Documentation, manifests, local health endpoints and test skeleton. Success: local web/API start, tests execute and documentation checks pass.

### Phase 1 — Domain and identity
[PLANNED] PostgreSQL entities, migrations, email OTP, public/private data separation. Success: schema, login and authorization tests pass.

### Phase 2 — Safe ingestion
[PLANNED] Private quarantine, SHA-256 deduplication, ClamAV, optional gated VirusTotal, archive limits and isolated extraction. Success: security tests cover malicious, malformed, duplicate and oversized inputs.

### Phase 3 — DroidDeck first parser
[PLANNED] Parse diagnostics manifest, device report, app/session logs and supported runtime logs. Success: sanitized IGI 2 fixture produces traceable canonical facts; unknown and conflicting facts are surfaced.

### Phase 4 — Device catalogue and benchmark engine
[PLANNED] Curated device matching, versioned metrics from raw telemetry and evidence-linked AI explanations for benchmark diagnostics. Success: deterministic golden tests; AI cannot author metric values.

### Phase 5 — Moderated public site
[PLANNED] Game/device pages, compatibility matrix, submission review and public projections. Success: no private artifact data is reachable anonymously.

### Phase 6 — Additional frontend parsers
[PLANNED] Winlator, GameHub, GameNative and WinNative adapters. Success: each has version-scoped coverage and fixture tests.

### Phase 7 — Deployment preparation
[PLANNED] Docker packaging, isolated Linux worker, backups, monitoring, restore drills and production email delivery. Success: documented deployment and recovery test.

### Out of scope for now
- Server-side game execution and automated playthroughs.
- Hosting game installers, ROMs or user game binaries.
- Public access to raw uploaded logs and archives.
- AI-generated malware verdicts, benchmark calculations or automatic publication decisions.

## 4. Open items
- [UNKNOWN: Deployment provider, public domain, email delivery service and production retention periods remain undecided.]
