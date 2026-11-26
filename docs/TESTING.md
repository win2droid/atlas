# How to run the tests
> Type: How-to · Status: Planned · Verified against: no-git

## Goal and when to use this
Run local tests and add tests for API, parser, archive safety and benchmark behavior. Use this guide before changing executable code.

## Prerequisites
- Python 3.12 or newer, Node.js 22 or newer, npm and a working virtual environment.
- PostgreSQL is required for database integration tests; the current health-contract unit test does not require a database.
- Dependencies installed using `pip install -e ".[dev]"` and `npm install`.

## Steps
1. Activate the Python virtual environment; expected output: `python --version` reports Python 3.12 or newer.
2. Install Python dependencies with `pip install -e ".[dev]"`; expected output: editable project installation succeeds.
3. Run `python -m pytest`; expected output: unit tests complete and show a pass/fail summary.
4. Run `python -m ruff check .`; expected output: no lint errors or a list of fixable violations.
5. Run `npm run typecheck`; expected output: TypeScript reports no errors.
6. Run `npm run lint`; expected output: ESLint reports no errors.
7. Run the docs checker from the repository root; expected output: documentation consistency scan reports PASS.

## Verify it worked
The health response test is the first unit fixture. Parser tests must use synthetic or sanitized archives, golden parse envelopes and explicit malformed-path/size-limit cases. Benchmark tests use deterministic frame-time arrays and expected metric outputs. Database integration tests create a temporary database/schema and verify migrations, uniqueness and transaction rollback.

## Troubleshooting
| Symptom | Cause | Fix |
|---|---|---|
| `ModuleNotFoundError: app` | API package path not on pytest path. | Run pytest from repository root; keep `pythonpath` setting in `pyproject.toml`. |
| PostgreSQL connection refused | Database service is stopped or DSN is wrong. | Start local PostgreSQL and verify `.env` DSN. |
| Frontend type error | TypeScript contract mismatch. | Fix source types and rerun typecheck. |
| Parser fixture contains private data | Fixture was not sanitized. | Replace with synthetic values; never commit raw contributor uploads. |
