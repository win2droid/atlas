# How to verify architecture compliance
> Type: How-to · Status: Planned · Verified against: no-git

## Goal and when to use this
Use this checklist during reviews and before publishing a release. Each item is verifiable by code, tests, migrations or configuration.

## Prerequisites
- The relevant code, docs and test suite are available.
- The current branch has no unreviewed migration or security exception.

## Steps
1. Identity: verify game, build, device, frontend, configuration and run IDs are separate; expected output: schema and uniqueness tests pass.
2. Contracts: verify each parser emits versioned canonical facts with provenance; expected output: contract fixtures pass.
3. Workflow: verify only permitted state transitions are accepted; expected output: transition tests pass.
4. Security: verify quarantined artifacts are private, scan failures fail closed, and archive members are never executed; expected output: security tests pass.
5. Deduplication: verify identical bytes reuse artifacts but preserve upload ownership; expected output: idempotency/duplicate tests pass.
6. Metrics: verify FPS and lows come from raw samples with a method version; expected output: benchmark golden tests pass.
7. AI boundary: verify AI cannot change scanner verdicts, benchmark values or publication state; expected output: permissions and integration tests pass.
8. Privacy: verify public projections exclude private data; expected output: API authorization/sanitization tests pass.
9. Operations: verify queues have leases, retries and resource budgets; expected output: worker recovery tests pass.
10. Agents: verify OpenCode and OpenClaude configs are separate and contain no credentials; expected output: JSON/Markdown lint and secret scan pass.

## Verify it worked
- Check the items using the tests in `TESTING.md` and owning docs in `00_DOCS_INDEX.md`.
- Mark each item pass/fail with commit hash and reviewer.
- A failed security/privacy check blocks release.

## Troubleshooting
| Symptom | Cause | Fix |
|---|---|---|
| A checklist item has no test | Requirement is not yet verifiable. | Add a test or narrow the requirement before sign-off. |
| Two agents have conflicting write scope | Permission boundary missing. | Restrict write permissions and split agent responsibilities. |
