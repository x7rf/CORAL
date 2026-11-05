# Immutable operation registration — P02B.2

Issue [#30](https://github.com/x7rf/CORAL/issues/30), parent [#6](https://github.com/x7rf/CORAL/issues/6). This is the foundational operation-record slice of roadmap P02B, built on the [versioned envelope](OPERATION-CONTRACT.md). It is a pure Java value object used with synthetic local fixtures. No database, network listener, execution lifecycle, producer identity or customer processing is activated.

## Contract and measurable acceptance

`RegisteredOperation` preserves the original immutable envelope and registration timestamp. Its original logical operation, tenant, project, correlation, kind, policy version, contract version and deadline cannot change on a consistent subsequent delivery. Extending a deadline or changing policy under the same registration fails; a later authorized operation would require a separately governed identity. This package grants no such authority.

Registration requires creation <= registration < deadline. Delivery observation requires creation <= receipt < deadline, receipt >= registration and creation >= original creation. Times must eventually come from the trusted receiving service's clock; passing a caller-supplied time is not an authorization mechanism. These are strict local checks with no clock-skew allowance. A future transport must qualify clock behavior before activation.

An identical original message is classified `ORIGINAL_MESSAGE_REPLAY`. Reusing its message ID with changed contents fails. Another message with the same immutable binding is classified `CONSISTENT_MESSAGE`; this does **not** assert that it is new, authenticated, authorized or safe to execute. No messages are dispatched and no retry budget is consumed. Errors use fixed text without identifiers or message contents.

The record has no mutation method, collection, thread, I/O or unbounded processing. It retains only the first envelope, not customer payloads or a growing message history. Registration evidence is not a durable audit log. A caller could construct multiple conflicting records: atomic storage uniqueness and access checks are still required before admission. In particular, comparing tenant IDs does not establish membership or implement COR-SEC-001.

## Dependency order

1. **This package:** immutable registration and consistency rules, before selecting an operation storage boundary.
2. **Next P02B slice:** local-only operation storage contract and atomic registration semantics using synthetic fixtures, including same-key races, tenant-scoped lookup/conflict tests and immutable evidence. Qualify schema/migrations and database isolation in a separate approved persistence package; do not enable a database merely by adding this record. Do not invent a second repair/deployment state machine.
3. **Admission prerequisites:** authenticated producer identity and server-derived tenant/project authorization must be enforced together before any public admission endpoint, UI wiring or job execution. Identity alone does not confer tenant access. P02C service authentication and P03 tenant membership remain dependencies.
4. **Delivery prerequisites:** durable transactional inbox/outbox, every-message deduplication, crash/replay tests and bounded retry accounting follow the authoritative record/storage and authenticated authorization boundaries. P04 owns workflow/approval policy; AI cannot bypass it.

No dependency is considered satisfied by this value contract. Operation processing, lifecycle transitions, durable audit, retry execution and external effects remain absent. ADR-0002 stays proposed; this package does not accept a workflow provider or delivery infrastructure.

## Clause traceability

All entries are **partial supporting evidence**, not full requirement completion. The SRS and ownership dispositions are unchanged.

| Requirement | Evidence in this package | Remaining obligation |
|---|---|---|
| COR-DAT-001 | Stable operation and tenant/project identifiers plus original/registration timestamps | Persisted domain records, access rules and applicable lifecycle state |
| COR-DAT-002 | Original policy/version context is immutable across delivery checks | Durable historical evidence and other applicable tool/configuration/model versions; protected references/retention |
| COR-INT-003 | Reuses version 1 envelope; binding comparison preserves version/correlation/scope | Structured wire APIs, other contextual IDs and compatibility qualification |
| COR-INT-005 | Explicit first-message replay classification, identity-conflict and expiry rejection | Authentication, durable deduplication of every message, retries, failure observability |
| COR-ARC-005 | Small documented contract with tested conflict/time behavior | Full component timeout/retry/recovery contracts and compatibility tests |
| COR-SEC-001 | Cross-tenant binding rejection tested as defense in depth | Authenticated membership, tenant authorization and storage isolation; **not implemented** |

Acceptance evidence: [P02B.2 validation](../testing/P02B2-VALIDATION.md). Neither these records nor successful tests authorize integration while main remains unprotected.
