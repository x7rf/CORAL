# P02B.2 verification — 5 November 2026

Issue [#30](https://github.com/x7rf/CORAL/issues/30). Branch `feat/p02b-operation-registration`, stacked on PR #29 at `bd6b36e46086bf97c83881d777a711cdd946629a`. GitHub is authoritative; the local workspace is a file snapshot, not a Git checkout. Only the focused changed files are published through a Git tree/commit with an expected-head check.

## Reviewed baseline

PRs #25, #27 and #29 are open drafts with no submitted human reviews. Their complete changed-file patches were inspected. Their current heads are respectively `52d901d8acf7e8e4664202072f87352371f1b465`, `34949229847a0bf50d2cb43fa79ae70187d0b47d` and `bd6b36e46086bf97c83881d777a711cdd946629a`. Successful CI runs include [#25](https://github.com/x7rf/CORAL/actions/runs/42000081929), [#27](https://github.com/x7rf/CORAL/actions/runs/42001391537) and [#29](https://github.com/x7rf/CORAL/actions/runs/42001740591). No changes to those branches are needed for this package.

P02A.2 actually rejects unsupported runtime modes/profiles and retains a non-web bootstrap that closes. P02B.1 actually validates envelope syntax/version/nonzero IDs and creation/deadline ordering. It does not bind separate messages to a stored operation; this package adds an immutable local comparison target. Both earlier packages remain partial platform evidence, not production capabilities.

## Automated evidence

- Local Temurin 21.0.4 / Maven 3.10.0: `clean verify` with the existing offline dependency cache; 15 Java tests, zero failures/errors/skips, packaging and Enforcer dependency boundaries pass. CI separately qualifies the pinned Temurin 21.0.13+9 and wrapper.
- Five registration tests cover original evidence preservation; original replay and consistent delivery; all seven mutable binding attacks (including tenant/project); original-message ID reuse with changed contents; future creation and exact-deadline rejection; valid deadline-minus-one-nanosecond boundary; backward receipt/creation rejection.
- Six Python baseline tests plus the baseline validation command pass. The SRS hash remains `b1fb07aaa78f0fc602502ceb6f7af486ead8de1401feee3d1dacb44832d4dcc2`; all 273 ownership/traceability IDs remain present and consistent.
- Frontend code, dependencies and CI workflow are unchanged. Final task-head CI and its frontend lint/eight tests/build/audit results are linked from the draft PR and issue after execution; earlier branch results are not substituted for the new head.

## Limits

No storage/migration, crash/restart, concurrency, tenant-membership, authenticated transport, execution, retry-budget or customer-data tests are claimed. There is no operational deduplication or exactly-once guarantee. The class retains only the original envelope. Registration/replay classification grants no authority. The next package must establish atomic storage semantics before combining this contract with producers or delivery. Main remains unchanged, unprotected and integration-deferred; no merge or deployment occurred.
