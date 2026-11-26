# Win2Droid Atlas

Win2Droid Atlas is the website and platform API for a community-maintained catalogue of PC games run on Android through Windows-compatibility frontends. It manages accounts, game/device catalogue data, submissions, upload security, workflow orchestration, moderation and public benchmark records.

## Repository responsibility

This repository owns the user-facing web application and platform orchestration. It does **not** own frontend log parsers, benchmark algorithms or model-provider integrations; those are versioned in separate projects:

- **Benchmark engine:** `win2droid-benchmark-engine` — parser adapters, canonical benchmark contracts and deterministic metric calculations.
- **Analysis service:** `win2droid-analysis` — optional, isolated AI interpretation of validated benchmark and security evidence.

The GitHub organization profile provides the component overview. Replace `YOUR-ORG` in its links when publishing the organization profile.

## Platform responsibilities

- Next.js website and contributor dashboard.
- FastAPI API, identity, authorization and submission lifecycle.
- PostgreSQL schema and migrations.
- Private upload intake, quarantine, deduplication and retention.
- ClamAV scanning and policy-gated optional VirusTotal integration.
- Bounded extraction and job orchestration.
- Device catalogue, moderation and publication of sanitized benchmark projections.

## Security and authority boundaries

- Uploaded executables, libraries, installers and scripts are never executed or loaded by the platform.
- New archives remain private and quarantined until deterministic security checks permit the next stage.
- ClamAV and explicit security policy control file handling. AI output cannot override scanner results or release quarantine.
- The benchmark engine is the authority for calculated metrics. AI may explain validated metrics but cannot create or overwrite them.
- Human moderation controls publication.
- Public benchmark projections must exclude raw uploads, personal paths, emails, tokens and private scanner evidence.

## Project maturity

This repository is an architecture/documentation and runnable-skeleton starting point. The upload pipeline, full authentication, scanner adapters, database migrations and moderation workflows are not yet complete. Do not expose this starter to public uploads.

## Getting started

1. Read [`docs/GETTING_STARTED.md`](docs/GETTING_STARTED.md).
2. Read [`docs/DEVELOPMENT.md`](docs/DEVELOPMENT.md) for local development.
3. Read [`docs/ARCHITECTURE.md`](docs/ARCHITECTURE.md) for the multi-repository boundaries.
4. Read [`docs/INTEGRATIONS.md`](docs/INTEGRATIONS.md) before changing cross-repository contracts.
5. Read [`CONTRIBUTING.md`](CONTRIBUTING.md) before submitting changes.

## Main documentation

- [`docs/PROJECT_SPEC.md`](docs/PROJECT_SPEC.md) — product scope and requirements.
- [`docs/SECURITY.md`](docs/SECURITY.md) — upload and scanner security.
- [`docs/PRIVACY.md`](docs/PRIVACY.md) — private artifacts and public projections.
- [`docs/DATABASE_SCHEMA.md`](docs/DATABASE_SCHEMA.md) — platform persistence.
- [`docs/INTEGRATIONS.md`](docs/INTEGRATIONS.md) — benchmark and analysis interfaces.

## Development

The website uses Next.js and TypeScript. The platform API and background workflow use Python and FastAPI. Local development currently avoids requiring Docker; production isolation and storage are deployment decisions documented separately.
