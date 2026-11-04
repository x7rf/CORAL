# Fourteen-phase development roadmap

> Current priority: the user-authorized [UI-first presentation milestone](UI-MILESTONE.md) runs ahead of the original platform phases. Preserve these 14 phases and their dependencies; no backend phase is marked complete by the frontend demo.

Status: proposed execution plan; documentation-only work is currently authorized. Phase approval does not waive individual decision gates. No phase is implemented.

## Usage planning

Each lettered package is intended for one separate five-hour allowance window. Percentages include analysis, implementation, tests, expected corrections and handoff, but are provisional estimates, not measured account consumption or time guarantees. Initial envelope: 49 packages. Plan at most 85%, leaving at least 15% unallocated; protect the final 5%. Account usage elsewhere reduces available allowance. Without a reliable meter, a 95% ceiling cannot be guaranteed.

Check available allowance at start and after significant tasks; begin only work whose remaining validation and closure fit below 95%. At about 80% prioritize validation; at about 90% stop new development and finish the checkpoint. Split before exceeding capacity rather than weaken tests. Calibrate after the first three completed packages and each phase. Add windows for material defects or provider delays. Never confuse this development allowance with Coral production AI/compute budgets.

Every checkpoint records commit, completed requirement clauses, tests actually run, unresolved problems, decisions and next bounded task. Estimates are not permission to reduce scope.

| Phase | Complexity | Depends on | Packages |
|---|---|---|---|
| P01 Baseline and decision closure | Medium | Approval to document | A 60%, B 70% |
| P02 Platform and data foundation | High | P01 | A 70%, B 80%, C 75% |
| P03 Identity, tenant access and UI foundation | High | P02 | A 75%, B 85%, C 75% |
| P04 Durable workflows, budgets and approvals | Very high | P02, P03 | A 75%, B 85%, C 85%, D 80% |
| P05 Restricted execution and Java adapter | Very high | P02, P03, P04 | A 80%, B 85%, C 80%, D 85% |
| P06 Onboarding and runtime monitoring | High | P03, P04, P05 | A 75%, B 80%, C 85%, D 75% |
| P07 Intelligence source ingestion | High | P02, P04, P05 | A 75%, B 85%, C 80% |
| P08 Matching, reassessment and findings | Very high | P05, P06, P07 | A 85%, B 85%, C 80%, D 80% |
| P09 Controlled AI engineering | Very high | P04, P05, P06, P08 | A 80%, B 85%, C 85% |
| P10 Candidates and validation | Very high | P04, P05, P06, P08, P09 | A 80%, B 85%, C 85%, D 80% |
| P11 Deployment, verification and recovery | Very high | P04, P06, P10 | A 80%, B 85%, C 85%, D 85% |
| P12 Subscriptions and metering | High | P02, P03, P04, P05, P09, P10, P11 | A 75%, B 85%, C 80% |
| P13 Complete UX, reporting and governance | High | P03, P04, P05, P06, P07, P08, P09, P10, P11, P12 | A 80%, B 80%, C 85%, D 80% |
| P14 Integrated qualification and pilot | Very high | P01, P02, P03, P04, P05, P06, P07, P08, P09, P10, P11, P12, P13 | A 85%, B 85%, C 85%, D 75% |

## P01 — Baseline and decision closure

Tracking: [#5](https://github.com/x7rf/CORAL/issues/5). Complexity: Medium.

**Objective/deliverables:** Reviewed scope, support matrix, decision register, gap analysis, and backlog.

**Requirements:** COR- families/IDs: PRD, ARC, QLT-006, VIN-038. Acceptance: CAT-28, CAT-29.

**Dependencies:** Approved assessment and documentation authorization. Decision prerequisites: DEC-01–15 triage; baseline and implementation approval.

**Technologies/tools:** Requirement records, ADRs, repository inspection. Exact versions/providers remain gated decisions.

**Ordered tasks and per-window usage:**

- P01A — **60%**: Inspect repository and map all requirements, gaps, owners, and evidence.
- P01B — **70%**: Define compatibility/repair scope, provider shortlist, trust boundaries, decision gates, and acceptance plan.

**Validation and completion:** Every requirement has a disposition; blocking decisions have an owner and deadline. Product scope and architecture approval are recorded before implementation.

Exit requires scoped tests/evidence and documentation, compatible contracts/migrations, no unrelated regression, and a stable checkpoint with incomplete features disabled. Documentation review is evidence only for design obligations, never product execution.

## P02 — Platform and data foundation

Tracking: [#6](https://github.com/x7rf/CORAL/issues/6). Complexity: High.

**Objective/deliverables:** Buildable platform foundation, migration and contract conventions, audit and observability primitives.

**Requirements:** COR- families/IDs: ARC, DAT, INT-002/003/005, SEC-003–006, OPS-001/003, QLT-001/004/005. Acceptance: CAT-18, CAT-28, CAT-29.

**Dependencies:** P01. Decision prerequisites: DEC-01/02/05/10 relevant selections; implementation approval.

**Technologies/tools:** Java/Spring, PostgreSQL, migrations, S3-compatible storage, OCI, Compose, CI, OpenTelemetry. Exact versions/providers remain gated decisions.

**Ordered tasks and per-window usage:**

- P02A — **70%**: Establish modules, reproducible builds, local setup, CI and pinned compatible versions.
- P02B — **80%**: Define foundational records, versioned migrations, API/event envelopes and protected artifact references.
- P02C — **75%**: Implement audit primitives, durable outbox/inbox delivery, service authentication, redaction and correlation.

**Validation and completion:** Clean setup and migration tests pass; replay is safe; secrets are absent from ordinary responses/logs; interrupted delivery reconciles.

Exit requires scoped tests/evidence and documentation, compatible contracts/migrations, no unrelated regression, and a stable checkpoint with incomplete features disabled. Documentation review is evidence only for design obligations, never product execution.

## P03 — Identity, tenant access and UI foundation

Tracking: [#7](https://github.com/x7rf/CORAL/issues/7). Complexity: High.

**Objective/deliverables:** Authenticated shell, server-enforced authorization matrix and design system foundation.

**Requirements:** COR- families/IDs: IAM, ACC-001/002, SEC-001/002/004, WEB-003, UX foundation. Acceptance: CAT-02, CAT-03, CAT-26.

**Dependencies:** P02. Decision prerequisites: DEC-08/12 initial design and browser matrix.

**Technologies/tools:** Google OIDC, Spring Security, PostgreSQL, React/TypeScript. Exact versions/providers remain gated decisions.

**Ordered tasks and per-window usage:**

- P03A — **75%**: Implement Google login, exactly-one account/workspace creation, sessions, revocation and preferences.
- P03B — **85%**: Implement membership/invitation/project authorization, explicit approver authority and owner transfer.
- P03C — **75%**: Build navigation, account/member screens, design tokens, typography and accessible core components.

**Validation and completion:** Negative tenant and role tests pass; removed users lose access; owner is not automatically approver; keyboard/contrast tests cover implemented flows.

Exit requires scoped tests/evidence and documentation, compatible contracts/migrations, no unrelated regression, and a stable checkpoint with incomplete features disabled. Documentation review is evidence only for design obligations, never product execution.

## P04 — Durable workflows, budgets and approvals

Tracking: [#8](https://github.com/x7rf/CORAL/issues/8). Complexity: Very high.

**Objective/deliverables:** Policy and workflow controls, basic approval views, durable counters and controlled-activity fixtures.

**Requirements:** COR- families/IDs: WF, STA, APR, RET-004–010, SET-002/003, DAT. Acceptance: CAT-10, CAT-11, CAT-13, CAT-18.

**Dependencies:** P02, P03. Decision prerequisites: DEC-03 supervised policy; DEC-06 finite defaults.

**Technologies/tools:** Temporal Java SDK, PostgreSQL, policy schemas. Exact versions/providers remain gated decisions.

**Ordered tasks and per-window usage:**

- P04A — **75%**: Define separate state machines, guarded transitions, concurrency and workflow delivery/restart behavior.
- P04B — **85%**: Implement plan/release binding, expiry, authority checks, rejection, revision scope and invalidation.
- P04C — **85%**: Implement durable generation/retry/resource counters and logical-operation accounting without nested retry multiplication.
- P04D — **80%**: Test pause/cancel, duplicate delivery, reopened incidents, changing authority and domain/workflow reconciliation.

**Validation and completion:** Fixtures prove unauthorized generation/release is blocked; invalid generation consumes budget; restarts do not reset limits; unknown outcomes reconcile before retry.

Exit requires scoped tests/evidence and documentation, compatible contracts/migrations, no unrelated regression, and a stable checkpoint with incomplete features disabled. Documentation review is evidence only for design obligations, never product execution.

## P05 — Restricted execution and Java adapter

Tracking: [#9](https://github.com/x7rf/CORAL/issues/9). Complexity: Very high.

**Objective/deliverables:** Qualified execution boundary, Java adapter, support matrix and versioned inventory pipeline.

**Requirements:** COR- families/IDs: EXE, ADP, ARC-003/008/009, VIN-003–007/031/032, SEC. Acceptance: CAT-22, CAT-23, CAT-25, CAT-31, CAT-32, CAT-43.

**Dependencies:** P02, P03, P04. Decision prerequisites: DEC-01/05/10 and SBOM portions of DEC-14.

**Technologies/tools:** Selected gVisor or microVM isolation, Java 21, Maven, CycloneDX, artifact storage. Exact versions/providers remain gated decisions.

**Ordered tasks and per-window usage:**

- P05A — **80%**: Build ephemeral job lifecycle, resource/time/egress limits, restricted credentials, cancellation and cleanup.
- P05B — **85%**: Implement adapter capabilities, compatibility, registration/health/lifecycle and second-language conformance fixture.
- P05C — **80%**: Implement Java/Maven discovery, build/test invocation, source/patch handling and normalized outcomes.
- P05D — **85%**: Generate versioned CycloneDX SBOMs; validate transitive/resolved/artifact distinctions, coverage and hostile inputs.

**Validation and completion:** Forbidden host/metadata/network and cross-tenant access tests pass; interruption cleanup holds; schema-valid SBOM retains uncertainty. No production credentials reach build workers.

Exit requires scoped tests/evidence and documentation, compatible contracts/migrations, no unrelated regression, and a stable checkpoint with incomplete features disabled. Documentation review is evidence only for design obligations, never product execution.

## P06 — Onboarding and runtime monitoring

Tracking: [#10](https://github.com/x7rf/CORAL/issues/10). Complexity: High.

**Objective/deliverables:** Connected supported project, monitor-only mode, basic dashboard and connector documentation.

**Requirements:** COR- families/IDs: PRO, ONB-001–009, MON, INT-001/006, DASH, NOT, UX. Acceptance: CAT-04, CAT-05, CAT-06 partial, CAT-07, CAT-30.

**Dependencies:** P03, P04, P05. Decision prerequisites: DEC-02 telemetry/email; internal test entitlement until P12; commercial CAT-06 remains pending.

**Technologies/tools:** GitHub App, selected telemetry/email, OpenTelemetry, frontend, Temporal. Exact versions/providers remain gated decisions.

**Ordered tasks and per-window usage:**

- P06A — **75%**: Implement projects/environments, monorepo paths, scoped GitHub App connection, revision mapping and safe disconnection.
- P06B — **80%**: Build resumable setup, editable discovery, readiness levels and connector lifecycle instructions.
- P06C — **85%**: Ingest version-aware events; correlate incidents, thresholds, maintenance, suppression and freshness.
- P06D — **75%**: Deliver monitor-only dashboard and grouped in-app/email notifications with bounded failure handling.

**Validation and completion:** Monitoring works without deployment authority; stale telemetry is never healthy; duplicate events correlate; removal preserves customer apps and shared connections.

Exit requires scoped tests/evidence and documentation, compatible contracts/migrations, no unrelated regression, and a stable checkpoint with incomplete features disabled. Documentation review is evidence only for design obligations, never product execution.

## P07 — Intelligence source ingestion

Tracking: [#11](https://github.com/x7rf/CORAL/issues/11). Complexity: High.

**Objective/deliverables:** OSV/NVD connectors, auditable source histories, resumable synchronization and metrics.

**Requirements:** COR- families/IDs: VUL-001/004, VIN-001/008–013/018/031/033–038. Acceptance: CAT-33, CAT-42, CAT-43.

**Dependencies:** P02, P04, P05. Decision prerequisites: DEC-13/14; explicit OSV global update strategy and provider access.

**Technologies/tools:** OSV, NVD, PostgreSQL, Temporal, controlled object storage. Exact versions/providers remain gated decisions.

**Ordered tasks and per-window usage:**

- P07A — **75%**: Define shared public intelligence records, provenance, aliases/ranges, validation and independent connector contracts.
- P07B — **85%**: Implement OSV acquisition/detail retrieval and NVD enrichment with pagination, access limits and source revisions.
- P07C — **80%**: Implement hourly scheduling, checkpoints, bounded retries/backoff/circuit breakers, freshness and reconciliation.

**Validation and completion:** Outage/partial-page/rate-limit/restart tests preserve complete-success boundaries and avoid duplicate/missed records; external records cannot execute code.

Exit requires scoped tests/evidence and documentation, compatible contracts/migrations, no unrelated regression, and a stable checkpoint with incomplete features disabled. Documentation review is evidence only for design obligations, never product execution.

## P08 — Matching, reassessment and findings

Tracking: [#12](https://github.com/x7rf/CORAL/issues/12). Complexity: Very high.

**Objective/deliverables:** Continuous vulnerability findings with provenance, priority, coverage and tenant-safe reassessment.

**Requirements:** COR- families/IDs: VUL, VIN-014–027/033–038, DASH, REP, NOT. Acceptance: CAT-08, CAT-34–42, CAT-46–48.

**Dependencies:** P05, P06, P07. Decision prerequisites: DEC-15 priority and conflict policy.

**Technologies/tools:** PostgreSQL, ecosystem-aware matching, rule engine, Temporal, frontend. Exact versions/providers remain gated decisions.

**Ordered tasks and per-window usage:**

- P08A — **85%**: Implement package identity/version-range evaluation, affectedness states, alias conflict handling and finding scope.
- P08B — **85%**: Build reverse index, inventory/intelligence triggers, selective reassessment and full reconciliation.
- P08C — **80%**: Implement versioned priority, evidence/history, withdrawals, reopening, no-fix cases and notifications.
- P08D — **80%**: Build findings/freshness views; test new advisories against unchanged projects and incremental efficiency.

**Validation and completion:** Version boundaries and malformed versions are tested; no match never means secure; missed index updates reconcile; tenant inventory never leaks via global caches.

Exit requires scoped tests/evidence and documentation, compatible contracts/migrations, no unrelated regression, and a stable checkpoint with incomplete features disabled. Documentation review is evidence only for design obligations, never product execution.

## P09 — Controlled AI engineering

Tracking: [#13](https://github.com/x7rf/CORAL/issues/13). Complexity: Very high.

**Objective/deliverables:** Structured diagnoses/plans, five bounded roles, evaluation corpus and model/prompt provenance.

**Requirements:** COR- families/IDs: DIA, AI, MOD, VIN-028, SEC-006, WF-004. Acceptance: CAT-24, CAT-44.

**Dependencies:** P04, P05, P06, P08. Decision prerequisites: DEC-05/11; supported repair-category and evaluation approvals.

**Technologies/tools:** Python, Pydantic, LangGraph, approved provider, repository-aware retrieval. Exact versions/providers remain gated decisions.

**Ordered tasks and per-window usage:**

- P09A — **80%**: Implement model interface, processor restrictions, schemas, time/token/cost accounting and durable scoped checkpoints.
- P09B — **85%**: Implement five conditional roles, bounded context retrieval, structured handoffs and allowlisted tools.
- P09C — **85%**: Evaluate representative repairs, injection, malformed output, unauthorized fallback, outages and unsupported cases.

**Validation and completion:** Models cannot alter authority or budgets; unsupported claims stay uncertain; outages suspend dependent work; production generation remains behind workflow gates.

Exit requires scoped tests/evidence and documentation, compatible contracts/migrations, no unrelated regression, and a stable checkpoint with incomplete features disabled. Documentation review is evidence only for design obligations, never product execution.

## P10 — Candidates and validation

Tracking: [#14](https://github.com/x7rf/CORAL/issues/14). Complexity: Very high.

**Objective/deliverables:** Validated candidate pipeline, complete history and reviewable release evidence.

**Requirements:** COR- families/IDs: CAN, VAL, RET, DIA, APR, VIN-029, UX-021–024. Acceptance: CAT-10, CAT-12–14, CAT-20, CAT-45 partial.

**Dependencies:** P04, P05, P06, P08, P09. Decision prerequisites: Scanner coverage/licensing and validation policies.

**Technologies/tools:** Java worker, selected scanners, Temporal, AI analysis, immutable artifacts. Exact versions/providers remain gated decisions.

**Ordered tasks and per-window usage:**

- P10A — **80%**: Implement authorized generation, immutable baseline/lineage/digests, attempt counts and tested-artifact provenance.
- P10B — **85%**: Implement policy-selected build/test/security/secret checks, original-issue verification and baseline comparison.
- P10C — **85%**: Classify failures; bound retry/revision; block insufficient coverage; invalidate evidence on drift.
- P10D — **80%**: Build candidate comparison, focused diffs, validation and release-review views; exercise success and failure.

**Validation and completion:** Mandatory unavailable/inconclusive checks block; deterministic regression/security failures do not pass by repetition; generated tests alone are insufficient; rejection does not authorize another patch.

Exit requires scoped tests/evidence and documentation, compatible contracts/migrations, no unrelated regression, and a stable checkpoint with incomplete features disabled. Documentation review is evidence only for design obligations, never product execution.

## P11 — Deployment, verification and recovery

Tracking: [#15](https://github.com/x7rf/CORAL/issues/15). Complexity: Very high.

**Objective/deliverables:** Controlled supervised release and recovery through one qualified integration.

**Requirements:** COR- families/IDs: DEP, REC, STA, CAN-004, VAL-006–008, APR-006/007, VIN-030. Acceptance: CAT-15–18, CAT-45.

**Dependencies:** P04, P06, P10. Decision prerequisites: DEC-07 and deployment provider; controlled test environment; production still gated by P14 and explicit approval.

**Technologies/tools:** Selected deployment integration, privileged worker, Temporal, telemetry. Exact versions/providers remain gated decisions.

**Ordered tasks and per-window usage:**

- P11A — **80%**: Implement preflight, exact artifact/environment/approval binding, deployment lock, external drift and unknown-outcome reconciliation.
- P11B — **85%**: Implement supported rollout, live health/original-incident verification and resolution guards.
- P11C — **85%**: Implement eligible/preauthorized recovery, compatibility/security checks, bounded containment and escalation.
- P11D — **85%**: Exercise partial rollout, unsafe/missing targets, exhausted recovery and emergency pause; complete recovery views/runbooks.

**Validation and completion:** Duplicate effects are prevented/reconciled; unsafe rollback blocks; irreversible effects are not claimed reversed; deployment or rollback alone never resolves the incident.

Exit requires scoped tests/evidence and documentation, compatible contracts/migrations, no unrelated regression, and a stable checkpoint with incomplete features disabled. Documentation review is evidence only for design obligations, never product execution.

## P12 — Subscriptions and metering

Tracking: [#16](https://github.com/x7rf/CORAL/issues/16). Complexity: High.

**Objective/deliverables:** Commercial lifecycle, reconciled usage ledger and customer billing views.

**Requirements:** COR- families/IDs: SUB, ACC-002, ONB-001, REP-004, SEC, INT. Acceptance: CAT-21, CAT-06.

**Dependencies:** P02, P03, P04, P05, P09, P10, P11. Decision prerequisites: DEC-02/04; early design may proceed after P4, final safety tests depend on P11.

**Technologies/tools:** Selected billing provider, PostgreSQL ledger, signed events, frontend. Exact versions/providers remain gated decisions.

**Ordered tasks and per-window usage:**

- P12A — **75%**: Implement approved plans, monthly/annual states, entitlements, billable units and quota visibility.
- P12B — **85%**: Integrate activation/renewal/changes/failure/expiry/invoices, authenticated replay-safe events and reconciliation.
- P12C — **80%**: Connect AI/compute accounting, deduplicate usage, finish billing/onboarding UI and safe active-operation handling.

**Validation and completion:** Duplicate events do not double bill; expiry/exhaustion blocks appropriate new work without abandoning safe recovery; entitlement does not grant approval authority.

Exit requires scoped tests/evidence and documentation, compatible contracts/migrations, no unrelated regression, and a stable checkpoint with incomplete features disabled. Documentation review is evidence only for design obligations, never product execution.

## P13 — Complete UX, reporting and governance

Tracking: [#17](https://github.com/x7rf/CORAL/issues/17). Complexity: High.

**Objective/deliverables:** Complete customer experience, reports, governance workflows and accessibility evidence.

**Requirements:** COR- families/IDs: WEB, ACC-003, DASH, REP, SET, NOT, GOV-001/002, UX, DAT. Acceptance: CAT-01, CAT-09, CAT-20, CAT-26.

**Dependencies:** P03, P04, P05, P06, P07, P08, P09, P10, P11, P12. Decision prerequisites: DEC-05/08/12; approved legal/support content; no legal promises invented.

**Technologies/tools:** Frontend, reporting/artifact services, notification providers, retention jobs, accessibility tools. Exact versions/providers remain gated decisions.

**Ordered tasks and per-window usage:**

- P13A — **80%**: Complete dashboard hierarchy/filtering, stable live updates, timelines and project settings.
- P13B — **80%**: Complete reports, metric definitions, cost labels and authorized/redacted CSV/PDF exports.
- P13C — **85%**: Implement export/deletion/retention, backup treatment, recovery artifact protection, disclosures and escalation/reminders.
- P13D — **80%**: Complete public pages and honest marketing; inspect all UI states, keyboard, screen reader, contrast, responsive and zoom/reflow behavior.

**Validation and completion:** Exports and deletion obey access/retention policy; recovery dependencies remain protected; complete supported processes pass automated and manual WCAG 2.2 AA review.

Exit requires scoped tests/evidence and documentation, compatible contracts/migrations, no unrelated regression, and a stable checkpoint with incomplete features disabled. Documentation review is evidence only for design obligations, never product execution.

## P14 — Integrated qualification and pilot

Tracking: [#18](https://github.com/x7rf/CORAL/issues/18). Complexity: Very high.

**Objective/deliverables:** Acceptance matrix, benchmarks, restoration/pilot evidence, runbooks and release package.

**Requirements:** COR- families/IDs: All applicable M/A/C requirements; OPS, QLT, PERF. Acceptance: CAT-01–48 applicable clauses.

**Dependencies:** P01, P02, P03, P04, P05, P06, P07, P08, P09, P10, P11, P12, P13. Decision prerequisites: All release-impacting decisions closed; release authority and explicit target-environment approval.

**Technologies/tools:** Existing CI, integration/load/fault suites, telemetry, restoration and model evaluations. Exact versions/providers remain gated decisions.

**Ordered tasks and per-window usage:**

- P14A — **85%**: Run full runtime/vulnerability repair journeys, negative authority cases, billing interruptions and compatibility regressions.
- P14B — **85%**: Test tenant/worker isolation, outages, fair queues/scaling, migration, backup restore and uncertain-action recovery.
- P14C — **85%**: Measure agreed latency, freshness, cost, onboarding, notifications, connector overhead and recovery targets.
- P14D — **75%**: Conduct limited supervised pilot, resolve blockers, finalize operational docs and assemble release decision evidence.

**Validation and completion:** All applicable clauses have evidence; unagreed targets remain pending; blocking defects are resolved. Monthly availability needs observation, not a short benchmark. Production requires explicit approval.

Exit requires scoped tests/evidence and documentation, compatible contracts/migrations, no unrelated regression, and a stable checkpoint with incomplete features disabled. Documentation review is evidence only for design obligations, never product execution.

## Release gates and ordering

Default order is P01 through P14. P07 may progress once P02/P04/P05 are ready; commercial design can begin after P04 and DEC-04 while final P12 safety validation waits for P11. UI is delivered with each feature, not deferred wholesale to P13. Independent tasks do not bypass shared usage or approval limits.

- G0: approved requirements/design decisions and implementation authorization before application code.
- G1: applicable P02–P08 evidence supports a monitor-only design-partner pilot, not full MVP compliance.
- G2: P09–P11 evidence supports a controlled non-production supervised-repair pilot.
- G3: P12–P14 and every applicable SRS clause support a commercial supervised release; explicit production approval still required.
- G4: future low-risk automation needs separate category/policy qualification and explicit approval.

## Future scope preserved

After supervised MVP qualification, independently plan low-risk automation; GitHub Advisory/KEV/EPSS and advanced intelligence; additional language/ecosystem/provider support; enterprise identity/private workers/full self-hosting; Arabic/RTL, light theme and archive intake according to the SRS. Each needs bounded tasks, requirements, testing and approval when scope changes. This roadmap does not authorize future implementation or silently defer an MVP clause.

## Why these boundaries

Authority and isolation are established before AI can produce executable changes. Monitoring and intelligence yield testable value before deployment exists. One evidence/notification/repair pipeline avoids duplicated work. Independent provider and failure tests reduce later integration uncertainty. Immutable candidates and live recovery create separate safety milestones. Billing uses established metering and safety controls. Final qualification checks the integrated system without substituting for per-task testing.
