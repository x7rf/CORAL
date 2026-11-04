# GitHub configuration and delivery controls

## Inspected state

Repository: https://github.com/x7rf/CORAL (private). Reverified 2026-11-04: main at 22b9ecf3b0b279fb6bd6fb57f209d6739942eaf6 has merged PR #19 documentation. UI is separately delivered in draft PR #22. Local foundation and CI are proposed under #21. main reports protected=false. Account permissions report read/push/triage/maintain/admin, but effective connector permissions are endpoint-specific. Branch-protection details returned 403 integration access denied. Rulesets returned a plan restriction requesting Pro or public visibility. Repository Projects capability is enabled; no board was verified. These settings have not been changed.

## Proposed configuration after owner review

- Keep repository private. Do not upgrade, purchase, transfer, or change visibility without approval.
- Require PRs and human approval for main; dismiss stale approvals/review the latest meaningful changes, resolve review discussions and prevent force pushes/deletion/direct pushes where supported.
- Keep auto-merge disabled. An automated review is supplemental to human review.
- Require actual CI checks once they exist and are observed to run: formatting/lint, static analysis, build/unit/integration and relevant security/contract checks. The proposed workflow jobs are Baseline integrity, Frontend quality and Local core foundation. Require these only after successful actual runs and protection becomes available.
- CI permissions should be least privilege; untrusted PR jobs receive no deployment secrets. Pin reviewed external actions when workflows are introduced. Use approved protected deployment environments and separate explicit production approval where supported.
- x7rf approved ownership/review routing (DEC-12); CODEOWNERS routes all files to x7rf. It does not enforce reviews. The private security-report channel is still unconfirmed; do not invent a public address.
- Proposed labels: type:docs/feature/bug/decision, priority:p0/p1/p2, status:blocked, phase:01 through phase:14. These are suggestions, not configured labels.
- Use a project board where available with Backlog, Ready, In Progress, In Review, Blocked and Done. Creating a board is not claimed here; the issue index is the available tracking fallback.

## Enforcement limitation

Tracking [#4](https://github.com/x7rf/CORAL/issues/4). Owner chose to keep the repository private and defer integration until protection is available. An eligible path must be configured and verified with effective access before integration. Isolated branch implementation, tests and draft PRs may continue; it is not equivalent to enforced protection. No assumption that admin account metadata grants connector settings rights. No paid commitment or security-policy exception is silently approved.

## Issue and PR conventions

Templates in .github provide engineering task, defect, decision and PR records. Templates become default-branch UI options only after human merge. Initial phase issues contain ordered packages and are coordination epics; before implementation, split a package into smaller issue(s) if needed while preserving dependency/acceptance links. The initial issue set explicitly records blockers and creates no implementation authorization. See [issue index](../planning/ISSUES.md).

## Verification before integration

Re-read effective rules for main and applicable dependency branches; require PR/review/check enforcement, block direct and force pushes/deletion, and verify bypass behavior with an owner-approved test. Do not probe by attempting a destructive main push. Verify the selected workflow contexts on the intended PR head. Required human review remains independent of CODEOWNERS, which cannot make a PR author self-approval count as an independent GitHub review; configure an eligible human reviewer if GitHub policy requires another account. Until enforcement is demonstrated, neither #4 nor Phase 1 is closed.

The CI workflow has read-only contents permission, full-commit action pins, no environment secrets/deploy jobs, and does not use pull_request_target. Future external-contributor execution/billing and repository Actions settings still need owner policy before accepting untrusted contributions.
