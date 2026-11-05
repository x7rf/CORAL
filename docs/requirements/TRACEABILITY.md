# Requirements traceability matrix

> Presentation implementation evidence is maintained separately in [UI traceability](UI-TRACEABILITY.md). Baseline rows below remain planning records; no full SRS acceptance is implied. Accountable owners and unchanged dispositions are in [OWNERSHIP.csv](OWNERSHIP.csv). The bounded core bootstrap provides partial evidence for ARC-001/002/003/007 and QLT-001/005 only; see [foundation validation](../testing/FOUNDATION-VALIDATION.md).

Source: [unchanged SRS](Coral-SRS-v1.0.md). One row for each of 273 IDs, including the 11 PERF targets. Scope and CAT families are transcribed from SRS section 3.1 with individual bracket overrides. Short CAT numbers inherit the CAT prefix. Family acceptance groups are deliberately broad and do not imply every group is exercised in the primary phase.

P02B.2 adds [partial clause evidence for immutable operation registration](../architecture/OPERATION-REGISTRATION.md#clause-traceability), tracked in [#30](https://github.com/x7rf/CORAL/issues/30). Full-row statuses below remain incomplete; no persisted/authorized operation or complete requirement is claimed.

P02B.3 [local atomic storage evidence](../testing/P02B3-VALIDATION.md) under [#32](https://github.com/x7rf/CORAL/issues/32) adds concurrency/scoped-lookup tests only; no full requirement is accepted.

The primary phase/issue owns delivery coordination; cross-cutting work and final integration remain required. Future-only rows link an architecture tracking issue, not an authorization to implement future features. Mixed current/future clauses must be assessed separately: supervised approval, the adapter conformance fixture, basic prioritization honesty, and accurate cloud-inference claims remain current obligations even where adjacent capabilities are future. COR-APR-008, COR-ADP-009, COR-VIN-025, COR-GOV-003 and COR-UX-009 are examples. P14 consolidates evidence for all applicable clauses.

For every task, expand each referenced requirement into its enumerated clause checks and link test/run/commit evidence. Never mark an entire row passed from a partial clause. Add implementation PR and evidence links only after actual changes/tests. [Acceptance plan](../testing/ACCEPTANCE.md) provides all 48 groups.

| Requirement | SRS scope/priority | Primary phase | Tracking issue | Acceptance groups from SRS | Status | Implementation/evidence |
|---|---|---|---|---|---|---|
| COR-ACC-001 | M/P1 | P03 | [#7](https://github.com/x7rf/CORAL/issues/7) | CAT-01, 02, 26 | Not implemented | — |
| COR-ACC-002 | M/P1 | P03 | [#7](https://github.com/x7rf/CORAL/issues/7) | CAT-01, 02, 26 | Not implemented | — |
| COR-ACC-003 | M/P1 | P13 | [#17](https://github.com/x7rf/CORAL/issues/17) | CAT-01, 02, 26 | Not implemented | — |
| COR-ADP-001 | A/P0 | P05 | [#9](https://github.com/x7rf/CORAL/issues/9) | CAT-18, 22, 23, 28, 29 | Not implemented | — |
| COR-ADP-002 | A/P0 | P05 | [#9](https://github.com/x7rf/CORAL/issues/9) | CAT-18, 22, 23, 28, 29 | Not implemented | — |
| COR-ADP-003 | A/P0 | P05 | [#9](https://github.com/x7rf/CORAL/issues/9) | CAT-18, 22, 23, 28, 29 | Not implemented | — |
| COR-ADP-004 | A/P0 | P05 | [#9](https://github.com/x7rf/CORAL/issues/9) | CAT-18, 22, 23, 28, 29 | Not implemented | — |
| COR-ADP-005 | A/P0 | P05 | [#9](https://github.com/x7rf/CORAL/issues/9) | CAT-18, 22, 23, 28, 29 | Not implemented | — |
| COR-ADP-006 | A/P0 | P05 | [#9](https://github.com/x7rf/CORAL/issues/9) | CAT-18, 22, 23, 28, 29 | Not implemented | — |
| COR-ADP-007 | A/P0 | P05 | [#9](https://github.com/x7rf/CORAL/issues/9) | CAT-18, 22, 23, 28, 29 | Not implemented | — |
| COR-ADP-008 | A/P0 | P05 | [#9](https://github.com/x7rf/CORAL/issues/9) | CAT-18, 22, 23, 28, 29 | Not implemented | — |
| COR-ADP-009 | A/P0; additional adapters F/P2 | P05 | [#9](https://github.com/x7rf/CORAL/issues/9) | CAT-18, 22, 23, 28, 29 | Not implemented | — |
| COR-ADP-010 | A/P0 | P05 | [#9](https://github.com/x7rf/CORAL/issues/9) | CAT-18, 22, 23, 28, 29 | Not implemented | — |
| COR-AI-001 | M/P0 | P09 | [#13](https://github.com/x7rf/CORAL/issues/13) | CAT-12, 24 | Not implemented | — |
| COR-AI-002 | M/P0 | P09 | [#13](https://github.com/x7rf/CORAL/issues/13) | CAT-12, 24 | Not implemented | — |
| COR-AI-003 | M/P0 | P09 | [#13](https://github.com/x7rf/CORAL/issues/13) | CAT-12, 24 | Not implemented | — |
| COR-AI-004 | M/P0 | P09 | [#13](https://github.com/x7rf/CORAL/issues/13) | CAT-12, 24 | Not implemented | — |
| COR-AI-005 | M/P0 | P09 | [#13](https://github.com/x7rf/CORAL/issues/13) | CAT-12, 24 | Not implemented | — |
| COR-AI-006 | M/P0 | P09 | [#13](https://github.com/x7rf/CORAL/issues/13) | CAT-12, 24 | Not implemented | — |
| COR-AI-007 | M/P0 | P09 | [#13](https://github.com/x7rf/CORAL/issues/13) | CAT-12, 24 | Not implemented | — |
| COR-APR-001 | M/P0 | P04 | [#8](https://github.com/x7rf/CORAL/issues/8) | CAT-10–16, 20 | Not implemented | — |
| COR-APR-002 | M/P0 | P04 | [#8](https://github.com/x7rf/CORAL/issues/8) | CAT-10–16, 20 | Not implemented | — |
| COR-APR-003 | M/P0 | P04 | [#8](https://github.com/x7rf/CORAL/issues/8) | CAT-10–16, 20 | Not implemented | — |
| COR-APR-004 | M/P0 | P04 | [#8](https://github.com/x7rf/CORAL/issues/8) | CAT-10–16, 20 | Not implemented | — |
| COR-APR-005 | M/P0 | P04 | [#8](https://github.com/x7rf/CORAL/issues/8) | CAT-10–16, 20 | Not implemented | — |
| COR-APR-006 | M/P0 | P04 | [#8](https://github.com/x7rf/CORAL/issues/8) | CAT-10–16, 20 | Not implemented | — |
| COR-APR-007 | M/P0 | P04 | [#8](https://github.com/x7rf/CORAL/issues/8) | CAT-10–16, 20 | Not implemented | — |
| COR-APR-008 | M/P0; automatic low-risk mode F/P2 | P04 | [#8](https://github.com/x7rf/CORAL/issues/8) | CAT-10–16, 20 | Not implemented | — |
| COR-ARC-001 | A/P0 | P02 | [#6](https://github.com/x7rf/CORAL/issues/6) | CAT-18, 22, 23, 28, 29 | Not implemented | — |
| COR-ARC-002 | A/P0 | P02 | [#6](https://github.com/x7rf/CORAL/issues/6) | CAT-18, 22, 23, 28, 29 | Not implemented | — |
| COR-ARC-003 | A/P0 | P02 | [#6](https://github.com/x7rf/CORAL/issues/6) | CAT-18, 22, 23, 28, 29 | Not implemented | — |
| COR-ARC-004 | A/P0 | P02 | [#6](https://github.com/x7rf/CORAL/issues/6) | CAT-18, 22, 23, 28, 29 | Not implemented | — |
| COR-ARC-005 | A/P0 | P02 | [#6](https://github.com/x7rf/CORAL/issues/6) | CAT-18, 22, 23, 28, 29 | Not implemented | — |
| COR-ARC-006 | A/P0 | P02 | [#6](https://github.com/x7rf/CORAL/issues/6) | CAT-18, 22, 23, 28, 29 | Not implemented | — |
| COR-ARC-007 | A/P0 | P02 | [#6](https://github.com/x7rf/CORAL/issues/6) | CAT-18, 22, 23, 28, 29 | Not implemented | — |
| COR-ARC-008 | A/P0 | P02 | [#6](https://github.com/x7rf/CORAL/issues/6) | CAT-18, 22, 23, 28, 29 | Not implemented | — |
| COR-ARC-009 | A/P0 | P02 | [#6](https://github.com/x7rf/CORAL/issues/6) | CAT-18, 22, 23, 28, 29 | Not implemented | — |
| COR-CAN-001 | M/P0 | P10 | [#14](https://github.com/x7rf/CORAL/issues/14) | CAT-10–16, 20 | Not implemented | — |
| COR-CAN-002 | M/P0 | P10 | [#14](https://github.com/x7rf/CORAL/issues/14) | CAT-10–16, 20 | Not implemented | — |
| COR-CAN-003 | M/P0 | P10 | [#14](https://github.com/x7rf/CORAL/issues/14) | CAT-10–16, 20 | Not implemented | — |
| COR-CAN-004 | M/P0 | P10 | [#14](https://github.com/x7rf/CORAL/issues/14) | CAT-10–16, 20 | Not implemented | — |
| COR-DASH-001 | M/P1 | P13 | [#17](https://github.com/x7rf/CORAL/issues/17) | CAT-09, 20, 26 | Not implemented | — |
| COR-DASH-002 | M/P1 | P13 | [#17](https://github.com/x7rf/CORAL/issues/17) | CAT-09, 20, 26 | Not implemented | — |
| COR-DASH-003 | M/P1 | P13 | [#17](https://github.com/x7rf/CORAL/issues/17) | CAT-09, 20, 26 | Not implemented | — |
| COR-DASH-004 | M/P1 | P13 | [#17](https://github.com/x7rf/CORAL/issues/17) | CAT-09, 20, 26 | Not implemented | — |
| COR-DAT-001 | A/P0 | P02 | [#6](https://github.com/x7rf/CORAL/issues/6) | CAT-05, 18, 20, 22 | Not implemented | — |
| COR-DAT-002 | A/P0 | P02 | [#6](https://github.com/x7rf/CORAL/issues/6) | CAT-05, 18, 20, 22 | Not implemented | — |
| COR-DEP-001 | M/P0 | P11 | [#15](https://github.com/x7rf/CORAL/issues/15) | CAT-14–19 | Not implemented | — |
| COR-DEP-002 | M/P0 | P11 | [#15](https://github.com/x7rf/CORAL/issues/15) | CAT-14–19 | Not implemented | — |
| COR-DEP-003 | M/P0 | P11 | [#15](https://github.com/x7rf/CORAL/issues/15) | CAT-14–19 | Not implemented | — |
| COR-DEP-004 | M/P0 | P11 | [#15](https://github.com/x7rf/CORAL/issues/15) | CAT-14–19 | Not implemented | — |
| COR-DEP-005 | M/P0 | P11 | [#15](https://github.com/x7rf/CORAL/issues/15) | CAT-14–19 | Not implemented | — |
| COR-DIA-001 | M/P1 | P09 | [#13](https://github.com/x7rf/CORAL/issues/13) | CAT-10, 12 | Not implemented | — |
| COR-DIA-002 | M/P1 | P09 | [#13](https://github.com/x7rf/CORAL/issues/13) | CAT-10, 12 | Not implemented | — |
| COR-DIA-003 | M/P1 | P09 | [#13](https://github.com/x7rf/CORAL/issues/13) | CAT-10, 12 | Not implemented | — |
| COR-EXE-001 | M/P0 | P05 | [#9](https://github.com/x7rf/CORAL/issues/9) | CAT-03, 17, 20, 24, 25 | Not implemented | — |
| COR-EXE-002 | M/P0 | P05 | [#9](https://github.com/x7rf/CORAL/issues/9) | CAT-03, 17, 20, 24, 25 | Not implemented | — |
| COR-EXE-003 | M/P0 | P05 | [#9](https://github.com/x7rf/CORAL/issues/9) | CAT-03, 17, 20, 24, 25 | Not implemented | — |
| COR-EXE-004 | M/P0 | P05 | [#9](https://github.com/x7rf/CORAL/issues/9) | CAT-03, 17, 20, 24, 25 | Not implemented | — |
| COR-EXE-005 | M/P0 | P05 | [#9](https://github.com/x7rf/CORAL/issues/9) | CAT-03, 17, 20, 24, 25 | Not implemented | — |
| COR-GOV-001 | M/P0 | P13 | [#17](https://github.com/x7rf/CORAL/issues/17) | CAT-03, 17, 20, 24, 25 | Not implemented | — |
| COR-GOV-002 | M/P0 | P13 | [#17](https://github.com/x7rf/CORAL/issues/17) | CAT-03, 17, 20, 24, 25 | Not implemented | — |
| COR-GOV-003 | M/P0 cloud-inference claim; private connectors F/P2 | P13 | [#17](https://github.com/x7rf/CORAL/issues/17) | CAT-03, 17, 20, 24, 25 | Not implemented | — |
| COR-IAM-001 | M/P0 | P03 | [#7](https://github.com/x7rf/CORAL/issues/7) | CAT-02, 03, 04 | Not implemented | — |
| COR-IAM-002 | M/P0 | P03 | [#7](https://github.com/x7rf/CORAL/issues/7) | CAT-02, 03, 04 | Not implemented | — |
| COR-IAM-003 | M/P0 | P03 | [#7](https://github.com/x7rf/CORAL/issues/7) | CAT-02, 03, 04 | Not implemented | — |
| COR-IAM-004 | M/P0 | P03 | [#7](https://github.com/x7rf/CORAL/issues/7) | CAT-02, 03, 04 | Not implemented | — |
| COR-IAM-005 | M/P0 | P03 | [#7](https://github.com/x7rf/CORAL/issues/7) | CAT-02, 03, 04 | Not implemented | — |
| COR-IAM-006 | M/P0 | P03 | [#7](https://github.com/x7rf/CORAL/issues/7) | CAT-02, 03, 04 | Not implemented | — |
| COR-IAM-007 | M/P0 | P03 | [#7](https://github.com/x7rf/CORAL/issues/7) | CAT-02, 03, 04 | Not implemented | — |
| COR-IAM-008 | M/P0 | P03 | [#7](https://github.com/x7rf/CORAL/issues/7) | CAT-02, 03, 04 | Not implemented | — |
| COR-INT-001 | A/P0 | P02 | [#6](https://github.com/x7rf/CORAL/issues/6) | CAT-05, 18, 20, 22 | Not implemented | — |
| COR-INT-002 | A/P0 | P02 | [#6](https://github.com/x7rf/CORAL/issues/6) | CAT-05, 18, 20, 22 | Not implemented | — |
| COR-INT-003 | A/P0 | P02 | [#6](https://github.com/x7rf/CORAL/issues/6) | CAT-05, 18, 20, 22 | Not implemented | — |
| COR-INT-004 | A/P0 | P02 | [#6](https://github.com/x7rf/CORAL/issues/6) | CAT-05, 18, 20, 22 | Not implemented | — |
| COR-INT-005 | A/P0 | P02 | [#6](https://github.com/x7rf/CORAL/issues/6) | CAT-05, 18, 20, 22 | Not implemented | — |
| COR-INT-006 | A/P0 | P02 | [#6](https://github.com/x7rf/CORAL/issues/6) | CAT-05, 18, 20, 22 | Not implemented | — |
| COR-MOD-001 | M/P0 | P09 | [#13](https://github.com/x7rf/CORAL/issues/13) | CAT-12, 24 | Not implemented | — |
| COR-MOD-002 | M/P0 | P09 | [#13](https://github.com/x7rf/CORAL/issues/13) | CAT-12, 24 | Not implemented | — |
| COR-MOD-003 | M/P0 | P09 | [#13](https://github.com/x7rf/CORAL/issues/13) | CAT-12, 24 | Not implemented | — |
| COR-MOD-004 | M/P0 | P09 | [#13](https://github.com/x7rf/CORAL/issues/13) | CAT-12, 24 | Not implemented | — |
| COR-MOD-005 | M/P0 | P09 | [#13](https://github.com/x7rf/CORAL/issues/13) | CAT-12, 24 | Not implemented | — |
| COR-MON-001 | M/P1 | P06 | [#10](https://github.com/x7rf/CORAL/issues/10) | CAT-07, 08, 19 | Not implemented | — |
| COR-MON-002 | M/P1 | P06 | [#10](https://github.com/x7rf/CORAL/issues/10) | CAT-07, 08, 19 | Not implemented | — |
| COR-MON-003 | M/P1 | P06 | [#10](https://github.com/x7rf/CORAL/issues/10) | CAT-07, 08, 19 | Not implemented | — |
| COR-MON-004 | M/P1 | P06 | [#10](https://github.com/x7rf/CORAL/issues/10) | CAT-07, 08, 19 | Not implemented | — |
| COR-MON-005 | M/P1 | P06 | [#10](https://github.com/x7rf/CORAL/issues/10) | CAT-07, 08, 19 | Not implemented | — |
| COR-NOT-001 | M/P1 | P06 | [#10](https://github.com/x7rf/CORAL/issues/10) | CAT-09, 20, 26 | Not implemented | — |
| COR-NOT-002 | M/P1 | P06 | [#10](https://github.com/x7rf/CORAL/issues/10) | CAT-09, 20, 26 | Not implemented | — |
| COR-ONB-001 | M/P1 | P06 | [#10](https://github.com/x7rf/CORAL/issues/10) | CAT-04, 05, 06, 30 | Not implemented | — |
| COR-ONB-002 | M/P1 | P06 | [#10](https://github.com/x7rf/CORAL/issues/10) | CAT-04, 05, 06, 30 | Not implemented | — |
| COR-ONB-003 | M/P1 | P06 | [#10](https://github.com/x7rf/CORAL/issues/10) | CAT-04, 05, 06, 30 | Not implemented | — |
| COR-ONB-004 | M/P1 | P06 | [#10](https://github.com/x7rf/CORAL/issues/10) | CAT-04, 05, 06, 30 | Not implemented | — |
| COR-ONB-005 | M/P1 | P06 | [#10](https://github.com/x7rf/CORAL/issues/10) | CAT-04, 05, 06, 30 | Not implemented | — |
| COR-ONB-006 | M/P1 | P06 | [#10](https://github.com/x7rf/CORAL/issues/10) | CAT-04, 05, 06, 30 | Not implemented | — |
| COR-ONB-007 | M/P1 | P06 | [#10](https://github.com/x7rf/CORAL/issues/10) | CAT-04, 05, 06, 30 | Not implemented | — |
| COR-ONB-008 | M/P1 | P06 | [#10](https://github.com/x7rf/CORAL/issues/10) | CAT-04, 05, 06, 30 | Not implemented | — |
| COR-ONB-009 | M/P1 | P06 | [#10](https://github.com/x7rf/CORAL/issues/10) | CAT-04, 05, 06, 30 | Not implemented | — |
| COR-ONB-010 | F/P2 | Future delivery; architecture review P01 | [#10](https://github.com/x7rf/CORAL/issues/10) | CAT-04, 05, 06, 30 | Future per SRS; not implemented | — |
| COR-ONB-011 | F/P2 | Future delivery; architecture review P01 | [#10](https://github.com/x7rf/CORAL/issues/10) | CAT-04, 05, 06, 30 | Future per SRS; not implemented | — |
| COR-OPS-001 | A/P1 | P14 | [#18](https://github.com/x7rf/CORAL/issues/18) | CAT-19, 23, 27, 29 | Not implemented | — |
| COR-OPS-002 | A/P1 | P14 | [#18](https://github.com/x7rf/CORAL/issues/18) | CAT-19, 23, 27, 29 | Not implemented | — |
| COR-OPS-003 | A/P1 | P14 | [#18](https://github.com/x7rf/CORAL/issues/18) | CAT-19, 23, 27, 29 | Not implemented | — |
| COR-OPS-004 | A/P1 | P14 | [#18](https://github.com/x7rf/CORAL/issues/18) | CAT-19, 23, 27, 29 | Not implemented | — |
| COR-OPS-005 | A/P1 | P14 | [#18](https://github.com/x7rf/CORAL/issues/18) | CAT-19, 23, 27, 29 | Not implemented | — |
| COR-PERF-001 | T/P1 | P14 | [#18](https://github.com/x7rf/CORAL/issues/18) | CAT-27 | Target unagreed/unmeasured | — |
| COR-PERF-002 | T/P1 | P14 | [#18](https://github.com/x7rf/CORAL/issues/18) | CAT-27 | Target unagreed/unmeasured | — |
| COR-PERF-003 | T/P1 | P14 | [#18](https://github.com/x7rf/CORAL/issues/18) | CAT-27 | Target unagreed/unmeasured | — |
| COR-PERF-004 | T/P1 | P14 | [#18](https://github.com/x7rf/CORAL/issues/18) | CAT-27 | Target unagreed/unmeasured | — |
| COR-PERF-005 | T/P1 | P14 | [#18](https://github.com/x7rf/CORAL/issues/18) | CAT-27 | Target unagreed/unmeasured | — |
| COR-PERF-006 | T/P1 | P14 | [#18](https://github.com/x7rf/CORAL/issues/18) | CAT-27 | Target unagreed/unmeasured | — |
| COR-PERF-007 | T/P1 | P14 | [#18](https://github.com/x7rf/CORAL/issues/18) | CAT-27 | Target unagreed/unmeasured | — |
| COR-PERF-008 | T/P1 | P14 | [#18](https://github.com/x7rf/CORAL/issues/18) | CAT-27 | Target unagreed/unmeasured | — |
| COR-PERF-009 | T/P1 | P14 | [#18](https://github.com/x7rf/CORAL/issues/18) | CAT-27 | Target unagreed/unmeasured | — |
| COR-PERF-010 | T/P1 | P14 | [#18](https://github.com/x7rf/CORAL/issues/18) | CAT-27 | Target unagreed/unmeasured | — |
| COR-PERF-011 | T/P1 | P14 | [#18](https://github.com/x7rf/CORAL/issues/18) | CAT-27 | Target unagreed/unmeasured | — |
| COR-PRD-001 | A/P1 | P01 | [#5](https://github.com/x7rf/CORAL/issues/5) | CAT-01, 07, 19, 28 | Not implemented | — |
| COR-PRD-002 | A/P1 | P01 | [#5](https://github.com/x7rf/CORAL/issues/5) | CAT-01, 07, 19, 28 | Not implemented | — |
| COR-PRD-003 | A/P1 | P01 | [#5](https://github.com/x7rf/CORAL/issues/5) | CAT-01, 07, 19, 28 | Not implemented | — |
| COR-PRD-004 | A/P1 | P01 | [#5](https://github.com/x7rf/CORAL/issues/5) | CAT-01, 07, 19, 28 | Not implemented | — |
| COR-PRD-005 | A/P1 | P01 | [#5](https://github.com/x7rf/CORAL/issues/5) | CAT-01, 07, 19, 28 | Not implemented | — |
| COR-PRD-006 | A/P1 | P01 | [#5](https://github.com/x7rf/CORAL/issues/5) | CAT-01, 07, 19, 28 | Not implemented | — |
| COR-PRD-007 | A/P1 | P01 | [#5](https://github.com/x7rf/CORAL/issues/5) | CAT-01, 07, 19, 28 | Not implemented | — |
| COR-PRO-001 | M/P1 | P06 | [#10](https://github.com/x7rf/CORAL/issues/10) | CAT-04, 05, 06, 30 | Not implemented | — |
| COR-PRO-002 | M/P1 | P06 | [#10](https://github.com/x7rf/CORAL/issues/10) | CAT-04, 05, 06, 30 | Not implemented | — |
| COR-PRO-003 | M/P1 | P06 | [#10](https://github.com/x7rf/CORAL/issues/10) | CAT-04, 05, 06, 30 | Not implemented | — |
| COR-PRO-004 | M/P1 | P06 | [#10](https://github.com/x7rf/CORAL/issues/10) | CAT-04, 05, 06, 30 | Not implemented | — |
| COR-QLT-001 | A/P1 | P14 | [#18](https://github.com/x7rf/CORAL/issues/18) | CAT-19, 23, 27, 29 | Not implemented | — |
| COR-QLT-002 | A/P1 | P14 | [#18](https://github.com/x7rf/CORAL/issues/18) | CAT-19, 23, 27, 29 | Not implemented | — |
| COR-QLT-003 | A/P1 | P14 | [#18](https://github.com/x7rf/CORAL/issues/18) | CAT-19, 23, 27, 29 | Not implemented | — |
| COR-QLT-004 | A/P1 | P14 | [#18](https://github.com/x7rf/CORAL/issues/18) | CAT-19, 23, 27, 29 | Not implemented | — |
| COR-QLT-005 | A/P1 | P14 | [#18](https://github.com/x7rf/CORAL/issues/18) | CAT-19, 23, 27, 29 | Not implemented | — |
| COR-QLT-006 | A/P1 | P14 | [#18](https://github.com/x7rf/CORAL/issues/18) | CAT-19, 23, 27, 29 | Not implemented | — |
| COR-QLT-007 | A/P1 | P14 | [#18](https://github.com/x7rf/CORAL/issues/18) | CAT-19, 23, 27, 29 | Not implemented | — |
| COR-REC-001 | M/P0 | P11 | [#15](https://github.com/x7rf/CORAL/issues/15) | CAT-14–19 | Not implemented | — |
| COR-REC-002 | M/P0 | P11 | [#15](https://github.com/x7rf/CORAL/issues/15) | CAT-14–19 | Not implemented | — |
| COR-REC-003 | M/P0 | P11 | [#15](https://github.com/x7rf/CORAL/issues/15) | CAT-14–19 | Not implemented | — |
| COR-REC-004 | M/P0 | P11 | [#15](https://github.com/x7rf/CORAL/issues/15) | CAT-14–19 | Not implemented | — |
| COR-REC-005 | M/P0 | P11 | [#15](https://github.com/x7rf/CORAL/issues/15) | CAT-14–19 | Not implemented | — |
| COR-REC-006 | M/P0 | P11 | [#15](https://github.com/x7rf/CORAL/issues/15) | CAT-14–19 | Not implemented | — |
| COR-REC-007 | M/P0 | P11 | [#15](https://github.com/x7rf/CORAL/issues/15) | CAT-14–19 | Not implemented | — |
| COR-REC-008 | M/P0 | P11 | [#15](https://github.com/x7rf/CORAL/issues/15) | CAT-14–19 | Not implemented | — |
| COR-REP-001 | M/P1 | P13 | [#17](https://github.com/x7rf/CORAL/issues/17) | CAT-09, 20, 26 | Not implemented | — |
| COR-REP-002 | M/P1 | P13 | [#17](https://github.com/x7rf/CORAL/issues/17) | CAT-09, 20, 26 | Not implemented | — |
| COR-REP-003 | M/P1 | P13 | [#17](https://github.com/x7rf/CORAL/issues/17) | CAT-09, 20, 26 | Not implemented | — |
| COR-REP-004 | M/P1 | P13 | [#17](https://github.com/x7rf/CORAL/issues/17) | CAT-09, 20, 26 | Not implemented | — |
| COR-REP-005 | M/P1 | P13 | [#17](https://github.com/x7rf/CORAL/issues/17) | CAT-09, 20, 26 | Not implemented | — |
| COR-RET-001 | M/P0 | P10 | [#14](https://github.com/x7rf/CORAL/issues/14) | CAT-10–16, 20 | Not implemented | — |
| COR-RET-002 | M/P0 | P10 | [#14](https://github.com/x7rf/CORAL/issues/14) | CAT-10–16, 20 | Not implemented | — |
| COR-RET-003 | M/P0 | P10 | [#14](https://github.com/x7rf/CORAL/issues/14) | CAT-10–16, 20 | Not implemented | — |
| COR-RET-004 | M/P0 | P04 | [#8](https://github.com/x7rf/CORAL/issues/8) | CAT-10–16, 20 | Not implemented | — |
| COR-RET-005 | M/P0 | P04 | [#8](https://github.com/x7rf/CORAL/issues/8) | CAT-10–16, 20 | Not implemented | — |
| COR-RET-006 | M/P0 | P04 | [#8](https://github.com/x7rf/CORAL/issues/8) | CAT-10–16, 20 | Not implemented | — |
| COR-RET-007 | M/P0 | P04 | [#8](https://github.com/x7rf/CORAL/issues/8) | CAT-10–16, 20 | Not implemented | — |
| COR-RET-008 | M/P0 | P04 | [#8](https://github.com/x7rf/CORAL/issues/8) | CAT-10–16, 20 | Not implemented | — |
| COR-RET-009 | M/P0 | P04 | [#8](https://github.com/x7rf/CORAL/issues/8) | CAT-10–16, 20 | Not implemented | — |
| COR-RET-010 | M/P0 | P04 | [#8](https://github.com/x7rf/CORAL/issues/8) | CAT-10–16, 20 | Not implemented | — |
| COR-SEC-001 | M/P0 | P03 | [#7](https://github.com/x7rf/CORAL/issues/7) | CAT-03, 17, 20, 24, 25 | Not implemented | — |
| COR-SEC-002 | M/P0 | P03 | [#7](https://github.com/x7rf/CORAL/issues/7) | CAT-03, 17, 20, 24, 25 | Not implemented | — |
| COR-SEC-003 | M/P0 | P03 | [#7](https://github.com/x7rf/CORAL/issues/7) | CAT-03, 17, 20, 24, 25 | Not implemented | — |
| COR-SEC-004 | M/P0 | P03 | [#7](https://github.com/x7rf/CORAL/issues/7) | CAT-03, 17, 20, 24, 25 | Not implemented | — |
| COR-SEC-005 | M/P0 | P03 | [#7](https://github.com/x7rf/CORAL/issues/7) | CAT-03, 17, 20, 24, 25 | Not implemented | — |
| COR-SEC-006 | M/P0 | P03 | [#7](https://github.com/x7rf/CORAL/issues/7) | CAT-03, 17, 20, 24, 25 | Not implemented | — |
| COR-SET-001 | M/P1 | P13 | [#17](https://github.com/x7rf/CORAL/issues/17) | CAT-09, 20, 26 | Not implemented | — |
| COR-SET-002 | M/P1 | P13 | [#17](https://github.com/x7rf/CORAL/issues/17) | CAT-09, 20, 26 | Not implemented | — |
| COR-SET-003 | M/P1 | P13 | [#17](https://github.com/x7rf/CORAL/issues/17) | CAT-09, 20, 26 | Not implemented | — |
| COR-STA-001 | M/P0 | P04 | [#8](https://github.com/x7rf/CORAL/issues/8) | CAT-14–19 | Not implemented | — |
| COR-STA-002 | M/P0 | P04 | [#8](https://github.com/x7rf/CORAL/issues/8) | CAT-14–19 | Not implemented | — |
| COR-STA-003 | M/P0 | P04 | [#8](https://github.com/x7rf/CORAL/issues/8) | CAT-14–19 | Not implemented | — |
| COR-STA-004 | M/P0 | P04 | [#8](https://github.com/x7rf/CORAL/issues/8) | CAT-14–19 | Not implemented | — |
| COR-SUB-001 | M/P1 | P12 | [#16](https://github.com/x7rf/CORAL/issues/16) | CAT-06, 21 | Not implemented | — |
| COR-SUB-002 | M/P1 | P12 | [#16](https://github.com/x7rf/CORAL/issues/16) | CAT-06, 21 | Not implemented | — |
| COR-SUB-003 | M/P1 | P12 | [#16](https://github.com/x7rf/CORAL/issues/16) | CAT-06, 21 | Not implemented | — |
| COR-SUB-004 | M/P1 | P12 | [#16](https://github.com/x7rf/CORAL/issues/16) | CAT-06, 21 | Not implemented | — |
| COR-SUB-005 | M/P1 | P12 | [#16](https://github.com/x7rf/CORAL/issues/16) | CAT-06, 21 | Not implemented | — |
| COR-SUB-006 | M/P1 | P12 | [#16](https://github.com/x7rf/CORAL/issues/16) | CAT-06, 21 | Not implemented | — |
| COR-SUB-007 | M/P1 | P12 | [#16](https://github.com/x7rf/CORAL/issues/16) | CAT-06, 21 | Not implemented | — |
| COR-UX-001 | M/P1; accessibility and action safety P0 | P03 | [#7](https://github.com/x7rf/CORAL/issues/7) | CAT-01, 09, 10, 26 | Not implemented | — |
| COR-UX-002 | M/P1; accessibility and action safety P0 | P03 | [#7](https://github.com/x7rf/CORAL/issues/7) | CAT-01, 09, 10, 26 | Not implemented | — |
| COR-UX-003 | M/P1; accessibility and action safety P0 | P03 | [#7](https://github.com/x7rf/CORAL/issues/7) | CAT-01, 09, 10, 26 | Not implemented | — |
| COR-UX-004 | M/P1; accessibility and action safety P0 | P03 | [#7](https://github.com/x7rf/CORAL/issues/7) | CAT-01, 09, 10, 26 | Not implemented | — |
| COR-UX-005 | M/P1; accessibility and action safety P0 | P03 | [#7](https://github.com/x7rf/CORAL/issues/7) | CAT-01, 09, 10, 26 | Not implemented | — |
| COR-UX-006 | M/P1; accessibility and action safety P0 | P03 | [#7](https://github.com/x7rf/CORAL/issues/7) | CAT-01, 09, 10, 26 | Not implemented | — |
| COR-UX-007 | M/P1; accessibility and action safety P0 | P03 | [#7](https://github.com/x7rf/CORAL/issues/7) | CAT-01, 09, 10, 26 | Not implemented | — |
| COR-UX-008 | M/P1; accessibility and action safety P0 | P03 | [#7](https://github.com/x7rf/CORAL/issues/7) | CAT-01, 09, 10, 26 | Not implemented | — |
| COR-UX-009 | A/P1; light-theme delivery F/P2 | P03 | [#7](https://github.com/x7rf/CORAL/issues/7) | CAT-01, 09, 10, 26 | Not implemented | — |
| COR-UX-010 | M/P1; accessibility and action safety P0 | P03 | [#7](https://github.com/x7rf/CORAL/issues/7) | CAT-01, 09, 10, 26 | Not implemented | — |
| COR-UX-011 | M/P1; accessibility and action safety P0 | P03 | [#7](https://github.com/x7rf/CORAL/issues/7) | CAT-01, 09, 10, 26 | Not implemented | — |
| COR-UX-012 | M/P1; accessibility and action safety P0 | P03 | [#7](https://github.com/x7rf/CORAL/issues/7) | CAT-01, 09, 10, 26 | Not implemented | — |
| COR-UX-013 | M/P1; accessibility and action safety P0 | P03 | [#7](https://github.com/x7rf/CORAL/issues/7) | CAT-01, 09, 10, 26 | Not implemented | — |
| COR-UX-014 | M/P1; accessibility and action safety P0 | P03 | [#7](https://github.com/x7rf/CORAL/issues/7) | CAT-01, 09, 10, 26 | Not implemented | — |
| COR-UX-015 | M/P1; accessibility and action safety P0 | P13 | [#17](https://github.com/x7rf/CORAL/issues/17) | CAT-01, 09, 10, 26 | Not implemented | — |
| COR-UX-016 | M/P1; accessibility and action safety P0 | P13 | [#17](https://github.com/x7rf/CORAL/issues/17) | CAT-01, 09, 10, 26 | Not implemented | — |
| COR-UX-017 | M/P1; accessibility and action safety P0 | P13 | [#17](https://github.com/x7rf/CORAL/issues/17) | CAT-01, 09, 10, 26 | Not implemented | — |
| COR-UX-018 | M/P1; accessibility and action safety P0 | P13 | [#17](https://github.com/x7rf/CORAL/issues/17) | CAT-01, 09, 10, 26 | Not implemented | — |
| COR-UX-019 | M/P1; accessibility and action safety P0 | P13 | [#17](https://github.com/x7rf/CORAL/issues/17) | CAT-01, 09, 10, 26 | Not implemented | — |
| COR-UX-020 | M/P1; accessibility and action safety P0 | P13 | [#17](https://github.com/x7rf/CORAL/issues/17) | CAT-01, 09, 10, 26 | Not implemented | — |
| COR-UX-021 | M/P1; accessibility and action safety P0 | P13 | [#17](https://github.com/x7rf/CORAL/issues/17) | CAT-01, 09, 10, 26 | Not implemented | — |
| COR-UX-022 | M/P1; accessibility and action safety P0 | P13 | [#17](https://github.com/x7rf/CORAL/issues/17) | CAT-01, 09, 10, 26 | Not implemented | — |
| COR-UX-023 | M/P1; accessibility and action safety P0 | P13 | [#17](https://github.com/x7rf/CORAL/issues/17) | CAT-01, 09, 10, 26 | Not implemented | — |
| COR-UX-024 | M/P1; accessibility and action safety P0 | P13 | [#17](https://github.com/x7rf/CORAL/issues/17) | CAT-01, 09, 10, 26 | Not implemented | — |
| COR-UX-025 | M/P1; accessibility and action safety P0 | P13 | [#17](https://github.com/x7rf/CORAL/issues/17) | CAT-01, 09, 10, 26 | Not implemented | — |
| COR-UX-026 | M/P1; accessibility and action safety P0 | P13 | [#17](https://github.com/x7rf/CORAL/issues/17) | CAT-01, 09, 10, 26 | Not implemented | — |
| COR-UX-027 | M/P1; accessibility and action safety P0 | P13 | [#17](https://github.com/x7rf/CORAL/issues/17) | CAT-01, 09, 10, 26 | Not implemented | — |
| COR-UX-028 | M/P1; accessibility and action safety P0 | P13 | [#17](https://github.com/x7rf/CORAL/issues/17) | CAT-01, 09, 10, 26 | Not implemented | — |
| COR-UX-029 | M/P1; accessibility and action safety P0 | P13 | [#17](https://github.com/x7rf/CORAL/issues/17) | CAT-01, 09, 10, 26 | Not implemented | — |
| COR-UX-030 | M/P1; accessibility and action safety P0 | P13 | [#17](https://github.com/x7rf/CORAL/issues/17) | CAT-01, 09, 10, 26 | Not implemented | — |
| COR-UX-031 | M/P1; accessibility and action safety P0 | P13 | [#17](https://github.com/x7rf/CORAL/issues/17) | CAT-01, 09, 10, 26 | Not implemented | — |
| COR-UX-032 | M/P1; accessibility and action safety P0 | P13 | [#17](https://github.com/x7rf/CORAL/issues/17) | CAT-01, 09, 10, 26 | Not implemented | — |
| COR-UX-033 | M/P1; accessibility and action safety P0 | P13 | [#17](https://github.com/x7rf/CORAL/issues/17) | CAT-01, 09, 10, 26 | Not implemented | — |
| COR-UX-034 | M/P1; accessibility and action safety P0 | P13 | [#17](https://github.com/x7rf/CORAL/issues/17) | CAT-01, 09, 10, 26 | Not implemented | — |
| COR-UX-035 | M/P1; accessibility and action safety P0 | P13 | [#17](https://github.com/x7rf/CORAL/issues/17) | CAT-01, 09, 10, 26 | Not implemented | — |
| COR-UX-036 | M/P1; accessibility and action safety P0 | P13 | [#17](https://github.com/x7rf/CORAL/issues/17) | CAT-01, 09, 10, 26 | Not implemented | — |
| COR-VAL-001 | M/P0 | P10 | [#14](https://github.com/x7rf/CORAL/issues/14) | CAT-10–16, 20 | Not implemented | — |
| COR-VAL-002 | M/P0 | P10 | [#14](https://github.com/x7rf/CORAL/issues/14) | CAT-10–16, 20 | Not implemented | — |
| COR-VAL-003 | M/P0 | P10 | [#14](https://github.com/x7rf/CORAL/issues/14) | CAT-10–16, 20 | Not implemented | — |
| COR-VAL-004 | M/P0 | P10 | [#14](https://github.com/x7rf/CORAL/issues/14) | CAT-10–16, 20 | Not implemented | — |
| COR-VAL-005 | M/P0 | P10 | [#14](https://github.com/x7rf/CORAL/issues/14) | CAT-10–16, 20 | Not implemented | — |
| COR-VAL-006 | M/P0 | P10 | [#14](https://github.com/x7rf/CORAL/issues/14) | CAT-10–16, 20 | Not implemented | — |
| COR-VAL-007 | M/P0 | P10 | [#14](https://github.com/x7rf/CORAL/issues/14) | CAT-10–16, 20 | Not implemented | — |
| COR-VAL-008 | M/P0 | P10 | [#14](https://github.com/x7rf/CORAL/issues/14) | CAT-10–16, 20 | Not implemented | — |
| COR-VIN-001 | A/P1 | P07 | [#11](https://github.com/x7rf/CORAL/issues/11) | CAT-31–48, 08, 10, 14–20, 25, 27 | Not implemented | — |
| COR-VIN-002 | M/P1 except explicitly marked A/C/F requirements; isolation, approval and evidence gates P0 | P08 | [#12](https://github.com/x7rf/CORAL/issues/12) | CAT-31–48, 08, 10, 14–20, 25, 27 | Not implemented | — |
| COR-VIN-003 | M/P1 except explicitly marked A/C/F requirements; isolation, approval and evidence gates P0 | P05 | [#9](https://github.com/x7rf/CORAL/issues/9) | CAT-31–48, 08, 10, 14–20, 25, 27 | Not implemented | — |
| COR-VIN-004 | M/P1 except explicitly marked A/C/F requirements; isolation, approval and evidence gates P0 | P05 | [#9](https://github.com/x7rf/CORAL/issues/9) | CAT-31–48, 08, 10, 14–20, 25, 27 | Not implemented | — |
| COR-VIN-005 | M/P1 except explicitly marked A/C/F requirements; isolation, approval and evidence gates P0 | P05 | [#9](https://github.com/x7rf/CORAL/issues/9) | CAT-31–48, 08, 10, 14–20, 25, 27 | Not implemented | — |
| COR-VIN-006 | M/P1 except explicitly marked A/C/F requirements; isolation, approval and evidence gates P0 | P05 | [#9](https://github.com/x7rf/CORAL/issues/9) | CAT-31–48, 08, 10, 14–20, 25, 27 | Not implemented | — |
| COR-VIN-007 | A/P1; non-Maven discovery F/P2 | P05 | [#9](https://github.com/x7rf/CORAL/issues/9) | CAT-31–48, 08, 10, 14–20, 25, 27 | Not implemented | — |
| COR-VIN-008 | M/P1 except explicitly marked A/C/F requirements; isolation, approval and evidence gates P0 | P07 | [#11](https://github.com/x7rf/CORAL/issues/11) | CAT-31–48, 08, 10, 14–20, 25, 27 | Not implemented | — |
| COR-VIN-009 | M/P1 except explicitly marked A/C/F requirements; isolation, approval and evidence gates P0 | P07 | [#11](https://github.com/x7rf/CORAL/issues/11) | CAT-31–48, 08, 10, 14–20, 25, 27 | Not implemented | — |
| COR-VIN-010 | M/P1 except explicitly marked A/C/F requirements; isolation, approval and evidence gates P0 | P07 | [#11](https://github.com/x7rf/CORAL/issues/11) | CAT-31–48, 08, 10, 14–20, 25, 27 | Not implemented | — |
| COR-VIN-011 | M/P1 except explicitly marked A/C/F requirements; isolation, approval and evidence gates P0 | P07 | [#11](https://github.com/x7rf/CORAL/issues/11) | CAT-31–48, 08, 10, 14–20, 25, 27 | Not implemented | — |
| COR-VIN-012 | M/P1 except explicitly marked A/C/F requirements; isolation, approval and evidence gates P0 | P07 | [#11](https://github.com/x7rf/CORAL/issues/11) | CAT-31–48, 08, 10, 14–20, 25, 27 | Not implemented | — |
| COR-VIN-013 | M/P1 except explicitly marked A/C/F requirements; isolation, approval and evidence gates P0 | P07 | [#11](https://github.com/x7rf/CORAL/issues/11) | CAT-31–48, 08, 10, 14–20, 25, 27 | Not implemented | — |
| COR-VIN-014 | M/P1 except explicitly marked A/C/F requirements; isolation, approval and evidence gates P0 | P08 | [#12](https://github.com/x7rf/CORAL/issues/12) | CAT-31–48, 08, 10, 14–20, 25, 27 | Not implemented | — |
| COR-VIN-015 | M/P1 except explicitly marked A/C/F requirements; isolation, approval and evidence gates P0 | P08 | [#12](https://github.com/x7rf/CORAL/issues/12) | CAT-31–48, 08, 10, 14–20, 25, 27 | Not implemented | — |
| COR-VIN-016 | M/P1 except explicitly marked A/C/F requirements; isolation, approval and evidence gates P0 | P08 | [#12](https://github.com/x7rf/CORAL/issues/12) | CAT-31–48, 08, 10, 14–20, 25, 27 | Not implemented | — |
| COR-VIN-017 | M/P1 except explicitly marked A/C/F requirements; isolation, approval and evidence gates P0 | P08 | [#12](https://github.com/x7rf/CORAL/issues/12) | CAT-31–48, 08, 10, 14–20, 25, 27 | Not implemented | — |
| COR-VIN-018 | M/P1 except explicitly marked A/C/F requirements; isolation, approval and evidence gates P0 | P07 | [#11](https://github.com/x7rf/CORAL/issues/11) | CAT-31–48, 08, 10, 14–20, 25, 27 | Not implemented | — |
| COR-VIN-019 | M/P1 except explicitly marked A/C/F requirements; isolation, approval and evidence gates P0 | P08 | [#12](https://github.com/x7rf/CORAL/issues/12) | CAT-31–48, 08, 10, 14–20, 25, 27 | Not implemented | — |
| COR-VIN-020 | M/P1 except explicitly marked A/C/F requirements; isolation, approval and evidence gates P0 | P08 | [#12](https://github.com/x7rf/CORAL/issues/12) | CAT-31–48, 08, 10, 14–20, 25, 27 | Not implemented | — |
| COR-VIN-021 | M/P1 except explicitly marked A/C/F requirements; isolation, approval and evidence gates P0 | P08 | [#12](https://github.com/x7rf/CORAL/issues/12) | CAT-31–48, 08, 10, 14–20, 25, 27 | Not implemented | — |
| COR-VIN-022 | M/P1 except explicitly marked A/C/F requirements; isolation, approval and evidence gates P0 | P08 | [#12](https://github.com/x7rf/CORAL/issues/12) | CAT-31–48, 08, 10, 14–20, 25, 27 | Not implemented | — |
| COR-VIN-023 | C/P1 | P08 | [#12](https://github.com/x7rf/CORAL/issues/12) | CAT-31–48, 08, 10, 14–20, 25, 27 | Not implemented | — |
| COR-VIN-024 | M/P1 except explicitly marked A/C/F requirements; isolation, approval and evidence gates P0 | P08 | [#12](https://github.com/x7rf/CORAL/issues/12) | CAT-31–48, 08, 10, 14–20, 25, 27 | Not implemented | — |
| COR-VIN-025 | M/P1 basic-input honesty; advanced prioritization F/P2 | P08 | [#12](https://github.com/x7rf/CORAL/issues/12) | CAT-31–48, 08, 10, 14–20, 25, 27 | Not implemented | — |
| COR-VIN-026 | M/P1 except explicitly marked A/C/F requirements; isolation, approval and evidence gates P0 | P08 | [#12](https://github.com/x7rf/CORAL/issues/12) | CAT-31–48, 08, 10, 14–20, 25, 27 | Not implemented | — |
| COR-VIN-027 | M/P1 except explicitly marked A/C/F requirements; isolation, approval and evidence gates P0 | P08 | [#12](https://github.com/x7rf/CORAL/issues/12) | CAT-31–48, 08, 10, 14–20, 25, 27 | Not implemented | — |
| COR-VIN-028 | M/P1 except explicitly marked A/C/F requirements; isolation, approval and evidence gates P0 | P09 | [#13](https://github.com/x7rf/CORAL/issues/13) | CAT-31–48, 08, 10, 14–20, 25, 27 | Not implemented | — |
| COR-VIN-029 | M/P1 except explicitly marked A/C/F requirements; isolation, approval and evidence gates P0 | P10 | [#14](https://github.com/x7rf/CORAL/issues/14) | CAT-31–48, 08, 10, 14–20, 25, 27 | Not implemented | — |
| COR-VIN-030 | M/P1 except explicitly marked A/C/F requirements; isolation, approval and evidence gates P0 | P11 | [#15](https://github.com/x7rf/CORAL/issues/15) | CAT-31–48, 08, 10, 14–20, 25, 27 | Not implemented | — |
| COR-VIN-031 | M/P1 except explicitly marked A/C/F requirements; isolation, approval and evidence gates P0 | P08 | [#12](https://github.com/x7rf/CORAL/issues/12) | CAT-31–48, 08, 10, 14–20, 25, 27 | Not implemented | — |
| COR-VIN-032 | M/P1 except explicitly marked A/C/F requirements; isolation, approval and evidence gates P0 | P08 | [#12](https://github.com/x7rf/CORAL/issues/12) | CAT-31–48, 08, 10, 14–20, 25, 27 | Not implemented | — |
| COR-VIN-033 | M/P1 except explicitly marked A/C/F requirements; isolation, approval and evidence gates P0 | P08 | [#12](https://github.com/x7rf/CORAL/issues/12) | CAT-31–48, 08, 10, 14–20, 25, 27 | Not implemented | — |
| COR-VIN-034 | M/P1 except explicitly marked A/C/F requirements; isolation, approval and evidence gates P0 | P08 | [#12](https://github.com/x7rf/CORAL/issues/12) | CAT-31–48, 08, 10, 14–20, 25, 27 | Not implemented | — |
| COR-VIN-035 | M/P1 except explicitly marked A/C/F requirements; isolation, approval and evidence gates P0 | P08 | [#12](https://github.com/x7rf/CORAL/issues/12) | CAT-31–48, 08, 10, 14–20, 25, 27 | Not implemented | — |
| COR-VIN-036 | M/P1 except explicitly marked A/C/F requirements; isolation, approval and evidence gates P0 | P08 | [#12](https://github.com/x7rf/CORAL/issues/12) | CAT-31–48, 08, 10, 14–20, 25, 27 | Not implemented | — |
| COR-VIN-037 | M/P1 except explicitly marked A/C/F requirements; isolation, approval and evidence gates P0 | P08 | [#12](https://github.com/x7rf/CORAL/issues/12) | CAT-31–48, 08, 10, 14–20, 25, 27 | Not implemented | — |
| COR-VIN-038 | M/P1 except explicitly marked A/C/F requirements; isolation, approval and evidence gates P0 | P08 | [#12](https://github.com/x7rf/CORAL/issues/12) | CAT-31–48, 08, 10, 14–20, 25, 27 | Not implemented | — |
| COR-VUL-001 | M/P1 | P08 | [#12](https://github.com/x7rf/CORAL/issues/12) | CAT-07, 08, 19 | Not implemented | — |
| COR-VUL-002 | M/P1 | P08 | [#12](https://github.com/x7rf/CORAL/issues/12) | CAT-07, 08, 19 | Not implemented | — |
| COR-VUL-003 | M/P1 | P08 | [#12](https://github.com/x7rf/CORAL/issues/12) | CAT-07, 08, 19 | Not implemented | — |
| COR-VUL-004 | M/P1 | P08 | [#12](https://github.com/x7rf/CORAL/issues/12) | CAT-07, 08, 19 | Not implemented | — |
| COR-VUL-005 | M/P1 | P08 | [#12](https://github.com/x7rf/CORAL/issues/12) | CAT-07, 08, 19 | Not implemented | — |
| COR-WEB-001 | M/P1 | P13 | [#17](https://github.com/x7rf/CORAL/issues/17) | CAT-01, 02, 26 | Not implemented | — |
| COR-WEB-002 | M/P1 | P13 | [#17](https://github.com/x7rf/CORAL/issues/17) | CAT-01, 02, 26 | Not implemented | — |
| COR-WEB-003 | M/P1 | P13 | [#17](https://github.com/x7rf/CORAL/issues/17) | CAT-01, 02, 26 | Not implemented | — |
| COR-WEB-004 | M/P1 | P13 | [#17](https://github.com/x7rf/CORAL/issues/17) | CAT-01, 02, 26 | Not implemented | — |
| COR-WF-001 | A/P0 | P04 | [#8](https://github.com/x7rf/CORAL/issues/8) | CAT-18, 22, 23, 28, 29 | Not implemented | — |
| COR-WF-002 | A/P0 | P04 | [#8](https://github.com/x7rf/CORAL/issues/8) | CAT-18, 22, 23, 28, 29 | Not implemented | — |
| COR-WF-003 | A/P0 | P04 | [#8](https://github.com/x7rf/CORAL/issues/8) | CAT-18, 22, 23, 28, 29 | Not implemented | — |
| COR-WF-004 | A/P0 | P04 | [#8](https://github.com/x7rf/CORAL/issues/8) | CAT-18, 22, 23, 28, 29 | Not implemented | — |
| COR-WF-005 | A/P0 | P04 | [#8](https://github.com/x7rf/CORAL/issues/8) | CAT-18, 22, 23, 28, 29 | Not implemented | — |
