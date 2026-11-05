# P02B.3 — local atomic operation storage

Issue [#32](https://github.com/x7rf/CORAL/issues/32), parent #6. Reviewed all seven changed files of draft [PR #31](https://github.com/x7rf/CORAL/pull/31), head `96659d2c7e214cafd220058e3802f83e9de28018`; its [CI](https://github.com/x7rf/CORAL/actions/runs/42003412329) passed and no human review was submitted. All 81 tracked blobs matched the local snapshot before editing. This branch builds on that reviewed head; main remains unchanged and unprotected.

## Contract and security boundary

`LocalOperationStore` is a package-private, non-Spring, synthetic in-memory store with no application caller. It samples an injected receiver clock inside a synchronized registration section. Lookup and registration share the same lock. A stable logical ID identifies one immutable registration across the store; conflicting tenant/project/policy bindings are rejected rather than creating another record. Consistent messages return the original record with `created=false`, even at capacity. This flag is not authorization or an execution/delivery decision.

Reads require tenant, project and operation IDs; wrong scope and missing records both return empty. These arguments are filters, **not authenticated identity**. No unscoped read/list/update/delete exists. Constructor capacity is 1–1024 records, an engineering bound for this local fixture, not a customer quota. Full capacity rejects new records; expiry does not evict/rebind identity. Original policy/time evidence remains readable after expiry, while delivery checks reject expired work. Errors contain no identifiers or payloads.

This package precedes any admission path. Producer authentication and server-derived tenant/project authorization must be implemented and tested before an application can expose this boundary. It does not implement COR-SEC-001/002 or an authorization policy. No database, external provider, customer payload, lifecycle execution or durable retry is enabled. State disappears on restart; never use it for real deduplication or audit. Future persistence needs transactional uniqueness, migration/isolation and crash tests; future delivery needs every-message deduplication and bounded retries. Do not expose cross-tenant registration conflicts through an unauthenticated endpoint.

## Partial requirement evidence

| Requirement | Local evidence; remaining scope |
|---|---|
| COR-DAT-001/002 | Atomic stable-ID registration, scoped reads and immutable original policy/timestamps; durable domain records, access rules and lifecycle remain pending |
| COR-INT-005 | Concurrent duplicate/conflict checks reuse P02B.2; authentication, durable delivery and retries remain pending |
| COR-ARC-005 | Isolated contract with capacity/time/conflict behavior tested; no version-1 envelope change |
| COR-SEC-001/002 | Negative tenant/project lookup/rebinding tests only; authenticated membership and database isolation remain unimplemented |

## Verification — 5 November 2026

Local Temurin 21.0.4 / Maven 3.10.0 offline `clean verify`: **25 Java tests passed**, no failures/errors/skips; packaging and Enforcer checks passed. Ten new tests cover immutable evidence, scoped lookup, isolated scope/policy conflicts, expiry/future timestamps, capacity, three eight-thread barrier races, invalid input and absence from Spring startup. Thread waits are bounded and executors closed; races do not rely on sleeps.

Baseline validator and **six Python tests passed**, preserving the SRS hash and 273 ownership/traceability records. Frontend, dependencies and workflows are unchanged. Final-head CI results are recorded on #32 and its draft PR after execution; local results are not a substitute for CI. No full requirement or phase is complete.

Next: a separately reviewed local authenticated-admission/tenant-authorization boundary with deny-by-default tests before wiring storage. Durable persistence, delivery and retry execution remain separate packages. Main integration remains deferred until repository protection is available.
