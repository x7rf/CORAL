# UI-first presentation milestone

Date: 4 November 2026 (Asia/Riyadh). Tracking: [#20](https://github.com/x7rf/CORAL/issues/20). Branch: `feat/presentation-ui`.

## Priority and scope

The user's explicit UI-first instruction supersedes the earlier documentation-only gate. Build the presentation interface now; preserve the SRS and long-term 14-phase roadmap. Backend, persistence, authentication integration, agents, scanners, deployment and recovery engines remain deferred until this milestone is reviewed and the next priority is supplied. The documentation PR #19 was already merged before this implementation began.

Repository inspection found a documentation-only main at `22b9ecf3b0b279fb6bd6fb57f209d6739942eaf6`, with no existing frontend implementation, assets, package manifest or toolchain to preserve. React/TypeScript fits the proposed frontend architecture; Vite supplies the smallest independent build. No backend stack decision is closed by this work.

## Five-day delivery sequence

| Milestone | Dependencies | Work and output | Acceptance |
|---|---|---|---|
| Day 1: foundation | SRS Section 21, repository inspection | Tokens, typography, reusable components, shell, navigation, initial dashboard | Brand preserved, application starts, route changes work |
| Day 2: operational context | Shell and fixtures | Dashboard, project list/detail, creation, incident filters/detail/evidence | A project and its incident can be explored; realistic context and empty states |
| Day 3: healing journey | Incident model | Nine-stage workflow, two approval gates, patch review, seven validation categories, success/recovery | Cannot skip gates; deployed differs from healthy; recovered defect remains open |
| Day 4: supporting experience | Core journey | Reports/export, vulnerabilities, settings, onboarding, landing, sign-in and informational pages | All primary destinations populated and interactive; responsive navigation |
| Day 5: rehearsal | Complete UI | Build/lint/tests, browser and responsive checks, defect correction, delivery evidence | Checks pass; documented demo sequence and limitations; PR ready for review |

These are delivery priorities within the five-day constraint, not a claim that five elapsed days were spent. Implementation was completed in dependency order in the available work sessions. The original platform issues remain open; UI completion does not close their backend requirements.

Usage policy: plan each work window to 80–85% with at least 5% reserved, split at a stable checkpoint before 95%, and leave validation/handoff capacity. Exact allowance consumption is unavailable to the agent; percentages cannot be measured or guaranteed. No quality gate was removed to meet an estimate.

## Implemented screens

1. Dashboard: health, availability, active incidents, pending approvals, performance chart, service health, healing activity and events.
2. Projects and project detail: environment/repository context, project navigation and guided creation.
3. Incidents and incident detail: search/severity/environment filters, overview, evidence and investigation with explicit uncertainty.
4. Healing workspace: detection through recovery, execution checkpoints and chronological local history.
5. Patch review: focused side-by-side file diff, line numbers and added/removed markers.
6. Validation: build, unit, integration, regression, security, isolated execution and performance fixture results.
7. Approvals: separate plan/release gates, scope/risk/recovery context, approve/reject/request changes with reasons and confirmation.
8. Reports: operational metrics, incident outcomes, chart data disclosure and CSV export.
9. Vulnerabilities: fictional finding, inventory coverage, OSV/NVD fixture freshness, future sources explicitly not integrated.
10. Project settings: local connection controls, monitor-only/supervised policies and pause/resume.
11. Workspace settings: editable name/preferences, member invitation simulation and illustrative usage.
12. Onboarding: three steps and locally created projects.
13. Public landing: value, capabilities, workflow concept and security boundaries.
14. Sign-in: Google integration unavailable message and explicit demo entry; no credentials collected.
15. Privacy, terms and support: preview information and demonstration help, not approved production legal policies.

Reusable UI includes panels, badges, metric cards, tables, section selectors, labeled forms, native modal dialogs, toast feedback, operational chart/data disclosure, workflow stages, approval panels, evidence and diff views. Dark-first brand palette, Inter and JetBrains Mono are bundled; no external font calls.

## Recommended judging-committee journey (6–8 minutes)

1. Open `/#home`. Explain the value: connect a signal to an evidence-backed, engineer-controlled repair. State that the session uses simulated data.
2. Explore demo → Overview. Point out health, incident urgency and the pending decision.
3. Open INC-1042. Show Evidence and Investigation. The affected fixture dependency is known; runtime reachability is uncertain.
4. Open healing workspace. Explain both authorization gates. Approve plan with a short reason.
5. Generate demo candidate → Run simulated validation. Review Patch review and Validation tabs; show the narrow version change and separate check categories.
6. Return to Overview within the workspace. Approve release with a reason, then simulate deployment with confirmation. Deployment alone is not resolution.
7. Complete live verification for the successful path. For the resilience story, reset and repeat through deployment, select the failed health-check path, then recovery. The service recovers while the incident remains open.
8. Finish with Reports and local CSV export. Optionally show Projects → New project onboarding and vulnerability source freshness.

Before presenting: install dependencies and build once, rehearse with the production preview, keep its terminal running, use a desktop viewport around 1440px, choose Ready / All environments, reset the demo, and avoid editing source during the live walkthrough. All fonts/assets are bundled after install/build; the demo requires no product network services.

## Mock boundary and limitations

All telemetry, incidents, advisory matches, recommendations, patches, tests, approval records, integration statuses, invitations, reports and deployment/recovery results are fixtures or local state. No server validates authority; do not connect real customers or use the demo for security decisions. The fictional `com.example:request-parser` package and DEMO-2026-0042 advisory are not claims about real vulnerabilities.

Only the Atlas API incident has the full repair simulation. Other incidents provide context. One bounded candidate and its success/recovery paths are modeled; timeout, unknown outcome and every provider failure variation are future integration work. Local settings are demo preferences, not persisted server policy; fixed fixture timestamps are not converted by the timezone preference. Reload resets state. Legal, billing, role enforcement and real Google authentication remain future work.

Presentation UI verification is complete to the recorded scope. Full WCAG 2.2 AA certification, screen-reader testing, exhaustive browser/device coverage, backend/security validation and SRS acceptance are not claimed. Obtain owner visual review and rehearse on the actual presentation machine before the committee session. Stop here; do not begin the remaining platform implementation automatically.
