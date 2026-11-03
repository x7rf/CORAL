# ADR-0006 — Human-reviewed documentation and delivery gates

Date: 2026-11-03 (Asia/Riyadh).
Status: Proposed.
Requirements: COR-QLT-001/004–006; COR-OPS-001/005; user development instructions.

## Context

The repository initially contains only README. The user authorized documentation-only preparation and requires human merge and production approval.

## Proposed decision

Use issue-linked feature branches, requirements/evidence updates and human-reviewed PRs. This change imports the SRS unchanged and creates planning only. Propose required CI checks and branch enforcement after owner review; no app code, merge or deploy now.

## Alternatives considered

Direct main pushes or automatic merge would violate explicit instructions. Procedural review does not replace enforced repository protection.

## Consequences and validation

Main protection is currently reported disabled; integration/plan restrictions remain. Keep repository private and request approval for paid commitments or policy changes.

## Approval and unresolved details

Documentation/branch/issue/PR creation is authorized. This ADR remains proposed for durable project governance; no settings are changed.
No scope change is authorized. Record reviewer, date and linked approval before marking Accepted. If superseded, preserve history and link the replacement.
