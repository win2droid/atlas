# Win2Droid Atlas coding-agent context
> Type: Explanation · Status: Planned · Verified against: no-git

## 1. Purpose and scope
Provides a compact entry point for an AI coding agent. It summarizes, but does not replace, the owner specifications.

## 2. Definitions used in this file
| Term | Definition |
|---|---|
| Canonical pipeline | Quarantine → security → isolated parse → fact validation → benchmark validation → review → publication. |
| First parser | DroidDeck parser planned; it must be validated against a sanitized IGI 2 diagnostics fixture before coverage is claimed. |

## 3. The explanation
Win2Droid Atlas is a planned PC-game compatibility and benchmark database for Android frontends. Public browsing is anonymous; submissions require email OTP. Raw logs stay private. The initial stack is Next.js/TypeScript, FastAPI/Python, PostgreSQL and Python workers. Local Windows PC development comes first; Docker deployment is deferred.

```text
Contributor -> Web -> API -> Quarantine -> ClamAV -> Isolated Extractor -> Frontend Parser
                                                                             |
                                                                             v
Canonical Facts -> Benchmark Engine -> Moderation -> Public Projection
                  AI advisory only ------------------^
```

The system distinguishes game title, release/build, physical device/variant, frontend/version, runtime components, configuration, scenario, run, upload, artifact and metric. Same bytes can reuse one private artifact while retaining separate upload events. Same configuration does not imply the same run.

The benchmark engine computes metrics from actual samples using versioned algorithms. AI may summarize evidence or flag inconsistencies, but cannot invent numeric metrics, change scan verdicts or publish records. ClamAV is the required local scanner. VirusTotal is optional and disabled by default; enabling it requires correct contractual/privacy approval.

### Reading order
- New contributors: `GETTING_STARTED.md`, then `DEVELOPMENT.md`.
- Architecture or schema work: `PROJECT_SPEC.md`, `ARCHITECTURE.md`, `IDENTITY_MODEL.md`, `DATABASE_SCHEMA.md`, `DATA_CONTRACTS.md`.
- Upload/security work: `LOG_INGESTION_SPEC.md`, `SECURITY.md`, `PRIVACY.md`, `RESOURCE_MANAGEMENT.md`, `STATE_MACHINES.md`.
- Parser work: `FRONTEND_CONFIGURATION_MATRIX.md`, `HOWTO_ADD_FRONTEND_PARSER.md`, frontend adapter source.
- Benchmark work: `BENCHMARK_METHODOLOGY.md`, `BENCHMARK_ENGINE_SPEC.md`, `packages/metrics/`.
- Agent setup: `AGENTS.md`, `.opencode/agents/`, `.openclaude/agents/` and `DEVELOPMENT.md` for agent configuration.

## Open items
none
