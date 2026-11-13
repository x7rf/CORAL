# UI milestone verification

Date: 4 November 2026 (Asia/Riyadh). Scope: frontend presentation, issue #20. The displayed sample build/test/security results inside CORAL are mock product data and are **not** these engineering checks.

## Executed automated checks

Environment: Node 24.21.0, npm 11.19.0. Commands executed from `frontend/` after the final source fixes:

| Check | Result |
|---|---|
| `npm run build` | Passed: TypeScript + Vite 7.3.7 production build |
| `npm run lint` | Passed: ESLint, no errors |
| `npm test` | Passed: 5 Vitest 5.1.0 tests in one file |
| `npm audit --json` | Passed: 0 known vulnerabilities across the final dependency tree |

The tests verify that plan approval cannot be skipped; candidate validation and release approval cannot be bypassed; deployment does not imply resolution; recovery keeps the incident open; rejection/change requests block progression; and incident search/severity filtering works. They are unit tests, not an automated browser E2E suite.

## Executed browser checks

Used the in-app browser against the local app and built production preview. Visually inspected dashboard, projects, incident detail, healing and patch screens, supporting settings and the landing page. Exercised:

- Plan approval reason/confirmation → generation → isolated validation → release approval → deployment → failed live check → recovery; observed recovered/open incident outcome.
- Incident search to no results, then Atlas/Critical filter and incident detail navigation.
- Three-step onboarding and local creation of a fourth project.
- Primary navigation, section selectors, patch diff and validation presentation.
- Reports CSV downloaded successfully; privacy, terms and support page navigation.
- Google sign-in unavailable feedback and demo entry without credential collection.
- Error preview → Restore sample data; notification acknowledgement and Escape dismissal.
- Mobile navigation and layout at 390×844; no document horizontal overflow after the table containment fix on dashboard, projects, incidents, healing, vulnerabilities, reports, project settings or workspace. Desktop inspected at approximately 1440×1000 and the default laptop width.
- Clean production-preview console inspection: no warning/error entries returned for the final page-navigation check.

Defects corrected during review: mobile table's screen-reader label escaped its scroll container; failed live-verification timeline was styled completed; route labels were ambiguous; all demo integrations shared a toggle; settings lost editable state; approval rationale leaked into non-decision history; hot reload recreated the React root. Bootstrap now lives separately from App.

## Limits and remaining review

No critical defect observed in the rehearsed journey. Full automated E2E regression, real screen-reader review, every contrast pairing, 200/400% zoom, all browser/device combinations and complete WCAG 2.2 AA certification remain unverified. Native labeled controls, visible focus, keyboard-operable buttons, Escape-capable dialogs, textual state labels and reduced-motion styling are present, but those features alone do not establish compliance. Performance/SLO targets, real security checks, authentication/tenant-negative tests and backend integration checks are out of scope and not claimed.

A failed command initially ran from the workspace tooling folder rather than `frontend/`; it was corrected and all three application checks passed in the proper folder. An old development preview stopped between sessions; the built production preview was restarted for final browser verification. No production deployment occurred.

## Dependency remediation

The initial audit found 14 affected development-package entries, including critical test-runner transitive advisories. Updated Vitest to 5.1.0 and ESLint/@eslint/js to 10.x, and overrode minimatch to ^11.0.1. The [minimatch advisory](https://github.com/advisories/GHSA-g3hv-75wg-m249) identifies 11.0.1 as patched; the [Tinypool advisory](https://github.com/advisories/GHSA-85c8-ppgw-ccpr) affected the old runner dependency. The final tree no longer reports either issue. The glob override crosses a major version; actual lint/build/test checks pass with it, but future tool upgrades should remove the override when upstream ranges include the fix. No rules or assertions were disabled. ESLint 10 caught an unused initial assignment, which was corrected before rerunning all checks.

GitHub Actions/hosted CI was not added or executed in this frontend-only delivery. Results above are actual local checks, not remote CI claims.
