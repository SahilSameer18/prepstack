---
id: hld-api-rate-limiting
title: APIs, Gateways and Rate Limiting
lastChecked: 2026-11-13
next: hld-reliability
roadmapSteps: java-spring:spring-rest-api, fullstack:security-performance, backend:deployment-cloud
---
<!-- Published 13 Nov 2026 WITHOUT an outside reader (none has agreed yet; see docs/content/SOURCES.md). lastChecked is the date the author checked this section against its sources, and AI reviewers read it (two for accuracy, one for plain words); no second person did. Written from docs/content/source-notes/hld-drafts.md and hld-phase1.md. Historical numbers: docs/content/checks/hld-check.py. Phase 3.5 technical revision: docs/content/source-notes/hld-phase35.md; current examples: docs/content/checks/hld-foundations-check.py. Independent human review and publication remain pending. Claims: docs/content/SOURCES.md. -->

## Overview

An API is a contract between callers and a service. It defines operations, inputs, results, errors, access rules and retry behaviour. This section covers pagination, duplicate-safe operations, gateways and request limits. It also explains why a gateway cannot replace object-level authorization and why old clients matter during a change. For 0–4 YOE, practise a concrete request and response, then a timeout, a repeated request and a caller asking for another user’s data. Protocol names alone do not settle those cases.

## Topic: Designing the API surface

**Definition:** An API contract defines resources/actions, accepted input, output, errors and behaviour. REST-style HTTP resources, RPC methods and GraphQL queries are different interface styles, each with operational trade-offs.

**Why:** A clear contract allows independent clients to handle validation, concurrency, paging and failures. A remote method still has network latency and uncertain outcomes.

**Example:** POST /orders accepts validated items and an operation identity, returns an order ID/status, and documents conflict and retry behaviour. GET /orders/{id} checks whether the caller may read that order.

Follow-up — When choose RPC over resources? Explain client needs, streaming/schema/tooling and compatibility; do not assume a remote call behaves like a local function.

Worked case — page equal timestamps without leaking another tenant’s data. Assumptions: tenant A rows are (10,9), (10,8), (10,7), (9,6), ordered descending by timestamp then ID; page size is two. First page: (10,9),(10,8). Continue strictly below (10,8): (10,7),(9,6). Check: all four appear once; using timestamp alone skips (10,7). Adding a newer (11,10) between pages does not enter later pages under this immutable-key continuation, but this is not a snapshot of all other changes. A tenant B row, even with a matching cursor shape, is excluded by the server’s authorization/filter scope on every page. Follow-up: deletes can remove a later row, and mutable sort fields can move it. State the consistency contract rather than promising a cursor freezes the dataset.

**Failure:** Stateless request handling does not mean the service keeps no business data. Avoid returning internal errors or trusting client-supplied prices and ownership.

## Topic: Pagination

**Definition:** Pagination returns bounded pages. Offset paging skips a number of rows. Keyset paging continues after a sort key; a unique tie-breaker is needed when the main sort field repeats.

**Why:** Large offsets can scan much discarded work. Changing data can create duplicates or omissions unless the API defines a suitable consistency/snapshot policy.

**Example:** For newest orders, sort by (created_at DESC, id DESC). A cursor after (10,8) requests rows with a smaller timestamp or timestamp 10 and ID below 8. An index matching filters and order supports this path.

Follow-up — What if created_at can change? Page boundaries can shift; choose an immutable order, a snapshot policy or explicitly document the weaker behaviour.

**Failure:** A cursor is not authorization and is not automatically a snapshot. Bind it to the allowed query/filter scope, validate it and recheck permissions on each page.

## Topic: Idempotency keys for safe retries

**Definition:** An idempotency key identifies one intended operation within a defined caller/endpoint scope. The service records its outcome atomically with the protected change, or uses another reliable state machine with equivalent guarantees.

**Why:** After a lost response, the client can retry the same operation rather than create another order. The key alone does not enforce that behaviour.

**Example:** Chosen contract: same owner, key and normalized request returns the recorded result; same key with different parameters conflicts. Concurrent repeats must resolve through one atomic claim, with an explicit in-progress response. Stripe API v1 replays its saved first result after execution begins, including saved failures.

Follow-up — Should a validation failure consume a key? Define it explicitly; a service can decline to save a result before execution begins.

**Failure:** Keep identity records for the supported retry horizon. A key reused after expiry may represent a new operation. Do not generalize Stripe v1 behaviour to every API/version.

## Topic: API gateway

**Definition:** An API gateway routes requests and can apply shared policies such as authentication, size limits, rate limits and observability. Authentication identifies the caller; authorization decides what that caller may do.

**Why:** Shared edge policy helps, but services still need trusted identity propagation and resource-specific permission checks.

**Example:** A gateway validates a session and forwards trusted caller context. The orders service checks that order 17 belongs to that caller or that an explicit administrative permission applies.

Follow-up — What if the gateway is down? Explain redundancy, safe configuration deployment and which controls remain enforced at service boundaries.

**Failure:** Never trust an arbitrary public identity header. Gateway success does not authorize access to every object or protect unexposed internal entry points automatically.

## Topic: Rate limiting algorithms

**Definition:** In this section’s teaching algorithms, a fixed window counts requests in a clock interval; a sliding log counts accepted timestamps in the recent interval; a sliding counter estimates using weighted windows. A token bucket refills tokens up to a cap and spends tokens to admit work. A leaky-bucket queue drains at a chosen rate.

**Why:** Fixed windows are cheap but allow boundary bursts. Sliding logs use more memory; counters approximate; token buckets permit a bounded burst.

**Example:** Limit five per ten seconds. Five arrivals at 9.0–9.8 and five at 10.0–10.8 pass two fixed windows, but only the first five pass an exact recent-ten-second log. These are selected algorithms, not universal gateway defaults.

Follow-up — Which limit protects the database? A concurrency limit may matter more than requests/second when operations have very different duration or cost.

**Failure:** Update state atomically and use a consistent time basis. Memory arithmetic for timestamps excludes runtime/key overhead; sliding counters are not exact logs.

## Topic: HTTP 429 and Retry-After

**Definition:** HTTP 429 means too many requests. RFC 6585 permits a Retry-After header. HTTP defines Retry-After as an HTTP date or a non-negative number of seconds; clients still need a retry/deadline policy.

**Why:** Immediate retry storms can make throttling worse. A response should tell callers enough to back off without exposing private limits.

**Example:** Assume Retry-After: 3 and a repeat-safe request with sufficient remaining deadline. Wait at least the indicated delay under the policy, then retry within the shared budget. Another client may use the capacity first, so success is not guaranteed.

Follow-up — What if the date is in the past or the header is malformed? Apply a documented bounded fallback and deadline; do not create a tight retry loop.

**Failure:** Not every 4xx is permanent: 429 is an obvious counterexample. Not every 5xx should be retried blindly; the operation may already have taken effect.

## Topic: Distributed counting, client throttling and priorities

**Definition:** A distributed limiter needs shared atomic state, safely allocated local quotas, or an explicitly approximate policy. Per-tenant limits and priority classes protect useful work and fairness.

**Why:** Independent instances each granting the entire global quota multiply the allowed traffic. One shared store introduces latency and availability choices.

**Example:** Assume a global budget of 100 requests in an interval. Two instances independently allowing 100 can admit 200. Allocating 50 each bounds the total at 100 but may leave unused capacity on a quiet instance.

Follow-up — How prevent one tenant starving others? Combine bounded per-tenant work with overall resource limits and an explicit scheduling policy.

**Failure:** A read-then-increment race can over-admit. Define fail-open or fail-closed behaviour per operation if the limiter store is unavailable; neither is universally correct.

## Topic: Authorization and API compatibility

**Definition:** Object-level authorization checks the authenticated caller’s permission for each requested resource and action. API compatibility preserves a documented contract for still-supported clients during changes.

**Why:** Opaque IDs and page tokens do not grant access. A secure endpoint can still break old clients by removing fields or changing their meaning.

**Example:** GET /users/A/plans/17 verifies that plan 17 is within the caller’s allowed scope, ignoring ownership claims from the URL alone. Add an optional response field with a documented meaning before requiring clients to send a new field.

Follow-up — How retire a field? Observe usage, communicate the supported transition, keep old/new behaviour compatible during overlap and remove it only under the version/deprecation policy.

Practice ladder — Write one endpoint contract and page the equal timestamps. For a 2–4 YOE follow-up, change tenant scope, insert a row and compare fixed versus rolling limits.

**Failure:** Recheck access on every request, including later pages and background actions. “Additive” changes can still break clients with rigid parsing or exhaustive enum handling; test supported clients.

## Questions

### When choose RPC over resources?

Explain client needs, streaming/schema/tooling and compatibility; do not assume a remote call behaves like a local function.

### What if created_at can change?

Page boundaries can shift; choose an immutable order, a snapshot policy or explicitly document the weaker behaviour.

### Should a validation failure consume a key?

Define it explicitly; a service can decline to save a result before execution begins.

### What if the gateway is down?

Explain redundancy, safe configuration deployment and which controls remain enforced at service boundaries.

## Mistakes

- Naming a component without explaining the request path, data rule and trade-off it supports.
- Treating an example, product setting or simplified model as a universal correctness or performance guarantee.
- Ignoring retries, stale state or the recovery boundary when a dependency or release fails.

## Quiz

### Limit 5 per 10 s, windows 0-10 s and 10-20 s. Five requests come at 9.0-9.8 s, five at 10.0-10.8 s. How many does a fixed window allow?

- [ ] 5
- [ ] 6
- [x] 10
- [ ] 0

Explanation: Each batch falls in its own window.

### Which HTTP status code means too many requests?

- [ ] 404, not found
- [x] 429
- [ ] 301, moved
- [ ] 201, created

Explanation: RFC 6585 defines 429 for this.

### In Stripe API v1, after execution begins and a result is saved, what does the same-key retry return?

- [ ] A new charge
- [x] The saved result of the first request
- [ ] Always 200
- [ ] Nothing

Explanation: API v1 replays the saved status/body, including saved failures. Validation/concurrency failures before execution and other API versions have distinct rules.

### Why is the sliding window log costly?

- [ ] It uses no memory
- [x] It stores one timestamp per recent request
- [ ] It ignores time
- [ ] It needs a second server

Explanation: It retains a timestamp per recent accepted request in this algorithm; raw memory arithmetic excludes runtime, key and allocator overhead.

### Which describes the token bucket?

- [ ] Count per clock window
- [x] Tokens refill steadily and each request takes one
- [ ] Store all timestamps
- [ ] Queue drained at a fixed rate

Explanation: A queue drained at a fixed rate is the leaky bucket.

## Diagram

```json
{
  "kind": "graph",
  "caption": "Request path through a gateway: the client sends a request (1); the gateway checks the caller's count in the counter store (2) and, if allowed, forwards to the right service (3). Over the limit, it answers 429 instead.",
  "groups": [
    {
      "id": "edge",
      "label": "Edge"
    }
  ],
  "nodes": [
    {
      "id": "c",
      "label": "Client",
      "x": 10,
      "y": 50,
      "shape": "client"
    },
    {
      "id": "g",
      "label": "Gateway + limiter",
      "x": 40,
      "y": 50,
      "group": "edge"
    },
    {
      "id": "r",
      "label": "Counter store",
      "x": 40,
      "y": 12,
      "shape": "cache",
      "group": "edge"
    },
    {
      "id": "a",
      "label": "Orders service",
      "x": 82,
      "y": 28
    },
    {
      "id": "b",
      "label": "Users service",
      "x": 82,
      "y": 78
    }
  ],
  "edges": [
    {
      "from": "c",
      "to": "g",
      "step": 1
    },
    {
      "from": "g",
      "to": "r",
      "step": 2
    },
    {
      "from": "g",
      "to": "a",
      "step": 3
    },
    {
      "from": "g",
      "to": "b",
      "step": 3
    }
  ]
}
```

## Diagram

```json
{
  "kind": "graph",
  "caption": "Fixed window, limit 5 per 10 s: five requests at 9.0 to 9.8 s are allowed (1), the counter resets at 10.0 (2), five more are allowed (3). Result: 10 requests in 1.8 s (4), twice the limit. This obeys the fixed-window policy; it exceeds a different rolling-ten-second limit, not its own per-window contract.",
  "groups": [
    {
      "id": "f",
      "label": "Fixed window"
    }
  ],
  "nodes": [
    {
      "id": "f1",
      "label": "9.0-9.8 s: 5 allowed",
      "x": 20,
      "y": 22,
      "group": "f"
    },
    {
      "id": "f2",
      "label": "10.0 s: count resets",
      "x": 72,
      "y": 22,
      "group": "f"
    },
    {
      "id": "f3",
      "label": "10.0-10.8 s: 5 pass",
      "x": 72,
      "y": 78,
      "group": "f"
    },
    {
      "id": "f4",
      "label": "10 in 1.8 s",
      "x": 20,
      "y": 78,
      "group": "f"
    }
  ],
  "edges": [
    {
      "from": "f1",
      "to": "f2",
      "step": 1
    },
    {
      "from": "f2",
      "to": "f3",
      "step": 2
    },
    {
      "from": "f3",
      "to": "f4",
      "step": 3
    }
  ]
}
```

## Diagram

```json
{
  "kind": "graph",
  "caption": "Sliding window log, limit 5 per 10 s: five requests at 9.0 to 9.8 s are allowed (1), at 10.0 the log still holds them (2), so the next five are refused (3). Result: 5 of 10 allowed (4).",
  "groups": [
    {
      "id": "s",
      "label": "Sliding window log"
    }
  ],
  "nodes": [
    {
      "id": "s1",
      "label": "9.0-9.8 s: 5 allowed",
      "x": 20,
      "y": 22,
      "group": "s"
    },
    {
      "id": "s2",
      "label": "10.0 s: 5 in log",
      "x": 72,
      "y": 22,
      "group": "s"
    },
    {
      "id": "s3",
      "label": "10.0-10.8 s: refused",
      "x": 72,
      "y": 78,
      "group": "s"
    },
    {
      "id": "s4",
      "label": "5 of 10 allowed",
      "x": 20,
      "y": 78,
      "group": "s"
    }
  ],
  "edges": [
    {
      "from": "s1",
      "to": "s2",
      "step": 1
    },
    {
      "from": "s2",
      "to": "s3",
      "step": 2
    },
    {
      "from": "s3",
      "to": "s4",
      "step": 3
    }
  ]
}
```

## Diagram

```json
{
  "kind": "sequence",
  "caption": "A 429 with Retry-After: the client's request is over its limit, so the gateway answers 429 with Retry-After 3 (1, 2). The client waits 3 seconds (an assumed value), asks again (3), and this time the request is forwarded and succeeds (4, 5, 6). Success on the later attempt is an assumed example outcome, not a guarantee from Retry-After.",
  "actors": [
    {
      "id": "c",
      "label": "Client"
    },
    {
      "id": "g",
      "label": "Gateway"
    },
    {
      "id": "s",
      "label": "Service"
    }
  ],
  "messages": [
    {
      "from": "c",
      "to": "g",
      "label": "GET /items"
    },
    {
      "from": "g",
      "to": "c",
      "label": "429, Retry-After: 3",
      "dashed": true
    },
    {
      "from": "c",
      "to": "g",
      "label": "GET /items, 3 s later"
    },
    {
      "from": "g",
      "to": "s",
      "label": "Forward"
    },
    {
      "from": "s",
      "to": "g",
      "label": "200 OK",
      "dashed": true
    },
    {
      "from": "g",
      "to": "c",
      "label": "200 OK",
      "dashed": true
    }
  ]
}
```
