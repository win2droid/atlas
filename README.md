# Win2Droid Atlas
> Type: Explanation · Status: Planned · Verified against: no-git

## Overview

Win2Droid Atlas is a planned community-maintained database for PC games executed on Android through Windows-compatibility frontends. It records game builds, Android devices, frontend/runtime configurations, testing conditions, measured performance, compatibility outcomes, and evidence-backed configuration recommendations.

The first planned parser and reference test case is DroidDeck, using the IGI 2: Covert Strike test material supplied during project planning. The original user ZIP is intentionally not committed, and this starter repository does not contain a seeded IGI 2 benchmark record or a completed sanitized parser fixture. The architecture is designed to add Winlator, GameHub, GameNative and WinNative parsers without changing the public benchmark data model.

## Features

- [PLANNED] Searchable PC-game compatibility and benchmark catalogue.
- [PLANNED] Device catalogue enriched by frontend diagnostic logs and optional Android diagnostics.
- [PLANNED] Frontend-specific parsers producing one canonical configuration model.
- [PLANNED] Private upload quarantine, deduplication, ClamAV scanning and isolated extraction.
- [PLANNED] Optional, policy-gated VirusTotal integration; disabled by default.
- [PLANNED] Deterministic benchmark calculations from trace/frame-time samples.
- [PLANNED] Email OTP accounts, public browsing, moderated benchmark submissions and public reports.
- [PLANNED] Separate OpenCode and open-source OpenClaude agent configurations.

## Quick start

1. Read [GETTING_STARTED.md](docs/GETTING_STARTED.md).
2. Review [DEVELOPMENT.md](docs/DEVELOPMENT.md) for local Windows development.
3. Read [ARCHITECTURE.md](docs/ARCHITECTURE.md) before changing boundaries.
4. Read [AGENTS.md](AGENTS.md) before using a coding agent.
5. Use [00_DOCS_INDEX.md](docs/00_DOCS_INDEX.md) to find the relevant specification.

## Documentation

The specifications are indexed in [`docs/00_DOCS_INDEX.md`](docs/00_DOCS_INDEX.md). Start with [PROJECT_SPEC.md](docs/PROJECT_SPEC.md), [ARCHITECTURE.md](docs/ARCHITECTURE.md), [DATABASE_SCHEMA.md](docs/DATABASE_SCHEMA.md), [SECURITY.md](docs/SECURITY.md), and [BENCHMARK_METHODOLOGY.md](docs/BENCHMARK_METHODOLOGY.md).

## Project maturity

This repository is an architecture/documentation and runnable-skeleton starting point. Upload ingestion, ClamAV integration, VirusTotal adapter, complete DroidDeck parsing, database migrations, email OTP and benchmark collection are not implemented yet. Do not expose this starter to public uploads.

## Open items

- [UNKNOWN: Confirm the final public domain, legal entity and whether the service will ever be commercial. This affects the permitted VirusTotal API tier and privacy terms.]
- [UNKNOWN: Confirm the production email delivery provider and retention periods before public launch.]
- [UNKNOWN: Confirm the preferred Android companion-app approach; frontend diagnostic exports remain the initial source.]
