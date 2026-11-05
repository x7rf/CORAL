# CORAL local core foundation

Issue [#21](https://github.com/x7rf/CORAL/issues/21), a bounded portion of P02A. This executable verifies the Spring application wiring and then closes. It has **no HTTP interface, persistence, authentication, tenant data, repair execution or provider integration**. Do not connect the presentation UI to it or advertise a working backend.

## Local verification

Install Temurin **21.0.13+9** and set `JAVA_HOME` to that installation. The Maven wrapper selects **3.10.0** with a pinned distribution checksum. From `backend/`:

```sh
sh mvnw --batch-mode --no-transfer-progress clean verify
java -jar target/coral-core-0.1.0-SNAPSHOT.jar --spring.main.banner-mode=off
```

The first run needs Maven Central access. A disconnected or failed dependency download is a failed check, not a pass. Windows wrapper is included but Windows execution is not yet verified. macOS ARM64 is the initial local test platform; Linux is separately checked in GitHub Actions.

## Local startup boundary (P02A.2)

`com.coral.core.bootstrap` owns the local startup mode. Without settings, or with `--coral.runtime.mode=local --spring.profiles.active=local`, the executable validates wiring and exits. Any other runtime mode or active profile fails startup with a generic error that does not echo the supplied mode. This is a safety boundary for the current bootstrap, not production authorization or a substitute for tenant security. Neither a production profile nor a provider is configured in this package. The existing exclusion of HTTP/database/workflow dependencies remains enforced by Maven and tested at runtime.

Run `java -jar target/coral-core-0.1.0-SNAPSHOT.jar --coral.runtime.mode=production` to observe a nonzero exit; never treat that as a deployable production service. For the positive smoke test, use the command above with the default local mode. Change this boundary only in a focused later-phase task that provides real identity, tenant authorization, deployment and security qualification.

Spring Boot **4.1.2** pins its dependency/plugin platform. Maven Enforcer **3.6.2** checks the selected Java/Maven lines and forbids web, database and workflow dependencies in this task. Adding them later requires a focused issue with security gates and tests; the restriction is deliberately temporary, not a permanent architecture limitation. The exact Java patch is pinned in CI; local Enforcer requires major version 21 and local evidence records the patch.

## Boundaries and dependency rationale

`com.coral.core` is the composition root. Add real domain modules when their tasks supply behavior; empty service scaffolds would provide no evidence. The existing frontend is a separate build. Workflow, Python AI, untrusted customer builds and privileged deployment remain separate trust boundaries. No dependencies on those runtimes or SDKs are introduced here. PostgreSQL is an accepted future persistence direction, not an initialized database.

Spring Boot starter supplies configuration/lifecycle; the test starter supplies JUnit and AssertJ/context testing; Enforcer guards compatibility and accidental activation. They use Apache-licensed Spring/Maven/JUnit ecosystem components (JUnit EPL-2.0; inspect transitive licenses before distribution). Temurin uses GPLv2 with Classpath Exception. A dependency vulnerability/complete license review remains required before any release; successful compilation is not security qualification.

Version changes must update the parent/wrapper/CI pins together, rerun clean build, startup and dependency-boundary tests, and document migration/compatibility. Core versions do not establish customer adapter support.

## Next package

P02B.2 adds [immutable operation registration](../docs/architecture/OPERATION-REGISTRATION.md) and delivery-consistency checks without storage or execution. Next establish the local atomic storage contract before authenticated admission and durable delivery. See its clause-level limits and [test evidence](../docs/testing/P02B2-VALIDATION.md).

The local [versioned operation envelope](../docs/architecture/OPERATION-CONTRACT.md) adds a pure value contract in P02B.1. It does not transmit or store events. Review the owner/architecture record and satisfy integration protection before integration. Complete P02B tenant-safe records/migrations and protected artifact references before exposing APIs. P02C supplies durable audit/delivery and service authentication. No security, identity or authorization policy is bypassed by this non-networked bootstrap.
