# Run the Win2Droid Atlas starter locally
> Type: Tutorial · Status: Planned · Verified against: no-git

## What you will see
You will see the starter website and a working API health response on your Windows PC.

## Before you start
Windows 10/11, Node.js 22+, Python 3.12+, npm and Git are installed; PostgreSQL is not required for the starter health endpoint.

## Steps
1. Open PowerShell in the repository root; expected output: the current directory ends in `win2droid-atlas`.
2. Run `npm install`; expected output: the web workspace dependencies install.
3. Run `py -3.12 -m venv .venv`; expected output: a `.venv` directory is created.
4. Run `.\.venv\Scripts\python.exe -m pip install -e ".[dev]"`; expected output: the Python project and development dependencies install.
5. Run `Start-Process powershell -ArgumentList '-NoExit','-Command','npm run dev'`; expected output: a new PowerShell window starts the Next.js development server.
6. Run `Start-Process powershell -ArgumentList '-NoExit','-Command','.\.venv\Scripts\python.exe -m uvicorn app.main:app --app-dir services/api --reload --host 127.0.0.1 --port 8000'`; expected output: another PowerShell window starts Uvicorn.
7. Open `http://localhost:3000`; expected output: Win2Droid Atlas starter page appears.
8. Open `http://127.0.0.1:8000/api/v1/health`; expected output: `{"status":"ok","service":"api","version":"0.1.0"}`.

## What you achieved
The Next.js web shell and FastAPI health route run locally. The database, OTP, uploads, malware scanner, parser and benchmark engine are documented/planned, not implemented by this scaffold.
