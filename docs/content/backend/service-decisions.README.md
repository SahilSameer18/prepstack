# Backend service decisions — local teaching references

All identities, request bodies, budgets and data are original invented fixtures.
These files are optional references, not a production service or a new PrepStack backend.
The teaching is language-independent; this reference reuses the existing Node 24 toolchain.
No dependency install, account, paid API, real payment or cloud provider is required.

From the extracted folder:

```sh
node --test service-decisions.test.mjs http-contract.test.mjs
```

The HTTP check starts an ephemeral **loopback-only** server, sends local requests,
and closes it after the tests. Its 512-byte body limit and 1–5 quantity rule are
chosen fixture policies, not recommended universal limits. It tests the selected
201/400/404/405/413/415/422 response contract, not every possible HTTP API design. The included OpenAPI 3.1.1 document supplies selected response field/status bindings; the test is not a complete OpenAPI or JSON Schema validator.
The pagination model sorts by timestamp and ID; it illustrates a stable cursor,
not a snapshot across all future changes. AsyncLocalStorage is actually exercised
on Node; this does not claim every runtime propagates context the same way.

The other functions model bounded admission, a token bucket, injected-time retry
budgets, a revision-guarded cache, a versioned search projection and file-workflow
decisions. A Map is not a durable multi-process database, cache or object store.
Expiry/overload choices and inputs are explicit model policies. No test here
establishes real Redis/S3/CDN behavior, production speed, cost or exactly-once delivery.

Multipart arithmetic uses binary units: 2 GiB / 16 MiB = 128 parts. The chosen
S3-compatible part bounds are documented assumptions from the cited provider docs;
provider rules change. An ETag is treated as opaque, not asserted to be a file hash.
Use supported provider SDKs and explicit checksum contracts in a real integration.
The completion model consumes a **decoded SDK result**; it is not an XML parser.

For the SQL example, use one fresh psql session in a disposable database you own:

```sh
psql -X -d your_disposable_database -f local-order.sql
```

That file creates only TEMP tables; they disappear with the connection. A real
service needs durable tables and a supported atomic claim/transaction design.
Additional author-side PostgreSQL evidence runs in an isolated generated schema
on a fixed verified test database. Its script/output live in the repository under
docs/content/checks/backend-data-check.py and backend-data-output.json; it is not
configured for arbitrary user databases or Atlas.

The provider state diagrams and practice reasoning are illustrative, not automatic
grading. Security/permission snippets model one boundary and are not a complete
authentication/authorisation implementation. No public runner accepts user code.
