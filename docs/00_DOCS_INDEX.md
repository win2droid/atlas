# Documentation index
> Type: Reference · Status: Planned · Verified against: no-git

## 1. Purpose and scope
This index lists the authoritative documentation for Win2Droid Atlas and identifies which document owns each topic. It is the navigation entry point; it does not replace any specification.

## 2. Definitions used in this file
| Term | Definition |
|---|---|
| Reference | Normative field, behavior, contract or policy description. |
| Explanation | Product or architecture rationale and trade-offs. |
| How-to | Task-oriented instructions for contributors. |
| Tutorial | A guided path to a first working result. |
| Owner document | The single document that defines a topic authoritatively. |

## 3. Specification

### Start here
| File | Type | Owns |
|---|---|---|
| [`PROJECT_SPEC.md`](PROJECT_SPEC.md) | Explanation | Product goals, requirements, non-goals and acceptance criteria. |
| [`ARCHITECTURE.md`](ARCHITECTURE.md) | Explanation | System boundaries, data flow, worker isolation and component ownership. |
| [`DEVELOPMENT.md`](DEVELOPMENT.md) | How-to | Run local Windows development and configure both coding-agent tools. |
| [`GETTING_STARTED.md`](GETTING_STARTED.md) | Tutorial | Bring up the local web/API starter. |
| [`CONTEXT.md`](CONTEXT.md) | Explanation | Compact orientation for coding agents and contributors. |
| [`DECISIONS.md`](DECISIONS.md) | Explanation | Architecture decision records and rejected alternatives. |
| [`ROADMAP.md`](ROADMAP.md) | Explanation | Planned delivery phases and out-of-scope work. |

### Reference documents
| File | Type | Owns |
|---|---|---|
| [`GLOSSARY.md`](GLOSSARY.md) | Reference | Domain vocabulary, identity terms and evidence states. |
| [`IDENTITY_MODEL.md`](IDENTITY_MODEL.md) | Reference | Games, builds, devices, frontends, configurations, runs and artifacts. |
| [`STATE_MACHINES.md`](STATE_MACHINES.md) | Reference | Upload, security, parsing, validation, review and publication transitions. |
| [`DATA_CONTRACTS.md`](DATA_CONTRACTS.md) | Reference | Canonical facts, provenance, parser envelopes and versioned contracts. |
| [`CAPABILITIES.md`](CAPABILITIES.md) | Reference | Supported product and frontend capabilities. |
| [`API_SPEC.md`](API_SPEC.md) | Reference | Planned HTTP routes, request/response conventions and authorization. |
| [`ACCOUNT_MANAGER.md`](ACCOUNT_MANAGER.md) | Reference | Email OTP authentication, contributor roles and account lifecycle. |
| [`SESSION_MANAGER.md`](SESSION_MANAGER.md) | Reference | Secure session storage, expiry, rotation and revocation. |
| [`TASK_LIFECYCLE.md`](TASK_LIFECYCLE.md) | Reference | Background job claims, leases, retries and failure handling. |
| [`TASK_SCHEDULER.md`](TASK_SCHEDULER.md) | Reference | Queue admission, concurrency, priority and dead-letter policy. |
| [`REQUEST_LIFECYCLE.md`](REQUEST_LIFECYCLE.md) | Reference | API validation, idempotency, transactions and task enqueueing. |
| [`RESOURCE_MANAGEMENT.md`](RESOURCE_MANAGEMENT.md) | Reference | Upload quotas, archive expansion limits, timeouts and cleanup. |
| [`DATABASE_SCHEMA.md`](DATABASE_SCHEMA.md) | Reference | PostgreSQL entity tables, constraints, indexes and migrations. |
| [`ERRORS_AND_RECOVERY.md`](ERRORS_AND_RECOVERY.md) | Reference | Stable error codes, retry behavior and fail-closed handling. |
| [`SECURITY.md`](SECURITY.md) | Reference | Upload safety, ClamAV, optional VirusTotal, sandboxing and trust boundaries. |
| [`PRIVACY.md`](PRIVACY.md) | Reference | Private artifacts, public projections, redaction and retention. |
| [`OBSERVABILITY.md`](OBSERVABILITY.md) | Reference | Structured logs, audit events, metrics and correlation IDs. |
| [`DASHBOARD_SPEC.md`](DASHBOARD_SPEC.md) | Reference | Public game pages, compatibility views and benchmark analytics. |
| [`CONFIGURATION.md`](CONFIGURATION.md) | Reference | Configuration sources, defaults and process precedence. |
| [`ENV.md`](ENV.md) | Reference | Supported environment variables and secret-handling rules. |
| [`STRUCTURE.md`](STRUCTURE.md) | Reference | Repository directory ownership and dependency direction. |
| [`LOG_INGESTION_SPEC.md`](LOG_INGESTION_SPEC.md) | Reference | Quarantine, deduplication, archive inspection and parser workflow. |
| [`BENCHMARK_METHODOLOGY.md`](BENCHMARK_METHODOLOGY.md) | Reference | Repeatable scenarios, environmental controls and comparability. |
| [`FRONTEND_CONFIGURATION_MATRIX.md`](FRONTEND_CONFIGURATION_MATRIX.md) | Reference | Per-frontend setting extraction coverage and evidence status. |
| [`DEVICE_CATALOG_SPEC.md`](DEVICE_CATALOG_SPEC.md) | Reference | Device aliases, variants, authoritative specifications and runtime facts. |
| [`BENCHMARK_ENGINE_SPEC.md`](BENCHMARK_ENGINE_SPEC.md) | Reference | Raw telemetry validation and versioned deterministic metric calculations. |

### How-to and tutorial documents
| File | Type | Owns |
|---|---|---|
| [`TESTING.md`](TESTING.md) | How-to | Run unit, parser, integration, security and benchmark tests. |
| [`IMPLEMENTATION_GUIDE.md`](IMPLEMENTATION_GUIDE.md) | How-to | Implement the application in dependency order. |
| [`ARCHITECTURE_CHECKLIST.md`](ARCHITECTURE_CHECKLIST.md) | How-to | Review architecture, safety, metrics and publication boundaries. |
| [`DEVELOPMENT.md`](DEVELOPMENT.md) | How-to | Run local Windows development and configure both coding-agent tools. |
| [`GETTING_STARTED.md`](GETTING_STARTED.md) | Tutorial | Bring up the local web/API starter. |
| [`HOWTO_ADD_FRONTEND_PARSER.md`](HOWTO_ADD_FRONTEND_PARSER.md) | How-to | Add a frontend adapter and fixture-backed coverage row. |

### Root entry points
- [Repository README](../README.md) — repository overview and links.
- [Repository agent instructions](../AGENTS.md) — instructions for coding agents.

## 4. Algorithms
Use the owner document for each topic. If two documents appear to disagree, update the owner first and link to it from the secondary document. The parser and benchmark contracts are versioned independently of UI copy.

## 5. Examples
- Upload/security work: `LOG_INGESTION_SPEC.md`, `SECURITY.md`, `PRIVACY.md`, `STATE_MACHINES.md`.
- New frontend support: `FRONTEND_CONFIGURATION_MATRIX.md`, `HOWTO_ADD_FRONTEND_PARSER.md`.
- Benchmark calculation: `BENCHMARK_METHODOLOGY.md`, `BENCHMARK_ENGINE_SPEC.md`.
- Schema work: `IDENTITY_MODEL.md`, `DATABASE_SCHEMA.md`, `DATA_CONTRACTS.md`.

## 6. Forbidden
Do not duplicate normative schemas or state tables in secondary documents without marking them as copied summaries. Do not treat planned behavior as implemented behavior.

## 7. Extension points
Add a document only when it has one clear owner topic, one Diátaxis type and an entry in this index and `docs/_PLAN.md`.

## Open items
- [UNKNOWN: Add implementation links and source anchors as features become implemented.]

## See also
See `PROJECT_SPEC.md` for product scope and `ARCHITECTURE.md` for component boundaries.
