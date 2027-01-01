# Notes 9.2 pilot model evidence — 1 January 2027

Six plain JSON models: `client/src/data/notesLessons.json`. Wrapper exports `notesLessons` and exact canonical `lessonFor(sectionId, topicName)`. All existing server curricula are untouched. Every model has an initial state, finite ordered states, explicit assumptions, original prediction choices with option-specific feedback and an alternative path. The presentation must hide future states/feedback until intended; these models do not persist grades or run code.

## Primary material actually opened and read

- PostgreSQL transaction isolation, Read Committed section: https://www.postgresql.org/docs/current/transaction-iso.html — statement snapshots, waiting updaters and predicate recheck on updated rows, stricter isolation abort caveat. DBMS literal stale-write trace vs database-side increment; conditional seat claim. No universal engine/isolation guarantee.
- PostgreSQL explicit locking, row locks: https://www.postgresql.org/docs/current/explicit-locking.html#LOCKING-ROWS — row-level writer/locker conflict, transaction lifetime, deadlock/abort caveats. Booking assumes the claim and booking record commit together; no atomicity claim for unrelated payment providers.
- OSTEP concurrency introduction: https://pages.cs.wisc.edu/~remzi/OSTEP/threads-intro.pdf — shared address space, interleaved load/add/store and critical sections. OS illustration explicitly is not executable C/C++ data-race behavior.
- RFC 8446 sections 1/2: https://www.rfc-editor.org/rfc/rfc8446.html#section-2 — TLS 1.3 handshake stages and protected application traffic. Fresh certificate-authenticated path only, no resumption/0-RTT model. No cryptanalytic work.
- RFC 9525: https://www.rfc-editor.org/rfc/rfc9525.html — service identity verification scope. Endpoint security, authorization and network-metadata caveats remain explicit.
- Oracle generics inheritance tutorial: https://docs.oracle.com/javase/tutorial/java/generics/inheritance.html — parameterized types are not covariant merely because their arguments have a subtype relation. Tutorial is historically JDK8; the rule was cross-checked against JLS25.
- Java Language Specification 25, 4.5 and 4.5.1: https://docs.oracle.com/javase/specs/jls/se25/html/jls-4.html#jls-4.5 — parameterized types, wildcard partial knowledge, unbounded wildcard and unknown element type. No simulated compiler; aliases/immutability/null caveat included.
- Microsoft architecture cache-aside: https://learn.microsoft.com/en-us/azure/architecture/patterns/cache-aside — miss/load/populate and database-first invalidation; no consistency guarantee. The example's ordered alternative expressly excludes concurrent stale refill and points back to the existing deeper race explanation.

## Arithmetic and checks

- DBMS: stale writes are 100+10=110, then 100+20=120. Retaining both increments is 100+10+20=130; missing increase is 130−120=10.
- OS: two threads each load0 and store0+1 produce1 in the chosen interleaving. Serialized increments are 0+1+1=2.
- Cache: illustrative100/120 prices are finite states, not measured data.
- Seat: unsafe trace has two bookings; conditional available-to-booked trace commits one.
- `npx vitest run src/pages/csNotes/notesLessons.test.js`: 8 passed. Checks exact topic bindings, all row/column and prediction shapes, arithmetic/state invariants, and key caveats. This is local model verification, not a live database/compiler/network test, human learning observation or independent technical peer review.

## Bindings

| ID | Section | Topic |
|---|---|---|
| dbms-lost-update | dbms-concurrency-control | The problem: lost updates |
| os-counter-race | os-synchronization | Race condition |
| cn-https-flow | cn-http-https-tls | HTTPS and TLS |
| java-generics-contract | oops-generics | Generic classes and invariance |
| hld-cache-staleness | hld-caching | Cache-aside and read-through |
| hld-seat-reservation | hld-case-ticket-booking | Never selling a seat twice |

The primary study materials are linked in each model. Prediction fields must be excluded from public Knowledge export. Parent owns UI integration, source-register/governance records, Knowledge export, browser tests and final docs. No dependency, commit, deployment or paid call.
