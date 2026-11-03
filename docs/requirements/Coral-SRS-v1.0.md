# Coral
# Consolidated Software Requirements Specification

**Version:** 1.0  
**Status:** Consolidated proposed baseline — stakeholder decisions outstanding  
**Document date:** 3 November 2026  
**Product:** Coral — code-level, real-time, multi-language self-healing SaaS platform  
**Brand statement:** Intelligence that heals software.

This document consolidates the requirements supplied throughout the conversation. It replaces the separate working specifications as the proposed requirements reference. It does not assert that the requirements are implemented, tested, commercially available, or formally approved. No application code was inspected or modified for this consolidation.

## Table of contents

1. [Document control and interpretation](#1-document-control-and-interpretation)
2. [Purpose, scope, and terminology](#2-purpose-scope-and-terminology)
3. [Release scope and requirement metadata](#3-release-scope-and-requirement-metadata)
4. [Users, identity, and access](#4-users-identity-and-access)
5. [Website, navigation, and account settings](#5-website-navigation-and-account-settings)
6. [Projects and guided onboarding](#6-projects-and-guided-onboarding)
7. [Subscriptions and usage](#7-subscriptions-and-usage)
8. [Monitoring and vulnerability detection](#8-monitoring-and-vulnerability-detection)
9. [Dashboard, reports, settings, and notifications](#9-dashboard-reports-settings-and-notifications)
10. [Diagnosis, risk, and approval](#10-diagnosis-risk-and-approval)
11. [Failure analysis and bounded execution](#11-failure-analysis-and-bounded-execution)
12. [Candidates and validation](#12-candidates-and-validation)
13. [Deployment and recovery](#13-deployment-and-recovery)
14. [Workflows, states, and business rules](#14-workflows-states-and-business-rules)
15. [Architecture and technology constraints](#15-architecture-and-technology-constraints)
16. [Language-independent core and adapters](#16-language-independent-core-and-adapters)
17. [AI roles and model management](#17-ai-roles-and-model-management)
18. [Security, isolation, and data governance](#18-security-isolation-and-data-governance)
19. [Integrations, interfaces, and information model](#19-integrations-interfaces-and-information-model)
20. [Reliability, scalability, maintainability, and operations](#20-reliability-scalability-maintainability-and-operations)
21. [UI/UX and visual design](#21-uiux-and-visual-design)
22. [Configuration baseline](#22-configuration-baseline)
23. [Acceptance and verification](#23-acceptance-and-verification)
24. [Contradiction resolutions and open decisions](#24-contradiction-resolutions-and-open-decisions)
25. [Source-to-requirement traceability](#25-source-to-requirement-traceability)
26. [Completeness and consistency review](#26-completeness-and-consistency-review)
27. [References](#27-references)

## 1. Document control and interpretation

### 1.1 Source register

| Source | Material incorporated |
|---|---|
| S0 | Original user product description: running-software healing, CVE scenario, pages, Google authentication, project CRUD, engineer approval, simple SaaS adoption |
| S1 | First assistant SRS, version 1.0, sections 1–27, including numbered requirements and 20 acceptance criteria |
| S2 | User recovery and failed-repair specification: FR-REC-001–010, NFR-REC-001–008, decision rules, states, configuration, eight scenarios |
| S3 | User technology and AI architecture specification, sections 1–12, five AI roles, stack, SaaS, security, onboarding, implementation constraints |
| S4 | Expanded assistant version 1.0, sections 28–48, revised recovery/architecture requirements and AC-REC-01–20 |
| S5 | User UI/UX and Visual Design Requirements Specification, sections 1–16, UIQ-001–015 and 14 design acceptance criteria |
| S6 | User Core Architectural Requirements: CORAL-ARCH-001, CORAL-PROD-001, CORAL-ARCH-002, cross-cutting constraints, AC-001–010, implementation instructions |
| S7 | User Continuous Vulnerability Intelligence & Remediation Requirements: twelve CORAL-VULN requirement groups, sections 1–16, eighteen acceptance criteria, implementation constraints and phased scope |

Source identifiers disambiguate repeated historical IDs. For example, S1:AC-01 and S6:AC-001 are different source requirements.

### 1.2 Normative language

**SHALL** denotes a requirement. **SHOULD** denotes a recommendation whose omission requires a documented reason. **MAY** denotes an allowed option. A proposed target or unresolved decision is not a measured result or settled promise.

Every normative requirement has a unique `COR-<family>-<number>` identifier. Acceptance criteria use `CAT-<number>`. Resolution records use `RES-<number>` and unresolved decisions use `DEC-<number>`. Original identifiers are retained only in traceability references.

In dependency and acceptance tables, a family label such as `IAM` means the consolidated `COR-IAM` family, and a shortened reference such as `IAM-001` means `COR-IAM-001`. Only references explicitly qualified by S0–S7 identify historical requirements. Governance instructions about reviewing and approving this document are document-control rules, not additional implemented product features.

Requirements with several explicitly enumerated checks require all checks unless qualified as conditional. Consolidation groups related clauses for readability; it does not allow partial compliance to be reported as complete compliance.

### 1.3 Authority and changes

The latest explicit user requirements take precedence over earlier proposed choices. Earlier clarifications remain where they do not conflict. Conflicts that cannot be settled from the supplied material are recorded in section 24 rather than silently resolved.

The requirements describe target behavior. Their implementation status is **not assessed**. Formal approval, ownership assignment, and implementation evidence remain project activities.

The document remains version **1.0** as requested. Subsequent edits shall preserve stable requirement identifiers and record changed meaning; identifiers shall not be reused for unrelated requirements.

## 2. Purpose, scope, and terminology

### 2.1 Product purpose

**COR-PRD-001 — Product capability.** Coral SHALL coordinate continuous monitoring, detection, diagnosis, code-level repair, testing, authorization, deployment, post-deployment verification, and recovery for connected applications while they serve users.

**COR-PRD-002 — Supported incident types.** Coral SHALL represent newly published applicable vulnerabilities, runtime failures, recurring exceptions, response-time or error-rate degradation, failed deployments, and unhealthy deployed versions. Automatic repair SHALL be limited to declared supported incident and change categories.

**COR-PRD-003 — Real-time meaning.** Real-time SHALL mean continuous observation and timely event-driven processing, not hard real-time execution guarantees or instantaneous repair. Detection, queueing, investigation, approval, testing, and deployment durations SHALL be reported separately where available.

**COR-PRD-004 — Resolution evidence.** A generated patch, passing tests, or completed deployment SHALL NOT alone constitute resolution. Resolution requires the configured live verification and original-incident acceptance conditions.

**COR-PRD-005 — Honest capability boundaries.** Coral SHALL NOT claim universal language/hosting support, guaranteed fixes, complete vulnerability coverage, zero downtime, or unlimited autonomy. Unsupported cases SHALL provide evidence and an actionable engineer handoff.

**COR-PRD-006 — Application independence.** Customer application requests SHALL NOT depend on Coral's control plane. Coral analysis and tests SHALL run without intentionally interrupting healthy application traffic.

**COR-PRD-007 — Multilingual architecture.** Coral SHALL be language-independent in its domain contracts and orchestration, while the initial customer-language adapter supports Java 21 and Spring Boot. Other language adapters are future scope; multi-language architecture SHALL NOT be represented as implemented support for every language.

### 2.2 Terminology

| Term | Meaning |
|---|---|
| Workspace / organization / tenant | The customer ownership and isolation boundary. The UI term is workspace; organization in source material has the same meaning unless an external provider organization is explicitly named. |
| Project | A connected repository or service scope, its environments, policies, monitoring, and repair history. |
| Environment | A named runtime/deployment target, such as staging or production, with separate credentials and policies. |
| Application/service | Running customer software associated with a project; commercial counting rules remain DEC-04. |
| Incident | A tracked operational or security problem requiring assessment and possible remediation. |
| Finding | Evidence of a defect or vulnerability; multiple related findings may belong to an incident. |
| Incident severity | Seriousness of the existing problem. |
| Change risk | Potential harm of a proposed repair, separate from incident severity. |
| Candidate | An immutable, isolated proposed code change with lineage and validation evidence. |
| Baseline | Recorded source, artifact, dependencies, and configuration used for investigation/comparison; it may contain the incident. |
| LKG / last known healthy production version | Previously approved deployed version that passed health observation; not automatically eligible for recovery now. |
| Validated candidate / last successful candidate | Candidate that passed required checks; not necessarily approved, deployed, or healthy in production. |
| Recovery target | Retained artifact or traffic/configuration state currently eligible for a particular recovery action. |
| Connector | A lightweight customer-side integration component, not an AI reasoning agent. |
| AI role / agent | A bounded reasoning responsibility with authorized tools, not an autonomous production administrator. |
| Language adapter | A versioned capability provider for a language/framework/toolchain, accessed through standardized interfaces. |
| Retry | Another execution of the same logical operation against the same candidate. |
| Repair attempt | A separately authorized code-generation attempt, whether or not it produces a usable patch. |
| Containment | A predefined action limiting impact without claiming that the code defect is repaired. |

## 3. Release scope and requirement metadata

### 3.1 Scope and priority conventions

| Code | Scope | Priority meaning |
|---|---|---|
| M | Current MVP | P0: mandatory safety/access/release gate; P1: required product capability |
| A | Architecture required from MVP onward | P0 or P1: design/contract obligation, not a requirement to implement every future extension |
| C | Conditional requirement | Applies when the referenced integration, mode, or feature is enabled; inherits its stated priority |
| F | Future capability | P2: explicitly retained planned extension, outside MVP implementation acceptance |
| T | Proposed measurable target | P1 target awaiting agreed workload and measurement conditions |

The following metadata applies to every requirement in each listed family unless an individual requirement states an override. Dependencies identify prerequisite capabilities, not a rigid coding sequence. Each family's acceptance references apply to all its clauses; section 23 gives the verification method and expected evidence.

| Requirement family | Scope / priority | Dependencies | Acceptance |
|---|---|---|---|
| PRD | A/P1 | None | CAT-01, 07, 19, 28 |
| IAM | M/P0 | PRD | CAT-02, 03, 04 |
| WEB, ACC | M/P1 | IAM, UX | CAT-01, 02, 26 |
| PRO, ONB | M/P1 | IAM, INT, ADP, SEC | CAT-04, 05, 06, 30 |
| SUB | M/P1 | IAM, INT | CAT-06, 21 |
| MON, VUL | M/P1 | PRO, INT, ADP | CAT-07, 08, 19 |
| VIN | M/P1 except explicitly marked A/C/F requirements; isolation, approval and evidence gates P0 | VUL, ADP, INT, DAT, SEC, WF, APR, VAL, REC | CAT-31–48, 08, 10, 14–20, 25, 27 |
| DASH, REP, SET, NOT | M/P1 | IAM, PRO, DAT, UX | CAT-09, 20, 26 |
| DIA | M/P1 | MON, VUL, AI, ADP | CAT-10, 12 |
| APR, RET, CAN, VAL | M/P0 | IAM, DIA, SEC, WF | CAT-10–16, 20 |
| DEP, REC, STA | M/P0 | APR, CAN, VAL, INT, WF | CAT-14–19 |
| ARC, ADP, WF | A/P0 | IAM, SEC, INT | CAT-18, 22, 23, 28, 29 |
| AI, MOD | M/P0 | SEC, WF, ADP | CAT-12, 24 |
| SEC, EXE, GOV | M/P0 | IAM, ARC | CAT-03, 17, 20, 24, 25 |
| INT, DAT | A/P0 | IAM, SEC | CAT-05, 18, 20, 22 |
| OPS, QLT | A/P1 | ARC, SEC, WF | CAT-19, 23, 27, 29 |
| PERF | T/P1 | OPS, MON | CAT-27 |
| UX | M/P1; accessibility and action safety P0 | WEB, DASH, APR, STA | CAT-01, 09, 10, 26 |

### 3.2 MVP

MVP includes Google authentication; workspaces and project roles; project CRUD; guided cloud onboarding; monthly/annual subscriptions and entitlements; GitHub connection; a Java 21/Spring Boot adapter; one selected monitoring and deployment integration; runtime/vulnerability incidents; bounded supervised code repair; isolated validation; engineer approval; controlled deployment and recovery; dashboards/reports/settings; notifications; audit history; and the dark-first accessible design system.

Java 21/Maven dependency discovery, CycloneDX SBOM generation, OSV matching, NVD enrichment, PostgreSQL intelligence storage, scheduled incremental synchronization/re-evaluation, basic vulnerability prioritization, findings/notifications, and integration with the existing repair workflow are now explicit MVP requirements. Exact Java/Spring/build/test versions, deployment platform, monitoring provider, and billing provider remain unresolved integration details; Maven is no longer an unselected initial build ecosystem.

### 3.3 Architecture now, expansion later

The core SHALL provide extension boundaries, versioned adapter contracts, scalable workers, provider abstraction, tenant isolation, usage metering, and deployment-mode separation from the outset.

Automatic low-risk deployment is retained as a staged capability after supervised safety validation. Additional languages, private workers, full self-hosting, more integrations, enterprise identity, light theme, and broader repair categories are future scope. Source archive upload remains an optional later intake path; secure repository connection satisfies the initial connection requirement. Arabic typography is specified, but Arabic localization release scope remains unresolved.

The previously proposed delivery sequence is retained: first monitoring and supervised repair with one supported stack/integration; then validated low-risk automation; then additional source/deployment providers, languages, enterprise identity, advanced policies, and runtime repair categories. These later categories are roadmap scope, not permission to weaken present controls.

The vulnerability roadmap retains GitHub Advisory Database, CISA KEV, FIRST EPSS, container/operating-system scanning, advanced dependency reachability, additional package ecosystems, advanced risk-based remediation, and enterprise intelligence policies as later capabilities. The common intelligence schema and connector contracts SHALL support them from the outset. S7 calls all five intelligence sources required in its architecture but explicitly defers three in its delivery section; RES-29 documents the phased interpretation and DEC-13 retains confirmation of that scope.

## 4. Users, identity, and access

### 4.1 Roles

| Role | Authorized responsibility |
|---|---|
| Workspace owner | Ownership, members, subscription, workspace policy |
| Project administrator | Authorized project setup, settings, integrations |
| Software engineer | Investigation and repair decisions; approval only when explicitly granted |
| Viewer | Read authorized dashboards/reports |

**COR-IAM-001.** Coral SHALL provide one Continue with Google registration/login flow using supported OpenID Connect. First successful login SHALL create one account and personal workspace; repeat login SHALL retrieve the existing identity and authorized projects.

**COR-IAM-002.** Identity SHALL use the provider's stable subject identifier. The backend SHALL validate identity tokens and maintain secure sessions; Coral SHALL NOT request or store Google passwords.

**COR-IAM-003.** Cancellation, provider denial/error, token expiry, and failed authentication SHALL not leave a usable incomplete session. Users SHALL be able to sign out and revoke other sessions; sensitive operations SHALL require recent authentication when policy calls for it.

**COR-IAM-004.** Every protected operation SHALL enforce workspace, project, resource, and action authorization on the server. Workspace membership SHALL not imply access to every project.

**COR-IAM-005.** Approval authority SHALL be explicitly assigned to software engineers. Owner/administrator access alone SHALL not imply repair approval. Users SHALL only see and act on permitted projects and artifacts.

**COR-IAM-006.** Authorized users SHALL invite/remove members and assign roles/project access. Removal SHALL invalidate active access and require revalidation of affected pending approvals before use.

**COR-IAM-007.** The final workspace owner SHALL transfer ownership before leaving. Ownership changes and privileged actions SHALL be audited.

**COR-IAM-008.** Google authentication SHALL be separate from source-code, telemetry, model, and deployment authorization. Repository access SHALL not grant deployment authority.

## 5. Website, navigation, and account settings

**COR-WEB-001.** Public pages SHALL include Home, Google sign-in, privacy, terms, and support/contact information. Home SHALL explain Coral's purpose, supported integrations, source/telemetry/deployment access, and engineer approval for medium/high-risk changes.

**COR-WEB-002.** Home SHALL explain monitoring, detection, investigation, testing, approval, deployment, verification, and recovery in plain language and provide a prominent Continue with Google action. Unsupported/planned capabilities SHALL be labeled.

**COR-WEB-003.** Authenticated top-level navigation SHALL expose Projects and Account Settings. Workspace/member/subscription controls MAY be nested in Account Settings. Each project SHALL provide Dashboard, Reports, and Project Settings, with nested incident, candidate, approval, deployment, and recovery views.

**COR-WEB-004.** Marketing claims and product demonstrations SHALL reflect implemented behavior. Illustrations or mockups SHALL be labeled and SHALL not be presented as actual product operation.

**COR-ACC-001.** Account Settings SHALL show name, profile image, Google-linked email, notification preferences, display timezone, and active sessions.

**COR-ACC-002.** Owners SHALL manage memberships, roles, invitations, subscription, plan, usage, and invoices through authorized account/workspace settings.

**COR-ACC-003.** Users SHALL be able to request account data export and deletion. The process SHALL explain ownership/project consequences and retained audit/backup data, and apply the ownership-transfer rule.

## 6. Projects and guided onboarding

**COR-PRO-001.** The Projects page SHALL list only authorized projects and support search, filtering, and sorting. Each entry SHALL show name/description, repository/environment, application health, Coral connection, operating mode, open incidents, pending approvals, and last successful scan/deployment.

**COR-PRO-002.** Authorized users SHALL add, edit, pause, resume, and remove projects. Empty states SHALL guide creation of the first project.

**COR-PRO-003.** Removal SHALL require confirmation, stop new project activity, and safely finish or terminate in-progress work. It SHALL not delete the customer repository/application or revoke shared permissions still required by other projects.

**COR-PRO-004.** Projects SHALL support multiple separately configured environments and map repository commits to build artifacts and deployed versions. Monorepository service paths and relevant dependencies SHALL be explicit.

**COR-ONB-001.** Cloud onboarding SHALL guide registration/workspace creation, subscription activation/entitlement validation, project creation, language/framework detection or selection, authorized repository connection, required connector setup, monitoring/environment registration, repair/deployment policy setup, readiness validation, and monitoring activation.

**COR-ONB-002.** The customer SHALL not need to install/manage the complete Coral platform or manually configure its internal services. Onboarding SHALL be resumable and detected configuration SHALL be editable and confirmed.

**COR-ONB-003.** Initial source onboarding SHALL use a GitHub App with selected repository access and minimum enabled-feature permissions. Coral SHALL detect supported language, framework, manifests/lockfiles, service path, test/build configuration, and available deployment configuration.

**COR-ONB-004.** The customer SHALL connect a supported telemetry provider or lightweight connector and identify the environment and running version. Monitoring SHALL work before deployment authorization is granted.

**COR-ONB-005.** Coral SHALL guide selection of the supported build/test/deployment pipeline and recovery settings, validate connectivity/permissions/configuration, and identify missing tests, telemetry, credentials, unsupported capabilities, or recovery mechanisms.

**COR-ONB-006.** Readiness SHALL distinguish connected for monitoring, ready for repair, and ready for deployment. Automatic deployment SHALL remain disabled until its validation, health-check, recovery, and authorization prerequisites pass.

**COR-ONB-007.** Monitor only SHALL be the initial project mode. Switching to supervised repair or permitted future low-risk automation SHALL be explicit and validated.

**COR-ONB-008.** A required customer-side component SHALL be lightweight, securely authenticated, straightforward to update, and accompanied by clear install/configure/verify/uninstall/disconnect instructions. Failed setup SHALL provide understandable diagnostic messages.

**COR-ONB-009.** Unsupported configurations SHALL receive a specific explanation and available alternatives rather than an apparently successful activation.

**COR-ONB-010 [F/P2].** An optional archive upload intake SHALL preserve source identity and state its limitations: an archive alone provides neither continuous version synchronization, runtime monitoring, nor deployment authorization.

**COR-ONB-011 [F/P2].** Private execution workers/connectors and later full private/self-hosted deployment SHALL reuse core contracts where possible. A private connector SHALL not be described as a complete self-hosted Coral platform.

## 7. Subscriptions and usage

**COR-SUB-001.** Coral SHALL support monthly and annual plans, subscription activation, renewal, upgrade, downgrade, expiry, and status visibility. Subscription/license validation SHALL validate entitlement; it does not require an unspecified customer-managed license-key system.

**COR-SUB-002.** Subscription status SHALL control enabled features and configured project, application, AI, and other billable-resource quotas. The interface SHALL show limits and usage before exhaustion.

**COR-SUB-003.** Metering SHALL attribute usage to tenant and logical operation, including AI and execution cost, and reconcile duplicate/retried events so they do not silently produce duplicate usage records for the same chargeable unit. Exact chargeable units, rates, rounding, and allowances remain DEC-04.

**COR-SUB-004.** Billing SHALL be integrated through a separate interface/module rather than embedded in healing decisions. Engineers' approvals and safety gates SHALL remain independent of paid plan entitlement.

**COR-SUB-005.** Owners SHALL view plan, subscription status, consumption, invoices, and permitted subscription actions. Billing integrations SHALL enforce authenticated, validated, replay-safe updates and auditable entitlement changes.

**COR-SUB-006.** Expiry, payment failure, downgrade, or exhausted quota SHALL not stop customer applications or abandon an active deployment/recovery in an unsafe state. New billable actions SHALL follow the documented entitlement policy; required completion/recovery of active operations SHALL remain possible.

**COR-SUB-007.** Timing of upgrades/downgrades, renewal grace periods, proration, cancellation, overage handling, and retained access SHALL be defined before commercial release; no unspecified financial behavior is assumed here.

## 8. Monitoring and vulnerability detection

**COR-MON-001.** Coral SHALL ingest supported logs, metrics, exceptions, health checks, traces where available, and deployment events through declared integrations. Thresholds and observation windows SHALL be configurable.

**COR-MON-002.** Events SHALL be associated with tenant, project, service, environment, and application version. Detection SHALL retain event/detection times, evidence, affected component, and observed user impact.

**COR-MON-003.** Related/duplicate events SHALL be correlated into incidents. Exclusions, maintenance windows, and temporary suppression SHALL be configurable with reason, expiry where supplied, and audit history.

**COR-MON-004.** Connector loss and stale telemetry SHALL create a monitoring condition distinct from application health. Missing data SHALL not be displayed as healthy.

**COR-MON-005.** Supported availability, request activity, response-time, error-rate, incident-frequency, health, and history measurements SHALL be available for the UI. Unsupported or unavailable measurements SHALL not be fabricated.

**COR-VUL-001.** Coral SHALL synchronize trusted vulnerability/advisory feeds, recording source, publication/update times, last synchronization, and freshness. OSV and NVD are the MVP sources; GitHub Advisory Database, CISA KEV, and FIRST EPSS are retained in the phased scope and connector requirements below. Exact credentials, supported API/schema versions, and operational settings remain integration decisions.

**COR-VUL-002.** Direct and transitive dependency inventories SHALL use supported manifests, resolved versions/lockfiles, and SBOMs where available. Matching SHALL consider package identity/ecosystem and affected version ranges.

**COR-VUL-003.** Findings SHALL distinguish repository presence from confirmed deployed-version exposure, and record CVE/advisory identifier, severity/scoring details, dependency/version, environment, evidence/confidence, and available fixes/mitigations.

**COR-VUL-004.** Unknown applicability SHALL remain uncertain. Duplicate advisories SHALL be correlated; updated or withdrawn advisories SHALL trigger reassessment.

**COR-VUL-005.** Missing safe fixes SHALL cause an engineer handoff with available mitigations. Severity/urgency SHALL prioritize work and notifications but SHALL never bypass approval.

### 8.1 Continuous Vulnerability Intelligence & Remediation Engine

**COR-VIN-001 [A/P1] — Modular architecture.** Coral SHALL provide a logically independent vulnerability intelligence module connected to the existing core through versioned interfaces. Its responsibilities SHALL be dependency/SBOM discovery, source connectors, normalization/storage, matching, project vulnerability indexing, prioritization, synchronization scheduling, findings/notifications, and remediation integration. These nine logical components SHALL reuse existing PostgreSQL, workflow, adapter, storage, notification, and execution facilities; they do not require nine services or an architectural rewrite.

**COR-VIN-002 — Continuous coverage.** The module SHALL monitor known newly published and modified vulnerabilities independently of customer source-code changes. It SHALL assess affected projects, prioritize evidence-backed findings, and pass remediation context to the existing code-level healing workflow. Successful scanning SHALL not be represented as complete CVE coverage, proof of exploitability, or proof that a project is secure.

### 8.2 Dependency discovery and CycloneDX SBOMs

**COR-VIN-003 — Discovery.** For supported projects, Coral SHALL discover direct/transitive dependencies, exact resolved versions where available, ecosystems/identifiers, dependency relationships, and development/build/runtime classifications where discoverable. It SHALL use available manifests, lockfiles, and build metadata. Artifact/container discovery SHALL follow the declared capability and future-scope matrix rather than being implied by repository parsing.

**COR-VIN-004 — Inventory distinctions.** Declared dependencies, resolved dependencies, and components observed in deployable artifacts SHALL be distinguishable. Unrecognized components, unresolved versions, incomplete relationships, unsupported metadata, and missing coverage SHALL be recorded. Lack of discovery SHALL not be interpreted as absence of a component.

**COR-VIN-005 — SBOM generation and versioning.** Coral SHALL generate schema-valid CycloneDX SBOMs for the supported Java 21/Maven configuration. Each versioned SBOM SHALL reference tenant, project, source revision, generation timestamp, generator/version, and declared format/schema version. Artifact/environment references SHALL be attached when known. Changed dependencies SHALL produce an updated inventory/SBOM without overwriting historical evidence.

**COR-VIN-006 — SBOM content.** Each SBOM SHALL include, where available, PURL, package name/version, ecosystem, component identifiers, dependency relationships, license information, project/revision, format/version, and generation time. Missing optional information SHALL be explicit where supported by the format or associated metadata; it SHALL not be fabricated to satisfy completeness. A valid SBOM schema does not establish complete inventory coverage.

**COR-VIN-007 [A/P1; non-Maven discovery F/P2] — Ecosystem extension.** Discovery SHALL use language-independent interfaces with the Java/Maven reference adapter first. Extension contracts SHALL accommodate Java/Gradle; JavaScript/TypeScript with npm, pnpm, Yarn; Python with pip, Poetry, uv; .NET/NuGet; Go Modules; PHP/Composer; and container/OS packages. Each adapter SHALL declare supported versions, dependency-resolution limitations, and discovery capabilities. All ecosystems are not required in MVP.

### 8.3 Intelligence sources and synchronization

**COR-VIN-008 — Source connectors.** OSV and NVD SHALL be integrated in MVP through independently replaceable connectors. Common contracts SHALL support the subsequent sources without changing matching-engine logic. The following responsibilities and staged targets apply:

| Source | Responsibility | Delivery scope | Initial synchronization target |
|---|---|---|---|
| OSV | Package/ecosystem/version vulnerability matching and advisory records | MVP | Hourly |
| NVD | CVE records, CVSS and other supported enrichment | MVP | Hourly incremental synchronization |
| GitHub Advisory Database | Additional ecosystem-specific advisories | Future; architecture ready | Periodic or event-driven; interval set before activation |
| CISA KEV | Known exploitation evidence | Future; architecture ready | Hourly when enabled |
| FIRST EPSS | Exploitation probability estimates | Future; architecture ready | Daily when enabled |

These are polling/processing goals within provider limits, not publication/availability guarantees. The earlier general 15-minute source target is explicitly superseded by this source-specific baseline; manual scans and event-driven matching do not promise fresh upstream information before it is available and synchronized.

**COR-VIN-009 — Secure and bounded connectors.** Connectors SHALL validate remote identity through secure transport, use provider credentials when required, protect secrets, validate downloaded records, and implement configurable intervals, timeouts, retry caps, rate/concurrency limits, exponential backoff/jitter, and circuit breakers. A public source without client authentication SHALL not require invented credentials; remote endpoint authenticity and permitted access remain mandatory.

**COR-VIN-010 — Provenance and normalization.** Source records SHALL normalize into a common representation while retaining original identifiers/aliases, provenance, source publication/modification times, observed synchronization times, affected ranges, and fixed-version assertions. Conflicting or incomplete claims SHALL be preserved and marked rather than silently overwritten. Canonical correlation SHALL not discard source-specific evidence.

**COR-VIN-011 — Checkpoints and resumability.** Synchronization SHALL track durable source-specific checkpoints and successfully processed boundaries, handle pagination/partial failure and duplicate delivery, and resume after worker/service interruption without silently skipping updates. A failed/partial synchronization SHALL not advance the published complete-success boundary beyond processed data. Periodic reconciliation SHALL cover source limitations and missed modifications.

**COR-VIN-012 — Change detection.** New/modified advisories, affected ranges, fixed versions, severity, withdrawals, and available KEV/EPSS updates SHALL trigger relevant normalization and re-evaluation. Reprocessing unchanged source revisions SHALL not create duplicate jobs/findings. Enrichment changes may require reprioritization even when affectedness is unchanged.

**COR-VIN-013 — Freshness.** Coral SHALL retain last attempted and last successful synchronization, available checkpoint/data timestamp, source health/error, and configured freshness threshold. Failed jobs SHALL never update success timestamps as if data were current. Unavailable, stale, not-yet-integrated, and current sources SHALL be distinguishable.

### 8.4 Dependency-to-vulnerability matching

**COR-VIN-014 — Identity and ranges.** Matching SHALL evaluate SBOM component identity, ecosystem, resolved version, and affected ranges using PURLs/ecosystem identifiers where available and ecosystem-appropriate comparison rules. Package-name string equality alone SHALL not establish affectedness. Ambiguous mappings between product-oriented records and package identifiers SHALL remain uncertain unless supported by evidence.

**COR-VIN-015 — Matching states.** Results SHALL distinguish confirmed affected, potentially affected requiring investigation, unaffected under a particular evaluated advisory/range, and unidentified/insufficiently described. A missing advisory match means no known match within stated coverage/freshness, not proof of security. “Confirmed affected dependency” SHALL not imply reachable or exploited application code.

**COR-VIN-016 — Evidence and deduplication.** A result SHALL retain component/SBOM/revision, version/range decision, match method, source/record revision, relevant identifiers, fixed-version information, and verification time. Equivalent aliases SHALL correlate to the same underlying vulnerability without merging unrelated vulnerabilities. Findings SHALL avoid duplication for the same underlying vulnerability/component within the same project and relevant deployment/revision scope; independent environments and versions SHALL remain distinguishable.

**COR-VIN-017 — Reassessment.** Source changes, changed identities/versions, corrected alias mapping, and policy-relevant enrichment SHALL cause reevaluation of applicable findings. Conflicting data SHALL retain uncertainty and provenance. Prior outcomes SHALL remain auditable after findings are updated, resolved, reopened, or invalidated.

### 8.5 Continuous and incremental processing

**COR-VIN-018 — Global synchronization.** A shared scheduler SHALL fetch new/modified intelligence independently of project commits, retain progress, detect semantic changes, and enqueue only the necessary downstream work. External delays SHALL be reported separately from Coral's synchronization/processing delay.

**COR-VIN-019 — Reverse dependency index.** Coral SHALL maintain a reverse index of package identities and resolved versions to authorized project/SBOM/revision/environment references. Changed intelligence SHALL identify potentially affected inventory entries and selectively rematch relevant projects. Updates to inventory and the index SHALL be consistent or detectably reconcilable; project/index changes SHALL not leak tenant membership across tenants.

**COR-VIN-020 — Project triggers.** Discovery/scanning SHALL occur when a project is connected, a new revision is registered, dependencies are added/removed/updated, the user requests a scan, or scheduled reconciliation is due. Source/dependency upload SHALL trigger scanning when the future upload feature is enabled; this trigger does not make archive upload an MVP feature.

**COR-VIN-021 — Incremental efficiency and reconciliation.** Limited source or dependency changes SHALL avoid unnecessary whole-project rediscovery/full rescans. A configurable scheduled and on-demand full reconciliation SHALL compare inventories, indexes, source revisions, and findings to detect missed events/inconsistencies. Uncertain indexing/identity coverage SHALL be visible and lead to controlled broader reassessment where necessary, not silent exclusion of possibly affected projects.

### 8.6 Vulnerability prioritization

**COR-VIN-022 — Prioritization policy.** Coral SHALL assign Critical, High, Medium, Low, or Informational remediation priority through documented, versioned, configurable rules combining applicability, CVSS, deployment/runtime context, exposure, business/environment criticality, and fix/mitigation availability. KEV, EPSS, and reachability SHALL be consumed when their capabilities/data are available. Evidence, rule version, missing inputs, and reasons SHALL accompany each priority; numeric thresholds/weights remain DEC-15.

**COR-VIN-023 [C/P1] — Threat and context enrichment.** When enabled, KEV inclusion SHALL elevate priority according to documented rules. EPSS SHALL be recorded with score date and interpreted as exploitation probability evidence, not project-specific exposure or certainty. A high CVSS alone SHALL not establish practical exploitability. Unavailable EPSS/KEV/reachability SHALL be unknown/not available, not zero probability, no exploitation, or unreachable.

EPSS estimates exploitation in the wild over the next 30 days and is not a complete contextual risk score. This interpretation follows [FIRST's EPSS guidance](https://www.first.org/epss/faq).

**COR-VIN-024 — Separate decisions.** Vulnerability severity, remediation priority, package affectedness, application exposure/reachability, and proposed-change risk SHALL be separate recorded concepts. A Critical priority finding SHALL never bypass medium/high-risk plan/release approvals. A low-priority finding SHALL not automatically make its proposed repair low risk.

**COR-VIN-025 [F/P2] — Advanced prioritization.** Advanced dependency reachability, additional ecosystem/context adapters, advanced risk-based remediation, and enterprise intelligence policies MAY be added incrementally. Basic MVP prioritization SHALL honestly report unavailable future inputs rather than claiming all-signal assessment.

### 8.7 Findings, notifications, and remediation

**COR-VIN-026 — Finding record.** Findings SHALL include available vulnerability identifiers/aliases, project/component/revision/environment, installed version, affected range, description, source references/provenance, CVSS severity/score, EPSS/date, KEV status, fixed versions, remediation priority/rationale, detected/last-verified times, remediation state, recommended actions, coverage/freshness, and linked incident/candidate history. Unsupported/unavailable fields SHALL be labeled rather than invented.

**COR-VIN-027 — Finding lifecycle and notification.** Policy-filtered notifications SHALL distinguish new findings, material changes, verified resolution, and renewed attention/reopening. Deduplication/grouping and severity/escalation preferences SHALL use existing notification facilities. Withdrawal/corrected non-applicability SHALL be distinguishable from successful deployed remediation; missing/stale source data SHALL not silently resolve a finding.

**COR-VIN-028 — Remediation handoff.** The module SHALL supply verified affectedness evidence and available fixed-version/mitigation context to existing diagnosis/repair workflows. Potential/unknown matches MAY enter investigation, but SHALL not be represented as verified repair targets until sufficient evidence exists. Compatibility/dependency relationships and the intended target version SHALL be analyzed before proposing a dependency update or code-level patch.

**COR-VIN-029 — Existing gates preserved.** Remediation SHALL preserve the original baseline/candidate history, consume existing bounded budgets, reject/revise failed candidates under existing recovery policy, and enforce all mandatory build, regression, compatibility, and security checks. Medium/high-risk plan approval SHALL occur before candidate generation, and tested-artifact approval before deployment; the source's simplified late-approval flow SHALL not remove the earlier gate. No AI role may authorize production operations independently.

**COR-VIN-030 — Live resolution and no-fix cases.** Authorized release SHALL verify the production version's affectedness and application health. Failed verification SHALL use only safe preauthorized recovery or escalation. When no verified safe fix exists, Coral SHALL state that fact, investigate mitigations, recommend containment, escalate according to priority, and retain the finding without claiming evidence-free resolution. Restoring an old vulnerable artifact SHALL follow the existing recovery eligibility policy.

### 8.8 Security, storage, and operations

**COR-VIN-031 — Source-data security.** External advisory records SHALL be treated as untrusted data, validated and safely processed; they SHALL not execute commands, alter policy, or authorize remediation. Connectors SHALL send no customer source code or secrets to public vulnerability databases and SHALL use only the minimum package metadata needed for matching under applicable tenant data policy.

**COR-VIN-032 — Workload isolation.** Dependency resolution, build/plugin execution, and scanning of untrusted inputs SHALL use restricted workers with time/resource/network limits. No customer source/build code SHALL execute inside the intelligence module or Coral Core. Pure metadata normalization/matching MAY run in the logical intelligence service with bounded processing and input validation. Existing encryption, least privilege, rate limits, credentials, and tenant authorization controls apply throughout.

**COR-VIN-033 — Normalized persistence.** PostgreSQL SHALL store normalized vulnerability IDs/aliases, source records/provenance, affected package/ranges, fixed versions, CVSS/EPSS/KEV with availability/date metadata, publication/modification/sync times, SBOM/project revisions, package relationships, findings/history, and remediation/audit references. Large SBOM/evidence artifacts MAY use existing controlled object storage; the implementation SHALL not require a new database technology.

**COR-VIN-034 — Global versus tenant data.** Reusable public/global intelligence SHALL be separated logically and by authorization from customer SBOMs, project/package links, findings, and remediation histories. Sharing public advisory records or caches SHALL not disclose one customer's inventory, scans, or project associations to another. Tenant-specific operations SHALL retain immutable or tamper-evident audit evidence under the existing retention/access rules.

**COR-VIN-035 — Performance and resilience.** Processing SHALL be asynchronous and use provider-supported batching, safe caching, incremental work, independent workers, bounded concurrency/source rates, resumable jobs, and duplicate suppression. Source outages SHALL open appropriate circuit breakers and use bounded backoff rather than block customer-facing APIs or start retry storms. Existing incident retry counters SHALL not be confused with long-lived source polling schedules; each sync execution remains bounded, while scheduled future polls continue under policy.

**COR-VIN-036 — Customer transparency.** Dashboard/Reports SHALL expose per-source last successful synchronization/freshness/failure, project last successful scan, SBOM timestamp/coverage, unidentified components, matching limitations, scan state, and source availability. Stale/incomplete intelligence SHALL explicitly limit conclusions; the UI SHALL not label an incompletely observed project verified secure.

**COR-VIN-037 — Operational observability.** Operators SHALL monitor source synchronization success/failure/freshness/rate-limit errors/availability, SBOM performance, matching throughput, scan duration, queue depth, worker utilization, affected-project counts, findings by severity/priority, and remediation success/failure. Important operations SHALL carry correlation/execution IDs and audit metadata; cross-tenant aggregates SHALL remain restricted to authorized operators.

**COR-VIN-038 — Incremental engineering and tests.** Before implementation, engineers SHALL inspect existing schema/workflows/scanners/SBOM/scheduler/adapter capabilities, reuse suitable components, identify gaps, and plan incremental Java/Maven-first changes. Automated verification SHALL cover schema-valid SBOMs, matching/version boundaries, alias conflicts, source failure, checkpoints, incremental indexing/reconciliation, tenant isolation, and safe remediation. API contracts, schema choices, configuration, and operational decisions SHALL be documented. This consolidation does not inspect or implement repository code.

### 8.9 Vulnerability delivery and observability workflow

1. Connect a Java/Maven project and generate a versioned, coverage-labeled CycloneDX SBOM through the supported adapter.
2. Register resolved package relationships in the tenant-scoped project index and global reverse lookup under access controls.
3. Synchronize OSV/NVD independently of repository activity, preserving checkpoints/provenance and explicit freshness.
4. Normalize changed records and correlate aliases; identify relevant package/version inventory entries.
5. Rematch relevant projects, record confirmed/potential/unaffected/unknown outcomes, and prioritize findings using available evidence.
6. Notify according to policy and hand sufficient evidence to the existing diagnosis/approval/repair workflow.
7. Validate isolated candidates, authorize release, verify live remediation, and retain eligible recovery/escalation behavior.
8. Repeat on intelligence or project changes; use scheduled full reconciliation to catch missing updates/index errors. Future enrichment may change priority without generating an unnecessary new code candidate.

The matching acceptance plan SHALL include exact lower/upper affected-version boundaries, ecosystem-specific ordering, malformed/unknown versions, equivalent aliases, distinct project/environment scopes, and incomplete metadata. This is a test requirement, not an assertion that every ecosystem is implemented.

## 9. Dashboard, reports, settings, and notifications

**COR-DASH-001.** Dashboard SHALL separately show application health and Coral monitoring health, data freshness, active incidents/vulnerabilities, pending approvals, repair/test activity, deployments, and recovery events.

**COR-DASH-002.** Operational measurements SHALL include supported availability, error rate, response latency, and telemetry/feed update times. Each summary SHALL link to evidence where applicable.

**COR-DASH-003.** The activity timeline SHALL explain what Coral is doing and why. Incident/candidate stage, attempt count, remaining repair budget, latest failure class, blocked/escalated reason, and required engineer action SHALL be visible.

**COR-DASH-004.** Environment, service, incident type, severity, and state filters SHALL be supported. Authorized scan, healing pause, repair review, and recovery actions SHALL be accessible without hiding pending approvals in reports.

**COR-REP-001.** Reports SHALL cover incidents, vulnerabilities, diagnosis, candidates, approvals, validation, retries, deployment, recovery, and final outcomes, with date/environment/status/severity/risk/type filtering.

**COR-REP-002.** Detail views SHALL show chronological evidence, baseline/candidate comparisons, failed attempts and rejection reasons, risk changes, reviewer decisions, and deployment/recovery results. Users SHALL be able to compare candidates and understand why automatic work stopped.

**COR-REP-003.** Metrics SHALL include time to detection where source timestamps exist, diagnosis time, approval wait, time to verified recovery, repair success, deployment failure, rollback rate, open vulnerabilities, and recurrence. Definitions, denominators/sample sizes, and separation of wait/processing time SHALL accompany summaries.

**COR-REP-004.** Reports SHALL include resource consumption and AI cost where available. Estimated/calculated values SHALL be labeled; estimated downtime avoided SHALL not be asserted as proven benefit.

**COR-REP-005.** Authorized CSV/PDF exports SHALL preserve access restrictions and redaction. Exported evidence SHALL reference the relevant policy/configuration versions.

**COR-SET-001.** Project Settings SHALL manage identity/ownership, repository/branch/service path, environments/version mapping, integrations, detection/exclusions, build/test/deployment/recovery settings, mode/repair categories, approvers/expiry, notifications/escalation, retention, maintenance, budgets/quotas, and model-provider permissions.

**COR-SET-002.** Sensitive changes SHALL be audited. Changes enabling automation or changing deployment targets SHALL revalidate readiness. Removing all approvers SHALL block medium/high-risk workflows.

**COR-SET-003.** Secrets SHALL be masked and omitted from ordinary API responses. Pausing healing SHALL preserve monitoring unless the user also disables it. Configurable policies SHALL be distinguished from immutable safety controls.

**COR-NOT-001.** MVP SHALL provide in-app/email notifications for important incidents, approval requests, failed checks, deployments, recovery, and broken integrations. Messages SHALL be concise, deduplicated/grouped, and link to authorized detail.

**COR-NOT-002.** Recipients, approval reminders, and escalation SHALL be configurable. Delivery failures SHALL be logged and retried within configured limits. Emails SHALL not contain secrets, source code, or sensitive raw logs.

## 10. Diagnosis, risk, and approval

**COR-DIA-001.** Coral SHALL open an incident before repair work, link diagnosis to observations and affected versions, distinguish symptoms from proposed causes, and state confidence/uncertainty with evidence.

**COR-DIA-002.** A repair plan SHALL state suspected cause, intended change and rationale, affected files/dependencies/services, change risk/justification, tests, release approach, recovery approach, and uncertainties.

**COR-DIA-003.** Repair preparation SHALL use an isolated branch/workspace and exact source revision. Unsupported repairs or insufficient evidence SHALL remain actionable incidents rather than invented fixes.

**COR-APR-001.** Incident severity and change risk SHALL be separate fields throughout decision logic, reports, and UI. The following table SHALL guide, not replace, assessment.

| Change risk | Indicators | Rule |
|---|---|---|
| Low | Narrow, reversible scope, strong tests, limited impact, no sensitive behavior changes | Automatic application only in explicitly enabled, qualified low-risk mode |
| Medium | Meaningful behavior/configuration/shared-component changes | Engineer plan and release approval required |
| High | Authentication/authorization, payments, major upgrades, infrastructure, schema, broad impact | Engineer plan and release approval; additional reviewers if configured |
| Unknown | Insufficient evidence or unsupported assessment | Automatic application blocked; engineer review |

**COR-APR-002.** A patch dependency version SHALL not automatically imply low risk. AI confidence SHALL not replace risk rules or authorization. Engineers MAY raise risk; lowering it SHALL require justification and SHALL not override prohibited-change rules.

**COR-APR-003.** For medium/high-risk work, detection, diagnosis, and planning MAY occur automatically. An authorized engineer SHALL approve the plan before repair implementation/generation and approve the tested artifact before production deployment. Unknown-risk implementation SHALL remain blocked until an authorized plan and permitted assessed path exist.

**COR-APR-004.** Review SHALL show scope, reason, risk/impact, code changes, evidence, tests, environment, recovery plan, and uncertainty. Actions SHALL include approve, reject, and request changes, with actor/time/reason retained.

**COR-APR-005.** Plan approval MAY authorize bounded revisions only if allowed scope, components, risk ceiling, and attempt limit are explicit. Otherwise a revised medium/high-risk generation requires renewed plan approval. Rejecting a candidate does not authorize its replacement.

**COR-APR-006.** Scope/risk/artifact/baseline/environment/policy changes SHALL invalidate affected approvals. Release approval SHALL bind to the exact tested artifact and environment. Deployment SHALL revalidate approval, expiry, reviewer authority, and current policy.

**COR-APR-007.** Silence, elapsed time, expired requests, or policy edits SHALL not implicitly approve work. Failed mandatory checks SHALL block release despite human approval.

**COR-APR-008.** Monitor-only mode SHALL permit observation/diagnosis/recommendation without application. Supervised mode SHALL require implementation and deployment approval. Automatic low-risk mode [F/P2] SHALL permit only qualified low-risk repairs; higher/unknown risk remains controlled.

## 11. Failure analysis and bounded execution

### 11.1 Classification

**COR-RET-001.** Every failed validation operation SHALL receive a primary class and optional contributing classes using logs, test results, history, and execution metadata.

| Class | Definition |
|---|---|
| Environment | Infrastructure, external dependency, capacity, credentials, configuration, or network prevents valid execution |
| Transient | Evidence indicates temporary failure that may recover without code changes |
| Suspected flaky test | Inconsistent outcomes under materially comparable conditions, requiring investigation |
| Build | Compilation, dependency resolution, build configuration, or packaging failure |
| Repair | Original problem remains |
| Regression | Candidate introduces unacceptable new behavior |
| Security validation | Required security control fails, targeted issue remains, or prohibited vulnerability is introduced |
| Performance validation | Recorded performance limits are exceeded |
| Unknown | Insufficient evidence for reliable classification |

**COR-RET-002.** Analysis SHALL identify failed check/expected behavior, actual result, categories, affected components, baseline comparison, original-defect relation, candidate-introduced behavior, environment conditions, evidence, recommended action, and uncertainty. Further patch generation requires a documented evidence-based hypothesis.

**COR-RET-003.** A passing rerun alone SHALL not establish flakiness. Test history, baseline behavior, conditions, and nondeterminism evidence SHALL be examined. Mandatory tests SHALL not be silently removed, weakened, or ignored.

### 11.2 Budgets

**COR-RET-004.** Initial operation policy SHALL allow at most two additional retries after initial execution: three executions total. Retries require a retryable classification, bounded backoff with jitter where appropriate, unchanged candidate/logical operation identity, remaining time/resource allowance, and recorded results.

**COR-RET-005.** Environment recovery MAY precede retry but SHALL not reset its count. Permanent/deterministic assertion, regression, or confirmed security failures SHALL not be rerun unchanged to seek a pass. Scanner unavailability is an environment failure, not a passing security result.

**COR-RET-006.** Initial generation budget SHALL be three total attempts per incident, including the first. Budget is consumed when authorized generation begins; empty/invalid/duplicate/interrupted generation SHALL not create unlimited exceptions. Delivery retries SHALL reuse the same logical request.

**COR-RET-007.** Subsequent attempts SHALL inspect prior evidence, update diagnosis if needed, explain the changed hypothesis, avoid repeating known failed patches, preserve rejected candidates, and rerun applicable validation under approval constraints.

**COR-RET-008.** Time, generation, operation retries, AI calls/tokens/cost, compute/storage, concurrency, deployment, and recovery budgets SHALL be independently configurable within platform bounds and durable across restart/resume/reassignment. Libraries, workflow workers, and AI services SHALL not multiply retries invisibly.

**COR-RET-009.** Duplicate/reopened incidents for the same unresolved problem SHALL not silently reset budgets. Exhaustion SHALL stop generation, preserve evidence, keep safe production operation where possible, use only approved mitigation, and escalate with a report.

**COR-RET-010.** An engineer MAY authorize a new finite cycle with a revised plan and reason. History/consumption SHALL remain visible. Unlimited retries/repair cycles SHALL be impossible to configure.

## 12. Candidates and validation

**COR-CAN-001.** Coral SHALL distinguish incident baseline, current production, isolated candidate, validated candidate, approved release candidate, last known healthy production, and currently eligible recovery target. Each is environment/version-specific where applicable.

Coral SHALL retain references to the latest validated candidate and last known healthy deployed version where they exist, without promoting either automatically to an approved release or eligible recovery target. If no such version exists, the record SHALL state that explicitly.

**COR-CAN-002.** Candidate metadata SHALL contain unique IDs for tenant/project/incident/candidate; baseline/parent lineage; source revision/hash/patch digest; changed files/dependencies; artifact digest; lockfiles/inventory; build/tool versions; attempt number; diagnosis/hypothesis; risk; test/security results; approvals; policy version; timestamp; and status.

**COR-CAN-003.** Changed patches SHALL receive new candidate IDs. Generation/validation SHALL not overwrite the baseline. Rejected code/evidence SHALL follow retention policy; active recovery artifacts SHALL be protected from ordinary cleanup. Preservation does not require indefinite retention.

**COR-CAN-004.** Before release, material source/runtime/configuration drift SHALL invalidate affected evidence/approval and trigger revalidation. Approved patches SHALL not be silently rebased into a different deployed artifact.

**COR-VAL-001.** Deterministic policy SHALL select checks by language/toolchain, incident, changed components, risk, and environment: compilation/build, unit, integration, regression, SAST/security, dependency vulnerability, secret, performance, and business-logic checks as applicable.

**COR-VAL-002.** Validation SHALL run in isolation. Coral SHALL reproduce the issue or establish vulnerability applicability when feasible, compare baseline failures with introduced failures, and verify the original problem explicitly. Inability to establish adequate evidence SHALL block acceptance rather than invent success.

**COR-VAL-003.** Results SHALL identify revision/artifact, environment, execution ID/time, commands/job reference, tool/ruleset versions, dependencies/security-data freshness, logs, and conditions. States SHALL distinguish passed, failed, timed out, unavailable, inconclusive, and policy-justified not applicable.

**COR-VAL-004.** All selected mandatory checks SHALL pass. Skipped/unavailable/inconclusive results SHALL not count as passing. Targeted vulnerabilities SHALL be repaired and prohibited new security findings absent; unrelated baseline findings follow documented policy. Other successful checks SHALL not compensate for a security failure.

**COR-VAL-005.** Coral SHALL not disable assertions/tests, weaken security controls, or alter thresholds to pass a repair without an authorized policy decision. Generated tests SHALL supplement rather than exclusively establish correctness. Inadequate coverage SHALL block automatic low-risk release.

**COR-VAL-006.** Performance validation SHALL use comparable recorded environments/workloads and agreed limits. Expired security evidence SHALL be refreshed before release.

**COR-VAL-007.** Release eligibility SHALL require original-issue evidence, mandatory passes, acceptable regression/security results, current risk/approval/policy, identified tested artifact, compatible target, permitted recovery/containment, and no conflicting deployment.

**COR-VAL-008.** Deployed artifacts SHALL be the tested artifacts or have verifiable equivalent provenance under the configured pipeline. Test workers SHALL not receive unrestricted production credentials or unprotected production data.

## 13. Deployment and recovery

**COR-DEP-001.** Only supported, explicitly authorized integrations SHALL execute deployment. Branch protections, required checks, environment controls, approval, and maintenance policies SHALL be respected.

**COR-DEP-002.** Preflight SHALL validate readiness, actual target state, approval, drift, recovery availability, and conflicts. MVP SHALL allow at most one Coral deployment per project environment at a time.

**COR-DEP-003.** Gradual rollout SHALL be supported where the integration provides it. Post-deployment observation SHALL evaluate configured health, error rate, latency/resources, and the original incident signal before resolution.

**COR-DEP-004.** Failed verification SHALL stop rollout/traffic expansion and evaluate recovery. Duplicate/delayed events SHALL not duplicate external deployment effects.

**COR-DEP-005.** Emergency pause SHALL immediately prevent new actions and safely coordinate already active work. It SHALL not abandon partial changes without state tracking.

**COR-REC-001.** Recovery triggers SHALL include failed health/live checks, excessive errors/latency/resources, new blocking security issues, instability, and partial rollout failure. Observation windows and minimum evidence SHALL be specified to reduce noise-driven recovery.

**COR-REC-002.** Recovery SHALL stop expansion, reconcile actual state, assess targets, validate compatibility/authorization/security, perform a permitted action, verify health, record evidence, notify engineers, and update/reopen the original incident.

**COR-REC-003.** Automatic rollback SHALL require integration support, retained target, tested mechanism, configured checks, verified data/configuration compatibility, security eligibility, and explicit preauthorization. Previous healthy status alone SHALL not qualify a target.

**COR-REC-004.** Coral SHALL not automatically restore a version known to contain an active vulnerability without an effective validated mitigation under approved policy. No safe target SHALL lead to stopped rollout, preservation of healthy instances where possible, only preauthorized containment, and urgent escalation.

**COR-REC-005.** Recovery MAY restore an artifact, route to healthy instances, disable an affected feature, or use another explicitly predefined mitigation. Arbitrary new production changes SHALL require the ordinary approval process.

**COR-REC-006.** Application rollback SHALL not be assumed to reverse schema migrations, payments, messages, or external side effects. Automatic destructive database migrations are excluded from MVP. Irreversible changes require engineer-approved recovery planning.

**COR-REC-007.** A timed-out deployment/recovery with uncertain outcome SHALL be marked unknown and reconciled before retry. It SHALL not be assumed failed.

**COR-REC-008.** Recovery SHALL be bounded. Failed/exhausted recovery SHALL escalate urgently and suspend further automatic changes to that environment. Unverified/unhealthy recovery SHALL not be reported as success, and successful rollback SHALL not automatically resolve the underlying defect.

## 14. Workflows, states, and business rules

### 14.1 Controlled healing flow

1. Observe runtime events or synchronize advisories.
2. Correlate evidence with project/environment/version and open/update incident.
3. Diagnose and propose a scoped repair with risk and validation/recovery plans.
4. Obtain plan approval when required before implementing the repair.
5. Consume generation budget and create an isolated candidate.
6. Build, test, and validate under policy.
7. Classify failures; retry only retryable operations or propose an authorized evidence-based revision within remaining budget.
8. Obtain final artifact/environment approval where required.
9. Revalidate state/policy and deploy through the authorized pipeline.
10. Observe live results; resolve only on verified success.
11. On failure, stop rollout and perform eligible recovery/containment or escalate.
12. Retain the full incident, candidate, approval, execution, and recovery history.

### 14.2 CVE scenario

When a new/modified OSV or NVD record is synchronized, Coral uses the reverse dependency index to identify relevant SBOM components, then matches direct/transitive resolved versions and deployed inventories without requiring a customer commit. It opens or updates a finding with source provenance, severity, affectedness, contextual remediation priority, freshness, available fix, and uncertainty. When enabled, KEV/EPSS enrich the assessment. Coral proposes and separately risk-assesses the dependency/code change. Medium/high-risk implementation awaits plan approval. Tests/security checks run on the isolated candidate; final release approval binds the tested artifact. Deployment verification confirms both health and remediation of the deployed vulnerable dependency. Failure triggers eligible recovery or escalation. An undeployed-branch-only match is explicitly distinguished from production exposure. A missing safe fix remains an open actionable finding; unavailable intelligence is not proof of resolution.

### 14.3 Failure decision rules

| Evidence | Permitted next action |
|---|---|
| Retryable transient failure | Retry unchanged operation within budget |
| Recoverable environment failure | Recover dependency/environment, then bounded retry |
| Suspected flaky test | Investigate nondeterminism; retain mandatory gates |
| Deterministic patch build failure | Reject candidate and assess corrected plan |
| Original issue persists | Reassess cause before another authorized candidate |
| Regression | Reject candidate; analyze introduced behavior |
| Security failure | Reject candidate; security-focused reanalysis |
| Performance failure | Compare baseline and revise/reject under policy |
| Unknown failure | Block acceptance; gather evidence or seek review |
| Generation budget exhausted | Stop automatic generation and escalate |
| Production failure | Stop rollout and evaluate authorized recovery |
| Unsafe/missing recovery target | Preauthorized containment if available; escalate |
| Unknown external outcome | Reconcile before another external action |

### 14.4 State model

**COR-STA-001.** Coral SHALL maintain separate but correlated state machines; UI stage labels SHALL not collapse approval, validation, deployment, and incident resolution into one success flag.

| Entity | Allowed states |
|---|---|
| Incident | Open, investigating, remediation in progress, monitoring recovery, resolved, escalated, dismissed, accepted risk, reopened |
| Candidate | Proposed, awaiting plan approval, generating, validating, rejected, validated, awaiting release approval, approved, superseded, blocked, failed, cancelled, expired |
| Deployment | Scheduled, deploying, verifying, succeeded, failed, outcome unknown, blocked, cancelled, expired |
| Recovery | Evaluating, awaiting authorization, executing, verifying, succeeded, failed, blocked, cancelled |

**COR-STA-002.** Valid transitions SHALL require authorized actors and evidence, record actor/time/reason, and use concurrency controls. For example, generating requires an approved plan where applicable; approved requires completed mandatory validation and release approval; incident resolved requires verified live acceptance.

**COR-STA-003.** Restarts SHALL preserve states, budgets, approvals, and logical operation IDs. Rejected, dismissed, accepted-risk, expired, cancelled, and reopened outcomes SHALL retain reasons/history.

**COR-STA-004.** Historical stage names SHALL map as follows: DETECTED→incident open; ANALYZING→investigating; REPAIR_GENERATION→candidate generating; VALIDATING→candidate validating; VALIDATION_FAILED→candidate rejected/failed with evidence; REPAIR_RETRY→a recorded retry/new authorized attempt; CANDIDATE_ACCEPTED→validated, not release-approved; AWAITING_APPROVAL→the specific plan/release gate; DEPLOYING/LIVE_VERIFICATION→deployment deploying/verifying; RESOLVED→incident resolved; ROLLING_BACK→recovery executing; ESCALATED→incident escalated.

### 14.5 Business rules

The enforceable business rules are COR-APR-001–008 (risk/mode/approval), COR-RET-004–010 (bounded execution), COR-VAL-004–008 (evidence and release), COR-REC-003–008 (recovery authorization), COR-SUB-002–007 (entitlements without unsafe interruption), and COR-IAM-004–008 (authority). No UI, AI role, subscription tier, administrator option, or integration may bypass them.

## 15. Architecture and technology constraints

### 15.1 Component responsibilities

**COR-ARC-001.** Coral SHALL use modular boundaries for the customer-facing backend, durable workflow workers, AI engineering service, language adapters, isolated execution workers, and privileged deployment integrations. These are responsibility/trust boundaries, not a requirement to deploy every module as a separate microservice.

**COR-ARC-002.** The Java/Spring backend SHALL own domain APIs, customer/project management, tenant authorization, policy/configuration, approval records, subscription integration, and reporting. Python SHALL host specialized AI engineering capabilities. Internal communication SHALL be authenticated and encrypted with versioned structured schemas.

**COR-ARC-003.** Customer source/build/test execution SHALL be outside the core and AI service. Privileged deployment credentials SHALL be outside untrusted execution workers. AI tools SHALL not provide unrestricted production access.

**COR-ARC-004.** Resource-intensive analysis, inference, build, and validation SHALL run asynchronously and independently of customer-facing operations. Worker groups SHALL support independent scaling, concurrency limits, bounded queues, and fault isolation where justified.

**COR-ARC-005.** New capabilities SHALL use defined extension points and versioned contracts without unnecessary changes to unrelated modules. Component responsibility, compatibility, error, timeout, retry, and recovery contracts SHALL be documented and testable.

**COR-ARC-006.** Coral SHALL prefer a modular initial architecture and SHALL not introduce microservices, Kafka, or other infrastructure without demonstrated isolation, scaling, event-streaming, security, or operational need. Existing suitable components SHALL be reused rather than replaced solely to match a proposed list.

**COR-ARC-007.** Technology versions SHALL be pinned, maintained, compatibility-tested, and upgradeable. Core implementation language SHALL not be confused with the languages of customer software. Version changes SHALL use documented compatibility and migration procedures.

### 15.2 Technology decision register

This table preserves the established baseline, earlier research proposals, and explicit S7 additions. All named technologies originate in the supplied requirements; no unrequested tool is selected. “Required capability” does not mean every overlapping product is mandatory. Exact versions and unresolved tooling decisions must be approved before implementation, not guessed from this document.

| Area | Consolidated baseline | Original proposal and disposition |
|---|---|---|
| Frontend | React/TypeScript recommended; preserve a suitable existing implementation | From S4; not a mandate to replace an existing UI |
| Core backend | Java supported LTS, Spring Boot, Spring Security | S3 Java 21+/Boot 3.x retained as original reference; S4 maintained-compatible-release policy governs exact backend version. Initial customer adapter remains Java 21/Spring Boot |
| Relational persistence | PostgreSQL | Retained primary transactional store |
| Migrations | Flyway recommended | Retained; version-controlled safe migrations mandatory |
| Object storage | S3-compatible storage | Retained artifact/source/report capability |
| Cache/rate limits | Redis when needed by selected design | S3 “required” refined by S4 to conditional; never authoritative approval/budget storage alone |
| AI service | Supported Python, Pydantic | Python 3.12+ original starting proposal; exact supported compatible release remains a pinning decision |
| AI graphs | LangGraph | Retained for bounded stateful reasoning and structured handoffs |
| Durable workflows | Temporal, Java SDK for business workflow workers | Retained; Python work through activities/authenticated service calls |
| Model access | Approved cloud models through internal provider interface | Retained; LiteLLM optional if routing need justifies it |
| Code understanding | Language tools and Tree-sitter where useful | Parsing capability retained; grammar parsing is not universal semantic analysis |
| Static security | Semgrep selected rules initially; CodeQL as justified/licensed | Both proposals retained; advanced tool use conditional |
| Code quality | Existing native checks; SonarQube where justified | Retained as optional, not an additional mandatory server |
| Java dependency analysis | Existing selected scanner; OWASP Dependency-Check if needed | Retained conditional integration |
| Inventory/scanning | Syft, Grype, supported ecosystem manifests/advisory integrations | Retained initial candidate tools with coverage validation |
| Vulnerability SBOM format | CycloneDX; Java 21/Maven discovery first | Explicit S7 requirement; exact schema/generator versions selected and validated before release |
| Vulnerability intelligence | OSV and NVD for MVP; independent connectors for later GitHub Advisory Database, CISA KEV, FIRST EPSS | Explicit S7 staged requirements; reuse PostgreSQL, workflows, indexes, and object storage |
| Secrets scanning | Gitleaks | Retained candidate tool |
| Packaging | Docker/OCI-compatible images | Retained; container packaging alone is insufficient hostile-code isolation |
| Execution isolation | Evaluated gVisor-backed environment or appropriate microVM isolation such as Firecracker | Both researched options retained; not simultaneously mandatory |
| Scheduling | Kubernetes when operational/isolation/scaling requirements justify it | S3 mandatory wording refined by S4; no redesign prescribed here |
| Packaging infrastructure | Helm with Kubernetes; Terraform or equivalent existing IaC | Retained conditional tooling and reproducibility obligation |
| Local development | Docker Compose | Retained |
| CI/CD | GitHub Actions proposed; equivalent suitable existing pipelines permitted | Retained |
| Instrumentation | OpenTelemetry | Retained common instrumentation interface |
| Telemetry backends | Prometheus, Grafana, Loki, Tempo, Alertmanager or equivalent existing/managed backends | Metrics, dashboards, logs, traces, alerts mandatory capabilities; five self-operated services not mandatory |
| Event streaming | No Kafka initially absent demonstrated need | Retained |

**COR-ARC-008.** Analysis-tool selection SHALL consider declared language/framework coverage, accuracy, resource cost, operating effort, licensing, private-repository/SaaS rights, and redistribution restrictions. No commercial permission is inferred from a tool name.

**COR-ARC-009.** Findings SHALL normalize classification, severity, location, provenance, tool/ruleset version, and diagnostic information; overlapping results SHALL be correlated. AI SHALL not silently suppress deterministic blocking findings.

### 15.3 Durable orchestration

**COR-WF-001.** Temporal SHALL own business-workflow coordination, approval waiting, timeouts, budgets, and deployment/recovery sequencing. The backend SHALL own authenticated approvals/policy. LangGraph SHALL own bounded reasoning subgraphs, not a competing authoritative release lifecycle.

**COR-WF-002.** Model calls, network operations, and external execution SHALL be performed as activities or equivalent side-effect boundaries outside deterministic workflow replay logic. Retries/timeouts SHALL be explicit and consistent with COR-RET limits.

**COR-WF-003.** External mutation adapters SHALL use stable logical operation identifiers, deduplication, and actual-state reconciliation. Temporal durability SHALL not be treated as proof that an external side effect executes exactly once.

**COR-WF-004.** Production AI checkpoints SHALL be durable, tenant-scoped, and subject to retention. Memory-only checkpointing SHALL be confined to development. Restart/resume SHALL not silently repeat completed chargeable or privileged work.

**COR-WF-005.** Workflow history SHALL reference controlled artifacts rather than embed large source archives, sensitive raw logs, or credentials. Domain updates and workflow notifications SHALL have durable delivery/reconciliation to prevent silent divergence.

## 16. Language-independent core and adapters

**COR-ADP-001.** The core SHALL coordinate customers/projects, monitoring, incidents/common classification, AI requests, healing, approvals/policies, candidates, validation, deployment/recovery, reports/audit, and adapter discovery/lifecycle through language-independent contracts. Customer-language/compiler/build/test specifics SHALL not be scattered through core logic.

**COR-ADP-002.** Each adapter SHALL declare identifier/version, contract versions, supported languages/frameworks/runtime versions, build systems, test tools, analysis/repair capabilities, platform requirements, and limitations. Registration/discovery SHALL allow the core to check compatibility and health before scheduling work.

**COR-ADP-003.** Adapter operations SHALL cover compatibility detection, source parsing/structure, bug/vulnerability analysis, diagnosis context, patch generation/application support, compilation/build where relevant, unit/integration/regression tests, static/security/quality checks, dependency/framework compatibility, patch validation, standardized results/errors, health, and status.

**COR-ADP-004.** Patch-generation responsibility SHALL be divided explicitly: the central repair role supplies reasoning under policy; the language adapter provides language-specific context, constraints, patch handling, and validation and MAY call the authorized AI service through the controlled workflow. Adapters SHALL not bypass central approval or instantiate an unrestricted independent repair loop.

**COR-ADP-005.** Adapter responses SHALL carry incident/operation/candidate references, adapter/version, language/framework, finding classification/severity, root-cause evidence where available, proposed patch/metadata where applicable, build/test/security results, execution status, diagnostics, and unsupported/inconclusive indicators. Operation-specific fields SHALL not be fabricated when inapplicable.

**COR-ADP-006.** The Java 21/Spring Boot adapter SHALL be the first reference implementation, with Java/Maven dependency discovery prioritized for the vulnerability MVP. Its supported Maven/test/framework/plugin versions SHALL be declared and verified; exact combinations remain DEC-01. Java/Boot shall not be presumed to include every Maven/Gradle/test/plugin configuration. Gradle discovery and additional ecosystems remain staged extensions.

**COR-ADP-007.** The contract SHALL support adapters using native tools appropriate to each language rather than forcing one build/testing mechanism on all languages. Contract evolution SHALL have explicit versioning, backward-compatibility/deprecation rules, compatibility tests, and safe rejection of incompatible versions.

**COR-ADP-008.** Adapter jobs SHALL enforce restricted execution, resource/network/time limits, audit version/results, and contain failure so other tenants/adapters/core operations continue appropriately. Untrusted code SHALL never execute in the core.

**COR-ADP-009 [F/P2].** Python, JavaScript, TypeScript, C#, Go, PHP, C/C++, and other adapters SHALL be introduced incrementally according to demand and feasibility. Adding an adapter through the established contract SHALL not require core redesign. MVP SHALL demonstrate the extension contract with a compatibility/conformance fixture; it need not deliver a complete second language repair engine.

**COR-ADP-010.** Adapter discovery, version selection, upgrade, health, disablement, and retirement SHALL be governed by authorization and compatibility controls; an adapter SHALL not acquire tenant source access merely by registering itself.

## 17. AI roles and model management

### 17.1 Roles and activation

**COR-AI-001.** Five logical roles SHALL be supported within the controlled AI service; separate deployments/models are not required.

| Role | Responsibilities | Activation |
|---|---|---|
| Diagnosis | Logs/metrics/traces/evidence analysis; repository context retrieval; affected files/methods; symptoms versus causes; structured diagnosis, confidence and evidence | Meaningful incident needs contextual investigation |
| Repair | Intended behavior, scoped strategy, code patch/explanation, preservation of functionality, proposed regression tests, versioned candidate | Sufficient diagnosis and required plan authorization exist |
| Test analysis | Failed assertions, baseline comparison, original/new defects, builds, regression, environment/flakiness, corrective recommendation and report | Failure or inconclusive evidence needs interpretation |
| Security analysis | Vulnerability/source-path investigation, impact, secure strategies, patch implications, new weaknesses, security regression analysis | Security incident/sensitive change/check failure |
| Recovery and release analysis | Prior failures, retry/revise/reject/escalate recommendations, release-readiness evidence, failed live verification, safe recovery recommendations | Release/recovery assessment or repeated failures |

**COR-AI-002.** The orchestrator SHALL route only necessary tasks, preserve incident context, order bounded handoffs, validate inputs/outputs, manage tool permissions, apply execution/token budgets, handle agent failure, and record outputs with evidence and uncertainty.

**COR-AI-003.** Roles SHALL use versioned structured schemas and tenant/task-scoped context. A claim, confidence score, or generated recommendation SHALL not be treated as a verified fact or permission.

**COR-AI-004.** Continuous collection, thresholds, compilation, test/scanner execution, version management, identity, authorization, policy, deployment, and rollback SHALL remain deterministic control operations. AI may interpret results, not override execution gates.

**COR-AI-005.** All agent tools SHALL be allowlisted with scoped inputs/permissions and bounded use. Agents SHALL not grant privileges, change budgets, alter approval records, bypass validation, or gain unrestricted customer-environment access.

**COR-AI-006.** Repository/advisory/log content SHALL be treated as untrusted input, including embedded instructions. Prompt content SHALL not override system policy. Source retrieval SHALL be repository-aware and bounded.

**COR-AI-007.** The audit SHALL retain concise decision explanations, evidence, model/configuration provenance, and outcomes. It SHALL not rely on private model reasoning being available.

**COR-MOD-001.** The model interface SHALL support provider replacement and configured routing by task complexity without core redesign. MVP MAY use one approved cloud provider; multiple live providers are not mandatory.

**COR-MOD-002.** Provider/model selection, fallback, and region SHALL comply with tenant-approved data-processing restrictions. No automatic fallback SHALL send source to an unauthorized processor.

**COR-MOD-003.** Every inference SHALL have bounded time/token/cost, output-schema validation, failure handling, and measured model identity, configuration, usage, latency, and tenant cost. AI outages SHALL suspend dependent work safely while monitoring and incident records remain available.

**COR-MOD-004.** Fine-tuning SHALL not be required in MVP. Repository search, symbols, dependency context, and structured instructions SHALL precede optional custom training or vector infrastructure; a vector database is not mandatory.

**COR-MOD-005.** Model/prompt changes SHALL undergo evaluation before rollout, including diagnosis quality, repair validity, regressions, unsupported claims, injection resistance, schema validity, tool-policy compliance, latency, and cost. Evaluation thresholds/corpus remain DEC-11.

## 18. Security, isolation, and data governance

**COR-SEC-001.** Tenant identity SHALL be derived from authenticated membership/authorization, never trusted from client-supplied tenant IDs alone. Authorization SHALL cover APIs, jobs, artifacts, reports, checkpoints, caches, queues, and integration credentials.

**COR-SEC-002.** Shared data storage SHALL enforce application tenant controls. PostgreSQL row-level security SHOULD add defense for shared tables; application roles SHALL not have unrestricted bypass privileges, and pooled connection context SHALL be reset/isolated. Exact database policy design remains an implementation decision, not proof of current isolation.

**COR-SEC-003.** Internal/external service communication SHALL use authenticated encryption; data at rest SHALL be encrypted. Credentials SHALL use centralized secure secret storage, minimum scope, rotation/revocation, and short-lived access where supported.

**COR-SEC-004.** APIs SHALL validate inputs, enforce rate limits/resource authorization, and maintain secure sessions. Webhooks SHALL verify origin/authentication and resist replay. Support/admin access SHALL be restricted, attributable, and audited.

**COR-SEC-005.** Audit records SHALL be protected from alteration by ordinary users and repair workers. AI output and generated code SHALL be treated as untrusted and pass normal gates.

**COR-SEC-006.** Secrets/personal data SHALL support telemetry/log redaction. Tenant source/credentials SHALL not be exposed to other tenants or unauthorized models. Security-relevant access/operations SHALL be logged without recording secrets.

**COR-EXE-001.** Source, package hooks, build scripts, tests, and generated patches SHALL execute in ephemeral environments appropriate for potentially malicious workloads, outside trusted application/AI processes.

**COR-EXE-002.** Isolation SHALL enforce CPU, memory, disk, process, and wall-time limits; deny host mounts/runtime sockets/privileged execution/cloud-metadata access; and restrict egress by default. No production deployment credentials SHALL be placed in a test/build worker.

**COR-EXE-003.** A validated gVisor-backed worker or suitable microVM/dedicated isolation alternative SHALL satisfy the execution threat model. Docker packaging alone SHALL not be accepted as the complete isolation boundary. Kubernetes is not itself proof of tenant isolation.

**COR-EXE-004.** Private dependency access SHALL use restricted read-only short-lived credentials or controlled proxies as appropriate. Shared caches SHALL be tenant-separated or integrity-verified against disclosure/tampering.

**COR-EXE-005.** Cleanup SHALL cover success, failure, timeout, cancellation, and worker interruption. Sufficient permitted artifacts/evidence SHALL be retained before temporary workspace destruction. Escape, forbidden network access, resource exhaustion, and cross-tenant tests SHALL validate isolation.

**COR-GOV-001.** Customers SHALL be informed of external source/telemetry/model processors, purposes, regions where relevant, retention, deletion, and backup behavior. Specific regional/compliance commitments remain DEC-05.

**COR-GOV-002.** Retention SHALL cover source/candidates, test logs, artifacts, reports, audit, model context/checkpoints, and backups. Deletion/export SHALL respect ownership, access, documented retention, and active recovery dependencies.

**COR-GOV-003 [F/P2].** Private connectors/workers SHALL support authenticated encrypted revocable preferably outbound connections and scoped jobs identifying tenant/project/environment/expiry/authority. Customer UI/docs SHALL show exactly what metadata/code/log/AI content leaves the environment. Cloud inference SHALL not be marketed as entirely private processing.

## 19. Integrations, interfaces, and information model

### 19.1 External interfaces

**COR-INT-001.** Integrations SHALL include Google OIDC, GitHub repositories, selected telemetry/connector, selected advisory/inventory sources, supported build/test execution, deployment/recovery platform, model provider, object storage, email, and subscription/billing service. Each SHALL declare purpose, authentication/scope, version, timeout/retry rules, error mapping, rate limits, health, and revocation behavior.

Authentication SHALL use OpenID Connect and provider-supported OAuth 2.0 authorization flows where applicable. Authentication and delegated resource authorization SHALL remain distinct responsibilities.

**COR-INT-002.** User APIs SHALL enforce schema validation, access control, pagination/filtering where relevant, useful error messages, and asynchronous operation status for long-running work. No complete wire API specification is implied; endpoint/schema detail belongs in the implementation interface specification.

**COR-INT-003.** Internal APIs and adapter messages SHALL use versioned structured request/response contracts with tenant/project/incident/candidate/environment/operation correlation as appropriate. Unsupported versions SHALL fail explicitly, not be silently misinterpreted.

**COR-INT-004.** Build/test/scanner interfaces SHALL return normalized outcomes and artifact/evidence references. Deployment interfaces SHALL support preflight, execution status, final verification, recovery capabilities, and unknown-outcome reconciliation within declared provider support.

**COR-INT-005.** Events SHALL have authentication, unique identity, timestamps, correlation, durable processing, replay/duplicate handling, bounded retry, and observable failure. Credentials and network access SHALL be limited to the enabled feature.

**COR-INT-006.** Source/monitor/deployment disconnection SHALL revoke relevant access and block affected operations without harming unrelated connected projects. Integration health/permission drift SHALL appear in readiness and notifications.

### 19.2 Information records

**COR-DAT-001.** Coral SHALL maintain the following records with stable identifiers, tenant ownership, timestamps, lifecycle status, and access rules as applicable.

| Record | Required purpose/content |
|---|---|
| User, session, membership, invitation | Identity, role/project access, owner transfer, session validity |
| Workspace | Customer boundary, policy, subscription, members |
| Project, service, environment | Source/service scope, runtime targets, version mappings, policies |
| Integration/connector | Provider identity, scope, credential reference, readiness/health |
| Subscription/entitlement/usage | Plan/interval/status/limits, provider reference, attributed consumption |
| Inventory | Resolved dependencies, SBOM/artifact/commit/environment relationship |
| Vulnerability intelligence/source checkpoint | Global normalized advisories/aliases/ranges, source records/provenance, available CVSS/EPSS/KEV, publication/modification/success/freshness checkpoints |
| Versioned SBOM/project package index | CycloneDX references, declared/resolved/artifact coverage, component relationships, tenant-scoped reverse-index links and reconciliation state |
| Incident/finding | Classification/severity, evidence, affected scope, diagnosis, outcome |
| Repair plan/attempt/candidate | Hypothesis, scope, immutable lineage/digests, risk, budgets, status |
| Approval | Actor/authority, decision, plan/artifact/environment/policy binding, expiry |
| Test/scanner run | Tool/version/rules/configuration, outcomes, logs/artifacts, timestamps |
| Deployment/recovery | Logical operation identity, actual target, rollout, checks, outcome/unknown state |
| Audit event | Attributable action/change, reason, evidence and policy reference |
| Notification | Recipient/channel/status/retry/escalation |
| Adapter registry | Version, compatibility, capabilities, health/lifecycle |
| AI invocation/checkpoint | Task/model/configuration, authorized context, outputs/evidence, budget/usage |

**COR-DAT-002.** Historical evidence SHALL preserve the relevant policy/configuration/tool/adapter/model versions so later changes do not rewrite prior decision context. Sensitive payloads SHALL use controlled references and retention rather than unrestricted copying.

## 20. Reliability, scalability, maintainability, and operations

**COR-QLT-001.** Components SHALL have documented responsibilities, interfaces, compatibility/versioning, and tests so they can be independently understood, maintained, and extended. Feature additions SHALL avoid unrelated modifications and use existing extension points where appropriate.

**COR-QLT-002.** Long-running work SHALL be asynchronous. API, inference, analysis, and execution workers SHALL be independently scalable where required, with quotas, fair resource controls, bounded concurrency, and protection from noisy tenants.

**COR-QLT-003.** Critical components SHALL provide failure handling, bounded retries/timeouts, health checks, restoration, and recovery. An adapter/worker/provider failure SHALL not unnecessarily fail the entire platform. Unknown authorization, required stale evidence, or uncertain deployment state SHALL block new deployment actions.

**COR-QLT-004.** Database migrations SHALL be version-controlled, reviewed, and safely applied. Shared-contract changes SHALL have compatibility/deprecation policy and tests; deployment changes SHALL preserve working functionality during incremental rollout.

**COR-QLT-005.** CI/CD and automated tests SHALL verify every new integration's success, authorization, schema/version, duplicate/retry, failure, and recovery behavior. Model evaluations, contract tests, tenant tests, and execution-isolation tests SHALL supplement ordinary unit/integration tests.

**COR-QLT-006.** Before implementation changes, engineers SHALL inspect the actual repository, identify satisfied/partial/missing requirements, evaluate gaps, propose the smallest safe changes, reuse suitable components, and avoid rewrites solely to introduce tools. This SRS task performs no such implementation assessment.

**COR-OPS-001.** Environments SHALL use reproducible builds/OCI images, environment-specific configuration, health checks, controlled rolling updates, infrastructure-as-code, backups, and tested restoration. Local Compose and existing CI are supported baseline choices.

**COR-OPS-002.** Critical-service design SHALL minimize single failure points under agreed availability targets; managed services SHOULD be preferred when they reduce operating burden. Horizontal scaling SHALL be used where workload evidence justifies it.

**COR-OPS-003.** OpenTelemetry SHALL correlate tenant-safe incident, candidate, workflow, test, deployment, and recovery identifiers. Metrics/log/trace/alert backends SHALL track latency, throughput, queues, worker utilization, error rates, approval waits, success/recovery, AI cost, and quota usage.

**COR-OPS-004.** Coral SHALL minimize unnecessary model calls, processing, network transfers, and resource use; caching SHALL preserve tenant isolation and correctness. Cost/performance claims SHALL be measured rather than presumed.

**COR-OPS-005.** Configuration, deployment, trust boundaries, operational dependencies, compatibility, incident response, and recovery procedures SHALL be documented. Service degradation SHALL preserve useful monitoring/records and explain unavailable capabilities.

### 20.1 Proposed measurable targets

Each target is retained from S1/S4 and requires an agreed representative load, measurement boundary, supported environment, and exclusions. These are not approved service-level promises. Release evidence SHALL report measured results against the agreed profile rather than claim satisfaction from design alone.

| ID | Proposed target | Measurement clarification |
|---|---|---|
| COR-PERF-001 | Control-plane availability 99.9% monthly | Define monitored endpoints, maintenance/external dependency treatment before commitment |
| COR-PERF-002 | Routine pages p95 ≤2 seconds | Define page set, client/network conditions, dataset and concurrency |
| COR-PERF-003 | Runtime event processing p95 ≤60 seconds after receipt | Source-to-Coral delivery delay separately recorded |
| COR-PERF-004 | Dashboard update ≤10 seconds after processing | Measure visible update while connected; stale/disconnected state explicit |
| COR-PERF-005 | Source-specific targets: OSV hourly; NVD hourly incremental; KEV hourly when enabled; GitHub Advisory Database periodic/event-driven when enabled; EPSS daily when enabled | S7 supersedes former general 15-minute target; source publication, availability, rate limits and stale status explicit. COR-VIN-008/013 |
| COR-PERF-006 | Vulnerability matching p95 ≤5 minutes after ingestion | Supported inventories and project size fixed in test profile |
| COR-PERF-007 | Approval notification queued ≤60 seconds | Queue time distinct from provider delivery |
| COR-PERF-008 | Connector added CPU below 2% target | Representative baseline/load and memory/network budgets need agreement |
| COR-PERF-009 | Metadata recovery point ≤15 minutes | Backup/restore validation; active action reconciliation still required |
| COR-PERF-010 | Core platform restore ≤4 hours | Tested recovery scenario and external dependencies declared |
| COR-PERF-011 | Supported monitoring onboarding ≤10 minutes | User has repository/integration rights; external administrator wait excluded |

**COR-QLT-007.** Capacity tests SHALL identify tenant/project counts, inventory sizes, telemetry throughput, concurrent repairs, artifact sizes, queue delay, and resource/cost profile. Targets remain DEC-06 until this workload is agreed.

## 21. UI/UX and visual design

### 21.1 Scope and identity

**COR-UX-001.** Presentation SHALL communicate intelligence through hierarchy, reliability through consistency, innovation through modern restrained design, precision through accurate organized data, autonomy through visible activities/states, and trust through accessible readable feedback. The direction is premium minimalism, intelligent technology, and engineering precision.

**COR-UX-002.** Usability/clarity SHALL take precedence over decoration. Excessive gradients, visual effects, generic decorative AI dashboards, unnecessary animation, and charts without operational value SHALL be avoided. The brand statement is “Coral — Intelligence that heals software.”

**COR-UX-003.** UI design SHALL not change backend/AI/monitoring/repair/deployment/API semantics or hide technical evidence needed for decisions. “Autonomous” marketing SHALL remain qualified by the risk and approval policy.

### 21.2 Color tokens

**COR-UX-004.** All colors SHALL use centralized tokens. The following supplied palette SHALL be preserved as the initial brand baseline; accessible foreground/background pairings and any necessary variants require documented design review, not silent palette replacement.

| Token | Hex | Role |
|---|---|---|
| Ocean Midnight | #0B1420 | Main application background |
| Deep Ocean | #142B3B | Secondary background |
| Surface | #111E2C | Cards/panels |
| Elevated Surface | #182838 | Elevated cards/dialogs |
| Border | #263849 | Borders/separators |
| Intelligent Teal | #13B8A6 | Dominant interactive brand accent |
| Teal Hover | #0FA392 | Hover/active brand states |
| Healing Aqua | #65D8C8 | AI activity/secondary emphasis |
| Living Coral | #FF786B | Selective secondary brand accent |
| Primary Text | #F4F8FA | Main text |
| Secondary Text | #A7B6C5 | Supporting text |
| Muted Text | #748699 | Metadata, subject to contrast validation |
| Pure White | #FFFFFF | Light surfaces/contrast where appropriate |

**COR-UX-005.** Approximate visual guidance SHALL be 60% dark foundations, 25% teal/associated surfaces, 10% secondary/supporting surfaces, and 5% Living Coral. This is not a page-level pixel quota. Teal SHALL dominate interactive emphasis; coral SHALL not compete equally.

**COR-UX-006.** Teal SHALL identify primary actions, active navigation, selected controls, important interactions, healing activity, and suitable focus states. Aqua SHALL support AI activity, secondary highlights, emphasis, and selected chart series. Living Coral SHALL be limited to brand, promotional, secondary/decorative marketing highlights and SHALL not default to critical-error meaning.

**COR-UX-007.** Semantic state tokens SHALL remain separate from brand roles, be used consistently, and always be accompanied by text/icons or another non-color cue.

| State | Hex |
|---|---|
| Success / healthy | #22C55E |
| Information | #3B82F6 |
| Healing | #13B8A6 |
| Investigating | #A78BFA |
| Warning | #F59E0B |
| Critical / failed | #EF4444 |
| Neutral / inactive | #94A3B8 |

Completed healthy outcomes SHALL use the success semantic treatment; teal may remain a brand accent around the repair workflow. This resolves the source's overlapping “healing/success” teal wording without deleting either role.

**COR-UX-008.** MVP SHALL be dark-first using the prescribed surfaces, readable contrast, subtle borders, consistent depth/hierarchy, and restrained shadows. It SHALL avoid flat excessive black surfaces that obscure hierarchy.

**COR-UX-009 [A/P1; light-theme delivery F/P2].** Tokens/components SHOULD support future light theming. A light theme SHALL have a deliberately defined palette rather than automatic inversion and preserve semantic meaning, typography, spacing, and behavior. Marketing may use approved light sections before a full application light theme exists.

### 21.3 Typography

**COR-UX-010.** Inter SHALL serve headings/body/general UI; JetBrains Mono SHALL serve code, stack traces, file paths, line numbers, patches, and technical values. IBM Plex Sans Arabic SHALL be the Arabic font if an Arabic interface is delivered; localization scope is DEC-09.

| Element | Supplied recommended size |
|---|---|
| Marketing hero | 56–64 px |
| Marketing section title | 36–40 px |
| Application page title | 26–30 px |
| Card title | 16–18 px |
| Body | 14–16 px |
| Supporting text | 12–13 px |
| Code/technical values | 13–14 px |

**COR-UX-011.** Type scale/weights SHALL be consistent, nondecorative, responsive, and readable with text zoom. Recommended sizes SHALL not override accessibility/reflow. Original, modified, added, removed, highlighted locations, and metadata SHALL be clearly distinguishable.

### 21.4 Application layout and components

**COR-UX-012.** Main pages SHOULD use a consistent sidebar, header, content workspace, and contextual action area. The dark sidebar SHALL show Coral identity, current destination, recognizable consistent icons, concise labels/tooltips, optional compact mode, and active/inactive/hover/disabled states. The header SHALL consistently locate global/contextual controls without excessive density.

**COR-UX-013.** Cards/containers SHALL share background, border, spacing, alignment, and typography conventions. Recommended radii are 8 px for buttons/inputs, 12 px standard cards, and 16 px large panels/dialogs. Borders SHALL not visually overpower content.

**COR-UX-014.** The centralized design system SHALL define colors, typography, spacing, borders, radii, shadows, icons, and breakpoints, plus reusable buttons, inputs, selects, cards, tables, tabs, badges, dialogs, drawers, tooltips, toasts, progress/status indicators, timelines, and charts.

**COR-UX-015.** Specialized reusable components SHALL include incident cards/timelines, healing-stage visualization, investigation panels, code diffs, patch review, validation results, plan/release approval panels, deployment status, and recovery history.

### 21.5 Dashboard and charts

**COR-UX-016.** Dashboard hierarchy SHALL prioritize application health, critical incidents/warnings, monitoring, investigation/repair, verification/approval, and historical/performance information. Operational urgency SHALL determine prominence, and pending intervention SHALL remain visible without multiple-screen exploration.

**COR-UX-017.** Metric cards SHALL have clear title, prominent value, supporting meaning, useful optional icon/trend, and consistent spacing/dimensions/type. Actual measurements SHALL differ visibly from calculated/estimated values.

**COR-UX-018.** Charts SHALL use teal primary series, aqua secondary series, and semantic colors for statuses; readable axes/labels; detailed values/tooltips accessible through relevant input methods; and loading/empty/error states. Three-dimensional effects, decorative gradients, excessive charts, and meaningless zero-value visualizations SHALL be avoided.

### 21.6 Healing, investigation, and review

**COR-UX-019.** The workflow visualization SHALL show detection, investigation/root cause, plan approval when required, patch generation, isolated verification, release approval when required, deployment, post-deployment verification, and recovery when applicable. Completed/current/pending/failed/intervention stages SHALL be distinct. A visually simplified timeline SHALL not omit an actual authorization gate.

**COR-UX-020.** Incident views SHALL prioritize identifier/title, severity/category, detection time, status, affected application/component/environment, technical evidence, investigation progress, and associated repair activity.

**COR-UX-021.** Investigation views SHALL show current stage/operation, findings, cause explanation, affected files/locations, timeline, and uncertainty. AI recommendations SHALL be visibly distinguished from verified findings with provenance.

**COR-UX-022.** Patch review SHALL show file names, line numbers, syntax highlighting, added/removed/modified lines, focused change context, summary, and relevant validation. Side-by-side comparison SHALL be available where suitable; mobile MAY use a unified diff. A small change SHALL not require reading the whole file.

**COR-UX-023.** Verification views SHALL separate builds, unit/integration/regression checks as applicable, security, isolated execution, and overall result. Passed SHALL differ from failed, incomplete, unavailable, timed-out, or inconclusive. “Where available” in the source UI text SHALL not excuse a missing mandatory security gate.

**COR-UX-024.** Approval views SHALL distinguish plan approval from release approval and show the relevant proposal/patch, rationale, affected files, risk/impact, results available at that stage, recovery, and actions. Plan approval may precede test results and SHALL say so. Approve/reject SHALL be visually distinct; destructive/high-impact actions SHALL require appropriate confirmation.

**COR-UX-025.** Deployment/recovery views SHALL distinguish awaiting deployment, deploying, verification, success, failure, unknown outcome, recovery in progress/completed/failed/blocked, and maintain chronological attributable history. “Deployed” SHALL not imply “verified healthy.”

### 21.7 Live updates and feedback

**COR-UX-026.** Real-time updates SHALL distinguish new from historical information, avoid full-page refresh and unexpected layout shifts, preserve navigation/reading/input context, and provide restrained meaningful change feedback. Stale/disconnected data SHALL be explicit.

**COR-UX-027.** Timelines SHALL present timestamp, event description, stage, status, and relevant details in chronological order with consistent timezone presentation and traceability from detection to outcome.

**COR-UX-028.** Buttons SHALL have consistent dimensions/type/radius/states, with primary, secondary, tertiary, destructive, icon-only, disabled, hover, active, loading, and focus variants as appropriate. Actions SHALL provide feedback and accessible names.

**COR-UX-029.** Forms SHALL show labels/purpose, current value, optional placeholder, validation, nearby actionable errors, disabled/focus states, and guidance without making placeholders the only label.

**COR-UX-030.** Toasts, inline messages, indicators, confirmations, and progress feedback MAY be used consistently. Lengthy operations SHALL explain progress without unnecessary screen blocking. Loading SHALL preserve layout; empty states SHALL explain next steps rather than show blank tables; errors SHALL distinguish input, operation, application, and unavailable-data conditions with optional expandable technical details.

### 21.8 Marketing presentation

**COR-UX-031.** Marketing SHALL share the application brand while prioritizing product understanding over operational density. The proposed sequence is navigation, hero, product demonstration, healing concept, workflow, capabilities, reliability/security, final call to action, and footer; approved messaging may refine structure without removing required product disclosures.

**COR-UX-032.** Hero SHALL provide a prominent value proposition, supporting explanation, clear action, and relevant product visualization without distracting decoration. Demonstrations SHALL follow COR-WEB-004.

**COR-UX-033.** Marketing SHALL use Ocean Midnight hero sections, an approved white/light surface for selected content, teal primary actions, restrained coral brand emphasis, and consistent fonts. “Cloud White” has no supplied token; selecting its value remains DEC-08, not an invented additional palette.

### 21.9 Responsive design and accessibility

**COR-UX-034.** Desktop-first layouts SHALL support desktop, laptop, tablet, and mobile. Navigation/cards/tables/charts/technical content SHALL adapt without page-level horizontal overflow or overlapping controls; wide diffs/tables MAY use contained horizontal scrolling or alternative layouts.

**COR-UX-035.** The accessibility target SHALL be WCAG 2.2 Level AA for complete supported user processes. Verification SHALL cover contrast, keyboard use, visible/unobscured focus, names/labels, meaningful icons, error handling, consistent navigation, applicable touch-target requirements, readable text/reflow, and non-color state cues. Exact token pairings SHALL be tested rather than presumed compliant.

**COR-UX-036.** Automated checks SHALL be supplemented by manual keyboard, focus, screen-reader, contrast, zoom/reflow, and responsive reviews. Brand preferences SHALL not waive applicable accessibility requirements. Required palette variants remain a documented design decision if any supplied pairing fails.

### 21.10 UI quality checklist

COR-UX-001–036 jointly preserve all fifteen source UI quality requirements: consistency; importance hierarchy; low complexity; feedback; responsive readability; loading/empty/error states; readable technical evidence; understandable healing; AI-versus-verified distinction; centralized components; accessibility; restrained motion; stable live updates; shared marketing/application brand; and consistent terminology/states. Acceptance is specified in CAT-26 with the source-by-source mapping in section 25.

## 22. Configuration baseline

| Configuration | Initial value | Allowed adjustment |
|---|---|---|
| Additional operation retries | 2 after initial execution | Finite administrator policy within platform cap |
| Repair-generation attempts | 3 total per incident | Finite policy; engineer-authorized additional bounded cycle |
| Automatic production deployment | Disabled | Qualified low-risk future mode only after explicit enablement/readiness |
| Plan/release approval for medium/high risk | Required | Cannot be disabled |
| Unknown-risk automatic application | Blocked | Cannot be enabled |
| Candidate isolation | Required | Cannot be disabled |
| Mandatory security validation | Required | Applicable coverage configured, gates cannot be bypassed |
| Failed candidate/evidence retention | Enabled | Duration configurable subject to active recovery/audit requirements |
| Automatic rollback | Disabled until validated and preauthorized | Per-environment supported safe recovery policy |
| Test-worker production credentials | Prohibited | Cannot be enabled |
| Unlimited retry/generation cycles | Prohibited | Cannot be enabled |
| Tenant isolation | Required | Cannot be disabled |
| Active Coral deployments | 1 per project environment in MVP | Revisit only through an approved future concurrency design |
| Other quotas, timeouts, approval expiry, retention, observation windows | Must be explicitly configured before affected feature activation | DEC-03/04/06/07 determine production values |
| OSV synchronization | Hourly | Source-specific limits, freshness policy and bounded sync executions |
| NVD synchronization | Hourly incremental | Checkpoints, provider limits and reconciliation required |
| KEV synchronization | Hourly when future connector is enabled | Not a current MVP integration claim |
| GitHub Advisory Database synchronization | Periodic or event-driven when enabled | Interval/trigger documented before activation |
| EPSS synchronization | Daily when enabled | Preserve score date and missing/stale distinction |
| Full vulnerability reconciliation | Required configurable schedule and on-demand operation | Cadence, coverage and freshness thresholds finalized under DEC-14 |

The source statement “all values configurable” is preserved as an administrative-policy intent but restricted by mandatory safety requirements. The source rollback default “enabled where supported” is superseded by the later validated/preauthorized requirement, not removed without disposition.

## 23. Acceptance and verification

### 23.1 Acceptance process

Acceptance SHALL be assessed against every applicable requirement and every enumerated clause. The following criteria group coherent scenarios without permitting untested clauses to be assumed satisfied. Test evidence SHALL identify requirement IDs, configuration, versions, data/workload, actual outcomes, and reviewer. Architecture-only requirements may use contract tests, controlled fixtures, design inspection, or fault-injection evidence. Future capabilities are excluded from MVP delivery acceptance but their required extension boundaries are not.

No test in this section is claimed to have been executed. Targets requiring unresolved decisions cannot receive unconditional acceptance until those decisions are recorded.

### 23.2 Acceptance criteria

| ID | Scenario and expected result | Verification / requirements |
|---|---|---|
| CAT-01 | Home explains actual product and approvals, has Google action/legal/support links, labels planned/mock features, and uses the requested navigation. No unsupported capability appears implemented. | Content/UI inspection; PRD, WEB, UX |
| CAT-02 | First Google login creates exactly one identity/workspace; later login returns it. Cancelled/failed/expired authentication grants no access. Sign-out/session revocation work and profile/timezone/preferences remain consistent. | Auth integration and UI tests; IAM-001–003, ACC-001 |
| CAT-03 | Cross-tenant API/artifact/report/checkpoint/cache/job access is denied. Membership/project roles are enforced. Owner/admin cannot approve without assigned authority; removed reviewers cannot authorize deployment. Support access is attributable. | Negative authorization/isolation tests and audit inspection; IAM-004–008, SEC, EXE, DAT |
| CAT-04 | Authorized project create/edit/pause/resume/search/filter/remove work. Removal is confirmed, prevents new work, handles active deployment safely, and preserves customer applications/repositories and shared connections. Final owner cannot leave without transfer. | Lifecycle/integration tests; IAM-007, PRO, INT-006 |
| CAT-05 | Supported GitHub Java project is detected; configuration is editable/resumable; permission/test/telemetry gaps are named. Monitoring activates without deployment access, while deployment stays disabled until readiness. Monorepo and deployed-version mapping are explicit. | Guided onboarding and integration tests; ONB, PRO-004, ADP, INT |
| CAT-06 | A customer can activate a monthly/annual entitlement, connect a project, and start monitoring through guided steps without installing the entire platform. Failure guidance and applicable connector install/update/verify/disconnect steps work. Usage/plan access is visible. | Usability trial and entitlement/connector tests; ONB, SUB; onboarding timing under COR-PERF-011 |
| CAT-07 | Runtime events correlate to the correct version/environment; duplicates group; thresholds/maintenance/suppression behave as configured. Lost/stale telemetry shows unknown/stale monitoring rather than healthy. Source delay is distinguishable from Coral delay. | Event replay/fault tests; PRD-003, MON, DASH, PERF |
| CAT-08 | A CVE matching a deployed direct/transitive dependency opens an evidence-backed finding; an undeployed-branch-only match is distinguished. Unknown applicability, duplicate/updated/withdrawn advisories, no-safe-fix cases, and stale feeds are correctly represented. | Inventory/advisory fixtures; VUL, VAL |
| CAT-09 | Dashboard prioritizes critical health/actions and exposes pending approvals, candidates/budgets, status/freshness, and drill-downs. Filters work, supported metrics are accurate, live updates preserve user context, and unavailable metrics are not invented. | UI/data integration inspection; DASH, MON-005, UX-016–030 |
| CAT-10 | Medium/high repair cannot be generated without plan approval or deployed without valid artifact approval. Scope/risk/artifact/environment/policy changes and removed/expired approvers invalidate relevant permission. Approve/reject/request changes are distinct. | Approval state/negative tests; APR, UX-024 |
| CAT-11 | Monitor-only never applies changes; supervised mode requires approval; qualified future low-risk mode applies only explicitly eligible tested changes. Patch-version dependency changes are not automatically low risk; urgency never bypasses policy. | Mode/risk rule tests; APR-001–008, VUL-005. Future automation execution tested at its release |
| CAT-12 | Evidence is analyzed before another candidate. Transient/environment failure receives no more than two additional retries; deterministic regression/security failure is not rerun unchanged to seek a pass. A passing rerun alone does not establish flaky status. | Fault classification/retry tests; RET-001–005, DIA, AI |
| CAT-13 | Three authorized generation attempts exhaust the initial budget, including invalid/empty attempts. Restarts, duplicate delivery, reopening, and nested library retries do not reset/multiply budgets. Further work requires a reasoned finite authorization. Identical failed patches are not silently repeated. | Budget/restart/duplicate tests; RET-006–010, WF |
| CAT-14 | Multiple candidates preserve immutable baseline and lineage. Required checks include the original defect and baseline comparison. Regression/security/build failure rejects the candidate; unavailable/skipped/timeout checks do not pass. Generated tests alone or weakened assertions do not establish eligibility. | Candidate/validation tests; CAN, VAL |
| CAT-15 | A valid candidate with all required checks/approvals deploys only its tested artifact/provenance to the approved environment. Drift, concurrent deployment, failed checks, or expired evidence blocks release. Live verification must pass before resolution. | Pipeline/approval/concurrency tests; CAN-004, VAL-006–008, DEP |
| CAT-16 | A repair causing instability stops rollout. With an eligible validated preauthorized recovery target, restoration/traffic recovery executes and is verified/audited; the original defect remains open if still present. | Controlled failed deployment/recovery test; REC-001–005, REC-008 |
| CAT-17 | An unsafe old version, incompatible data state, missing artifact, or absent authorization prevents automatic rollback. No safe target invokes only approved containment/escalation. Failed recovery stops at its limit and suspends automation. Irreversible side effects are not claimed reversed. | Recovery negative/failure tests; REC-003–008, EXE, GOV |
| CAT-18 | Workflow/worker restart resumes durable state and approval waits. Duplicate events do not duplicate deployments; timeout with ambiguous external state causes reconciliation before retry. Cross-service update loss is reconciled. | Crash/replay/fault-injection tests; WF, STA, DEP-004, REC-007, INT |
| CAT-19 | Coral or an AI/adapter/telemetry dependency fails without stopping customer request handling. Affected work degrades safely, monitoring/incident records remain where possible, and users see unavailable capabilities. Platform restore is measured against agreed recovery targets. | Outage/restore tests; PRD-006, MON, QLT, OPS, PERF |
| CAT-20 | Reports/audit link every incident to baseline/candidates, failures/retries, evidence, policy, approvals, deployment/recovery, and outcome. Metrics expose definitions/sample sizes/wait time; exports obey access/redaction. Retention cleanup preserves active recovery dependencies and documents deletion. | Data/export/retention tests; REP, DAT, CAN, GOV, NOT |
| CAT-21 | Monthly/annual activation, renewal, expiry, upgrade/downgrade and configured limits update entitlements correctly without embedding billing in repair logic. Duplicate provider/usage events are reconciled. Payment/quota interruption does not stop customer applications or abandon active safe recovery. | Billing contract/state tests after DEC-04; SUB |
| CAT-22 | Java adapter discovers compatibility and performs declared parsing/analysis/patch/build/test/security/result operations through the standard versioned contract. Core handles normalized results without language internals. Incompatible adapters are rejected explicitly. | Adapter conformance/integration tests; ADP, INT, ARC |
| CAT-23 | A second-language conformance fixture plugs into the contract without core redesign; later a real adapter must pass the same suite. Analysis/testing/inference can scale independently while tenant quotas protect API work; a failed adapter remains contained. | Extension fixture, architecture review, load/fault tests; ADP-007–010, ARC, QLT. Full second adapter is future |
| CAT-24 | Five logical roles activate only as needed, use structured evidence/uncertainty, and cannot exceed tool/budget/authority. Malicious repository/log instructions cannot grant privilege. Provider change uses the interface; unapproved fallback is blocked. Model outage and schema failures are safe. | Agent-policy/provider integration and evaluation tests; AI, MOD, SEC |
| CAT-25 | Untrusted build/package hooks/tests cannot reach host runtime/metadata, production credentials, or another tenant; CPU/memory/disk/process/time/network limits hold; cleanup covers failure/cancel/restart. | Isolation/abuse/resource tests; EXE, SEC. Test success is bounded evidence, not proof of impossible compromise |
| CAT-26 | All page templates, tokens, fonts, dark surfaces, navigation, metrics, diffs, stages, forms, feedback, loading/empty/error states, and marketing consistency meet COR-UX. Every supplied UI acceptance item is checked; responsive and WCAG 2.2 AA complete-process evaluation passes with manual and automated evidence. | Design-system inventory, visual review, responsive/accessibility testing; UX-001–036 |
| CAT-27 | Agreed load profile records p95 latency, event/dashboard/advisory times, notification queueing, connector overhead, recovery, and onboarding targets; cost/throughput/resource baselines are reported. Unsupported or unagreed targets are marked pending, not passed. | Benchmarks and usability/restore measurements; PERF-001–011, QLT-007, OPS |
| CAT-28 | Design inspection verifies language-independent core, trust boundaries, replaceable integrations, modularity, no unjustified microservices, defined responsibilities, and future private/self-hosted extension contracts. | Architecture/contract review; PRD-007, ARC, ADP, ONB-011, GOV-003 |
| CAT-29 | An incremental feature/integration change preserves existing behavior and avoids unjustified unrelated edits; migrations/contracts/versions/CI tests and operational docs are maintained. Repository assessment precedes implementation work. | Change review/regression/compatibility tests; QLT-001–006, OPS, ARC |
| CAT-30 | Supported connector can be installed/configured/updated/verified/uninstalled with documented minimal steps and secure scoped communication. Private-worker delivery, when introduced, accurately discloses egress/model processing and reuses contracts. | Connector lifecycle/documentation tests; ONB-008/011, GOV-003, INT-006; private part future |
| CAT-31 | A supported Java 21/Maven project generates a schema-valid versioned CycloneDX SBOM with project/revision/time, available required metadata and explicit coverage limitations. | Schema validation and fixture inspection; VIN-003–007; exact schema/generator recorded |
| CAT-32 | Available dependency metadata yields direct/transitive relationships and resolved versions; declared/resolved/artifact and development/build/runtime states are distinguished. Missing metadata is reported rather than guessed. | Java/Maven dependency fixtures; VIN-003–007 |
| CAT-33 | MVP retrieves OSV data and NVD enrichment through separate connectors. Additional configured sources supply their stated enrichment when delivered; absent future connectors display unavailable rather than fabricated fields. | Connector contract/fixture tests; VIN-008–013; additional-source execution future |
| CAT-34 | Matching correctly evaluates identity/ecosystem/version and affected-range boundaries, including fixed versions and nonlexical ecosystem ordering. Name-only matches and ambiguous product/package mappings cannot establish confirmed affectedness. | Positive/negative/boundary fixtures; VIN-014–017 |
| CAT-35 | A newly published advisory affecting an unchanged project creates/updates the finding after source publication and successful synchronization, without a customer source change. | Scheduled source-update integration test with recorded timestamps; VIN-002/018/019 |
| CAT-36 | Changed intelligence triggers reevaluation of relevant indexed projects and preserves unaffected project work. Range/severity/fix/enrichment changes update matching/priority as appropriate. | Reverse-index/event tests; VIN-012/017/019/021 |
| CAT-37 | Adding/removing/updating a dependency or registering a new revision refreshes versioned inventory, index, and findings; manual/new-project triggers also work. Upload trigger is tested when that future feature is delivered. | Revision/dependency trigger tests; VIN-005/019/020 |
| CAT-38 | Equivalent advisory aliases produce one scoped underlying finding without losing individual source records, while distinct components/environments/versions and conflicting evidence remain distinguishable. | Alias/deduplication/conflict fixtures; VIN-010/016/017/026 |
| CAT-39 | Confirmed affected, potential, advisory-specific unaffected, and unidentified/insufficient outcomes are represented correctly. No advisory result, stale data, or missing reachability does not become a secure-project claim. | Coverage and uncertainty tests; VIN-004/015/023/036 |
| CAT-40 | Versioned rules prioritize with CVSS, applicability and available context. KEV elevates priority and EPSS is used with score date when configured; unavailable enrichments remain unknown. Vulnerability priority never authorizes a risky repair. | Rule/explanation/approval tests; VIN-022–025, APR; enrichment portions conditional |
| CAT-41 | Customer pages expose source sync/freshness, project scan success, SBOM timestamp/coverage, scan state, unidentified components and matching limitations with correct scope/access. | UI/data tests; VIN-013/026/036, DASH, REP |
| CAT-42 | Source outage, partial pagination, rate limit and worker restart preserve trustworthy checkpoint/success state, bounded retry/circuit-breaker behavior and resume without missed/duplicate records. No failed sync marks intelligence current. | Fault/restart/checkpoint tests; VIN-009–013/035 |
| CAT-43 | Intelligence normalization/matching cannot execute downloaded commands or customer code; dependency/plugin/build/scanner execution is confined to restricted workers. Public queries contain only permitted minimal package metadata, never source/secrets. | Isolation/input-validation/egress tests; VIN-009/031/032, EXE |
| CAT-44 | A verified finding hands complete evidence and fix/context to diagnosis; uncertain matches enter investigation without pretending verified affectedness. No-fix cases retain open status and escalation/mitigation recommendations. | Remediation handoff tests; VIN-028/030, DIA |
| CAT-45 | A dependency update preserves baseline, follows plan approval before generation when required, passes isolated build/test/security/regression/compatibility gates and artifact approval before deployment, then verifies production; unsafe recovery is blocked. | End-to-end successful/failed remediation tests; VIN-029/030, APR, RET, VAL, DEP, REC |
| CAT-46 | Finding creation/change/resolution/reopening, priorities, source revisions, notifications, candidates, approval and deployment/recovery are attributable and tamper-evident. Withdrawal/non-applicability is not misreported as deployed repair. Operational metrics correlate execution IDs. | Audit/history/metrics tests; VIN-026/027/033/034/037, DAT, REP |
| CAT-47 | Tenant A cannot obtain tenant B's SBOM, reverse-index links, findings, or remediation data. Public/global intelligence may be reused without leaking tenant metadata through cache/query/report access. | Negative cross-tenant/API/job/cache tests; VIN-019/031/034, SEC |
| CAT-48 | Incremental synchronization/rematching avoids unnecessary full-project discovery, while scheduled/on-demand reconciliation detects a deliberately missed update or index inconsistency. Scans remain asynchronous with measured queue/throughput/worker health and source rate controls. | Incremental/reconciliation/load tests; VIN-018–021/035–038, OPS, PERF |

### 23.3 UI acceptance detail

CAT-26 SHALL separately record outcomes for the fourteen original design checks: (1) brand identity on every page; (2) centralized official palette; (3) dark-first consistency; (4) specified typography; (5) navigation/layout consistency; (6) dashboard importance hierarchy; (7) understandable healing stages; (8) incident/investigation clarity; (9) reviewable focused code changes; (10) distinct validation/approval/deployment/recovery states; (11) interaction feedback; (12) supported responsive layouts; (13) accessibility validation; and (14) no unintended functional/architectural change through presentation.

## 24. Contradiction resolutions and open decisions

### 24.1 Resolved wording and scope conflicts

These are consolidation dispositions derived from the supplied material, not new implementation or technology choices.

| ID | Source conflict | Consolidated disposition |
|---|---|---|
| RES-01 | Autonomous/auto-solve language versus engineer authority | Autonomy is policy-bounded. Medium/high-risk generation and production release use two approval gates; unknown risk never auto-applies. COR-APR |
| RES-02 | Source workflow shows approval only after verification | Workflow/UI now show plan approval before generation and release approval after validation; no authorization is lost. COR-UX-019/024 |
| RES-03 | Always generate another candidate after rejection versus bounded/approved repair | Further generation requires analysis, available budget, and plan authority; rejection alone does not authorize it. COR-RET, COR-APR-005 |
| RES-04 | Three iterations might mean three revisions plus initial | S4 clarification governs: three total generation attempts, including first. COR-RET-006 |
| RES-05 | Two retries might mean two total executions | Two additional executions after initial; maximum three for a retryable operation. COR-RET-004 |
| RES-06 | Retryable/flaky/environment categories overlap | Primary and contributing classes allowed; suspected flaky/unknown states retained; no pass-by-repetition. COR-RET-001–003 |
| RES-07 | LKG assumed safe; original version called verified despite defect | Baseline is preserved even if defective. Previously healthy production is reassessed before recovery; validated candidate is not deployment approval. COR-CAN, COR-REC |
| RES-08 | Automatic rollback default enabled where supported versus preauthorization | Later S4 safety refinement governs: disabled until mechanism/target are validated and action preauthorized. COR-REC-003; section 22 |
| RES-09 | Every setting configurable versus mandatory safety | Limits/durations configurable; isolation, approvals, required gates, and ban on unlimited loops cannot be disabled. Section 22 |
| RES-10 | Single linear lifecycle conflates incident/candidate/deployment/recovery | Separate correlated state machines with explicit historical-state mapping preserve each original state. COR-STA |
| RES-11 | All listed technologies mandatory versus simplicity/reuse | S4 refinement and S6 modularity govern: retain baseline roles/tools, distinguish mandatory capability from optional overlapping tools, and document exact deployment selection. Section 15 |
| RES-12 | Java-specific backend versus language-independent core | Core may be implemented in Java while its domain contracts remain independent of customer language. Java 21/Spring Boot is the initial customer adapter. COR-ARC-007, COR-ADP |
| RES-13 | Original language open decision versus latest explicit Java requirement | Java 21/Spring Boot now fixed for first adapter; exact build/test/version matrix remains open. COR-ADP-006 |
| RES-14 | Adapter patch generation versus central Repair Agent | Adapter owns language capabilities and controlled patch handling; reasoning is coordinated by authorized AI workflow, not a second unbounded engine. COR-ADP-004 |
| RES-15 | Temporal and LangGraph both described as orchestrators | Temporal owns business durability; LangGraph owns bounded AI subgraphs. Backend owns authority records. COR-WF |
| RES-16 | Durable workflow implies no duplicate side effects | Idempotency and reconciliation are adapter/application responsibilities. COR-WF-003 |
| RES-17 | Multi-language platform versus one-language MVP | Multi-language contracts required now; Java reference adapter first; other adapters future. COR-ADP |
| RES-18 | Second-language acceptance could require second production adapter in MVP | Contract extensibility demonstrated by fixture now; complete second-language capability accepted when delivered. CAT-23 |
| RES-19 | Five agents could mean five services or mandatory calls | Five logical roles retained; shared service/model and conditional activation permitted. COR-AI |
| RES-20 | Optional paid plans in S1 versus explicit subscriptions in S6 | Monthly/annual subscription lifecycle now included in commercial MVP; financial policies/provider unresolved. COR-SUB |
| RES-21 | Repository or upload versus simple continuous onboarding | Repository connection is MVP; archive option preserved as future with limitations. COR-ONB-010 |
| RES-22 | Coral Private connector versus full self-hosting | Distinct future deployment models; private execution does not imply private AI processing or full platform hosting. COR-ONB-011, COR-GOV-003 |
| RES-23 | Numerical targets versus measured capacity planning | Preserve numbers as proposed targets; workload/exclusions must be agreed and measured. COR-PERF |
| RES-24 | Teal successful repair versus semantic green healthy | Teal marks healing/brand activity; healthy/completed success uses semantic status treatment. COR-UX-006/007 |
| RES-25 | Fixed colors/sizes versus WCAG | Preserve baseline tokens/sizes but require tested accessible pairings/variants; unresolved choices listed below. COR-UX-004/011/035 |
| RES-26 | UI says security results “where available” | UI displays unavailable honestly; a missing mandatory security result still blocks release. COR-UX-023, COR-VAL-004 |
| RES-27 | “All capabilities implemented” acceptance versus future scope | MVP acceptance applies only to current features and architecture obligations; future execution acceptance occurs at future delivery. Section 3 and CAT scope |
| RES-28 | Entire generic SRS could imply code was assessed | All implementation status remains not assessed; no repository inspection or code change performed. Sections 1, 20, 26 |
| RES-29 | S7 calls five intelligence sources required but explicitly puts three in subsequent enhancements | Use S7's delivery section for staged acceptance: OSV/NVD MVP, GitHub Advisory Database/KEV/EPSS future connectors with architecture ready. DEC-13 records scope confirmation; none is silently omitted. COR-VIN-008 |
| RES-30 | Earlier generic 15-minute advisory target versus S7 source-specific hourly/daily targets | Latest source-specific targets replace the generic target in COR-PERF-005 and section 22. Matching latency after ingestion remains a separate retained target |
| RES-31 | Java build ecosystem previously open versus Java/Maven explicit MVP | Maven discovery is now selected; exact versions/plugins and the broader Spring test matrix remain DEC-01. Gradle/additional ecosystems are future discovery capabilities |
| RES-32 | Vulnerability risk Critical/High/Medium/Low/Informational could be confused with repair risk | Record remediation priority separately from CVSS severity, affectedness and change risk; missing future signals remain unavailable. COR-VIN-022–025 |
| RES-33 | S7 remediation sequence generates a patch before its only shown approval | Retain existing two gates: required plan approval precedes generation; artifact approval follows tests. S7 adds intelligence, not permission to weaken repair policy. COR-VIN-029 |
| RES-34 | Authentication of every public source; immutable audit versus retention; always-on monitoring versus finite retries | Verify remote identity and use credentials when required; tamper-evident retention-governed audit satisfies source alternatives; bound each sync job while future scheduled polls continue. COR-VIN-009/034/035 |

### 24.2 Explicit unresolved decisions

| ID | Decision / ambiguity | Impact and closure evidence |
|---|---|---|
| DEC-01 | Exact Java 21/Spring Boot framework, Maven, test, OS and plugin compatibility matrix; core backend/Python/tool versions | Maven discovery selected by S7; exact versions remain open. Publish tested support matrix/version manifest |
| DEC-02 | Initial telemetry, deployment, email and billing providers; exact supported APIs/scopes for all integrations | OSV/NVD are now selected MVP intelligence sources; their API/schema versions and access settings still require validation |
| DEC-03 | Low-risk eligible categories; extra high-risk reviewers; approval expiry; bounded revision scope policy | Blocks enabling corresponding automation; approve policy/risk test fixtures. Two-gate medium/high baseline already fixed |
| DEC-04 | Pricing/limits, project-versus-application metering, plan intervals' commercial terms, renewal/downgrade/cancellation/grace/proration/overages, usage rounding | Blocks commercial billing release; approved entitlement and billing-state rules, not invented by this SRS |
| DEC-05 | Hosting regions, external processor restrictions, retention/deletion periods, backup treatment, compliance commitments | Blocks privacy/data-policy acceptance; approve processing/retention statement and enforcement tests |
| DEC-06 | Load/capacity profile, operational SLO definitions, measurement exclusions, execution/AI budgets, concurrency outside MVP deployment lock | Blocks claiming performance targets achieved; agreed benchmark plan and results |
| DEC-07 | Safe recovery targets, observation thresholds/windows, preauthorized containment, recovery-attempt limits, data compatibility procedures | Blocks automatic recovery activation; validated environment recovery runbook |
| DEC-08 | Accessible palette combinations/foreground variants, named “Cloud White” value, exact spacing/breakpoints/icons and final visual assets | Blocks final design sign-off; preserve supplied tokens until measured design review approves additions/variants |
| DEC-09 | Arabic/localization delivery scope and right-to-left behavior; full light-theme release timing | Not implied by font/theme readiness. Confirm release scope; English MVP/document remains established |
| DEC-10 | Chosen production worker isolation/host/scheduler and operational ownership; need for optional Redis/Kubernetes/Helm/scanner/observability components | Blocks infrastructure qualification, not modular architecture. Document justified choices and threat/compatibility tests |
| DEC-11 | AI provider/model, evaluation corpus/thresholds, repair success criteria, source-context limits | Blocks model qualification; maintain provider abstraction and policy independently |
| DEC-12 | Formal stakeholders/approvers, requirement owners, supported browser/device test matrix, release sign-off | Blocks formal baseline approval; assign accountable owners and acceptance plan |
| DEC-13 | Confirm S7 phased interpretation of its five required sources against its two-source MVP list | Proposed baseline uses OSV/NVD now and GitHub Advisory Database/KEV/EPSS later. Confirm release scope before promising all five integrations |
| DEC-14 | CycloneDX schema/serialization/generator versions, exact connector endpoints/access/rate limits, freshness thresholds, full-reconciliation cadence and synchronization checkpoint contracts | Blocks precise intelligence pipeline qualification. Hourly/daily targets retained; no unprovided endpoint/version or stale threshold is invented |
| DEC-15 | Exact vulnerability priority rules/thresholds/weights, KEV elevation, criticality/exposure inputs and conflicting-source precedence policy | Blocks reproducible priority acceptance. Missing contextual/enrichment inputs must remain explicit; rules must preserve original change-approval constraints |

### 24.3 Proposed changes for separate review

The S7 user-specified choices—CycloneDX, Java/Maven discovery, OSV/NVD MVP and the staged enrichment sources—are now part of this version 1.0 consolidation. No additional unrequested technology is selected. Review items remain: accessible palette variants; numeric commercial/operational policies; Arabic/RTL and light-theme delivery; confirmation of the five-source phased scope; and exact SBOM/source/freshness/prioritization contracts in DEC-13–15. Detailed contracts and acceptance instrumentation clarify requirements; they do not authorize implementation or infrastructure replacement.

## 25. Source-to-requirement traceability

### 25.1 Reading the matrix

All range endpoints are inclusive. A family name denotes all its defined requirements; explicit IDs narrow that mapping. Where several source items map to one consolidated requirement, their clauses are retained together and tested individually. “Future,” “conditional,” “superseded wording,” or an unresolved DEC reference is an explicit disposition, not an omission. Acceptance mappings connect original acceptance statements to CAT cases rather than pretending tests have run.

### 25.2 Original request and first SRS (S0, S1)

| Original reference | Consolidated destination / disposition |
|---|---|
| S0 product, live operation, CVE scenario | COR-PRD-001–007; COR-MON; COR-VUL; section 14.2 |
| S0 pages, Google signup/login, CRUD, settings | COR-WEB-001–004; COR-IAM-001–003; COR-PRO; COR-ACC; COR-DASH; COR-REP; COR-SET |
| S0 medium/high approval, simple SaaS | COR-APR; COR-ONB; COR-SUB |
| S1 §§1–2 product/scope/real-time/boundaries | COR-PRD; section 3; COR-REC-006; RES-01/17/23 |
| S1 §3 roles, IAM-01–03 | COR-IAM-004/005; role table |
| S1 IAM-04–07 | COR-IAM-006/007; COR-SEC-005; COR-DAT |
| S1 §4 navigation | COR-WEB-003 |
| S1 HOME-01–08 | COR-WEB-001/002/004; COR-UX-031–033 |
| S1 AUTH-01–04 | COR-IAM-001/002 |
| S1 AUTH-05–09 | COR-IAM-002/003/008 |
| S1 PROJ-01–05 | COR-PRO-001/002 |
| S1 PROJ-06–09 | COR-PRO-003; COR-INT-006 |
| S1 onboarding steps 1–6, ONB-01–03 | COR-ONB-001–003 |
| S1 ONB-04–08 | COR-ONB-004–007/009 |
| S1 ONB-09–11 | COR-PRO-004; COR-ONB-003/004 |
| S1 onboarding ≤10 minute target | COR-PERF-011 |
| S1 DASH-01–03 | COR-DASH-001–003 |
| S1 DASH-04–08 | COR-DASH-002/004; COR-MON-004 |
| S1 MON-01–05 | COR-MON-001–003 |
| S1 MON-06–09 | COR-MON-003/004; COR-PRD-006 |
| S1 VULN-01–05 | COR-VUL-001–003 |
| S1 VULN-06–10 | COR-VUL-004/005 |
| S1 HEAL-01–05 | COR-DIA-001–003; COR-CAN-001/002 |
| S1 HEAL-06–09 | COR-RET; COR-VAL-005; COR-DIA-003 |
| S1 §13.1 severity/risk, §13.2 risk table | COR-APR-001/002; risk table |
| S1 §13.3 two approval gates, APR-01–04 | COR-APR-003/004/006 |
| S1 APR-05–11 | COR-APR-002/006/007; COR-VAL-004 |
| S1 §13.4 modes | COR-APR-008; section 3 staged automation |
| S1 TEST-01–05 | COR-VAL-001–003; COR-EXE |
| S1 TEST-06–10 | COR-VAL-004–008 |
| S1 DEP-01–06 | COR-DEP-001–003 |
| S1 DEP-07–10 | COR-DEP-003/004; COR-REC-001–003 |
| S1 DEP-11–14 | COR-REC-004/006/008; COR-DEP-004/005 |
| S1 §16 incident/repair states, STATE-01–04 | COR-STA-001–004; section 14; explicit outcomes preserved |
| S1 REP-01–04 | COR-REP-001–003 |
| S1 REP-05–08 | COR-REP-003–005 |
| S1 SET-01–06 | COR-SET-001–003; COR-ONB-006 |
| S1 ACC-01–05 | COR-ACC-001–003; COR-IAM-006/007 |
| S1 ACC-06–08 | COR-ACC-002; COR-SUB; latest S6 makes subscription MVP |
| S1 NOT-01–07 | COR-NOT-001/002 |
| S1 SEC-01–04 | COR-SEC-001–004 |
| S1 SEC-05–09 | COR-EXE; COR-SEC-005/006; COR-AI-005/006 |
| S1 SEC-10–12 | COR-GOV-001/002; COR-SEC-004 |
| S1 §22 eleven performance targets (including onboarding in §8) | COR-PERF-001–011; retained as proposed targets except the generic 15-minute source interval explicitly superseded by S7 source-specific targets in RES-30 |
| S1 NFR-01–03 | COR-PRD-003/006; COR-QLT-003; COR-PERF-003/005 |
| S1 NFR-04–07 | COR-WF; COR-QLT-007; COR-DASH-003; COR-UX-034–036 |
| S1 §23 core data records | COR-DAT-001/002 |
| S1 §24 CVE example | Section 14.2; COR-VUL/APR/VAL/DEP/REC |
| S1 §26 release sequence | Section 3; COR-APR-008; COR-ADP-009; section 20 incremental delivery |
| S1 §27 decisions 1–8 | DEC-01–07/11; language selection resolved by S6 Java baseline, RES-13 |

#### S1 acceptance criteria

| Original | Consolidated acceptance |
|---|---|
| AC-01, AC-02 | CAT-02 |
| AC-03, AC-04 | CAT-05 |
| AC-05 | CAT-03 |
| AC-06 | CAT-08 |
| AC-07, AC-08, AC-09 | CAT-10 |
| AC-10 | CAT-14/15 |
| AC-11 | CAT-11/15; automatic mode staged future |
| AC-12 | CAT-18 |
| AC-13 | CAT-07 |
| AC-14, AC-15 | CAT-16/17 |
| AC-16 | CAT-10 |
| AC-17 | CAT-04 |
| AC-18 | CAT-19 |
| AC-19 | CAT-08/12 |
| AC-20 | CAT-10/20 |

### 25.3 User recovery specification (S2)

| Original | Consolidated destination / disposition |
|---|---|
| §§1–2 purpose/protected bounded repair | COR-PRD; COR-RET; COR-CAN; COR-VAL; COR-REC |
| FR-REC-001 failure classification | COR-RET-001; unknown/primary-contributing clarification retained from S4 |
| FR-REC-002 failure analysis | COR-RET-002/003; COR-DIA |
| FR-REC-003 retries | COR-RET-004/005/008 |
| FR-REC-004 iterations | COR-RET-006–010; COR-APR-005; RES-03/04 |
| FR-REC-005 versions/metadata | COR-CAN-001–004; terminology; RES-07 |
| FR-REC-006 validation | COR-VAL-001–006 |
| FR-REC-007 acceptance | COR-VAL-007/008; COR-APR |
| FR-REC-008 rollback | COR-REC-001–008; RES-08 |
| FR-REC-009 exhaustion | COR-RET-009/010; COR-REC-004/008 |
| FR-REC-010 audit | COR-DAT; COR-REP; COR-SEC-005 |
| §4 all ten decision rows | Section 14.3; unknown/unsafe/outcome rows retain S4 clarification |
| §5 all thirteen states | COR-STA-004 maps each original state explicitly |
| NFR-REC-001 reliability | COR-CAN-003 |
| NFR-REC-002 safety | COR-VAL-004/007/008 |
| NFR-REC-003 traceability | COR-CAN-002; COR-DAT |
| NFR-REC-004 bounded execution | COR-RET-004–010 |
| NFR-REC-005 security | COR-EXE |
| NFR-REC-006 recoverability | COR-CAN-003; COR-REC |
| NFR-REC-007 auditability | COR-DAT; COR-REP; COR-AI-007 |
| NFR-REC-008 consistency | COR-CAN-004; COR-VAL-002/003 |
| §7 configuration and all-configurable statement | Section 22; RES-04/05/08/09 |
| Scenario 1 temporary test failure | CAT-12 |
| Scenario 2 failed repair | CAT-12/13, subject to approval/budget |
| Scenario 3 regression | CAT-14 |
| Scenario 4 security | CAT-14 |
| Scenario 5 success | CAT-15 |
| Scenario 6 exhaustion | CAT-13 |
| Scenario 7 rollback | CAT-16/17, eligible target condition preserved |
| Scenario 8 original preservation | CAT-14 |

### 25.4 User technology and AI specification (S3)

| Original section | Consolidated destination / disposition |
|---|---|
| §1 architecture vision/priorities/principle | COR-PRD; COR-ARC; COR-AI-004; COR-QLT; section 3 |
| §2.1 Java/Spring/Security/PostgreSQL/Redis/Flyway/S3 | Section 15.2; COR-ARC-002/007; COR-DAT; Redis conditional per later S4 |
| §2.2 Python/LangGraph/Pydantic/LiteLLM/cloud/Tree-sitter | Section 15.2; COR-AI; COR-MOD; versioned interfaces COR-INT |
| §2.3 Temporal Java/Python/checkpoints/retries/humans/restarts/duplicates/no Kafka | COR-WF-001–005; COR-ARC-006; COR-RET; COR-APR; section 15.2 |
| §2.4 Tree-sitter/Semgrep/SonarQube/CodeQL/Dependency-Check/Syft/Grype/Gitleaks | Section 15.2 every tool retained; COR-ARC-008/009; conditional coverage per S4 |
| §2.5 Docker/gVisor/Firecracker/Kubernetes and all isolation bullets | COR-EXE-001–005; COR-ARC-003; section 15.2; optional tool combination per S4 |
| §2.6 OpenTelemetry/Prometheus/Grafana/Loki/Tempo/Alertmanager | COR-OPS-003; section 15.2 preserves all options and required capabilities |
| §2.7 Kubernetes/Helm/Terraform/Compose/Actions/OCI/scale/health/updates | COR-OPS-001/002; COR-ARC-004/006; section 15.2 |
| §3.1 Diagnosis role responsibilities/activation | COR-AI-001 diagnosis row; COR-DIA |
| §3.1 Repair role responsibilities/activation | COR-AI-001 repair row; COR-ADP-004; COR-CAN; COR-APR |
| §3.1 Testing Analysis role | COR-AI-001 test row; COR-RET/VAL |
| §3.1 Security Analysis role | COR-AI-001 security row; COR-VUL/VAL |
| §3.1 Recovery and Release Analysis role | COR-AI-001 recovery row; COR-REC |
| §3.2 orchestration requirements/LangGraph-Temporal separation | COR-AI-002–007; COR-WF |
| §4 deterministic versus contextual AI operations | COR-AI-004/005; COR-ARC-003 |
| §5 provider routing/replaceability/cost/time/schema/failure/tool limits | COR-MOD-001–005; COR-RET-008 |
| §5 cloud first/no fine-tuning/context first | COR-MOD-001/004 |
| §6 organization/projects/isolation/quotas/cost/retention/audit/RLS/enterprise | COR-IAM; COR-PRO; COR-SEC; COR-EXE; COR-SUB; COR-GOV; COR-ONB-011 |
| §7 OAuth/OIDC/RBAC/resource access/TLS/encryption/secrets/rates/session/audit/AI/data | COR-IAM; COR-SEC; COR-AI-005/006; COR-GOV |
| §8 Cloud/source/auto detection/policies | COR-ONB; COR-ADP; upload future disposition RES-21 |
| §8 Private connector/execution/permissions/cloud priority | COR-ONB-008/011; COR-GOV-003; section 3 |
| §9 scaling/async/limits/cache/concurrency/noisy tenants/metrics/provider degradation | COR-ARC-004; COR-QLT-002/003/007; COR-OPS-003/004; COR-MOD-003 |
| §10 constraints 1–4 Java/Python/Temporal/LangGraph | COR-ARC-002; COR-WF; section 15.2 |
| §10 constraints 5–8 isolation/deterministic execution/tenancy | COR-ARC-003; COR-AI-004; COR-EXE; COR-SEC |
| §10 constraints 9–12 modularity/no unnecessary technologies/replaceable integrations | COR-ARC-005–009; COR-INT; COR-MOD-001 |
| §12 all implementation guidance and final separation principle | COR-QLT-005/006; COR-OPS-005; COR-ARC; section 1 no implementation claims |

#### S3 implementation acceptance bullets

| Original §11 bullet | Consolidated acceptance |
|---|---|
| Java/Python secure communication | CAT-24/28 |
| LangGraph specialized roles | CAT-24 |
| Temporal long-running resume | CAT-18 |
| Explicitly authorized agent tools | CAT-24/25 |
| Analysis through language adapters | CAT-22 |
| Isolated customer code | CAT-25 |
| Deterministic tests/scans | CAT-14/24 |
| No unauthorized multi-tenant access | CAT-03/25 |
| Provider replacement | CAT-24 |
| Correlated telemetry | CAT-20/27 |
| Guided onboarding | CAT-05/06 |
| Independent AI/execution scaling | CAT-23/27 |

### 25.5 Expanded version 1.0 (S4)

| Original | Consolidated destination / disposition |
|---|---|
| Integration notice; ARCH-001–006 | Sections 1/3/15; COR-PRD, COR-ARC, COR-RET, COR-CAN |
| FR-REC-001–003 | COR-RET-001–003 |
| FR-REC-004–007 | COR-RET-004–010 |
| FR-REC-008–011 | COR-CAN-001–004 |
| FR-REC-012–016 | COR-VAL-001–008 |
| APR-REC-001–007 | COR-APR-003–008 |
| FR-REC-017–023 | COR-REC-001–008; COR-DEP |
| §35 decision table | Section 14.3 |
| STATE-REC-001–005 and entity states | COR-STA-001–004 |
| §37 boundaries/technology table/version policy | Section 15.1/15.2; COR-ARC; all named technologies retained |
| WF-001–009 | COR-WF-001–005; COR-RET-008; COR-INT-005 |
| §39 five-role table, AI-001–009 | COR-AI-001–007; COR-APR-002; COR-WF |
| MODEL-001–007 and evaluation dimensions | COR-MOD-001–005 |
| §41 analysis tools/table, SCAN-001–005 | COR-ARC-008/009; section 15.2; COR-VAL |
| EXEC-001–008 | COR-EXE-001–005; COR-ARC-003 |
| TEN-001–005 | COR-SEC-001/002; COR-QLT-002; COR-SUB; COR-ONB-011 |
| §43 Cloud/source upload | COR-ONB-001–010; section 3 |
| PRIVATE-001–004; self-hosted distinction | COR-GOV-003; COR-ONB-011; RES-22 |
| OPS-001–010 | COR-OPS-001–005; COR-ARC-006; COR-INT; section 15.2 |
| §45 dashboard/reports/settings additions | COR-DASH-003/004; COR-REP-002/004; COR-SET-001/003 |
| §46 defaults and non-negotiable controls | Section 22; COR-APR/RET/REC/EXE/SEC |
| §48 steps 1–10, integration test requirements | Sections 3/20; COR-QLT-005/006; COR-APR-008; section 23 |
| §48 proposed/not inspected statement | Sections 1/24/26 |

#### S4 acceptance criteria

| Original | Consolidated acceptance |
|---|---|
| AC-REC-01, AC-REC-02 | CAT-12 |
| AC-REC-03 | CAT-12/13 |
| AC-REC-04, AC-REC-05 | CAT-14 |
| AC-REC-06, AC-REC-07, AC-REC-08 | CAT-13/18 |
| AC-REC-09, AC-REC-10 | CAT-10 |
| AC-REC-11 | CAT-16 |
| AC-REC-12 | CAT-17 |
| AC-REC-13 | CAT-18 |
| AC-REC-14 | CAT-10/15 |
| AC-REC-15 | CAT-24 |
| AC-REC-16 | CAT-03 |
| AC-REC-17 | CAT-19/24 |
| AC-REC-18 | CAT-20 |
| AC-REC-19 | CAT-30; private delivery future |
| AC-REC-20 | CAT-13 |

### 25.6 UI/UX specification (S5)

| Source section | Consolidated destination / disposition |
|---|---|
| §1 purpose, scope, exclusions | COR-UX-001–003; COR-WEB; section 21 covers presentation without changing backend authority |
| §2.1 all six personality traits | COR-UX-001 |
| §2.2 design direction/avoid excess | COR-UX-001/002 |
| §2.3 dual brand accents | COR-UX-005/006 |
| §3.1 every palette token/hex | COR-UX-004 palette table, all 13 tokens retained |
| §3.2 proportions 60/25/10/5 | COR-UX-005 |
| §3.3 teal/coral/aqua use | COR-UX-006/007; RES-24 |
| §3.4 all seven semantic colors/non-color cues | COR-UX-007 semantic table |
| §3.5 dark theme | COR-UX-008 |
| §3.6 light readiness | COR-UX-009; future full theme |
| §4.1 four font uses/Arabic | COR-UX-010; Arabic release DEC-09 |
| §4.2 all seven size ranges/consistent weights | COR-UX-011 typography table |
| §4.3 all code/metadata distinctions | COR-UX-010/011/022 |
| §5.1 overall enterprise clarity/consistency | COR-UX-001/002/012–015 |
| §5.2 layout | COR-UX-012 |
| §5.3 sidebar labels/icons/compact/states | COR-UX-012 |
| §5.4 header | COR-UX-012 |
| §5.5 cards and four radii | COR-UX-013 |
| §6.1 dashboard purpose | COR-DASH; COR-UX-016 |
| §6.2 restrained dashboard | COR-UX-002/016/018 |
| §6.3 six hierarchy levels | COR-UX-016 |
| §6.4 metric cards/actual-estimated | COR-UX-017; COR-REP-004 |
| §6.5 all chart rules/states | COR-UX-018 |
| §7.1 nine workflow stages and state markers | COR-UX-019; additional required plan approval; COR-STA |
| §7.2 incident fields | COR-UX-020 |
| §7.3 investigation fields/AI distinction | COR-UX-021; COR-AI-003/007 |
| §7.4 all diff capabilities | COR-UX-022 |
| §7.5 verification categories/outcomes | COR-UX-023; mandatory gates remain COR-VAL |
| §7.6 approval contents/actions/confirmation | COR-UX-024; COR-APR |
| §7.7 deployment/recovery states/history | COR-UX-025; COR-STA |
| §8.1 monitored values/history/only supported | COR-MON-005; COR-UX-016–018 |
| §8.2 stable real-time updates | COR-UX-026 |
| §8.3 timeline entry fields/order | COR-UX-027 |
| §9.1 identity/different information density | COR-UX-031 |
| §9.2 all nine homepage sections | COR-UX-031 |
| §9.3 hero | COR-UX-032 |
| §9.4 actual/demo honesty | COR-WEB-004; COR-UX-032 |
| §9.5 marketing colors/Cloud White | COR-UX-033; DEC-08 preserves undefined token issue |
| §10.1 button categories/states | COR-UX-028 |
| §10.2 form purpose/value/placeholder/errors/states | COR-UX-029 |
| §10.3 action feedback options | COR-UX-030 |
| §10.4 loading | COR-UX-030 |
| §10.5 empty | COR-UX-030 |
| §10.6 errors | COR-UX-030 |
| §11 all screen sizes/contained scrolling/no overlap | COR-UX-034 |
| §12 WCAG 2.2 AA and individual accessibility bullets | COR-UX-035/036 |
| §13 foundation/component/specialized inventories | COR-UX-014/015; all listed component types retained |
| §16 final design philosophy/tagline | COR-UX-001–003; product cover |

#### S5 quality IDs and acceptance

| Original quality ID | Consolidated requirement |
|---|---|
| UIQ-001 | COR-UX-012–015 |
| UIQ-002 | COR-UX-016/020 |
| UIQ-003 | COR-UX-002/018 |
| UIQ-004 | COR-UX-028–030 |
| UIQ-005 | COR-UX-011/034 |
| UIQ-006 | COR-UX-018/030 |
| UIQ-007 | COR-UX-010/011/022/023 |
| UIQ-008 | COR-UX-019 |
| UIQ-009 | COR-UX-021 |
| UIQ-010 | COR-UX-004/014/015 |
| UIQ-011 | COR-UX-035/036 |
| UIQ-012 | COR-UX-002/026 |
| UIQ-013 | COR-UX-026 |
| UIQ-014 | COR-UX-031–033 |
| UIQ-015 | COR-UX-019/023–027; COR-STA; terminology table |
| Design acceptance 1–14 | CAT-26, separately enumerated in section 23.3; each preserved |

### 25.7 Core architecture specification (S6)

| Original reference | Consolidated destination / disposition |
|---|---|
| §1 purpose/growth without core redesign | COR-PRD-007; COR-ARC-004–007; COR-ADP; COR-QLT |
| CORAL-ARCH-001 modular boundaries/language-independent core | COR-ARC-001/005; COR-ADP-001 |
| CORAL-ARCH-001 versioned contracts/features/extensions | COR-ARC-005/007; COR-ADP-007; COR-INT-003; COR-QLT-001/004 |
| CORAL-ARCH-001 intensive-work isolation/independent horizontal scaling/async | COR-ARC-003/004; COR-QLT-002 |
| CORAL-ARCH-001 errors/timeouts/retries/recovery | COR-QLT-003; COR-WF; COR-RET/REC |
| CORAL-ARCH-001 versioned migrations/testing/CI/CD/compatibility | COR-QLT-004/005; COR-OPS-001 |
| CORAL-ARCH-001 NFR performance/availability/reliability | COR-OPS-002/004; COR-QLT-002/003/007; COR-PERF |
| CORAL-ARCH-001 NFR maintainability/extensibility/security | COR-QLT-001; COR-ARC-005; COR-SEC/EXE |
| CORAL-ARCH-001 no unnecessary microservices | COR-ARC-006 |
| CORAL-PROD-001 onboarding steps 1–3 registration/subscription/project | COR-IAM-001; COR-SUB-001/002; COR-ONB-001 |
| CORAL-PROD-001 steps 4–6 language/source/connector | COR-ONB-003/008/010; COR-ADP |
| CORAL-PROD-001 steps 7–10 monitoring/policy/checks/activation | COR-ONB-004–007 |
| CORAL-PROD-001 installation bullets cloud/no full platform/lightweight/docs/minimal config | COR-ONB-001/002/008 |
| CORAL-PROD-001 automatic validation/diagnostics/secure connection/uninstall | COR-ONB-005/008/009; COR-INT-006 |
| CORAL-PROD-001 subscription monthly/annual/access/lifecycle/metering/decoupling | COR-SUB-001–007 |
| CORAL-PROD-001 cloud/private workers/self-hosted reuse | COR-ONB-011; COR-GOV-003; COR-ARC/INT; future models |
| CORAL-ARCH-002 independence/standard interfaces | COR-PRD-007; COR-ADP-001/007 |
| CORAL-ARCH-002 all core responsibilities including registry | COR-ADP-001/002/010; COR-DAT-001 |
| CORAL-ARCH-002 adapter duties 1–4 analysis/diagnosis/patch | COR-ADP-003/004 |
| CORAL-ARCH-002 adapter duties 5–10 build/test/security/dependencies/results | COR-ADP-003/005/007 |
| CORAL-ARCH-002 standard operations registration/compatibility/analysis/patch/build/security/results/errors/health | COR-ADP-002/003/007/010; COR-INT-003/004 |
| CORAL-ARCH-002 standard response all fields | COR-ADP-005 |
| CORAL-ARCH-002 first Java 21/Spring Boot reference | COR-ADP-006; DEC-01 narrows unresolved exact tools only |
| CORAL-ARCH-002 future eight named language groups and extensibility | COR-ADP-009; all named languages retained |
| CORAL-ARCH-002 isolation/resources/faults/auditable versions | COR-ADP-008; COR-EXE; COR-DAT |
| §5 principles 1–7 | COR-ARC-001–007; COR-SEC; COR-ADP-007; COR-QLT-004–006 |
| §7 instructions 1–8 and future-scope caution | COR-QLT-005/006; sections 1/3/24; no implementation performed |

#### S6 acceptance criteria

| Original | Consolidated acceptance |
|---|---|
| AC-001 unrelated-module stability | CAT-29 |
| AC-002 independent background scale | CAT-23/27 |
| AC-003 guided SaaS onboarding | CAT-05/06 |
| AC-004 customer component lifecycle | CAT-30 |
| AC-005 monthly/annual independent billing | CAT-21 |
| AC-006 Java adapter standardized capability | CAT-22 |
| AC-007 second adapter without core redesign | CAT-23; architecture fixture now, real adapter later |
| AC-008 normalized language-independent results | CAT-22/23 |
| AC-009 adapter/untrusted-code boundary | CAT-25/28 |
| AC-010 existing functionality preserved | CAT-29 |

### 25.8 Continuous Vulnerability Intelligence & Remediation (S7)

| Original reference | Consolidated destination / disposition |
|---|---|
| §1 purpose/accuracy/security/performance/scale/reliability/resources | COR-VIN-001/002/035–038; COR-QLT; COR-SEC; COR-OPS |
| CORAL-VULN-ARCH-001 all nine logical components, interfaces, reuse/no complexity | COR-VIN-001; COR-ARC-001/005/006; existing infrastructure reused |
| CORAL-VULN-SBOM-001 direct/transitive/resolved/identity/relationships/scope | COR-VIN-003/004/006 |
| CORAL-VULN-SBOM-001 manifests/lockfiles/build metadata/images | COR-VIN-003/007; image/OS discovery explicitly later per §16 |
| CORAL-VULN-SBOM-001 CycloneDX/versioned project/revision/time/change detection | COR-VIN-005/006; COR-DAT; section 15.2 |
| CORAL-VULN-SBOM-001 unknown/incomplete components/coverage | COR-VIN-004/006/036 |
| §3 ecosystem list Java/Maven/Gradle, JS/TS/npm/pnpm/Yarn, Python/pip/Poetry/uv, .NET/NuGet, Go Modules, PHP/Composer, container/OS | COR-VIN-007; all named ecosystems preserved, Maven MVP and others phased |
| §3 all SBOM fields: PURL/name/version/ecosystem/relationships/IDs/license/revision/format/time | COR-VIN-005/006 |
| §3 declared/resolved/artifact distinction | COR-VIN-004 |
| CORAL-VULN-INTEL-001 five sources and independent replacement | COR-VIN-008; section 15.2; RES-29 and DEC-13 explicitly address MVP conflict |
| CORAL-VULN-INTEL-001 secure/configurable connectors, timeouts/retries/rates | COR-VIN-009/011/013/035 |
| CORAL-VULN-INTEL-001 normalization/aliases/provenance/conflicts/success freshness | COR-VIN-010–013/016/017 |
| §4 all five synchronization targets and configurability/publication limitations | COR-VIN-008/013; COR-PERF-005; section 22; RES-30 |
| CORAL-VULN-MATCH-001 identity/ecosystem/version/ranges/fixes/not name-only | COR-VIN-014/016 |
| CORAL-VULN-MATCH-001 equivalent aliases/duplicate findings/evidence/reassessment | COR-VIN-010/016/017 |
| §5 four affectedness states/no record not secure | COR-VIN-015; COR-VIN-002 |
| CORAL-VULN-MON-001 independent-of-source-change monitoring | COR-VIN-002/018; section 14.2 |
| §6 mechanism A records/checkpoints/range/severity/KEV/EPSS/fix changes/no duplication | COR-VIN-011/012/018 |
| §6 mechanism B relevant project re-evaluation | COR-VIN-019/021 |
| §6 mechanism C new project/upload/dependency/revision/manual/reconciliation triggers | COR-VIN-020; upload remains conditional on future intake |
| §6 incremental/reverse index/full reconciliation | COR-VIN-019/021 |
| CORAL-VULN-RISK-001 all nine factors | COR-VIN-022/023/025; future enrichments conditional, basic context MVP |
| §7 Critical/High/Medium/Low/Informational; documented rules; KEV elevation; CVSS not exploitability; evidence | COR-VIN-022–024; DEC-15; separate repair risk preserved |
| CORAL-VULN-FIND-001 all finding fields | COR-VIN-026; COR-DAT |
| §8 configurable notification/new/changed/resolved/renewed attention | COR-VIN-027; COR-NOT |
| CORAL-VULN-REMED-001 handoff/compatibility/fix/candidate/tests/security/regression/approval/deploy/live/recovery | COR-VIN-028–030; COR-APR/RET/CAN/VAL/DEP/REC; section 8.9 |
| §9 remediation rules baseline/history/bounds/reject/revise/approval/audit | COR-VIN-029; COR-CAN; COR-RET; COR-DAT |
| §9 no fixed version/mitigations/containment/escalation/no false resolution | COR-VIN-030; COR-VUL-005; COR-REC |
| CORAL-VULN-SEC-001 tenant/encryption/least privilege/auth/secrets/rate/input | COR-VIN-009/031/032/034; COR-SEC |
| CORAL-VULN-SEC-001 downloaded-data safety/no source execution/no source or secret exfiltration/minimum metadata | COR-VIN-031/032; COR-EXE |
| CORAL-VULN-SEC-001 tamper-evident audit/scanner isolation/resources | COR-VIN-032/034; COR-EXE; COR-GOV |
| §10 external records cannot execute commands/modify policy/authorize | COR-VIN-031; COR-AI-005/006 |
| CORAL-VULN-PERF-001 async/batching/cache/incremental/scale/concurrency/rates/backoff/jitter/circuit breakers | COR-VIN-009/019/021/035 |
| CORAL-VULN-PERF-001 duplicate jobs/findings/resume/checkpoints/nonblocking/metrics | COR-VIN-011/012/016/035/037 |
| §11 all eight freshness/transparency fields/stale not secure | COR-VIN-013/036; COR-DASH/REP |
| CORAL-VULN-DATA-001 all normalized record fields | COR-VIN-010/026/033; COR-DAT-001/002 |
| §12 reusable global intelligence separated from private project/finding data | COR-VIN-019/034; COR-SEC |
| CORAL-VULN-OBS-001 all source/SBOM/matching/scan/queue/affected/findings/remediation/error metrics and execution/audit IDs | COR-VIN-037; COR-OPS-003 |
| §15 instructions 1–9 repository/schema/workflow inspection/reuse/gaps/Java-Maven/contracts/integration/tests/docs | COR-VIN-038; COR-QLT-005/006; no implementation performed |
| §15 constraints no rewrite/microservices/AI authorization/secure scan claims/complete CVE claim/all ecosystems/provider coupling | COR-VIN-001/002/007–009/029/031/038; COR-ARC; COR-APR |
| §16 MVP eleven listed capabilities | Section 3.2; COR-VIN-003–006/008/014/018–022/026–030/033 |
| §16 seven subsequent enhancement categories | Section 3.3; COR-VIN-007/008/023/025; RES-29 |
| Final objective continuous contextual intelligence plus safe autonomous remediation | COR-VIN-001/002/022–030; existing supervised policy remains authoritative |

#### S7 acceptance criteria

| Original | Consolidated acceptance |
|---|---|
| AC-001 valid CycloneDX Java/Maven SBOM | CAT-31 |
| AC-002 direct/transitive discovery | CAT-32 |
| AC-003 OSV/additional configured sources | CAT-33; NVD MVP, other-source tests conditional on later delivery |
| AC-004 package/version-range accuracy | CAT-34 |
| AC-005 new vulnerability without source change | CAT-35 |
| AC-006 relevant projects only | CAT-36; unknown/inconsistent index coverage handled under COR-VIN-021 |
| AC-007 dependency change re-evaluation | CAT-37 |
| AC-008 duplicate correlation/provenance | CAT-38 |
| AC-009 confirmed/potential/unaffected/unknown | CAT-39 |
| AC-010 CVSS/KEV/EPSS/applicability/context | CAT-40; unavailable future inputs explicit rather than simulated implemented data |
| AC-011 freshness visible | CAT-41 |
| AC-012 failures never mark current | CAT-42 |
| AC-013 no untrusted execution in core | CAT-43 |
| AC-014 existing workflow handoff | CAT-44 |
| AC-015 isolated update validation/approval/deploy | CAT-45; plan approval precedes generation where required |
| AC-016 findings/remediation auditable | CAT-46 |
| AC-017 tenant-isolated SBOM/findings | CAT-47 |
| AC-018 incremental plus full reconciliation | CAT-48 |

## 26. Completeness and consistency review

### 26.1 Review performed

The consolidation was reviewed against S0–S7 for product behavior, original identifiers, unnumbered architectural/design lists, numeric defaults/targets, original acceptance scenarios, and future-scope statements. Section 25 records the disposition of each original numbered requirement family and every source section; source acceptance lists are mapped separately. The 3 November 2026 update incorporates all twelve S7 requirement groups and all eighteen source acceptance criteria while retaining prior IDs.

Review checked the following cross-document invariants:

- Medium/high-risk plan and artifact approval appear consistently in policy, workflow, states, adapters, AI tools, and UI.
- Candidate validation, release authorization, deployed status, healthy verification, and incident resolution remain separate.
- Two additional retries and three total generation attempts have unambiguous counters and durable enforcement.
- Automatic recovery requires present eligibility and prior authorization; an old healthy version is not assumed safe.
- Mandatory gates and isolation cannot be disabled by configuration or subscription.
- All original technologies remain in the decision register with their retained or conditional disposition; no replacement stack is introduced.
- Java-first customer support and Java backend implementation do not undermine language-independent contracts.
- Subscriptions are now explicit commercial MVP requirements, while private/self-hosted/additional languages remain future.
- All brand/semantic colors, font families, size ranges, radius values, component inventories, design quality IDs, and design acceptance items are retained.
- Numerical performance targets are retained as proposed and not misrepresented as measured results.
- No repository inspection, implementation, test execution, deployment, accessibility certification, or formal stakeholder approval is claimed.
- CycloneDX/Java-Maven/OSV/NVD are explicitly integrated into MVP scope, interfaces, storage, workflows, configuration and tests; the five-source architecture versus phased-delivery conflict is visible.
- Vulnerability severity, affectedness, contextual priority and repair risk remain distinct; hourly/daily source schedules replace only the prior generic polling interval, not post-ingestion matching targets.
- Source freshness/checkpoints, tenant-safe reverse indexing, uncertainty, global/tenant separation, circuit breakers and reconciliation are covered by explicit requirements and acceptance cases.

### 26.2 Verification status

Document-level structural checks verify unique consolidated requirement IDs, contiguous family numbering, acceptance/decision/resolution reference integrity, table-of-contents anchors, and the presence of all source-register entries. These checks validate the document structure, not the product.

The final document inventory contains **273 unique consolidated requirements**, **48 grouped acceptance criteria**, **34 explicit contradiction/scope resolutions**, and **15 open decision records**. The structural review found no duplicate requirement definitions, numbering gaps, undefined full requirement references, or broken table-of-contents anchors.

Semantic traceability is a manual requirements review; automated identifier checks cannot prove that every interpretation matches stakeholder intent. Residual ambiguities are explicitly recorded as DEC-01–15. The document is therefore a complete consolidated **proposed** source of truth, with formal sign-off pending those decisions and stakeholder review.

### 26.3 Release approval rule

MVP release SHALL not be declared compliant until all applicable M/A/C requirements have evidence, required P0 gates pass, and decisions affecting those tests are resolved. Future delivery commitments and unagreed numerical targets SHALL not be mislabeled as completed MVP functionality.

## 27. References

The supplied conversation specifications S0–S7 are the product requirements sources. External references clarify standards and tool behavior; they do not expand the approved product scope.

- [W3C WCAG 2.2](https://www.w3.org/TR/WCAG22/) — normative accessibility reference for the supplied Level AA target.
- [Google OpenID Connect](https://developers.google.com/identity/openid-connect/openid-connect) — authentication reference retained from S1.
- [GitHub App permissions](https://docs.github.com/en/apps/creating-github-apps/registering-a-github-app/choosing-permissions-for-a-github-app) — scoped repository integration reference retained from S1.
- [NVD CVE FAQs](https://nvd.nist.gov/general/FAQ-Sections/CVE-FAQs) — supports distinguishing vulnerability severity from overall risk; Coral change risk is a separate product policy.
- [Spring Boot system requirements](https://docs.spring.io/spring-boot/system-requirements.html) — version compatibility reference retained from S4; no new version is selected here.
- [Temporal activities and idempotency](https://github.com/temporalio/documentation/blob/main/docs/encyclopedia/activities/activity-definition.mdx) — durable activities may execute more than once; external effects require application controls.
- [LangGraph persistence](https://docs.langchain.com/oss/python/langgraph/persistence) — persistent checkpoint reference retained from S4.
- [PostgreSQL row security](https://www.postgresql.org/docs/current/ddl-rowsecurity.html) — defense-in-depth reference retained from S4.
- [GitHub CodeQL](https://docs.github.com/en/code-security/concepts/code-scanning/codeql/codeql-cli) — availability/licensing reference retained from S4; licensing must be validated for intended use.
- [gVisor security model](https://gvisor.dev/docs/architecture_guide/security/) — isolation boundary reference retained from S4.
- [CycloneDX specification overview](https://cyclonedx.org/specification/overview/) — component/relationship and coverage modeling; exact supported schema version remains DEC-14.
- [OSV batch query documentation](https://google.github.io/osv.dev/post-v1-querybatch/) — provider-specific package/version batch-query behavior; the connector must honor the selected API contract.
- [NVD vulnerability API documentation](https://nvd.nist.gov/developers/vulnerabilities) — selected CVE/enrichment integration reference; supported incremental API behavior must be verified before implementation.
- [FIRST EPSS guidance](https://www.first.org/epss/faq) — explains probability estimates and limitations for future enrichment.

**End of Coral Consolidated SRS — Version 1.0**


