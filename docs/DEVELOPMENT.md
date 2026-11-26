# How to develop Win2Droid Atlas locally on Windows
> Type: How-to · Status: Planned · Verified against: no-git

## Goal and when to use this
Run the web app and API on a Windows development PC without requiring Docker. The production server containerization work is deferred.

## Prerequisites
- Windows 10/11 x64.
- Node.js 22 or newer and npm.
- Python 3.12 or newer.
- PostgreSQL 16 or newer for database-backed work.
- Git.
- ClamAV installed locally before implementing upload security tests; the initial scaffold does not accept uploads.

## Steps
1. Clone or open the repository and enter its root; expected output: `README.md`, `apps/`, `services/` and `docs/` exist.
2. Install web dependencies with `npm install`; expected output: workspace dependencies install.
3. Create the Python environment with `py -3.12 -m venv .venv`; expected output: `.venv` directory exists.
4. Activate it with `.\.venv\Scripts\Activate.ps1`; expected output: PowerShell prompt shows the virtual environment.
5. Install API/dev dependencies with `python -m pip install -e ".[dev]"`; expected output: project installs in editable mode.
6. Copy `.env.example` to `.env` and set a local PostgreSQL DSN; expected output: local settings file exists and remains untracked.
7. Start the API with `uvicorn app.main:app --app-dir services/api --reload --host 127.0.0.1 --port 8000`; expected output: Uvicorn listens on port 8000.
8. In another terminal, run `npm run dev`; expected output: Next.js reports the local web URL.
9. Open `http://localhost:3000` and `http://127.0.0.1:8000/api/v1/health`; expected output: starter page and JSON health response appear.

### Configure the coding agents

**OpenCode V1** reads the project configuration in `.opencode/opencode.jsonc` and the six Markdown agent definitions in `.opencode/agents/`. This repository deliberately uses V1 `permission` maps and V1 tool names (`bash`, `task`); do not use V2 `permissions` arrays or V2 tool names unless you upgrade OpenCode and migrate the complete configuration. Open the repository root with OpenCode; `project-coder` is the configured primary. Subagents have separate V1 permission scopes in their frontmatter.

**OpenClaude (open-source Twigpine/OpenClaude)** uses project-local agent templates in `.openclaude/agents/` and user-level provider/routing settings in `%USERPROFILE%\.openclaude\settings.json`. The current CLI repository requires Node.js 24.22.1 or newer; verify the installed release. Merge `.openclaude/settings.routing.example.json` into the existing user settings; do not replace the whole file. OpenClaude stores provider API keys in its user settings in plaintext, so keep that file outside Git and protect it with normal OS account permissions.

The OpenRouter model IDs are examples checked on 2026-11-26 and may change availability or pricing. Configure the OpenRouter provider/key in the tool itself; no API key is committed here. DeepSeek is the primary coding model, Nemotron is the independent-family backup, ERNIE handles research, and Hy4 handles documentation/database review. The backup agent is separately selectable; this configuration does not promise automatic rate-limit failover.

Do not give either coding agent access to raw upload quarantine, production secrets, scanner controls or production database credentials. Never run agents with permission-bypass flags. AI outputs are advisory; deterministic services own security verdicts, benchmark calculations and publication transitions.

## Verify it worked
The web page shows the Win2Droid Atlas starter screen and `/api/v1/health` returns `{"status":"ok","service":"api","version":"0.1.0"}`. The scaffold does not yet connect UI to the database or accept user uploads.

## Troubleshooting
| Symptom | Cause | Fix |
|---|---|---|
| `py -3.12` not found | Python launcher/version missing. | Install Python 3.12+ and verify `py --list`. |
| PowerShell blocks activation | Execution policy prevents activation script. | Use the current-user-safe venv activation procedure approved for the machine, or invoke `.venv\Scripts\python.exe` directly. |
| `DATABASE_URL` error | PostgreSQL not running or DSN incorrect. | Check service, database and local `.env`. |
| Port already in use | Another process owns 3000/8000. | Stop it or pass a different local port. |
