# ADR-0001 — Modular core and explicit trust boundaries

Date: 2026-11-03 (Asia/Riyadh).
Status: Accepted for the local foundation direction only (2026-11-04, x7rf).
Requirements: COR-ARC-001–009; COR-PRD-006/007; COR-QLT-001/002.

## Context

The SRS requires independent responsibility and hostile-code boundaries but rejects unjustified infrastructure expansion.

## Decision

Use a modular Java/Spring core with separate workflow, AI, untrusted execution and privileged deployment boundaries. Python remains the SRS direction for specialized AI and PostgreSQL is the approved later persistence direction. Controlled object storage is proposed for future protected artifacts; its provider and processing policy are not selected. Initial contracts are customer-language-independent.

## Alternatives considered

One process for everything would collapse trust boundaries; a microservice per module adds coordination and operating cost before evidence supports it.

## Consequences and validation

Independent scaling and deployment are possible where justified; versioned contracts, authenticated calls and clear state ownership are required.

## Approval and unresolved details

DEC-01/02/05/10; exact versions, infrastructure, cost and region remain open.
Approval evidence: [owner decision record](../../planning/CONTINUATION.md). The owner approved Java 21/Spring Boot, later PostgreSQL and separate trust boundaries. Python/provider/infrastructure details remain unqualified; this acceptance does not approve all other ADRs, customer processing or production activation. No scope change is authorized. Preserve history if superseded.
