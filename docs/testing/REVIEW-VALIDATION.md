# Review findings and corrections — 5 November 2026

Scope: full 28-file [PR #22](https://github.com/x7rf/CORAL/pull/22) and 31-file [PR #23](https://github.com/x7rf/CORAL/pull/23) inventories/diffs, issue #24. Both remain drafts and have no submitted human reviews or discussion comments. PR #23's implementation and final evidence commits each passed all three CI jobs; PR #22 had no standalone workflow. Main remains unprotected, so integration is deferred.

The repository source was compared to the reviewed PR #23 tree, including the SRS, frontend lockfile and Java build. All 69 blobs matched. The frontend lockfile has 230 package records and all package dependencies with a resolved URL use the npm registry and SHA-512 integrity. This checks declared origins and hashes; it does not establish dependency safety. The full diff was reviewed for mock/live boundaries, trust boundaries, ownership and decision wording, tests and workflows.

| Finding | Correction | Evidence |
|---|---|---|
| APR-008, ADP-009, VIN-025 and GOV-003 had whole-row future labels despite embedded current obligations | Keep current obligations in P04/P05/P08/P13; retain future portions separately. Ownership ledger follows SRS scope. | Independent SRS clause guards and coordinated-drift negative test; 273 rows, same unchanged SRS hash |
| Chart coordinates/time narration disagreed with its 30 published observations | Derive points from one data series and the labelled axis; show 320 ms peak at 09:20, 124 ms final at 09:56, and incident record at 09:42. | Render/geometry tests |
| Environment and attention filters could hide every row without an empty state | Reuse one visible-incident selector for rows and empty indication. | Filter tests |
| Rejected approval could retain a navigation count; dialogs lacked a programmatic title | Share pending predicate; bind dialog title with `aria-labelledby`. | Model and server-render tests |
| Roadmap/issue index retained documentation-only language | Update status to current authorization while keeping roadmap gates. | Link/status review |

Local validation: `python3 scripts/validate_baseline.py`; six Python baseline tests; frontend ESLint, eight Vitest tests and production build all passed. CI for this review branch is tracked in its draft PR. The fixes are to review evidence and the simulated UI; no live backend authority or SRS text changed. Full accessibility and browser qualification remain later gates.
