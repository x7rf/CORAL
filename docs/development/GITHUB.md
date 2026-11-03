# GitHub configuration and delivery controls

## Inspected state

Repository: https://github.com/x7rf/CORAL (private). Inspection baseline: eaffef1b63f1a7aed30c96e67528f57e7d25d45c, one README, no application/test/workflow files. main reports protected=false. Account permissions report read/push/triage/maintain/admin, but effective connector permissions are endpoint-specific. Branch-protection details returned 403 integration access denied. Rulesets returned a plan restriction requesting Pro or public visibility. Repository Projects capability is enabled; no board was verified. These settings have not been changed.

## Proposed configuration after owner review

- Keep repository private. Do not upgrade, purchase, transfer, or change visibility without approval.
- Require PRs and human approval for main; dismiss stale approvals/review the latest meaningful changes, resolve review discussions and prevent force pushes/deletion/direct pushes where supported.
- Keep auto-merge disabled. An automated review is supplemental to human review.
- Require actual CI checks once they exist and are observed to run: formatting/lint, static analysis, build/unit/integration and relevant security/contract checks. Do not require fictional check names or add executable workflows in this documentation-only change.
- CI permissions should be least privilege; untrusted PR jobs receive no deployment secrets. Pin reviewed external actions when workflows are introduced. Use approved protected deployment environments and separate explicit production approval where supported.
- Add CODEOWNERS only after owners/review routing are agreed (DEC-12). Do not invent reviewer accounts or private security contacts.
- Proposed labels: type:docs/feature/bug/decision, priority:p0/p1/p2, status:blocked, phase:01 through phase:14. These are suggestions, not configured labels.
- Use a project board where available with Backlog, Ready, In Progress, In Review, Blocked and Done. Creating a board is not claimed here; the issue index is the available tracking fallback.

## Enforcement limitation

Tracking [#4](https://github.com/x7rf/CORAL/issues/4). Owner must decide and configure an eligible protection path, then verify it with effective access. Procedural branch-only work can continue for documentation; it is not equivalent to enforced protection. No assumption that admin account metadata grants connector settings rights. No paid commitment or security-policy exception is silently approved.

## Issue and PR conventions

Templates in .github provide engineering task, defect, decision and PR records. Templates become default-branch UI options only after human merge. Initial phase issues contain ordered packages and are coordination epics; before implementation, split a package into smaller issue(s) if needed while preserving dependency/acceptance links. The initial issue set explicitly records blockers and creates no implementation authorization. See [issue index](../planning/ISSUES.md).
