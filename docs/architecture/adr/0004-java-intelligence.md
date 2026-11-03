# ADR-0004 — Java/Maven first and continuous intelligence

Date: 2026-11-03 (Asia/Riyadh).
Status: Proposed.
Requirements: COR-ADP-001–010; COR-VUL; COR-VIN; RES-29–32.

## Context

MVP is Java 21/Spring Boot/Maven, while core contracts must support future languages and independent vulnerability sources.

## Proposed decision

Retain versioned adapter contracts, CycloneDX SBOMs, OSV/NVD MVP connectors and reusable PostgreSQL intelligence storage. Use reverse indexing plus scheduled/on-demand reconciliation and explicit provenance/freshness/uncertainty.

## Alternatives considered

Every ecosystem/source in MVP conflicts with the phased SRS. Name-only package matching and commit-only scanning fail affectedness and continuous monitoring requirements.

## Consequences and validation

Adapter conformance fixture demonstrates extension without a second production repair engine; ingestion/version-range and coverage contracts require qualification.

## Approval and unresolved details

DEC-01/13/14/15; two-source MVP interpretation remains proposed pending DEC-13 confirmation.
No scope change is authorized. Record reviewer, date and linked approval before marking Accepted. If superseded, preserve history and link the replacement.
