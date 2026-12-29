# Phase 6.1 — Foundations I, 29 December 2026

Owner authorised 6.1 end to end, one subphase at a time, with focused verification.
This supersedes the former wait-before-6.1 gate. Audience: 0–4 YOE; simple English,
correct technical terms and at least MAANG-level preparation depth remain the goal.
This batch is foundations, not a claim of complete interview coverage or proven outcomes.

## Research used and scope

The employer/candidate distinction and interview-depth map from
[6.0 research](lld-phase60.md) remain applicable. No new interview-frequency,
company endorsement or hiring-success claim is introduced. Candidate accounts choose
questions; the technical sources below verify Java semantics. Text, worked inputs,
domain contracts, diagrams and tests in this batch are original PrepStack material.

| Source ID | Primary source actually opened | Verified scope and limits |
|---|---|---|
| LLD61-01 | [JLS 21 interfaces](https://docs.oracle.com/javase/specs/jls/se21/html/jls-9.html) | Interface declarations establish a type/calling shape. The example's entry/exit rules are an explicitly authored behavioral contract. |
| LLD61-02 | [Java 21 Record](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Record.html) | Component-based generated equality/hash code; records are shallowly immutable. The String-only ID is not universal number-plate validation. |
| LLD61-03 | [Java 21 Map](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/util/Map.html) | Mutating equality-relevant key state has unspecified map behavior. Unmodifiable containers do not automatically freeze their elements. |
| LLD61-04 | [Math exact arithmetic](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Math.html#addExact(long,long)) | Exact integer operations report overflow. Integers alone do not settle currency/rounding policy. |
| LLD61-05 | [Java 21 Clock](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/time/Clock.html) | Pluggable/fixed clocks support deterministic tests; clock implementations may fail. Absolute expiry is different from monotonic elapsed time. |
| LLD61-06 | [JLS 21 synchronization](https://docs.oracle.com/javase/specs/jls/se21/html/jls-17.html#jls-17.1) | An object monitor coordinates synchronized operations on that instance; not cross-process coordination or a fairness guarantee. |
| LLD61-07 | [JUnit 5.11.4](https://docs.junit.org/5.11.4/user-guide/) | Pinned executable assertions, parameterized tests and exception checks. A passing selected race test does not prove every possible interleaving. |
| LLD61-08 | [Apache Maven Wrapper](https://maven.apache.org/wrapper/) | Generated only-script wrapper pins the Maven distribution; first use downloads build dependencies. Native Windows execution is recorded separately from supplied POSIX scripts. |

The dev.java records page opened without readable content in this session; the Java API
above is the source for record claims. Source availability is not silently treated as verification.

## Six-guide depth and evidence map

| Guide | Normal path and beginner trap | Focused deeper question | Executable anchor |
|---|---|---|---|
| Requirements | One car enters; translate “manage parking” into acceptance rules. A capacity read does not reserve a spot. | Which assumptions change with eligible spot types or retries? | `ParkingRules`; zero/full/invalid counts |
| Entities, values, invariants | Vehicle identity vs ticket lifecycle; equality and one active allocation. | Mutable keys, shallow records, consistency boundary | `VehicleId`; map lookup, copies and active-ticket invariants |
| Responsibilities | Lot owns allocation; gate requests it; ticket records it. | Cohesion/coupling; avoid both giant service and rules scattered among callers | `ParkingLot.available/tickets`; derived count, immutable view |
| Contracts | Typed full/duplicate rejection, explicit repeated exit, unchanged rejection state | Behavioral substitution, idempotence vs identical return values, durability limits | `EntryGate` exercised through its interface |
| Validation/errors | Validate and calculate before mutation, exact minor units | Overflow, useful boundary error mapping, why single-threaded is not transactional/concurrent | `ExpenseLedger`; invalid edit and overflow preserve both values |
| DI/testability | Clock through constructor; before/at/after expiry without waiting | Clock failure, wall clock vs elapsed time, avoid mocking away the rule | `EntryPass`; 299/300/301-second boundaries and failing clock |

Each guide has a familiar example, defined terms, failure/counterexample, optional deeper
discussion, checkpoint explanation, changed task, task-specific self-review and follow-ups.
These are self-review prompts, not automatically graded competencies. No alternative is
presented as runnable Java without inclusion in the checked source project.

## One source for code and downloads

- Canonical code: [Java project](../lld/java/README.md), Java 21 release target.
- [Generator/parity check](../checks/lld-foundations.py) extracts eight marked excerpts
  from six source classes and one test file, then builds a deterministic ZIP containing
  source, tests, Maven Wrapper, setup/limits and licenses. No JDK, cached dependencies,
  compiled classes, secrets or local paths are packaged.
- Native execution: Temurin **21.0.13.1+2-LTS**, verified official archive SHA-256;
  Maven **3.9.9**, verified official archive SHA-512; wrapper plugin **3.3.4**;
  compiler **3.13.0**; Surefire **3.5.2**; JUnit **5.11.4**.
- The actual public ZIP was extracted and executed through `mvnw.cmd`, not just compiled
  from a different local source. [Execution result](../checks/lld-foundations-java-results.json)
  binds runtime, tests and ZIP hash to the [source inventory](../checks/lld-foundations-output.json).
- [Selected mutation checks](../checks/lld-foundations-mutations.py) break six mandatory
  rules only in ignored temporary copies. Their output requires actual failing behavioral
  assertions, rather than counting a compiler failure as detection.
- Original code/tests use MIT terms; generated Apache wrapper keeps its own license.

## Interface and privacy boundaries

Entry: **Learn → LLD & Machine Coding → Start learning → Requirements**. Public URLs
work without an account. Overview/Learn/Design/Build retain the actual navbar/logo,
Learn placement, theme and existing motion. The catalogue preserves stable 12/8/10
identities, but only six guides and a clearly labelled short Parking Lot allocation
example are available. Zero full worked cases and zero machine-coding assignments are
claimed finished. No fake starter/reference/submit controls link to nonexistent work.

The Parking Lot sample explains a normal entry before optional concurrent allocation.
Either gate may win; immediately after the winner, availability is zero. It keeps active
tickets only and makes no payment, persistence or constant-time allocation claim.
The interactive trace is labelled an explanation, not Java execution or saved progress.

Drafts use per-activity/version `sessionStorage`, 4,000 characters per draft and a
128,000-character serialized module budget. They do not evict other drafts. Denial,
quota, malformed data and failed removal report a memory fallback; old stored data can
reappear on reload when a write/removal fails. Copy/download/Clear are explicit. Session
restoration or duplication can retain/copy data. No secure erasure promise, backend,
account sync, automatic AI sharing, assessment evidence or planner scheduling change.

## Completion dimensions

Technical checks, content self-review, independent review, learner/device validation and
publication are separate. See [the actual verification log](../../../TESTING.md#phase-61-lld-foundations--29-december-2026).
Human independent review, physical-device/other-OS checks and live deployment are pending.
The local build includes this approved implementation; no deployment or provider seed ran.
Knowledge integration/export is **6.7**: these new guides are not silently added to Ask or
described as embedded. Existing Notes/Knowledge corpus, progress and Today are unchanged.
Stop after 6.1; next approved phase-entry discussion is 6.2.
