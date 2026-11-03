# Requirements analysis and MVP scope

Status: proposed interpretation of the unchanged SRS. No new product requirements are approved here.

## Functional scope

| Domain | MVP responsibility | Primary phases |
|---|---|---|
| Identity | Google OIDC, workspaces, sessions, project authorization, explicit engineer approval authority | P03–P04 |
| Onboarding | Projects/environments, GitHub App, Java/Maven detection, telemetry, resumable readiness | P05–P06 |
| Monitoring | Versioned evidence, incident correlation, maintenance/suppression, stale monitoring | P06 |
| Intelligence | CycloneDX, direct/transitive inventory, OSV/NVD, source-independent scheduled updates, matching/reconciliation, priority and findings | P05/P07/P08 |
| Repair | Evidence-backed diagnosis, bounded supervised generation, immutable candidates and isolated mandatory validation | P04/P09/P10 |
| Release | Tested-artifact approval, preflight, controlled deployment, live acceptance, eligible bounded recovery/escalation | P11 |
| Commercial | Monthly/annual subscription lifecycle, quota and usage reconciliation, invoices and safe active-operation completion | P12 |
| Experience | Accessible dark-first UI, reports/CSV/PDF exports, settings, notifications, marketing disclosure | P03–P13 |
| Governance | Audit, scoped data access, retention/export/deletion, processor restrictions and operating procedures | P02–P14 |

## Non-functional scope

Tenant isolation applies to APIs, jobs, artifacts, caches, reports and AI checkpoints. Untrusted source/build/test/plugin execution stays outside core and AI processes. Durable authority, counters, idempotency and reconciliation must survive interruptions. Customer requests cannot depend on Coral availability. Scale asynchronous worker groups under finite quotas without forcing a microservice split.

Accessibility is WCAG 2.2 AA for complete supported processes, with manual and automated evidence. Performance requirements are proposed targets (PERF-001–011), not measured guarantees; DEC-06 must establish workload, exclusions and measurement boundaries. Availability needs operational observation. Tool coverage/licensing and compatibility are acceptance inputs.

## Scope boundaries

MVP is supervised Java 21/Spring Boot/Maven repair with one supported monitoring/deployment integration. OSV/NVD are MVP; GitHub Advisory Database, KEV and EPSS are future pending DEC-13 confirmation. Additional adapters, automatic low-risk releases, enterprise identity, private workers/full self-hosting, advanced reachability and container/OS scanning are future. Archive intake and full light theme are future; Arabic delivery remains DEC-09. Their architecture obligations remain applicable now. These are existing SRS distinctions, not newly approved deferrals.

## Dependencies and conflicts

Authorization precedes tenant processing; workflow authority/budgets precede generation; isolation precedes Maven/plugin execution; inventory precedes matching; tested artifact identity precedes release; recovery eligibility precedes production activation. The roadmap uses these capability dependencies, not a circular requirement-family coding order.

Preserve RES-01–34: two approval gates; three total generations vs two additional retries; distinct incident/candidate/deployment/recovery states; qualified recovery rather than blindly restoring an old version; Temporal business authority vs LangGraph bounded reasoning; five logical AI roles rather than five services; modular source intelligence rather than a duplicate repair system.

VUL and VIN overlap intentionally and share one implementation/evidence pipeline. UI descriptions do not override mandatory backend gates. Named tool alternatives do not require installing every product. Monitor-only stays the initial mode; supervised mode requires implementation and deployment approval, including low-risk supervised changes.

## Unresolved information

All DEC-01–15 remain open unless a later human decision is recorded. Additional implementation details to resolve within those decisions: exact repair categories; approval revocation races; external deployment interference; source/tested/running artifact identity; private package access; OSV global acquisition/checkpoint semantics; data/config compatibility for recovery; audit deletion/backup treatment; model evaluation corpus. See [decision register](../planning/DECISIONS.md).

There is no existing code to classify as implemented. Traceability entries therefore begin as not implemented; target acceptance is not a claim of passing tests. Scope-changing choices must be proposed for human approval before implementation.
