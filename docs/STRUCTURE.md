# Repository structure reference
> Type: Reference · Status: Planned · Verified against: no-git

## 1. Purpose and scope
Defines the repository tree, ownership of source directories and dependency direction. Component behavior is defined by subsystem specifications.

## 2. Definitions used in this file
| Term | Definition |
|---|---|
| App | Deployable or user-facing runtime entry point. |
| Service | Backend API/domain process. |
| Worker | Asynchronous task process with bounded privileges. |
| Package | Shared contracts/utilities that do not own deployment state. |

## 3. Specification
```text
apps/web/                    Next.js web application
services/api/                FastAPI routes, domain/application services
workers/                     Upload, security, extraction, parsing, metrics workers
parsers/contracts/           Canonical frontend parser protocol
parsers/droiddeck/           First frontend adapter
parsers/{winlator,gamehub,gamenative,winnative}/  Later adapters
database/migrations/         Alembic schema revisions
database/seeds/              Synthetic/public reference seed data
security/policies/           Safe upload and scanner policy defaults
devices/catalog/             Curated hardware catalogue data
packages/contracts/          Versioned JSON Schema/shared types
packages/metrics/             Shared benchmark metric identifiers
tests/                        Unit, integration and fixture tests
docs/                         Project specifications and guides
.opencode/agents/             OpenCode native Markdown agents
.openclaude/agents/           OpenClaude staging agent definitions
scripts/                      Local developer automation
```

### Dependency direction
- `apps/web` calls the public API; it does not import backend Python modules.
- `services/api` owns domain operations and delegates slow work to workers.
- `workers` depend on service/domain contracts, not web UI.
- `parsers` emit contracts and do not write directly to PostgreSQL.
- `packages/contracts` and `packages/metrics` contain shared definitions, not database sessions or HTTP handlers.
- Scanner/extraction workers never import AI-provider clients.
- AI advisory modules cannot write metric values or state transitions.

## 4. Algorithms
To add a feature, place web UI in `apps/web/src/features`, HTTP route in `services/api/app/routes`, domain behavior in a service module, background work in `workers`, and frontend parsing in `parsers/<frontend>`. Keep raw artifacts under an untracked private storage root.

## 5. Examples
A DroidDeck parser reads a bounded safe workspace, returns a `ParseResult` contract and never writes database rows. The API/application layer validates and persists the result.

## 6. Forbidden
Do not store uploads under `apps/web/public`, do not import worker code into browser bundles, do not allow a parser to open network sockets or execute archive members, and do not duplicate canonical schema definitions across packages.

## 7. Extension points
New feature modules may add directories when each has a documented owner, test location and dependency direction.

## Open items
none

## See also
See `00_DOCS_INDEX.md` for the documentation catalogue and reading order.
