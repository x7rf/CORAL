# ADR-0003 — Tenant and hostile-code isolation

Date: 2026-11-03 (Asia/Riyadh).
Status: Proposed.
Requirements: COR-SEC; COR-EXE; COR-ADP-008; COR-VIN-031/032/034.

## Context

Customer builds, plugins, dependencies and generated patches can be malicious; public intelligence sharing must not expose tenant inventories.

## Proposed decision

Require server-derived tenant authority across APIs/jobs/storage; separate public intelligence from tenant links; use ephemeral restricted execution outside core/AI and separate production credentials. Evaluate gVisor or microVM against the threat model; propose RLS defense-in-depth.

## Alternatives considered

Ordinary Docker packaging or Kubernetes selection alone is not isolation qualification. Per-tenant databases are not selected without scale/security evidence.

## Consequences and validation

Resource/egress/cleanup/credential/cache controls need negative tests; operational ownership and compatibility affect platform choice.

## Approval and unresolved details

DEC-05/10; no authentication/security-policy change or isolation product is approved by this ADR.
No scope change is authorized. Record reviewer, date and linked approval before marking Accepted. If superseded, preserve history and link the replacement.
