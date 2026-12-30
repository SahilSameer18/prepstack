# Idempotency reference — Phase 14.1

Original, synthetic teaching material. Requires Node 24+; no install, account or paid API.

```sh
node --test idempotency-reference.test.mjs
```

The small JavaScript workflow uses an adapter contract so the learner can see
intent matching, pending/replay policy and uncertain-provider recovery separately.
The test store is an **in-memory model**, not a production database adapter.
Its concurrent test covers overlapping JavaScript calls, not separate processes.
The provider is synthetic and offers lookup; real providers differ. No real
payment, HTTP/auth service, production throughput or exactly-once guarantee is tested.
Exceptions from persistence may propagate to an HTTP boundary in a real service;
a client retry must still retain the original action identity.

`local-order.sql` demonstrates claim + business mutation in a PostgreSQL 18
transaction. Run it in a fresh disposable database/session that you control:

```sh
psql -X -d your_disposable_database -f local-order.sql
```

It creates only session-local TEMP tables. The repeated action leaves one order.
These TEMP tables disappear at disconnect; they are intentionally not a durable
cross-process store. The same transaction shape needs real durable tables,
permission checks, input binding, retention and supported conflict handling.
The application’s author verification uses a generated isolated schema and two
real PostgreSQL sessions separately; see the repository verification record.

All money, account IDs, order IDs and event sequences are invented assumptions.
In this reference, 500 means 500 minor currency units; no real charge is made.
409/202 are example policies. The model retains its records for its lifetime;
it does not implement production cleanup, worker leases or a provider retry SDK.
An expired key/lease never establishes that a remote charge failed.

Primary references:
- https://www.rfc-editor.org/rfc/rfc9110.html#section-9.2.2
- https://aws.amazon.com/builders-library/making-retries-safe-with-idempotent-APIs/
- https://www.postgresql.org/docs/18/ddl-constraints.html
- https://docs.stripe.com/api/idempotent_requests
