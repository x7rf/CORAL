# Development guidelines

Current authorization is the approved local foundation continuation. Start with [agent instructions](AGENTS.md), [status](docs/STATUS.md) and [owner decisions](docs/planning/CONTINUATION.md). The presentation UI is reused unchanged. Integration is deferred until repository protection is available. See [core instructions](backend/README.md) for the bounded local build.

From `frontend/`, run `npm ci`, `npm run dev`, `npm run build`, `npm run lint` and `npm test`. Use Node 22.13+ or Node 24+; Node 24.21.0 was verified. See [frontend README](frontend/README.md) for production-preview rehearsal. Do not treat mock UI check results as executed engineering tests.

## Branch and issue workflow

Use docs/<topic>, feat/<issue>-<topic>, fix/<issue>-<topic> or test/<issue>-<topic>. Inspect main and existing changes first. Each implementation issue must name requirement IDs, clause-level acceptance, dependencies and relevant decisions. Work only when authorization and prerequisites are satisfied. Preserve the original README and unrelated files unless a task specifically warrants a reviewed change.

Commit cohesive changes with descriptive messages. Push only the task branch. PRs target main, or a documented dependency branch for isolated stacked review, and include summary, issue, requirements, implementation/design details, validation evidence, risks and limitations. Use references rather than closing keywords when a PR only partially satisfies an issue. Human approval is required before merge; the agent must wait for review. Production requires a separate explicit approval.

## Quality and compatibility

When code is authorized, adopt pinned supported versions, reproducible builds, modular boundaries, documented interfaces and versioned migrations. Justify dependencies with alternatives, licensing, maintenance, coverage and security evidence. Avoid unrelated refactors and duplicate implementations. Add format/lint/static/build/unit/integration checks with the actual tools; use contract, tenant-negative, failure/replay, E2E, accessibility, isolation and security tests where applicable. Keep test commands and environment prerequisites here when introduced. No weakening assertions or security rules to pass a task.

Changes to common contracts/migrations require backward-compatibility and rollout review. Model/prompt changes require evaluation. Provider failures, duplicates, unknown outcomes and revocation must be tested. A task is complete only when scoped acceptance and relevant checks pass, docs/evidence are updated and the branch is stable. Disabled/incomplete features must not be advertised as available.

## Documentation validation

For this foundation, compare imported SRS bytes/SHA-256 against the supplied original; count 273 unique requirement definitions (including 11 PERF targets); verify each appears once in the matrix; verify CAT-01–48 and DEC-01–15 coverage; validate local Markdown file links, template front matter, 14 phases/49 packages and budgets below 95%; inspect the remote tree for documentation-only additions and unchanged README/SRS blobs. Those foundation checks remain historical. Current frontend checks and limitations are recorded in [UI validation](docs/testing/UI-VALIDATION.md).

## Secrets and vulnerability reporting

Never commit credentials, private customer source/logs or actual environment secrets. Use placeholders only in future example configuration. Do not paste sensitive findings or secrets into issues/PRs. If discovered, notify the owner through an approved private channel and follow an agreed incident process; do not invent a public security contact. Private report routing is an owner decision before external onboarding.

## Traceability and decisions

Update requirement rows and acceptance evidence with exact PR/commit/test links after execution. Retain future/conditional distinctions. Keep proposed decisions open until the authorized reviewer decides; reference the decision record. Requirements/scope/security changes need explicit human approval. See [GitHub controls](docs/development/GITHUB.md).
