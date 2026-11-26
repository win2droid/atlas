# Architecture decision records
> Type: Explanation · Status: Planned · Verified against: no-git

## 1. Purpose and scope
Records material architecture decisions and alternatives. Normative fields and behavior remain in the owning reference documents.

## 2. Definitions used in this file
| Term | Definition |
|---|---|
| ADR | Architecture decision record with context, choice and consequences. |
| Accepted | Decision selected for the initial implementation. |
| Deferred | Decision intentionally postponed until more evidence exists. |

## 3. The explanation
### ADR-001 — Modular monolith with isolated workers
- Date: 2026-11-26
- Status: Proposed
- Decision: Use Next.js, FastAPI and modular Python workers sharing PostgreSQL; security-sensitive archive extraction runs in an isolated worker boundary.
- Alternatives: One monolithic process couples public requests to risky archive parsing; a microservice per subsystem creates unnecessary MVP operations overhead.

### ADR-002 — Canonical parser output
- Date: 2026-11-26
- Status: Proposed
- Decision: Each frontend has an adapter that emits a versioned canonical contract with per-fact provenance.
- Alternatives: Frontend-specific UI/database columns make comparison difficult; AI-only free-form extraction is not reproducible.

### ADR-003 — Deterministic metrics, advisory AI
- Date: 2026-11-26
- Status: Proposed
- Decision: Python calculates metrics from raw trace/frame samples; AI can explain anomalies but cannot change results.
- Alternatives: LLM-estimated FPS is not measurement; screenshots-only ranking lacks temporal detail.

### ADR-004 — VirusTotal is optional and gated
- Date: 2026-11-26
- Status: Proposed
- Decision: ClamAV is required and local. VirusTotal is disabled by default and may be enabled only with suitable contractual, privacy and legal approval. Original user archives are not automatically submitted to public VirusTotal scanning.
- Alternatives: VirusTotal-only creates external disclosure and licensing dependencies; private scanning is a separate product and does not include the partner multi-antivirus verdicts.

### ADR-005 — Separate upload, artifact, configuration and run identities
- Date: 2026-11-26
- Status: Proposed
- Decision: Deduplicate artifact bytes, retain upload events, detect session duplicates and create a new run for each distinct execution even when the configuration is unchanged.
- Alternatives: One row per ZIP misses repacked duplicates; a unique configuration-as-run key collapses valid repeat tests.

## 4. Alternatives considered
The ADR entries compare a monolith, microservices, normalized frontend contracts, AI-only extraction, scanner options and identity/deduplication models. These decisions remain proposed until implemented and reviewed against operational evidence.

## 5. Worked example
Two contributors upload identical ZIP bytes. One private artifact object is retained by SHA-256, but two upload-event rows preserve ownership and submission history. If the session fingerprint also matches, the second submission becomes a duplicate candidate. If the users perform separate runs with the same settings, each run remains independently measurable and comparable.

## Open items
- [UNKNOWN: Revisit the queue implementation after throughput is measured.]
- [UNKNOWN: Confirm commercial status and VirusTotal contract before enabling its adapter.]
