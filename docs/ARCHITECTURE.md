# Win2Droid Atlas platform architecture

## Scope

This repository owns the website, API, persistence, upload-security workflow, moderation and publication orchestration. Parsing, deterministic benchmark calculations and runtime AI analysis are maintained in separate repositories with explicit versioned interfaces.

## System flow

```mermaid
flowchart TD
  U[Contributor] --> W[Next.js website]
  W --> A[Atlas FastAPI platform]
  A --> Q[Private quarantine]
  Q --> S[ClamAV and deterministic policy]
  S --> X[Bounded isolated extraction]
  X --> E[Benchmark engine package / worker]
  E --> V[Contract and metric validation]
  V --> AI[Optional analysis service]
  V --> M[Moderation]
  AI --> M
  M --> DB[(PostgreSQL)]
  DB --> P[Sanitized public catalogue]
```

## Repository responsibilities

| Repository | Owns | Must not own |
|---|---|---|
| `win2droid-atlas` | Web UI, API, identity, database, uploads, security gates, queueing, moderation and publication | Parser implementations, metric algorithms, model-provider credentials or AI prompts |
| `win2droid-benchmark-engine` | Frontend adapters, canonical parse contracts, normalized telemetry, deterministic metrics and validity grades | Upload authorization, raw archive extraction, database writes, scanner verdicts or AI-authored metrics |
| `win2droid-analysis` | Optional runtime AI orchestration, provider adapters, evidence-bound explanations and advisory reports | Shell/file execution, raw-upload access, scanner control, metric computation, state changes or publication |

## Trust and execution boundaries

1. Atlas accepts the upload and stores it in private quarantine.
2. Deterministic archive inspection applies size, member-count, path and expansion limits. ClamAV scanning is required. Optional VirusTotal checks are contract/privacy gated.
3. Only approved, bounded text/configuration artifacts from a safe extraction workspace are passed to the benchmark engine. The engine never extracts or executes the original archive.
4. The engine emits a versioned parse envelope and deterministic metric results with provenance, algorithm versions and validity grades.
5. Atlas may submit a sanitized, bounded evidence bundle to the analysis service. Analysis is optional and cannot block core deterministic safety controls.
6. Atlas validates returned report schemas and evidence references. Moderation and publication remain platform-owned decisions.

## Integration strategy

- The benchmark engine is initially consumed as a pinned Python package/worker, not as a separately deployed network service. This gives it independent source control and releases without introducing a network hop for deterministic calculations.
- The analysis component has a separate internal HTTP service boundary. It owns provider credentials and model-specific dependencies.
- Each integration uses a versioned JSON contract. The consuming repository pins a released version and runs contract tests. No repository imports another repository's source tree directly.
- Local development may use editable package installs from sibling checkouts; production must pin immutable package/service versions.

## Non-negotiable authority rules

- AI never creates, edits or replaces computed metric values.
- AI never changes scan verdicts, releases quarantine, changes authorization or advances workflow state.
- Scanner and extraction workers do not depend on analysis providers.
- An AI outage must not weaken upload security, benchmark validation or publication policy.
- Unknown or missing telemetry remains unknown; do not fill gaps with defaults.
