# Decision and ambiguity register

All 15 SRS decisions remain open. Import approval is not product-policy sign-off. Proposed ADRs record existing baseline intent and design recommendations; they do not close these decisions. Assign accountable owners during P01. Product owner approves scope/commercial/processing commitments; technical lead proposes evidence; authorized security/release reviewers approve policy and release decisions as assigned under DEC-12.

| ID | Decision / ambiguity from SRS | Closure evidence from SRS | Due gate | Status / owner |
|---|---|---|---|---|
| DEC-01 | Exact Java 21/Spring Boot framework, Maven, test, OS and plugin compatibility matrix; core backend/Python/tool versions | Maven discovery selected by S7; exact versions remain open. Publish tested support matrix/version manifest | P01 selection / P05 verification | Open; owner TBD |
| DEC-02 | Initial telemetry, deployment, email and billing providers; exact supported APIs/scopes for all integrations | OSV/NVD are now selected MVP intelligence sources; their API/schema versions and access settings still require validation | Before relevant P02/P06/P07/P11/P12 integration | Open; owner TBD |
| DEC-03 | Low-risk eligible categories; extra high-risk reviewers; approval expiry; bounded revision scope policy | Blocks enabling corresponding automation; approve policy/risk test fixtures. Two-gate medium/high baseline already fixed | P04 supervised; future automation separately | Open; owner TBD |
| DEC-04 | Pricing/limits, project-versus-application metering, plan intervals' commercial terms, renewal/downgrade/cancellation/grace/proration/overages, usage rounding | Blocks commercial billing release; approved entitlement and billing-state rules, not invented by this SRS | Before metering units and P12 commercial implementation | Open; owner TBD |
| DEC-05 | Hosting regions, external processor restrictions, retention/deletion periods, backup treatment, compliance commitments | Blocks privacy/data-policy acceptance; approve processing/retention statement and enforcement tests | Before customer data processing; P13 governance | Open; owner TBD |
| DEC-06 | Load/capacity profile, operational SLO definitions, measurement exclusions, execution/AI budgets, concurrency outside MVP deployment lock | Blocks claiming performance targets achieved; agreed benchmark plan and results | Before worker limits; final P14 benchmarks | Open; owner TBD |
| DEC-07 | Safe recovery targets, observation thresholds/windows, preauthorized containment, recovery-attempt limits, data compatibility procedures | Blocks automatic recovery activation; validated environment recovery runbook | Before P11 activation | Open; owner TBD |
| DEC-08 | Accessible palette combinations/foreground variants, named “Cloud White” value, exact spacing/breakpoints/icons and final visual assets | Blocks final design sign-off; preserve supplied tokens until measured design review approves additions/variants | P03 foundation / P13 final review | Open; owner TBD |
| DEC-09 | Arabic/localization delivery scope and right-to-left behavior; full light-theme release timing | Not implied by font/theme readiness. Confirm release scope; English MVP/document remains established | Before localization/theme expansion | Open; owner TBD |
| DEC-10 | Chosen production worker isolation/host/scheduler and operational ownership; need for optional Redis/Kubernetes/Helm/scanner/observability components | Blocks infrastructure qualification, not modular architecture. Document justified choices and threat/compatibility tests | Before P05 worker qualification | Open; owner TBD |
| DEC-11 | AI provider/model, evaluation corpus/thresholds, repair success criteria, source-context limits | Blocks model qualification; maintain provider abstraction and policy independently | Before P09 qualification | Open; owner TBD |
| DEC-12 | Formal stakeholders/approvers, requirement owners, supported browser/device test matrix, release sign-off | Blocks formal baseline approval; assign accountable owners and acceptance plan | P01 owners / before release | Open; owner TBD |
| DEC-13 | Confirm S7 phased interpretation of its five required sources against its two-source MVP list | Proposed baseline uses OSV/NVD now and GitHub Advisory Database/KEV/EPSS later. Confirm release scope before promising all five integrations | P01 scope confirmation | Open; owner TBD |
| DEC-14 | CycloneDX schema/serialization/generator versions, exact connector endpoints/access/rate limits, freshness thresholds, full-reconciliation cadence and synchronization checkpoint contracts | Blocks precise intelligence pipeline qualification. Hourly/daily targets retained; no unprovided endpoint/version or stale threshold is invented | Before P05 SBOM and P07 sync | Open; owner TBD |
| DEC-15 | Exact vulnerability priority rules/thresholds/weights, KEV elevation, criticality/exposure inputs and conflicting-source precedence policy | Blocks reproducible priority acceptance. Missing contextual/enrichment inputs must remain explicit; rules must preserve original change-approval constraints | Before P08 prioritization | Open; owner TBD |

## Additional engineering questions within existing decisions

- DEC-01/03/11: explicit supported runtime/dependency repair categories; unsupported handoff behavior.
- DEC-03/12: authority revocation and baseline/policy races at execution; two-stage approval revalidation.
- DEC-02/07: manual/external deployments, running-version provenance, recovery data/config compatibility.
- DEC-05/10: private package proxy/credentials, egress, cache integrity, backup deletion and tamper evidence.
- DEC-14: OSV global update acquisition vs package query, source checkpoint boundaries and reconciliation schedule.
- DEC-06/11: cost/latency/load profiles and representative model evaluations.

## Repository controls awaiting review

Tracking [#4](https://github.com/x7rf/CORAL/issues/4): main was reported unprotected; ruleset lookup returned a paid-plan restriction and protection details were inaccessible to this integration. Keep the repository private. Do not purchase a plan, make it public, change security policy, or claim protection is enabled. Repository owner must decide the enforcement path. Document-only branch/PR work can continue without changing these settings.

## Decision log procedure

For each closure record exact decision, authority/date, linked discussion, affected requirements/ADRs, alternatives, compatibility/scope impact, and evidence. Scope-changing decisions require explicit user approval before implementation. No response, elapsed time, PR creation, or ordinary administrator role constitutes approval.
