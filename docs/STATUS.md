# Development status

Updated: 4 November 2026 (Asia/Riyadh).
Current milestone: frontend presentation interface implemented; owner review pending.
Tracking: [UI issue #20](https://github.com/x7rf/CORAL/issues/20), branch `feat/presentation-ui`.

## Authorization and scope

The latest explicit user instruction authorizes UI-first implementation for the judging-committee presentation. It supersedes the documentation-only gate and backend-first execution order. Preserve SRS bytes and all platform requirements. Stop after delivering the UI; await the next priority before backend/AI/integration work. No production deployment is part of this milestone.

## Completed

- Inspected documentation-only main at `22b9ecf3b0b279fb6bd6fb57f209d6739942eaf6`; documentation PR #19 is merged.
- Created `feat/presentation-ui` and issue #20.
- Implemented React/TypeScript/Vite frontend, the supplied design system, responsive shell and all requested page categories.
- Added fixture-only project creation, filters, evidence, guarded healing workflow, patch review, validation, approvals, recovery, notifications, settings and CSV export.
- Added frontend run instructions, ADR 0007, five-day presentation plan/demo guide, UI traceability and verification report.
- Preserved the SRS, original README, previous architecture decisions and 14-phase platform roadmap; added priority annotations without closing platform requirements.

## Verification

Production build, TypeScript, ESLint and 5 Vitest tests pass. Final dependency audit reports 0 known vulnerabilities after remediation of the initial development-tool findings. Browser review exercised the principal healing/recovery scenario, onboarding, incident filtering, navigation, notification/error feedback and sign-in disclosure. Final production-preview page checks returned no browser warning/error logs. Eight primary pages fit a 390px viewport without document horizontal overflow. See [UI verification](testing/UI-VALIDATION.md) for exact scope and limitations.

## Pending / blocked / failed

- Pending: owner visual review, merge review and rehearsal on the actual presentation device.
- Pending: complete accessibility, screen-reader and cross-browser acceptance; real integration requirements remain unimplemented.
- Deferred: backend, persistent storage, authentication, telemetry, intelligence feeds, agents, real patches/tests/deployments/recovery and external services.
- No critical defect observed in the rehearsed presentation journey. Mock settings and fixture times are documented limitations, not production capabilities.
- Existing DEC-01–15 and provider/compatibility/security decisions remain open unless separately approved. The frontend milestone does not resolve them.
- Repository protection remains as previously reported; no permission, visibility, paid-plan or deployment settings were changed.

## Readiness and next action

Presentation frontend: built and locally exercised, ready for user review. Full SaaS MVP: incomplete and not released. All product operations shown in the UI are simulated; no real AI diagnosis, validation run or production action occurred. Submit the UI PR, report its link, then stop until the user chooses the next priority.
