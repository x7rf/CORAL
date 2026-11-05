# CORAL development status

Latest package: P02B.3 [#32](https://github.com/x7rf/CORAL/issues/32) implements package-private local atomic storage using synthetic fixtures, stacked on draft #31. [Evidence and limitations](testing/P02B3-VALIDATION.md): 25 Java tests and six baseline tests pass locally; final-head CI/PR links are on #32. No storage bean or admission endpoint is activated. Next establish authenticated producer/tenant-authorization boundaries before any application wiring; durable persistence and delivery remain separate. Integration remains deferred.

Updated 2026-11-05. Current checkpoint: Phase 1 partial completion; P02A.2 and P02B.1 implemented on draft branches; P02B.2 immutable registration prepared for review. **Not an implemented or qualified SaaS MVP.**

P02B.2 [#30](https://github.com/x7rf/CORAL/issues/30) adds the [immutable registration contract](architecture/OPERATION-REGISTRATION.md) with fixed operation binding, replay classification and temporal/conflict rejection. [Validation](testing/P02B2-VALIDATION.md) records 15 Java tests and six baseline tests. It adds no storage, lifecycle execution or admission endpoint. PRs #25/#27/#29 remain drafts with successful CI and no human review; the new package stays stacked on #29. Task-head CI and draft PR links are maintained on #30.

Review update 2026-11-05: [#24](https://github.com/x7rf/CORAL/issues/24) corrects mixed-scope traceability and focused presentation defects on an isolated branch. [Review evidence](testing/REVIEW-VALIDATION.md) records local results. The SRS remains byte-identical. This does not close #2–#6 or authorize integration.

Local P02A.2: [#26](https://github.com/x7rf/CORAL/issues/26) adds an explicit startup-mode boundary on a separate review branch. This builds on the accepted Java/Spring direction and retains no HTTP, database, provider, customer-data or deployment capability. Verification and PR evidence are recorded on the task issue; Phase 1 and P02 remain open.

Local P02B.1: [#28](https://github.com/x7rf/CORAL/issues/28) defines a versioned in-memory operation envelope on a separate branch. [Its contract](architecture/OPERATION-CONTRACT.md) records what is validated and what still requires authenticated producers, durable storage and tenant authorization. No workflow, API or persistence is enabled. Phase 1 and P02 remain open.

## Completed and verified

- PR #19 is merged into main at `22b9ecf3b0b279fb6bd6fb57f209d6739942eaf6`; Issue #1 is closed. Documentation foundation exists; SRS remains unchanged.
- Existing presentation UI is preserved on `feat/presentation-ui` at `c96eaaaac5c7a656c83148d4410dfe0363ba9abd`. [Draft PR #22](https://github.com/x7rf/CORAL/pull/22) is now open. UI build/lint/five model tests pass; fixtures remain explicitly simulated. See [UI validation](testing/UI-VALIDATION.md).
- x7rf accepted product/requirement ownership and human PR/release review. All 273 clauses have an accountable owner and preserved disposition; no complete feature acceptance is implied.
- Local Java 21/Spring Boot direction and later PostgreSQL/separate trust boundaries accepted. DEC-13 staged OSV/NVD MVP confirmed; other three sources retained for later delivery. See [decision record](planning/CONTINUATION.md).
- #21 local bootstrap implemented and tested: five baseline guard tests, three core tests, packaged startup, repeated identical clean-build artifact. No network interface, customer execution, database or provider activation. See [foundation evidence](testing/FOUNDATION-VALIDATION.md).

## In review / active

- [#2](https://github.com/x7rf/CORAL/issues/2): ownership evidence prepared; scope/acceptance review remains.
- [#3](https://github.com/x7rf/CORAL/issues/3): accepted local direction, support/repair qualification matrix and remaining decision gates documented. Not all technical decisions are closed.
- [#21](https://github.com/x7rf/CORAL/issues/21): isolated `feat/phase1-local-foundation` branch based on unchanged presentation UI for stacked review. Local checks and all three [GitHub CI jobs](https://github.com/x7rf/CORAL/actions/runs/41892338919) passed on implementation commit `6a4304d329d191f90fd8c863913337c24ae4c0f8`. [Draft PR #23](https://github.com/x7rf/CORAL/pull/23) is open for review; task integration remains blocked.
- Least-privilege pinned CI and CODEOWNERS review routing added. Neither is enforced branch protection.

## Blocked / pending

- [#4](https://github.com/x7rf/CORAL/issues/4): main reports unprotected. Protection read is denied to the connector; ruleset access reports a private-plan restriction. Owner chose **keep private and defer integration until protection is available**. No branch is merged; no settings, purchases, visibility changes or deployment performed.
- [#5](https://github.com/x7rf/CORAL/issues/5): Phase 1 remains open pending review/qualification and #4 controls. Gate-specific decisions are owned by x7rf with deadlines in [DECISIONS](planning/DECISIONS.md).
- [#6](https://github.com/x7rf/CORAL/issues/6): full P02 incomplete. No migrations, durable domain/audit records, outbox/inbox, protected storage or service authentication implemented.
- P03–P14 platform implementation remains pending. UI work contributes presentation evidence, not real identity, authorization, monitoring, AI, validation, deployment or recovery.
- Provider/processing/retention, exact enabled repair categories, browser/device release matrix, private security-report routing, risk/recovery/commercial/AI policies require their listed gate decisions. No invented defaults activate those capabilities.

## Next task

Review the stacked packages and Phase 1 records while the owner establishes repository protection. P02B.3 now supplies the local atomic storage fixture; authenticated producers and server-derived tenant authorization must precede any admission endpoint. Qualify persistence separately before activation; durable delivery/retries depend on these boundaries and authoritative storage. Preserve the roadmap dependency order. Human approval is required before merge and separately before production deployment.

Usage percentages remain estimates; no measured allowance is available. The task is bounded to a local package with a stable handoff; no claim that a five-hour budget has been measured.
