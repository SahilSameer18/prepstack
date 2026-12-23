---
id: hld-scaling-basics
title: Scalability, Load Balancing and Stateless Services
lastChecked: 2026-11-13
next: hld-caching
roadmapSteps: fullstack:deployment-scaling, backend:deployment-cloud
---

<!-- Published 13 Nov 2026 WITHOUT an outside reader (none has agreed yet; see docs/content/SOURCES.md). lastChecked is the date the author checked this section against its sources, and AI reviewers read it (two for accuracy, one for plain words); no second person did. Written from docs/content/source-notes/hld-drafts.md and hld-phase1.md. Historical numbers: docs/content/checks/hld-check.py. Phase 3.5 technical revision: docs/content/source-notes/hld-phase35.md; current examples: docs/content/checks/hld-foundations-check.py. Independent human review and publication remain pending. Claims: docs/content/SOURCES.md. -->

## Overview

Scaling means meeting more demand while keeping useful promises about response time, cost and correctness. Start by finding the resource that runs out first. More application servers help only if the database, storage or another dependency can support the added work. This section explains capacity, stateless request handling, load balancing, health checks and changing membership. You will also practise safe deployment and backpressure, which limits work before overload spreads. For 0–4 YOE interviews, explain one realistic bottleneck and its failure behaviour before proposing many services or regions.

## Topic: Scalability, performance, latency and throughput

**Definition:** Latency is time per request; throughput is completed work per unit time. Performance describes current behaviour. Scalability describes how useful capacity changes as resources or workload change.

**Why:** A system can finish many requests per second while individual requests are slow. Once a bottleneck saturates, extra work often increases waiting instead of useful throughput.

**Example:** For a stable measured boundary, 1,000 completed requests/s with 0.1 s average time imply 100 requests in the boundary on average by Little’s law. This counts work, not necessarily threads; asynchronous requests can share threads.

Follow-up — Will adding a server reduce a single request’s time? It can reduce contention or waiting; it does not automatically reduce the request’s inherent work.

Worked case — keep capacity after a failure and a deployment. Assumptions: each instance safely handles 80 requests/s, peak demand is 240/s and one failed instance plus one draining instance must be tolerated. Three serving instances are needed; five total leave three after those two removals. Four total would leave only 160/s. With a queue limit of 50, a batch of 70 jobs arriving while all processing slots are busy admits 50 waiting jobs and rejects or defers 20 under this chosen policy. Check: the queue never exceeds 50, and rejection is explicit. Follow-up: if the database now limits the fleet to 180/s, adding application instances does not meet 240/s; reduce demand or improve that bottleneck. These are model inputs, not a cloud benchmark.

**Failure:** Little’s law is about long-run averages under a stable boundary. It is not a formula for instantaneous concurrency in a growing unbounded queue.

## Topic: Vertical and horizontal scaling, and stateless servers

**Definition:** Vertical scaling gives a machine more resources. Horizontal scaling adds machines. A stateless application instance does not require a later request to return to that same instance for necessary session state; it may still use memory during each request.

**Why:** Independent instances are easier to replace and spread across failures. Durable business state still needs an explicit home and consistency rules.

**Example:** Any instance can serve a signed-in user when session state is shared, or when a correctly validated token provides the required context. A local-only session with sticky routing ties that session to one instance.

Follow-up — What happens during a rolling release? Both instance versions must understand shared state and in-flight requests until old instances drain.

**Failure:** Moving sessions does not make database writes stateless or remove coordination. Losing a sticky instance loses local-only session state, not necessarily a session stored durably elsewhere.

## Topic: How requests are spread

**Definition:** A load balancer chooses a healthy destination. Round robin rotates destinations. Least-loaded policies use a load signal, such as active requests. Weighted policies give different shares to different destinations.

**Why:** Equal request counts are not equal work when request costs differ. Load signals can be delayed or incomplete.

**Example:** Assume server A has one long request and B has ten tiny requests. An active-request count alone may choose A even when its CPU is busier. Compare the policy with observed response time and saturation.

Follow-up — Where does balancing happen? DNS, connection and request-level choices have different caching and reuse boundaries; one long-lived connection may carry many requests.

**Failure:** A fast-failing backend can look lightly loaded and attract more requests. Balancing cannot create capacity in a shared slow database.

## Topic: Health checks, lame duck and subsets

**Definition:** A readiness check asks whether an instance should receive new work. A liveness check asks whether restarting it is appropriate. Draining marks an instance as leaving, stops new work after routing updates and lets accepted work finish within a limit.

**Why:** Immediate shutdown can cut requests. A check that depends on every optional service can remove the entire fleet during a shared dependency problem.

**Example:** A deployment removes A from routing, waits for propagation and bounded in-flight work, then stops A. Keep the remaining fleet below measured safe capacity during this overlap.

Follow-up — What about a long stream? Set a documented maximum drain period and a client reconnect/resume contract; waiting forever can block deployment.

**Failure:** Health changes are not instantaneous. Load balancers differ in fail-open behaviour, check thresholds and draining support. Do not restart every instance just because the database is slow.

## Topic: Why `hash(key) mod N` breaks

**Definition:** With hash(key) mod N, changing N changes many key destinations. Consistent hashing assigns keys and servers positions on a ring; a key belongs to the next server clockwise. Virtual positions spread ownership more evenly.

**Why:** Reducing reassignment helps when moving state or preserving cache warmth. It does not perform the actual copy or make the ownership change safe.

**Example:** The existing synthetic run moves about 80% of keys from 4 to 5 modulo destinations, compared with an ideal balanced minimum of 1/5 = 20%. Consistent-hash movement depends on placement and balance, not an exact 20% promise.

Follow-up — When moving durable data, how do writes find the right owner? Define routing versions, copying, catch-up, an ownership handover and rejection of stale writers.

**Failure:** Evenly spread keys can have very uneven traffic. One hot key can still overwhelm its owner.

## Topic: Capacity planning with headroom

**Definition:** Capacity planning uses measured safe throughput for a representative workload and keeps headroom for peaks, failures and maintenance. N+2 means enough serving units plus two spare units under the stated failure model.

**Why:** A breaking-point benchmark is not a safe operating target. Cold caches and dependent-service limits can make failover capacity lower than normal capacity.

**Example:** Assuming each cluster can safely sustain 5,000 requests/s and peak demand is 19,000/s: ceil(19,000 / 5,000) = 4 serving clusters; N+2 gives 6. If 5,000 was only the breaking point, choose a lower tested operating target and recalculate.

Follow-up — How do you validate the plan? Test representative load with the stated units removed, record latency/error limits and stop before harming real users.

**Failure:** Do not count an unavailable zone as spare capacity. Include release overlap, dependency limits and a margin that comes from testing rather than a universal percentage.

## Topic: Backpressure and safe scaling changes

**Definition:** Backpressure slows or limits intake when downstream capacity is scarce. A bounded queue, concurrency limit or explicit rejection keeps accepted work within a stated resource budget.

**Why:** Autoscaling takes time and cannot fix every bottleneck. Unlimited queues hide overload until requests expire or memory runs out.

**Example:** A worker pool accepts at most its available processing slots plus a bounded waiting queue. When full, it rejects or defers according to the API contract. During scale-in, stop assigning new work before removing workers.

Follow-up — How would you release a new version safely? Add a small version-compatible group, observe user-facing errors and saturation, expand gradually and retain a tested rollback path.

Practice ladder — Explain stateless handling and readiness. Recompute capacity with two unavailable units. For a 2–4 YOE follow-up, trace scale-in during a database bottleneck and bound waiting work.

**Failure:** A count limit alone does not bound bytes. Cancellation is best effort, and adding workers can overload the database. Measure queue age as well as depth.

## Questions

### Will adding a server reduce a single request’s time?

It can reduce contention or waiting; it does not automatically reduce the request’s inherent work.

### What happens during a rolling release?

Both instance versions must understand shared state and in-flight requests until old instances drain.

### Where does balancing happen?

DNS, connection and request-level choices have different caching and reuse boundaries; one long-lived connection may carry many requests.

### What about a long stream?

Set a documented maximum drain period and a client reconnect/resume contract; waiting forever can block deployment.

## Mistakes

- Naming a component without explaining the request path, data rule and trade-off it supports.
- Treating an example, product setting or simplified model as a universal correctness or performance guarantee.
- Ignoring retries, stale state or the recovery boundary when a dependency or release fails.

## Quiz

### At a stable boundary, throughput is 1,000 requests/s and average time is 100 ms. What is average in-flight work?

- [ ] 10 requests in progress
- [x] 100 requests in progress
- [ ] 1,000 requests in progress
- [ ] 10,000 requests in progress

Explanation: Little’s law relates averages: 1,000/s × 0.1 s = 100 requests in the boundary, not necessarily 100 threads.

### Ignoring contention and queueing changes, which change directly reduces the work or wait inside ONE request?

- [ ] Adding more identical servers
- [ ] Adding a second load balancer
- [x] Reducing the work or the slow waits inside the request
- [ ] Switching from round robin to least loaded

Explanation: Reducing inherent work/waits directly lowers that request’s time. Extra servers may help queueing or contention, but do not automatically reduce inherent work.

### Assume a safe capacity of 5,000 requests/s per cluster, peak 19,000/s and two spares. How many clusters are required?

- [ ] 4
- [ ] 5
- [x] 6
- [ ] 8

Explanation: 19,000 / 5,000 = 3.8, so 4 clusters carry the peak, and 2 more for N+2 makes 6.

### Going from 4 servers to 5 with `hash(key) mod N`, about what share of keys change server in the example run?

- [ ] 20%
- [ ] 50%
- [x] 80%
- [ ] 100%

Explanation: The run over 100,000 keys moved 80.0%. The best possible is 1/5 = 20%.

### Why can sticky routing with local-only session state cause trouble?

- [ ] It makes every request slower
- [ ] It stops the server from using memory
- [x] If the server dies the user's session is lost, and heavy users can overload one server
- [ ] It forces the use of a database

Explanation: A failed instance loses local-only session state. Durable/shared sessions have a different failure contract.

## Diagram

```json
{
  "kind": "graph",
  "caption": "Stateless servers behind a load balancer. The user's request goes to the balancer (1), which sends it to any one of the servers (2). That server reads the session from the shared store (3) and reads data from the database (4). The dashed arrows are examples of the same steps for the other servers, so no server is special.",
  "groups": [
    {
      "id": "dc",
      "label": "Data centre"
    }
  ],
  "nodes": [
    {
      "id": "u",
      "label": "User",
      "x": 5,
      "y": 50,
      "shape": "client"
    },
    {
      "id": "lb",
      "label": "Load balancer",
      "x": 34,
      "y": 50,
      "group": "dc"
    },
    {
      "id": "s1",
      "label": "Server 1",
      "x": 61,
      "y": 16,
      "group": "dc"
    },
    {
      "id": "s2",
      "label": "Server 2",
      "x": 61,
      "y": 50,
      "group": "dc"
    },
    {
      "id": "s3",
      "label": "Server 3",
      "x": 61,
      "y": 84,
      "group": "dc"
    },
    {
      "id": "ss",
      "label": "Session store",
      "x": 90,
      "y": 28,
      "shape": "cache",
      "group": "dc"
    },
    {
      "id": "db",
      "label": "Database",
      "x": 90,
      "y": 76,
      "shape": "database",
      "group": "dc"
    }
  ],
  "edges": [
    {
      "from": "u",
      "to": "lb",
      "step": 1
    },
    {
      "from": "lb",
      "to": "s2",
      "step": 2
    },
    {
      "from": "lb",
      "to": "s1",
      "dashed": true
    },
    {
      "from": "lb",
      "to": "s3",
      "dashed": true
    },
    {
      "from": "s2",
      "to": "ss",
      "step": 3
    },
    {
      "from": "s2",
      "to": "db",
      "step": 4
    },
    {
      "from": "s1",
      "to": "ss",
      "dashed": true
    },
    {
      "from": "s3",
      "to": "db",
      "dashed": true
    }
  ]
}
```

## Diagram

```json
{
  "kind": "sequence",
  "caption": "A health check in action. The balancer asks server A if it is healthy and gets an error or no reply (checks run on a timer, not before each request), then asks server B and gets OK. When the client's request arrives, the balancer skips A and forwards it to B, which answers.",
  "actors": [
    {
      "id": "c",
      "label": "Client"
    },
    {
      "id": "l",
      "label": "Load balancer"
    },
    {
      "id": "a",
      "label": "Server A"
    },
    {
      "id": "b",
      "label": "Server B"
    }
  ],
  "messages": [
    {
      "from": "l",
      "to": "a",
      "label": "Health check"
    },
    {
      "from": "a",
      "to": "l",
      "label": "Error or no reply",
      "dashed": true
    },
    {
      "from": "l",
      "to": "b",
      "label": "Health check"
    },
    {
      "from": "b",
      "to": "l",
      "label": "OK",
      "dashed": true
    },
    {
      "from": "c",
      "to": "l",
      "label": "Request"
    },
    {
      "from": "l",
      "to": "b",
      "label": "Forward (A is skipped)"
    },
    {
      "from": "b",
      "to": "l",
      "label": "Response",
      "dashed": true
    },
    {
      "from": "l",
      "to": "c",
      "label": "Response",
      "dashed": true
    }
  ]
}
```
