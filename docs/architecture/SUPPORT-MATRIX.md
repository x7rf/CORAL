# Support and repair qualification matrix

Owner: x7rf. Engineering evidence: #3 and #21. This is a qualification plan, not a claim of available customer support. No repair category is enabled by the bootstrap.

| Surface | Baseline / selection | Evidence required before activation | Gate |
|---|---|---|---|
| Core | Java 21, Spring Boot modular application | Pinned build, startup, dependency boundaries; see local foundation evidence | P02A |
| Existing UI | React/TypeScript/Vite; exact lockfile retained | Existing build/lint/model tests; real identity and API checks later | P03 / P13 |
| Persistence | PostgreSQL direction approved; version not selected | Migrations, tenant isolation including pooled context, role restrictions, backup/restore | P02B; DEC-01/05 |
| Customer reference adapter | Java 21, Spring Boot, Maven per SRS; framework/plugin/OS matrix still unqualified | Isolated representative projects, discovery/build/test/SBOM, incompatible stack rejection | P05; DEC-01/14 |
| Workflow | Separate durable workflow boundary; proposed Temporal | Replay, duplicate delivery, crash/reconciliation and deterministic authority | P04 |
| AI | Separate Python/provider boundary; no SDK/model selected | Schema validation, injection defenses, bounded context and evaluation corpus | P09; DEC-11 |
| Worker | No runtime selected or provisioned | Hostile job tests, egress/resource limits, no secrets/host sockets, cleanup | P05; DEC-06/10 |
| Deployment / recovery | No provider selected | Scoped authority, artifact binding, lock/reconciliation, recovery compatibility | P11; DEC-02/07 |
| Vulnerability sources | OSV/NVD initial MVP; GitHub Advisory Database/KEV/EPSS later, confirmed by x7rf under DEC-13 | Checkpoint/reconciliation/rate/freshness qualification; other source obligations retained | P07; DEC-13/14 |
| Browser/device | Existing desktop/mobile UI observations only | Repeatable Chromium/Firefox/WebKit desktop, narrow-screen and keyboard fixtures proposed; owner release matrix pending | DEC-12; P13/P14 |

## Repair categories

| Incident/change category | Proposed qualification path | Current behavior / safety |
|---|---|---|
| Applicable vulnerable Maven dependency | Exact resolved dependency/SBOM evidence; bounded version change; full regression/security validation | Disabled. Patch version is not inherently low risk; supervised plan and release approvals remain separate |
| Recurring exception / localized source defect | Exact source revision, reproducible failing fixture, narrow change and passing regression checks | Disabled; insufficient evidence remains an actionable incident |
| Performance/error-rate degradation | Representative load baseline and reproducible acceptance profile | Detection/diagnosis requirements retained; automated repair scope needs DEC-01/03/11 evidence |
| Failed deployment / unhealthy version | Verified artifact/environment mapping and safe recovery target | No deployment or recovery until P11 policy/qualification |
| Authentication, payment, schema, major version, infrastructure or broad change | Explicit high-risk assessment and required reviewer/validation policy | Never assumed eligible because an AI proposes it; unsupported path hands off with evidence |
| Unsupported language/build/provider or broader runtime repair | Versioned capability rejection and engineer handoff; preserve future roadmap categories | No invented fix, no false supported status |

This proposal does not remove runtime incident coverage or limit the approved MVP to dependency updates. Exact enabled repair capabilities must be accepted under DEC-01/03/11 before P05/P09/P10 activation. Automatic low-risk application remains staged future scope. Unknown risk, missing mandatory evidence and inconclusive tests block release.

## Integration selection criteria

Telemetry: scoped application/environment identity, version provenance, delivery replay and latency evidence. Email: redaction, recipient authorization, retries and deduplication. Deployment: exact artifact provenance, preflight/reconciliation and recovery controls. Billing: webhook authentication/idempotency and approved commercial policy. Storage: tenant-bound authorization, encryption, immutable digests and deletion policy. No vendor is selected merely to fill a matrix; compare evidence/cost/region at the relevant gate before commitment.
