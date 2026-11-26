# Documentation generation plan

Approved: do all Creates + Updates

The project-docs-generator skill was used to audit the empty repository, classify documents using Diátaxis, and generate the files below. All generated specifications are marked Planned because the application functionality is not implemented yet.

| # | File | Type | Action | Status | Notes |
|---:|---|---|---|---|---|
| 1 | GLOSSARY.md | Reference | Create | done | Domain vocabulary, identity terms and evidence states. |
| 2 | PROJECT_SPEC.md | Explanation | Create | done | Product goals, requirements, non-goals and acceptance criteria. |
| 3 | ARCHITECTURE.md | Explanation | Create | done | System boundaries, data flow, worker isolation and component ownership. |
| 4 | IDENTITY_MODEL.md | Reference | Create | done | Games, builds, devices, frontends, configurations, runs and artifacts. |
| 5 | STATE_MACHINES.md | Reference | Create | done | Upload, security, parsing, validation, review and publication transitions. |
| 6 | DATA_CONTRACTS.md | Reference | Create | done | Canonical facts, provenance, parser envelopes and versioned contracts. |
| 7 | CAPABILITIES.md | Reference | Create | done | Supported product and frontend capabilities. |
| 8 | API_SPEC.md | Reference | Create | done | Planned HTTP routes, request/response conventions and authorization. |
| 9 | ACCOUNT_MANAGER.md | Reference | Create | done | Email OTP authentication, contributor roles and account lifecycle. |
| 10 | SESSION_MANAGER.md | Reference | Create | done | Secure session storage, expiry, rotation and revocation. |
| 11 | TASK_LIFECYCLE.md | Reference | Create | done | Background job claims, leases, retries and failure handling. |
| 12 | TASK_SCHEDULER.md | Reference | Create | done | Queue admission, concurrency, priority and dead-letter policy. |
| 13 | REQUEST_LIFECYCLE.md | Reference | Create | done | API validation, idempotency, transactions and task enqueueing. |
| 14 | RESOURCE_MANAGEMENT.md | Reference | Create | done | Upload quotas, archive expansion limits, timeouts and cleanup. |
| 15 | DATABASE_SCHEMA.md | Reference | Create | done | PostgreSQL entity tables, constraints, indexes and migrations. |
| 16 | ERRORS_AND_RECOVERY.md | Reference | Create | done | Stable error codes, retry behavior and fail-closed handling. |
| 17 | SECURITY.md | Reference | Create | done | Upload safety, ClamAV, optional VirusTotal, sandboxing and trust boundaries. |
| 18 | PRIVACY.md | Reference | Create | done | Private artifacts, public projections, redaction and retention. |
| 19 | OBSERVABILITY.md | Reference | Create | done | Structured logs, audit events, metrics and correlation IDs. |
| 20 | DASHBOARD_SPEC.md | Reference | Create | done | Public game pages, compatibility views and benchmark analytics. |
| 21 | CONFIGURATION.md | Reference | Create | done | Configuration sources, defaults and process precedence. |
| 22 | ENV.md | Reference | Create | done | Supported environment variables and secret-handling rules. |
| 23 | STRUCTURE.md | Reference | Create | done | Repository directory ownership and dependency direction. |
| 24 | TESTING.md | How-to | Create | done | Run unit, parser, integration, security and benchmark tests. |
| 25 | IMPLEMENTATION_GUIDE.md | How-to | Create | done | Implement the application in dependency order. |
| 26 | ARCHITECTURE_CHECKLIST.md | How-to | Create | done | Review architecture, safety, metrics and publication boundaries. |
| 27 | DECISIONS.md | Explanation | Create | done | Recorded architecture decisions and alternatives. |
| 28 | ROADMAP.md | Explanation | Create | done | MVP phases and later frontend/deployment milestones. |
| 29 | DEVELOPMENT.md | How-to | Create | done | Run local Windows development and configure both coding-agent tools. |
| 30 | GETTING_STARTED.md | Tutorial | Create | done | Bring up the local web/API starter. |
| 31 | CONTEXT.md | Explanation | Create | done | Compact orientation for coding agents and contributors. |
| 32 | LOG_INGESTION_SPEC.md | Reference | Create | done | Quarantine, deduplication, archive inspection and parser workflow. |
| 33 | BENCHMARK_METHODOLOGY.md | Reference | Create | done | Repeatable scenarios, environmental controls and comparability. |
| 34 | FRONTEND_CONFIGURATION_MATRIX.md | Reference | Create | done | Per-frontend setting extraction coverage and evidence status. |
| 35 | DEVICE_CATALOG_SPEC.md | Reference | Create | done | Device aliases, variants, authoritative specifications and runtime facts. |
| 36 | BENCHMARK_ENGINE_SPEC.md | Reference | Create | done | Raw telemetry validation and versioned deterministic metric calculations. |
| 37 | HOWTO_ADD_FRONTEND_PARSER.md | How-to | Create | done | Add a frontend adapter and fixture-backed coverage row. |
| 38 | 00_DOCS_INDEX.md | Reference | Create | done | Documentation catalogue and recommended reading paths. |
| 39 | README.md | Explanation | Create | done | Repository entry point. |
| 40 | AGENTS.md | How-to | Create | done | Repository-wide AI agent safety and change rules. |
