# How to implement the project in dependency order
> Type: How-to · Status: Planned · Verified against: no-git

## Goal and when to use this
Use this build sequence to implement the planned system from an empty repository. It owns delivery order, not detailed system rationale.

## Prerequisites
- Read `PROJECT_SPEC.md`, `ARCHITECTURE.md`, `INTEGRATIONS.md`, `DATABASE_SCHEMA.md`, `SECURITY.md` and `STATE_MACHINES.md`.
- Use local Node.js, Python and PostgreSQL services. Docker is deferred for the first local development phase.

## Steps
1. Establish local tooling and health checks; deliverable: web app and API run independently; verify web root and `/api/v1/health`.
2. Implement PostgreSQL models and Alembic migrations; deliverable: schema and uniqueness constraints; verify empty-database migration and rollback tests.
3. Implement account and email OTP flow; deliverable: rate-limited login and secure sessions; verify OTP expiry, attempt ceiling, account enumeration and CSRF tests.
4. Implement upload quarantine and deduplication; deliverable: private artifact store and upload records; verify identical bytes, cross-user duplicates and idempotent requests.
5. Implement ClamAV scanning and safe extraction isolation; deliverable: fail-closed security gates; verify scanner outage, EICAR test signature in a controlled test environment, ZIP bombs and path traversal.
6. Create a sanitized local fixture from the supplied IGI 2 ZIP only after redacting private paths, identifiers, unrelated process/network data and other sensitive fields; never commit the original ZIP. Implement the DroidDeck parser against that sanitized fixture; deliverable: canonical parse envelope with provenance; verify every retained fact and unknown/conflict handling.
7. Implement device catalogue matching and user confirmation; deliverable: exact model/variant resolution; verify ambiguous aliases remain unresolved.
8. Implement benchmark engine; deliverable: versioned frame-time calculations; verify golden sample arrays and invalid trace rejection.
9. Implement moderation and sanitized public projections; deliverable: public game/run pages; verify private raw fields cannot be queried publicly.
10. Add Winlator, GameHub, GameNative and WinNative adapters one at a time; deliverable: parser coverage matrix and fixtures per frontend.
11. Add restricted runtime AI analysis for benchmark diagnostics and malware/security triage; deliverable: evidence-linked advisory reports; verify AI cannot mutate metrics, scanner verdicts or workflow states.
12. Prepare server deployment and Docker packaging only after local behavior, security tests and backup/restore are validated.

## Verify it worked
Each phase is complete only when code, migrations, tests and docs agree. Store the exact parser version, contract version, methodology version and scanner signature version on derived records.

## Troubleshooting
| Symptom | Cause | Fix |
|---|---|---|
| Public result appears before review | Publication gate bypass. | Disable public query path; add state/role tests before continuing. |
| Metric differs from spreadsheet | Formula/sample definition drift. | Compare raw frame samples and algorithm version; update golden fixtures. |
| Same ZIP creates duplicate public run | Artifact and session dedup are conflated. | Separate upload, artifact, config and run identities. |
