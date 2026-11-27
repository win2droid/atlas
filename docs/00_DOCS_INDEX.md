# Platform documentation index

This index covers the website and platform repository only. Parser, canonical benchmark contracts, metric algorithms and runtime AI behavior are owned by the companion repositories.

## Start here

| File | Owns |
|---|---|
| [`PROJECT_SPEC.md`](PROJECT_SPEC.md) | Product scope, goals and acceptance criteria. |
| [`ARCHITECTURE.md`](ARCHITECTURE.md) | Three-repository architecture, boundaries and data flow. |
| [`INTEGRATIONS.md`](INTEGRATIONS.md) | Cross-repository contracts, versioning and failure behavior. |
| [`DEVELOPMENT.md`](DEVELOPMENT.md) | Local Windows development. |
| [`GETTING_STARTED.md`](GETTING_STARTED.md) | First local run. |
| [`DECISIONS.md`](DECISIONS.md) | Architecture decisions and alternatives. |
| [`ROADMAP.md`](ROADMAP.md) | Delivery phases and known gaps. |

## Platform references

| File | Owns |
|---|---|
| [`IDENTITY_MODEL.md`](IDENTITY_MODEL.md) | Games, builds, devices, runs, accounts and submissions. |
| [`STATE_MACHINES.md`](STATE_MACHINES.md) | Upload, scan, processing, review and publication states. |
| [`API_SPEC.md`](API_SPEC.md) | Atlas HTTP API and authorization. |
| [`ACCOUNT_MANAGER.md`](ACCOUNT_MANAGER.md) | Email OTP and account lifecycle. |
| [`SESSION_MANAGER.md`](SESSION_MANAGER.md) | Session creation, storage, expiry and revocation. |
| [`TASK_LIFECYCLE.md`](TASK_LIFECYCLE.md) | Background job claims, retries and leases. |
| [`TASK_SCHEDULER.md`](TASK_SCHEDULER.md) | Queue admission, concurrency and dead-letter behavior. |
| [`REQUEST_LIFECYCLE.md`](REQUEST_LIFECYCLE.md) | API request validation, authorization and enqueueing. |
| [`DATABASE_SCHEMA.md`](DATABASE_SCHEMA.md) | PostgreSQL platform entities and migrations. |
| [`ERRORS_AND_RECOVERY.md`](ERRORS_AND_RECOVERY.md) | Stable errors and fail-closed recovery. |
| [`SECURITY.md`](SECURITY.md) | Upload safety, ClamAV, optional VirusTotal and isolation. |
| [`PRIVACY.md`](PRIVACY.md) | Private artifacts, redaction, public projections and retention. |
| [`OBSERVABILITY.md`](OBSERVABILITY.md) | Structured logs, metrics, audit and correlation IDs. |
| [`DASHBOARD_SPEC.md`](DASHBOARD_SPEC.md) | Public catalogue and contributor/moderator screens. |
| [`CONFIGURATION.md`](CONFIGURATION.md) | Runtime configuration precedence. |
| [`ENV.md`](ENV.md) | Environment variables and secret handling. |
| [`STRUCTURE.md`](STRUCTURE.md) | Directory ownership inside this repository. |
| [`LOG_INGESTION_SPEC.md`](LOG_INGESTION_SPEC.md) | Platform-side upload, quarantine and safe processing workflow. |
| [`DEVICE_CATALOG_SPEC.md`](DEVICE_CATALOG_SPEC.md) | Curated device specifications and runtime device evidence. |

## Companion repositories

- `benchmark-engine` owns [`BENCHMARK_ENGINE_SPEC.md`](https://github.com/win2droid/benchmark-engine/blob/master/docs/BENCHMARK_ENGINE_SPEC.md), [`BENCHMARK_METHODOLOGY.md`](https://github.com/win2droid/benchmark-engine/blob/master/docs/BENCHMARK_METHODOLOGY.md), [`DATA_CONTRACTS.md`](https://github.com/win2droid/benchmark-engine/blob/master/docs/DATA_CONTRACTS.md), frontend parser coverage and parser extension guidance.
- `analysis` owns [`RUNTIME_AI_SPEC.md`](https://github.com/win2droid/analysis/blob/master/docs/RUNTIME_AI_SPEC.md) and the analysis request/response schemas.

The repository links use the `win2droid` organization handle and the `master` branch; verify them against the created repositories before publishing.

## Common task navigation

- Upload/security changes: `LOG_INGESTION_SPEC.md`, `SECURITY.md`, `PRIVACY.md`, `STATE_MACHINES.md`.
- API/database changes: `API_SPEC.md`, `DATABASE_SCHEMA.md`, `IDENTITY_MODEL.md`.
- New frontend or benchmark metric: companion benchmark-engine repository plus `INTEGRATIONS.md`.
- Runtime analysis behavior: companion analysis repository plus `INTEGRATIONS.md`.
- Cross-repository schema changes: `INTEGRATIONS.md` and the schema owner's documentation.

## Rules

Use the owner document/repository for each normative contract. Do not duplicate schemas or transition tables across repositories. Planned behavior must never be described as implemented behavior.
