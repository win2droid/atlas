# PostgreSQL database schema
> Type: Reference · Status: Planned · Verified against: no-git

## 1. Purpose and scope
Defines planned tables, columns, relationships, uniqueness, indexes and migrations. Domain meaning is owned by `IDENTITY_MODEL.md`; benchmark-engine payload envelopes are versioned and documented in the companion benchmark-engine repository, with platform integration rules in `INTEGRATIONS.md`.

## 2. Definitions used in this file
| Term | Definition |
|---|---|
| UUID | Random database identifier used for domain rows. |
| Fingerprint | Versioned hash of normalized identity inputs. |
| Content-addressed artifact | Artifact addressed by SHA-256 digest. |
| Public projection | Sanitized representation for anonymous website reads. |

## 3. Specification
### Core tables
| Table | Essential columns | Constraints/indexes |
|---|---|---|
| `users` | `id`, `email_normalized`, `role`, `status`, `created_at` | Unique email; role/status checks. |
| `otp_challenges` | `id`, `email_normalized`, `code_hash`, `expires_at`, `attempts`, `consumed_at` | Rate-limit lookup indexes; delete/expire policy. |
| `auth_sessions` | `id`, `user_id`, `token_hash`, `expires_at`, `revoked_at` | Unique token hash; FK user. |
| `games` | `id`, `slug`, `canonical_title`, `created_at` | Unique slug/title identity. |
| `game_releases` | `id`, `game_id`, `store`, `edition_key` | Unique source identity per game. |
| `game_builds` | `id`, `release_id`, `version`, `patch_manifest`, `build_fingerprint` | Index fingerprint; keep source evidence. |
| `frontends` | `id`, `key`, `display_name` | Unique key. |
| `frontend_versions` | `id`, `frontend_id`, `version`, `build_metadata` | Unique frontend/version. |
| `devices` | `id`, `manufacturer`, `marketing_name`, `model_key` | Unique normalized model key. |
| `device_variants` | `id`, `device_id`, `model_code`, `ram_bytes`, `region` | Unique model/variant where known. |
| `runtime_components` | `id`, `component_type`, `name`, `version`, `source` | Index type/name/version. |
| `artifacts` | `id`, `sha256`, `size_bytes`, `media_type`, `storage_key`, `scan_state` | Unique SHA-256; storage key private. |
| `uploads` | `id`, `user_id`, `artifact_id`, `submitted_at`, `duplicate_of` | FK user/artifact; retain each upload event. |
| `benchmark_configurations` | `id`, `game_build_id`, `device_variant_id`, `frontend_version_id`, `configuration_fingerprint`, `payload` | Fingerprint index, not unique on run. |
| `test_scenarios` | `id`, `game_build_id`, `scenario_key`, `revision`, `procedure` | Unique scenario/revision. |
| `benchmark_runs` | `id`, `configuration_id`, `scenario_id`, `session_fingerprint`, `started_at`, `ended_at`, `status` | Session fingerprint index; duplicates are candidate links, not destructive merge. |
| `run_artifacts` | `run_id`, `artifact_id`, `role`, `source_locator` | Composite unique key. |
| `run_facts` | `id`, `run_id`, `path`, `value_json`, `status`, `source_locator`, `confidence` | Index run/path/status. |
| `measurement_samples` | `id`, `run_id`, `metric_name`, `sample_index`, `value`, `unit`, `captured_at` | Bulk insert; index run/metric. |
| `benchmark_metrics` | `id`, `run_id`, `name`, `value`, `unit`, `algorithm_version`, `validity` | Unique run/name/algorithm version. |
| `submissions` | `id`, `user_id`, `run_id`, `state`, `moderation_reason`, `created_at` | State and owner indexes. |
| `task_jobs` | `id`, `task_type`, `payload_ref`, `state`, `attempts`, `available_at`, `lease_until` | Queue claim index. |
| `moderation_events` | `id`, `submission_id`, `actor_id`, `decision`, `reason`, `created_at` | Append-only audit record. |
| `recommendations` | `id`, `game_build_id`, `device_scope`, `frontend_scope`, `profile`, `status`, `revision` | Index game/device/status. |
| `recommendation_runs` | `recommendation_id`, `run_id`, `relationship` | Composite key. |

### Uniqueness rules
- Exact file deduplication: unique `artifacts.sha256`.
- Upload events: never unique by SHA-256; preserve each user’s upload event.
- Configuration: unique fingerprint may identify equivalent configurations, but not runs.
- Session duplicate: use versioned fingerprint and candidate review; never delete source runs automatically.
- Metrics: unique per run, metric and algorithm version.

### Migration policy
[PLANNED] Alembic owns schema migrations. Migrations must include constraints and indexes, be tested against an empty database and previous supported schema, and never modify private artifact bytes.

## 4. Algorithms
Normalize entity identity, calculate versioned fingerprints in application code from canonical JSON, insert with `ON CONFLICT` only where a unique identity is intentional, and write upload/run/event records transactionally. Keep measurement samples append-only after validation; corrections create a superseding result with audit history.

## 5. Examples
A user re-uploads the same SHA-256. The existing artifact row is reused; a new upload row is created for the new user. The same session fingerprint creates a duplicate candidate. A separate session with the same configuration creates a new benchmark run.

## 6. Forbidden
Never use configuration fingerprint as the benchmark run primary key; never store passwords or raw OTP; never expose private storage keys through public views; never update moderation history in place.

## 7. Extension points
Partition large measurement tables only after observed volume justifies it. Fingerprint algorithms require version fields so changes can coexist.

## 8. Suggested stack (non-binding)

[PROPOSED] The accepted project stack is Next.js + TypeScript, FastAPI + Python, PostgreSQL, Python workers, Tailwind CSS, shadcn/ui and Apache ECharts. This is a non-binding implementation choice; contracts and behavior in this file remain authoritative.

## Open items
- [UNKNOWN: Exact database engine minor version and production backup schedule are selected during deployment planning.]

## See also
See `00_DOCS_INDEX.md` for the documentation catalogue and reading order.
