# Contributing to Win2Droid Atlas

## Scope

Contributions should follow the subsystem specifications in `docs/00_DOCS_INDEX.md`. Keep changes focused and preserve unrelated formatting and behavior.

## Development workflow

- Create a short-lived branch from an up-to-date `main` using `feat/`, `fix/`, `docs/`, `refactor/`, `test/` or `chore/`.
- Use Conventional Commits, for example `feat(parser): add droiddeck log extraction`.
- Keep `main` stable. Submit changes for review with the relevant tests and documentation updates.
- Do not force-push, rewrite shared history or delete branches containing unmerged work without maintainer approval.

## Safety and privacy

- Never commit `.env` files, credentials, API keys, authentication tokens, private uploads, raw diagnostic logs, production databases, malware samples or copyrighted game executables/ROMs.
- Use synthetic or sanitized fixtures. Verify that fixtures contain no secrets or personal data.
- Never execute uploaded executables, scripts, DLLs, installers, macros or archive members.
- Keep uploaded files in private storage. Do not expose raw uploads or scanner reports through public routes.
- Runtime AI analysis is advisory. Deterministic scanner results and benchmark calculations remain authoritative.

## Verification

Run the relevant tests in `docs/TESTING.md`, review `git diff --check`, and inspect staged files for accidental secrets or private data before submitting.
