# Cross-repository integration contracts

## Repositories

- `atlas`: platform API, website, persistence, upload security and workflow orchestration.
- `benchmark-engine`: parsers, canonical parse-envelope schema, normalized telemetry and deterministic metric calculations.
- `analysis`: optional AI analysis service and advisory result schema.

## Contract ownership

| Contract | Authoritative owner | Consumers |
|---|---|---|
| Parser output / canonical facts | Package `win2droid-benchmark-engine` (pinned release), schema ID `https://win2droid.invalid/schemas/parse-envelope.v1.json` | Atlas and Analysis |
| Metric names, units, algorithm IDs and validity | Package `win2droid-benchmark-engine` (pinned release), `metrics/metric-catalog.v1.json` | Atlas and Analysis |
| Analysis request/response | Service `win2droid-analysis` HTTP API `v1`, schema IDs `https://win2droid.invalid/schemas/analysis-request.v1.json` and `analysis-response.v1.json` | Atlas |
| User, game, device, submission and publication entities | Atlas (`docs/DATABASE_SCHEMA.md`) | Atlas only; external services receive minimized projections |

## Versioning

- Use semantic versioning for Python packages and the analysis HTTP API.
- Increment the schema major version for breaking field/meaning changes; minor versions may add backward-compatible optional fields; patch versions clarify or correct non-breaking constraints.
- The producer owns the schema and publishes it with a tagged release.
- Consumers pin immutable released versions and run contract tests against representative fixtures before upgrades.
- Never use an unpinned branch or `main` checkout as a production dependency.
- Keep backward compatibility for at least one supported minor release when practical. Breaking transitions require an explicit migration plan.

## Benchmark engine integration

The Atlas worker supplies a private workspace containing only policy-approved, extracted text/configuration artifacts plus a manifest and submission-scoped provenance. The engine returns schema-validated facts and deterministic metrics. It has no database connection, upload-storage credentials, network requirement or authority to modify platform state.

For local development, a sibling checkout may be installed in editable mode after its package API is stable. Production consumes a tagged package release. Do not add a Git submodule or import source files directly across repository roots.

## Analysis service integration

Atlas sends only authorized, sanitized evidence bundles: validated facts, deterministic metric results, scanner result records and bounded selected excerpts where permitted. The request must include tenant/submission scope and evidence identifiers. Do not send raw ZIP files, executable content, secrets, email addresses, authentication tokens or unrestricted logs.

The analysis service returns structured findings, evidence references, confidence, limitations and recommendations. Atlas validates the schema and evidence references before storing an advisory report. The report is never written into numeric metric columns, malware verdict fields or workflow state fields.

## Failure behavior

- Benchmark engine failure: mark parsing/metrics as failed or incomplete; do not synthesize results.
- Analysis service failure: record analysis unavailable; continue deterministic processing and moderation rules.
- Contract mismatch: reject the response, retain diagnostics and require a compatible release; do not silently coerce unknown fields.
