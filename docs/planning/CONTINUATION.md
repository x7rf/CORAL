# Continuation decisions — 4 November 2026

Tracking: [#2](https://github.com/x7rf/CORAL/issues/2), [#3](https://github.com/x7rf/CORAL/issues/3), [#4](https://github.com/x7rf/CORAL/issues/4), [#5](https://github.com/x7rf/CORAL/issues/5), [#21](https://github.com/x7rf/CORAL/issues/21).

## Verified starting point

Main at `22b9ecf3b0b279fb6bd6fb57f209d6739942eaf6` contains the documentation foundation merged by PR #19; #1 is closed. Issues #2–#5 are open. The presentation UI is implemented on `feat/presentation-ui` at `c96eaaaac5c7a656c83148d4410dfe0363ba9abd`, not on main. No backend, database, AI service, infrastructure or CI existed at that starting point. Reuse the UI without redesign. Its fixtures are not live product functionality.

## Explicit owner decisions

The repository owner answered these questions in the CORAL development conversation on 2026-11-04:

- Ownership: **“Yes, record x7rf as owner/reviewer.”** x7rf is accountable for requirement acceptance, product scope and human PR/release review. The engineering agent prepares implementation and evidence. This project responsibility does not create an application-level engineer role or authorize any automatic merge/deployment.
- Repository controls: **“Keep private; defer integration until protection is available.”** Do not buy a plan, change visibility, transfer the repository, merge branches or bypass this gate. Task branches and review PRs may continue.
- Architecture: **“Approve this local foundation direction.”** The approved question specified Java 21/Spring Boot modular core, PostgreSQL for later persistence, and separate workflow, AI, untrusted-execution and deployment boundaries. Exact compatible versions are engineering choices. Provider selection, paid infrastructure, customer-data processing and production activation remain separately gated.

- Source staging: **“Confirm the staged two-source MVP.”** OSV/NVD are the initial MVP intelligence sources; GitHub Advisory Database, KEV and EPSS remain later delivery. The SRS bytes remain unchanged. This closes DEC-13 interpretation only, not provider/API qualification (DEC-14).

These are recorded user responses, not GitHub review events. The owner can confirm this record in the PR. They supersede the completed UI-only restriction, not the SRS or the 14-phase roadmap.

## Gate interpretation

Phase 1 is **partially complete**, not closed. Requirement accountability and the local architecture direction are established. Remaining decision evidence, compatibility/repair-category qualification and enforced GitHub controls remain outstanding. The approved isolated P02A.1 build can be prepared and tested without a database, provider, customer data or network listener. This does not advance integrated delivery past Phase 1.

The full 273-row [ownership ledger](../requirements/OWNERSHIP.csv) preserves the scope and primary delivery phase in the existing traceability matrix. Mixed clauses retain all obligations; future labels never defer an embedded MVP/architecture clause. x7rf reviews each phase's clause evidence before acceptance. No requirement is marked implemented by assignment of an owner.

## Ordered remaining work

1. Review this ownership record and support/repair matrix under #2/#3. DEC-13 source staging is now confirmed; retain all staged obligations.
2. Under #4, owner establishes an eligible private-repository protection path; verify actual rules and rejection of prohibited writes. Until then, integration remains blocked.
3. Review the existing UI and P02A.1 branches independently. A stacked PR isolates new work from the unchanged UI. Retarget only after its base is reviewed and safely integrated.
4. Once relevant Phase 1 gates are satisfied, finish P02A operational modular boundaries and configuration. Then implement P02B persistence with migration tests, tenant-owned records, non-bypass database roles and negative tenant tests before connecting the frontend.
5. P02C durable delivery/audit precedes identity/workflow integration. Keep later-phase capabilities disabled until their security gates pass.

P02A.1 uses a smaller portion of the roadmap's 70% P02A estimate; no usage meter is available, so no measured allowance or percentage is claimed. Preserve at least 5% and split before 95%; quality gates remain mandatory.
