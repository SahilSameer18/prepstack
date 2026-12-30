# Service work — eight connected investigations

These are original, invented service tickets and deterministic local fixtures.
They assume you have already built a basic HTTP API and used a database.
Teaching is language-independent; optional runnable files reuse Node 24.
No dependency install, account, cloud deployment, payment or email is required.

1. Read the case evidence and acceptance contract in PrepStack or `case-files.json`.
2. Run the focused test before changing anything. The starter deliberately fails.
3. Implement one boundary in `service-work.mjs`, explain the missing evidence and
   rerun the test. Keep the supplied test oracle intact.
4. Try the changed condition. Record how your fix behaves and its remaining limits.
5. Compare with `reference/service-work.mjs` after your attempt. It is one scoped
   solution, not a production application or the only sound design.

From the extracted folder, for example:

```sh
node --test --test-name-pattern=stale-read service-work.test.mjs
```

The test names are: `request-boundary`, `contract-change`, `lost-reply`,
`stale-read`, `worker-replay`, `upload-recovery`, `connection-gap`,
and `release-incident`. Omit `--test-name-pattern=...` to run all eight.

To verify the reference, use a **second fresh extraction** so your own solution
stays safe. Run these commands in that fresh folder:

```powershell
Copy-Item -LiteralPath reference/service-work.mjs -Destination service-work.mjs
node --test service-work.test.mjs
```

The repository package check performs that exact fresh-extraction workflow.

## What the fixtures establish

The tests coordinate an old cache read and invalidation without random sleeps;
keep v1/v2 response projections distinct; recover one saved provider identity;
assert receipt/effect rollback in a transaction double; verify the decoded upload
and current owner/version; refuse an expired cursor; and reject unsafe config or
incompatible rollout decisions. All numbers and policies are invented inputs.

The transaction double runs in one process. It does not establish database
constraints, broker durability or cross-process races. The repository separately
runs real PostgreSQL duplicate-claim/rollback tests. `operations.sql` is a small
TEMP-table version for a disposable PostgreSQL18 database you own:

```sh
psql -X -d your_disposable_database -f operations.sql
```

No fixture proves a payment provider, SDK signature check, object-store cleanup
race, proxy/mobile transport or cloud rollout behaves this way. Use the maintained
integration and exact contract for the environment you actually deploy. A tested
local model is evidence for its own decision boundary only.

## A useful handover

Explain the invariant, your change, the reproduction, the result, rollback or
recovery path, and remaining uncertainty. Include a short incident update when
the ticket asks for one. Local tests are self-review; PrepStack does not save or
automatically grade your work or certify job readiness.
