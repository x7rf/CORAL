# Local foundation validation — 2026-11-04

Issue [#21](https://github.com/x7rf/CORAL/issues/21), partial P02A evidence. This does not qualify the SaaS MVP, customer adapter, hostile-code isolation or production deployment.

| Check actually executed | Result | Evidence / limitation |
|---|---|---|
| `python3 scripts/validate_baseline.py` | Pass | SRS SHA-256 unchanged; exact 273 requirement sets and ownership/scope/phase agreement |
| `python3 -m unittest discover -s scripts -p 'test_*.py' -v` | 5 passed | Includes byte-change, duplicate/missing requirement, owner and scope-drift rejection |
| Frontend `npm run lint`, `npm test`, `npm run build` | Pass; 5 tests | Reused existing installed lockfile dependencies; no frontend source changed. Fresh installation is a separate CI check |
| Core wrapper `clean verify` | Pass; 3 tests, zero skipped | [Build log](evidence/foundation/core-build.log); startup without database/providers, excluded transports, entrypoint close |
| Packaged `java -jar … --spring.main.banner-mode=off` | Exit 0 within 30-second bound | [Smoke log](evidence/foundation/core-smoke.log); no service credentials or live integration |
| Second offline clean build using same tool versions | Pass; identical executable archive hash | [Rebuild log](evidence/foundation/core-rebuild.log) and [runtime manifest](evidence/foundation/runtime-manifest.json) |
| GitHub-hosted CI | Pending at initial publication | Must record actual run outcome separately; local pass is not remote evidence |

Local runtime: Temurin 21.0.13+9, Maven 3.10.0, macOS ARM64. Official Adoptium archive SHA-256 was verified before extraction. Maven ZIP was checked against its official SHA-512 and its SHA-256 is pinned in the wrapper. Spring Boot 4.1.2 and Enforcer 3.6.2 resolved successfully from Maven Central. Plugin versions inherit the pinned Spring parent except explicit Enforcer/wrapper pins. Runtime library inventory is recorded without secrets or customer data.

Version sources: [Spring system requirements](https://docs.spring.io/spring-boot/system-requirements.html), [Maven maintained releases](https://maven.apache.org/docs/history.html), [Maven Central Boot metadata](https://repo.maven.apache.org/maven2/org/springframework/boot/spring-boot-starter-parent/maven-metadata.xml), [Adoptium Java 21 release](https://github.com/adoptium/temurin21-binaries/releases/tag/jdk-21.0.13%2B9). Versions were also qualified by artifact resolution and executed builds; documentation alone was not treated as compatibility proof.

## Partial requirements evidence

- COR-ARC-001/002: composition root/build exists; modular business capabilities and separate runtime implementations remain pending.
- COR-ARC-003: this build excludes customer execution and deployment components; there is no implemented hostile worker boundary to qualify yet.
- COR-ARC-007: pinned tools, verified local compatibility and deterministic rebuild. Customer adapter support and upgrade qualification are not complete.
- COR-QLT-001/005: local checks and proposed CI cover this small package. Platform authorization, schema, retry, failure, recovery and full acceptance suites remain pending.

No complete SRS requirement row is marked passed from this scaffold. No vulnerability scan or complete transitive license clearance of the Java graph has been claimed. No database/migration, tenant isolation, API/auth, real repair or release test exists yet. Those are mandatory gates before their capabilities can be enabled.
