# LLD / Machine Coding 6.4–6.7 — sources and verification

29 December 2026. Audience: 0–4 YOE. Original teaching prose and examples; no claim that a particular question occurs at a company or that completion guarantees a job.

## Source checks

| Primary reference | What it supports | Curriculum choice / limit |
|---|---|---|
| [Java 21 Clock](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/time/Clock.html) | Injected, controllable clocks; clock implementations may fail | Deterministic expiry tests use a mutable injected clock. A backwards wall clock is rejected where the contract says so. |
| [Java 21 BlockingQueue](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/util/concurrent/BlockingQueue.html) | Bounded queues, offer rejection, atomic queue operations; no intrinsic shutdown protocol | Async logging/PubSub use one finite queue with explicit close/drain rules. Queue acceptance is not durable delivery. |
| [Java 21 ExecutorService](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/util/concurrent/ExecutorService.html) | Shutdown/rejection and bounded termination considerations | Tests bound waits and close workers. The explicit job simulator does not pretend to be a durable scheduler. |
| [Java 21 Math](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Math.html) | Exact integer operations and overflow exceptions | Money and version/deadline arithmetic reject overflow before publishing state. |
| [Java 21 System.nanoTime](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/System.html#nanoTime()) | Elapsed-time measurement differs from calendar time | Limiter/TTL examples accept a nonnegative elapsed-time source relative to an origin, not raw wall-clock dates. |
| [Java Language Specification 21, locks](https://docs.oracle.com/javase/specs/jls/se21/html/jls-17.html#jls-17.1) | Monitor ownership and synchronization | A synchronized instance protects a compound transition in one JVM, not multiple servers. |

Clock, BlockingQueue, Math and ExecutorService were reopened during implementation. Case-specific source links are recorded on each case. Curriculum decisions such as exact-finish game rules, 10000 basis-point splits, inclusive expiry, FIFO elevator dispatch and explicit retries are stated exercise contracts, not universal industry rules.

## Boundaries checked

- Eight cases explain requirements, model, implementation/testing and defense. The four original cases and their v1 download remain unchanged.
- Parking's second tariff is a separate supplement/new reference. It does not change an existing saved draft or retroactively change an old receipt.
- Ten assignments each have two forms, a starter, reference, public tests, changed requirements and defense prompts. A starter intentionally throws TODO exceptions; setup compilation and reference execution are checked separately.
- Money is integer minor units, one INR ledger per group. Overflow and invalid operations do not partially post a ledger update.
- Inventory/seats use one process and explicit expiry sweeping; confirmation at the deadline expires. Successful key replays retain the original deadline and current state.
- Fixed-window and token-bucket policies are different contracts. Adjacent fixed-window bursts and bounded token refill are explained rather than hidden.
- Worker callbacks must terminate. Finite queue/drain behavior is not persistence, exactly-once delivery or a production latency promise.
- Public Knowledge includes allowlisted concept prose. Answers, hints, source code, assignments, local drafts and reference solutions are excluded; existing corpus identities remain checked separately.

## Reproducible checks

The canonical project is `docs/content/lld/java-complete-v1`. Export generation/check: `python docs/content/checks/lld-complete.py --write` / without `--write`. Actual ZIP execution is `lld-complete-java.py`; selected requirement-to-test sensitivity checks are `lld-complete-mutations.py`. Both require explicit paths to an existing Java 21 JDK, Maven and populated offline repository, never install tools or call a provider. Their adjacent JSON outputs record actual outcomes, not inferred success.

Technical execution, author self-review, independent review, learner/device validation and publication are separate. Independent human review and real learner/physical-device validation remain pending. Deployment and Atlas/embedding ingestion are owner release operations and are not claimed performed by these checks.
