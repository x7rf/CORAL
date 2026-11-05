# Local operation envelope — P02B.1

Issue [#28](https://github.com/x7rf/CORAL/issues/28). This is a **Java value contract**, not a published API, event transport, authenticated operation or persisted record. It is a bounded part of the roadmap's P02B package under COR-INT-003/005 and COR-ARC-005; tenant authorization remains COR-SEC-001 work in later packages.

Version 1 has ten fields: contract version; unique message ID; logical operation ID; correlation ID; tenant ID; project ID; creation and deadline timestamps; operation-kind identifier; policy-version reference. UUIDs must be nonzero; message and logical-operation IDs must differ; deadline must follow creation. Only the current version is accepted. Operation kind and policy-version references have bounded printable syntax. The envelope contains **no credentials, source text, logs, artifact payload or endpoint**.

Each delivery needs a distinct message ID. A retry of one logical operation retains its logical-operation, correlation, tenant and project IDs; the future durable inbox/outbox and authorization layers must enforce that relationship. Current constructors cannot prove the caller's identity. The future authenticated producer must derive tenant/project scope from verified membership and revalidate policy/authority. Receivers must reject unsupported versions, duplicates, expired work and cross-tenant scope using durable state and authenticated transport. None of those runtime protections are claimed here.

P02B's remaining records/migrations, protected artifact references and API serialization are still unimplemented. Before version 2, publish a migration and compatibility matrix and contract fixtures. No external provider or customer data is processed by this package.
