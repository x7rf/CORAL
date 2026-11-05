# P02B.1 contract validation — 5 November 2026

Task [#28](https://github.com/x7rf/CORAL/issues/28). Local clean Java 21/Maven 3.10 build passed ten JUnit tests, including four envelope tests. Tests verify explicit rejection of unsupported versions, nil tenant identity, confused message/operation identities, nonpositive lifetime and malformed operation metadata. They also demonstrate separate message IDs for two deliveries of one logical operation with stable correlation, tenant, project and policy references.

Maven Enforcer kept web/database/workflow dependencies absent. The packaged local bootstrap still exits successfully and rejects non-local startup settings; the new contract has no Spring bean, API, transport or storage side effect. The unchanged SRS and 273-owner baseline guard, six Python tests, and frontend checks are included in task-branch CI. Record the hosted run outcome on #28 after it completes; a local pass alone is not hosted evidence.

Limit: immutable field validation does not authenticate the producer, establish tenant membership, deduplicate messages, persist retries, schedule work or prove secure delivery. These remain P02B/P02C/P03/P04 gates. No whole COR-INT-003/005, COR-SEC-001 or P02 phase acceptance is claimed.
