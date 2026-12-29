# PrepStack LLD — remaining cases and Build references v1

Original Java 21 teaching references for Logging, Elevator, fixed-window Rate Limiter,
BookMyShow seat allocation, the alternative Parking Lot tariff, and ten Build assignments.
This authoring project contains solutions. Learners should download a task-specific starter first.
It is not a production service, hosted runner, payment processor or independent grader.

Install JDK 21 and set JAVA_HOME. Check `java -version` and `javac -version`.
Windows: `.\mvnw.cmd test`. macOS/Linux: `sh mvnw test`.
Maven 3.9.9, compiler 3.13.0, Surefire 3.5.2 and JUnit 5.11.4 are pinned.
The first run downloads dependencies. Later `-o test` needs an already populated cache.
Native Windows Java 21 is the checked host; other native operating systems remain unverified.

Contracts and limits:

- All mutable state is in memory, in one process. A synchronized instance does not protect multiple servers.
- Injected time must be nonnegative/nondecreasing where stated. Expiry is inclusive at the deadline.
- Inventory and seats expire through an explicit sweep or terminal operation; snapshots do not silently run a sweep.
- Money uses exact integer minor units; overflow rejects before posting. A parking receipt is a quote, not a payment.
- Elevator is a deterministic simulator. It is not physical control software or an unbounded-arrival fairness guarantee.
- Synchronous log sinks must finish and must not reenter the logger. A sink is closed per configured target.
- Async examples have a bounded waiting queue and one worker. Full queues reject, handler failures are observable,
  accepted events are not durable, and shutdown reports if the finite drain wait expires.
- Pub/Sub snapshots subscriptions at delivery; async delivery chooses that snapshot on the worker.
- Jobs run only through explicit `runDue`; no background thread, persistence or forced callback cancellation is supplied.
- Independent forms test a changed requirement. Public tests and self-review do not establish interview readiness.

The source is canonical. `python docs/content/checks/lld-complete.py --write` at repository root
exports deterministic starter/reference ZIPs and exact site excerpts. It does not execute Java or access a provider.
The old foundations-v1 and design-v1 projects/downloads stay unchanged.
