# Backend identity, delivery and operation — local references

Original teaching examples with invented users, events, times and budgets.
The curriculum is language-independent; these optional references reuse Node 24.
They are not a product authentication service, broker, scheduler or deployment tool.
No dependency install, paid API, real email/payment or cloud account is required.

From the extracted directory:

```sh
node --test operations-reference.test.mjs operations-http.test.mjs
```

The pure models check one order-permission rule, session expiry/revocation,
allowed profile fields, resolved schedule instants, stale job claims, cursor
recovery, byte-bounded buffers, configuration reload and shown metric/rollout
arithmetic. They use process memory. A Map/object is not durable storage, a
multi-instance lease, a timezone database or a production authorization engine.

`receiveWebhook` is an **SDK adapter seam**: pass exact bounded raw bytes to a
maintained provider verifier, then persist accepted work before success. Tests
inject verifier/receipt behavior. They do not implement or execute provider
signature, recency, secret-rotation or real delivery behavior. Follow the
provider's official SDK and integration tests for those guarantees.

The HTTP test opens an ephemeral **loopback-only** server and verifies actual
SSE headers, selected event framing, a resume header and cancellation cleanup.
It does not implement a full EventSource parser/client or exercise proxies,
TLS, browser backgrounding, durable replay, throughput or capacity.

For the SQL, use a disposable PostgreSQL 18 database you own:

```sh
psql -X -d your_disposable_database -f operations.sql
```

This example creates only TEMP tables in that session. It commits one order and
outbox intent together, then applies one 10-unit invented balance effect despite
a repeated event. An external broker/send is outside this local transaction.
Closing the session removes its temporary tables. The repository's separate
author-side `backend-operations-db-check.py` runs coordinated multi-session
fixtures against a fixed verified disposable test identity; it is not configured
for an arbitrary product database or Atlas and is not needed to read the course.

The repository also checks its already installed JWT verifier and WebSocket
library interoperability separately. Those environment-specific checks are not
bundled as a new dependency here. Public fixed test credentials are fixtures,
never recommended secrets. No custom cryptographic implementation or security
strength assessment is supplied.

Numbers such as the 65,536-byte webhook cap, 80-character display-name cap,
1,000/700 ms budgets and rollout sample/threshold are chosen fixture policies,
not universal production recommendations. The 95% threshold histogram example
is arithmetic over invented traffic, not a measured service-level result.

Passing these checks is scoped technical evidence. It does not establish live
provider/broker durability, correct deployment, independent content review or
learner comprehension. See the per-lesson sources and repository evidence for
versions, executed boundaries and remaining checks.
