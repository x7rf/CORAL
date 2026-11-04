# Proposed architecture

Status: local modular-core direction accepted; detailed production design remains proposed. The UI exists on its presentation branch; the local bootstrap does not implement platform services. This document derives from SRS sections 15–20 and the reviewed roadmap. It does not finalize DEC-01–15 or authorize paid services/security changes. See [ADRs](adr/README.md).

## System and trust boundaries

```mermaid
flowchart LR
  UI[React / TypeScript UI] --> Core[Java / Spring modular core]
  Core --> DB[(PostgreSQL)]
  Core --> Art[(Controlled object storage)]
  Core <--> WF[Temporal / Java workflow workers]
  WF --> AI[Python / bounded LangGraph roles]
  WF --> Exec[Restricted ephemeral Java adapter jobs]
  WF --> Dep[Privileged deployment integration]
  Feeds[OSV / NVD] --> Intel[Intelligence module]
  Intel --> DB
  Intel --> WF
  Telemetry[Customer telemetry] --> Core
```

Customer request handling has no synchronous dependency on Coral. The intelligence module can live within the core deployment; worker pools scale independently where needed. No nine-service intelligence system, Kafka, mandatory vector database, fine-tuning, or every named scanner is implied. Docker packaging alone is not the hostile-code boundary.

## Backend modules and ownership

| Module | Owns | Does not own |
|---|---|---|
| Identity/workspaces | User/session/membership, resource authorization | Deployment permission inferred from login |
| Projects/integrations | Project/service/environment, provider scope and readiness | Approval inferred from source access |
| Policy/approval | Immutable decision evidence, authority, expiry, versioned policy | Model-generated authorization |
| Monitoring/incidents | Observation, correlation, incident evidence and lifecycle | Guessing health from missing data |
| Intelligence | Public source records/checkpoints, tenant inventories/index/findings | Running customer builds in core |
| Candidate/validation | Baseline/lineage/artifact references, normalized checks | Treating skipped checks as passed |
| Billing/usage | Subscription state, deduplicated usage and entitlements | Waiving safety gates or abandoning recovery |
| Reporting/audit | Authorized projections, exports and history | Mutable rewriting of historical decisions |
| Workflow workers | Durable waits, operation sequencing, counters and reconciliation | Separate writable approval authority |

## Frontend

React/TypeScript is implemented for the presentation UI, with reusable tokens/components and project/account navigation. Feature views follow backend state; incident, candidate, deployment and recovery are separate. Initial design is dark-first, Inter/JetBrains Mono, prescribed palette with reviewed accessible variants. Live updates preserve user context, explicit staleness and non-color status cues. Frontend checks improve usability but never replace server authorization. API transport for updates is a later implementation detail.

## Data model

Proposed relational groups: users/sessions/workspaces/memberships/invitations; projects/services/environments/integrations; policies/approvals; incidents/evidence; plans/attempts/candidates/artifacts/check-runs; deployments/recoveries; subscriptions/entitlements/usage; notifications/audit; adapter registry/model invocations/checkpoints. Public intelligence has source records, revisions, aliases, ranges and checkpoints. Private data has versioned SBOMs/components/relationships, project indexes, findings and histories.

Use stable IDs and explicit tenant/project/environment/operation references where applicable; retain policy/tool/model/adapter versions. Enforce artifact digests, candidate lineage, one Coral deployment per project environment, and logical-operation uniqueness. Publish SQL constraints/migrations during implementation; this is not an implemented schema. PostgreSQL is authoritative for domain/approval evidence, Temporal for workflow progress; domain state changes use durable event delivery and reconciliation rather than uncoordinated dual writes. Object storage holds protected artifacts; workflow histories carry references instead of secrets/large source payloads. PostgreSQL row-level security is proposed defense-in-depth, with no application bypass role and pooled-context reset tests, pending design qualification.

## APIs and integration contracts

Versioned domain APIs cover identity/project/settings, observations/findings, asynchronous job status, plans/approvals/candidates/checks, deployment/recovery, reports and billing. Exact routes are not frozen. Every protected operation validates authenticated resource access, schema, pagination/filtering and bounded input. Error responses distinguish unsupported, unavailable, invalid, conflict and inconclusive states.

Internal job envelopes carry contract version, authenticated tenant/project/environment/candidate where relevant, logical operation ID, deadline, policy version, scoped capabilities and artifact references. External mutations use idempotency keys where supported and reconcile actual state after ambiguity. Provider contracts specify scopes, authentication, versions, timeout/retry/rate limits, health, revocation and capability limits. Google OIDC, GitHub App, selected telemetry/deploy/email/billing/model providers, OSV/NVD and object storage stay independently replaceable.

## Identity and security

Google OIDC subject identifies the account; secure server-controlled sessions and scoped project authorization enforce access. Owner/admin is not implicitly an engineer approver. Recent-auth requirements and session/browser protections are specified during approved policy design. Integration credentials are separated from login, centrally protected, revocable, rotated and short-lived where supported. Internal communication is authenticated/encrypted; artifacts and retained data are encrypted with scoped access. Avoid secrets/source in logs and notifications.

Treat repository/advisory/log content and AI output as untrusted. AI cannot alter authority, budgets or mandatory checks. Build workers deny production credentials, host/runtime sockets, privileged mounts and metadata access; enforce egress, CPU/memory/disk/process/wall-time caps and cleanup. Private dependencies use constrained credentials/proxies. Qualification must test hostile jobs and tenant/cache leakage, not simply identify a container product.

## Workflow and recovery

Observe → correlate → diagnose/plan → approved implementation → bounded generation → isolated validation → artifact/environment approval → preflight → deployment → live verification → resolution or eligible recovery/escalation. Supervised mode requires both gates. Risk/severity/priority/affectedness remain different fields. Three total generations and two additional retries are independent durable caps. Interrupted/invalid generation consumes its authorized attempt. A new finite cycle requires explicit authorization and history.

Deployment checks current reviewer authority, expiry, policy, target/source drift, exact tested artifact, mandatory current security evidence, recovery eligibility and conflict lock. Unknown external result reconciles before retry. Recovery requires retained, compatible, secure, preauthorized targets; it never assumes old healthy implies safe or that rollback reverses external side effects. No safe target means only preauthorized containment and escalation. Recovery failure suspends further automatic changes.

## Intelligence

Java/Maven discovery executes in isolation and generates versioned CycloneDX inventory with unknown/incomplete coverage represented. OSV supplies package-aware evidence; NVD enriches CVE context. Acquisition/checkpoint details require DEC-14 qualification. Global source updates trigger tenant-safe indexed reassessment even without customer commits; dependency changes update inventory/index/findings; reconciliation catches gaps. Preserve aliases, conflicts, range evidence, freshness and unavailable inputs. No match is not proof of security. Finding priority cannot waive repair approvals.

## Deployment and testing

Propose reproducible OCI images and local Compose; managed services only after approved provider/cost/region decisions. Separate core, inference, restricted execution and privileged deployment operational boundaries. Choose scheduler/isolation after DEC-10 evaluation; do not assume Kubernetes is mandatory. Infrastructure definitions, staged migrations, backups/restoration and environment-specific configuration are required before release. No deployment or provisioning is authorized by the local foundation package.

Use contract/authorization, workflow crash/replay, worker abuse, matching boundaries, provider failure, AI injection/schema, candidate validation, E2E release/recovery, accessibility and measured capacity/restore testing. See [acceptance plan](../testing/ACCEPTANCE.md). Current checks cover the UI and local bootstrap only; see the status and foundation evidence. Platform acceptance checks remain unexecuted.
