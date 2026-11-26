# Website and platform repository structure

```text
apps/web/                 Next.js website
services/api/             FastAPI routes, domain and orchestration
workers/upload_ingestion/  Upload intake and deduplication workers
workers/security_scanner/  ClamAV and policy-gated scanner adapters
workers/safe_extraction/  Bounded isolated archive extraction
workers/log_parser/        Platform-side parser job orchestration only
security/policies/         Upload and scanner policy defaults
database/                 PostgreSQL migrations and seed data
devices/catalog/           Curated device catalogue
scripts/                  Local developer automation
docs/                     Platform specifications and integration map
tests/                    Platform tests
```

Parser implementations, parser contracts, metric definitions and deterministic calculations belong in `win2droid-benchmark-engine`. Runtime AI schemas and providers belong in `win2droid-analysis`.

## Dependency direction

- Browser code calls the Atlas API; it never imports Python or reaches private storage.
- The API owns identity, authorization, persistence and workflow state transitions.
- Security/extraction workers run with restricted filesystem and process privileges.
- Platform workers call the benchmark-engine package through its public API; they do not import its `src` files by path.
- The API calls the analysis service using a sanitized, authorized request contract.
- The platform is the only component that decides whether a result is stored, moderated or published.
