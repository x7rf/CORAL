# ADR-0005 — Evidence-bound supervised release and recovery

Date: 2026-11-03 (Asia/Riyadh).
Status: Proposed.
Requirements: COR-CAN; COR-VAL; COR-APR; COR-DEP; COR-REC.

## Context

A patch, passing check or completed deployment alone cannot establish resolution. Recovery targets may become unsafe.

## Proposed decision

Bind immutable candidates and checks to artifact/environment/policy. Revalidate approval/authority/drift before release. Resolve only on live health and original-incident acceptance. Require present eligibility and preauthorization for recovery.

## Alternatives considered

Approval of a mutable branch and automatic rollback to any old healthy version cannot satisfy the stated safety conditions.

## Consequences and validation

Artifact provenance, compatibility and external-state observations must be retained. No automatic destructive database migrations; no claimed reversal of payments/messages.

## Approval and unresolved details

DEC-03/07; supervised approval baseline retained; future low-risk automation needs separate qualification.
No scope change is authorized. Record reviewer, date and linked approval before marking Accepted. If superseded, preserve history and link the replacement.
