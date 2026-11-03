# ADR-0002 — Durable business workflow and deterministic authority

Date: 2026-11-03 (Asia/Riyadh).
Status: Proposed.
Requirements: COR-WF-001–005; COR-APR; COR-RET; COR-STA.

## Context

Human waits, restarts and retries must preserve bounded authority and distinguish external unknown outcomes.

## Proposed decision

Retain Temporal Java business workflows, backend-authenticated approvals/policy, and bounded LangGraph reasoning. Use stable operation identity, explicit retry caps, transactional delivery and external reconciliation. Models never authorize release.

## Alternatives considered

A second release lifecycle in LangGraph risks divergent authority. In-memory orchestration loses waits/counters. Durable activities alone do not guarantee exactly-once external effects.

## Consequences and validation

Replay compatibility and reconciliation tests are required; state ownership must remain explicit across database and workflow history.

## Approval and unresolved details

DEC-03/06/07/11; outbox/inbox is a proposed delivery design, not a claim of existing implementation.
No scope change is authorized. Record reviewer, date and linked approval before marking Accepted. If superseded, preserve history and link the replacement.
