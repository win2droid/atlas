# Win2Droid Atlas architecture
> Type: Explanation · Status: Planned · Verified against: no-git

## 1. Purpose and scope
Explains component boundaries and the end-to-end architecture. It does not own exact endpoints, entity columns or transition tables.

## 2. Definitions used in this file
| Term | Definition |
|---|---|
| Web app | Next.js public catalogue and contributor UI. |
| API | FastAPI boundary for identity, catalogue and submission operations. |
| Worker | Background process that performs scanning, extraction, parsing or metric processing. |
| Quarantine | Private storage area for new uploads before security acceptance. |
| Canonical contract | Versioned JSON structure shared by parsers and downstream services. |
| Advisory AI | Optional model-assisted analysis that cannot bypass deterministic gates. |

## 3. The explanation
```mermaid
flowchart TD
 U[Contributor] --> W[Next.js Web]
 W --> A[FastAPI API]
 A --> Q[Private Quarantine]
 A --> J[Task Queue / PostgreSQL]
 J --> S[Security Worker]
 S --> X[Isolated Extraction Worker]
 X --> P[Frontend Parser]
 P --> V[Canonical Validation]
 V --> B[Benchmark Engine]
 B --> M[Moderation]
 M --> PUB[Public Catalogue]
 P -. sanitized facts only .-> AI[Advisory AI]
 AI -. suggestions, never gates .-> M
```

### Boundaries
- Web owns presentation and client-side interaction; it never stores secrets or accesses the private filesystem.
- API owns authentication, authorization, request validation, idempotency and state transitions.
- Upload worker owns safe archive intake and must have no execution capability for archive members.
- Scanner worker owns ClamAV calls and optional VirusTotal adapter calls.
- Parser worker reads only bounded, extracted text/configuration in an isolated workspace.
- Benchmark engine owns metric algorithms and validation; it accepts raw samples, not AI interpretations.
- Moderation owns the final public visibility decision.
- AI receives bounded, sanitized text or canonical facts and returns suggestions with evidence references.

## 4. Alternatives considered
A monolithic API that extracts ZIP files inline was rejected because archive parsers expand the attack surface of the public request process. A microservice per frontend was rejected for the MVP because each service would need independent operations, deployment and schema coordination. A modular parser registry within an isolated worker is proposed.

## 5. Worked example
A parser reads `device.txt` and `session.log` in a previously extracted safe workspace, emits facts such as `fex.preset` and `graphics.driver`, and attaches artifact hashes and JSON paths/line ranges. The canonical validator rejects unknown schema versions, invalid units and unsupported enum values while retaining the original artifact privately.

## Extension points
- Frontend parser interface: `FrontendParser`.
- VirusTotal adapter: optional, policy-gated scanner enrichment.
- Storage adapter: local private directory in development; S3-compatible storage later.
- Email delivery adapter: console OTP in local development; provider adapter later.
- Device catalogue importers: curated sources with provenance.

## Suggested stack (non-binding)

[PROPOSED] Next.js + TypeScript, FastAPI + Python, PostgreSQL, Python workers and local filesystem storage during development. Production storage and worker isolation are deployment decisions.

## Open items
- [UNKNOWN: Final queue implementation is not selected. A PostgreSQL-backed job table is proposed for the MVP.]
- [UNKNOWN: Production object storage provider is not selected.]
