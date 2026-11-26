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

## Verify it worked
The web page shows the Win2Droid Atlas starter screen and `/api/v1/health` returns `{"status":"ok","service":"api","version":"0.1.0"}`. The scaffold does not yet connect UI to the database or accept user uploads.

## Troubleshooting
| Symptom | Cause | Fix |
|---|---|---|
| `py -3.12` not found | Python launcher/version missing. | Install Python 3.12+ and verify `py --list`. |
| PowerShell blocks activation | Execution policy prevents activation script. | Use the current-user-safe venv activation procedure approved for the machine, or invoke `.venv\Scripts\python.exe` directly. |
| `DATABASE_URL` error | PostgreSQL not running or DSN incorrect. | Check service, database and local `.env`. |
| Port already in use | Another process owns 3000/8000. | Stop it or pass a different local port. |
