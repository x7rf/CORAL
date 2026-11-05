# P02A.2 local runtime gate

Issue [#26](https://github.com/x7rf/CORAL/issues/26). This is a narrow follow-up to the verified core bootstrap and is stacked on [review PR #25](https://github.com/x7rf/CORAL/pull/25). It does not implement product access or persistence.

The dedicated bootstrap configuration accepts the default local mode and an explicit local profile. Unsupported modes or non-local active profiles fail application startup with a generic error. A separate test confirms the error does not echo an unsupported mode string. The existing classpath exclusions keep web listeners, database and workflow libraries absent; the main program still closes after wiring. This is a local executable guard, not a production security boundary.

Local validation on 2026-11-05: clean Maven 3.10.0 build with installed Temurin 21.0.4 passed all six core tests, Enforcer dependency/version checks and packaging. Packaged default startup exited 0; `--coral.runtime.mode=unsupported-mode` and `--spring.profiles.active=prod` each exited nonzero, and the unsupported mode string was absent from captured output. The installed local Java patch is older than the CI pin; the GitHub Temurin 21.0.13+9 run qualifies that pin separately. The earlier baseline/frontend checks passed on the review branch; task-branch CI is reported separately after execution.

No SRS requirement is fully accepted from this task. The next ordered package remains the rest of P02A module/configuration conventions, then P02B tenant-safe persistence only after its relevant decisions and controls.
