# Presentation UI traceability

This supplement links the UI milestone to the unchanged SRS. It does not replace the 273-row baseline matrix or grant full requirement acceptance. Status **UI** means implemented for fixtures; **partial** identifies clauses beyond this presentation. Verification: [UI validation](../testing/UI-VALIDATION.md). Implementation: `frontend/src/App.tsx`, `components.tsx`, `model.ts`, `style.css`; issue #20.

| Requirements | Presentation evidence | Status / remaining work |
|---|---|---|
| COR-UX-001–003 | Restrained hierarchy, explicit evidence/AI distinction and demo disclosures | UI; no platform behavior claim |
| COR-UX-004–008 | Central brand/semantic tokens, dark surfaces, teal actions, text badges | UI; full pairing audit still needed |
| COR-UX-009 | CSS variables separate color roles | Partial; no light theme |
| COR-UX-010–011 | Bundled Inter/JetBrains Mono, responsive type, line numbers and diff markers | UI; localization and zoom audit pending |
| COR-UX-012–014 | Sidebar/header, cards, controls, tables, native dialogs, toasts, chart | UI; complete design-system catalog and tooltips remain extensible |
| COR-UX-015 | Incident/evidence/approval/diff/validation/workflow/history views | UI fixture scenario |
| COR-UX-016–018 | Health/critical intervention first, qualified metrics, operational chart and data disclosure | UI; real measurements/live data deferred |
| COR-UX-019 | Nine-stage flow with two gates and failed/live/recovery separation | UI; unit and browser checks |
| COR-UX-020–021 | Incident context, evidence, investigation uncertainty and simulated recommendation | UI; actual provenance/investigation engine deferred |
| COR-UX-022 | Focused side-by-side diff, filename, original/candidate, line numbers, +/- markers | Partial; lexical syntax highlighting and arbitrary multi-file review not yet implemented |
| COR-UX-023 | Separate build/unit/integration/regression/security/isolation/performance categories | UI; all results explicitly simulated, real gate runner deferred |
| COR-UX-024 | Separate plan/release context, confirmation, rationale, approve/reject/change | UI; no server-side approval authority |
| COR-UX-025 | Awaiting release, deployed/unverified, resolved and recovered/open labels | Partial; full unknown/timeout/failed recovery variations require provider integration |
| COR-UX-026–027 | In-place updates, local chronological history, fixture times/source freshness | Partial; durable/live attributed audit and timezone conversion deferred |
| COR-UX-028–030 | Labeled forms, confirmations, feedback, loading/empty/error preview selector | UI; complete accessibility evaluation pending |
| COR-UX-031–033 | Landing hero, product concept, capabilities, reliability boundaries and CTA | UI; dark-first marketing only; light marketing palette DEC-08 remains open |
| COR-UX-034 | Desktop/mobile responsive shell, contained wide tables/diffs | UI; checked primary pages at 390px and desktop |
| COR-UX-035–036 | Native keyboard/labels/dialogs, focus styles, non-color cues, reduced motion | Partial; no WCAG certification claimed |
| COR-WEB-004 | Persistent presentation/demo disclosure, fictional finding, no actual AI/deployment claim | UI presentation boundary |

All other SRS requirements retain their baseline status. Dashboard, project, monitoring, vulnerability, diagnosis, repair, verification, approval, release, recovery, reporting, identity and integration screens illustrate corresponding workflows; rendering them does not implement those subsystems. CAT-26 is only partially evidenced and remains open for complete product/accessibility acceptance.
