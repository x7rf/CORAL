# ADR-0001 — Modular core and explicit trust boundaries

Date: 2026-11-03 (Asia/Riyadh).
Status: Proposed.
Requirements: COR-ARC-001–009; COR-PRD-006/007; COR-QLT-001/002.

## Context

The SRS requires independent responsibility and hostile-code boundaries but rejects unjustified infrastructure expansion.

## Proposed decision

Propose a modular Java/Spring core with separate workflow, AI, untrusted execution and privileged deployment boundaries. Use Python for specialized AI, PostgreSQL and controlled object storage. Initial contracts are customer-language-independent.

## Alternatives considered

One process for everything would collapse trust boundaries; a microservice per module adds coordination and operating cost before evidence supports it.

## Consequences and validation

Independent scaling and deployment are possible where justified; versioned contracts, authenticated calls and clear state ownership are required.

## Approval and unresolved details

DEC-01/02/05/10; exact versions, infrastructure, cost and region remain open.
No scope change is authorized. Record reviewer, date and linked approval before marking Accepted. If superseded, preserve history and link the replacement.
