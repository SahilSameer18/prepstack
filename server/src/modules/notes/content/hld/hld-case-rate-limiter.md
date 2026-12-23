---
id: hld-case-rate-limiter
title: "Case Study: Distributed Rate Limiter"
lastChecked: 2026-11-13
next: hld-case-key-value-store
roadmapSteps: backend:deployment-cloud, fullstack:security-performance
---
<!-- Published 13 Nov 2026 WITHOUT an outside reader (none has agreed yet; see docs/content/SOURCES.md). lastChecked is the date the author checked this section against its sources, and AI reviewers read it (two for accuracy, one for plain words); no second person did. Written from docs/content/source-notes/hld-cases.md and hld-phase1.md. Numbers computed by docs/content/checks/hld-case-check.py. Phase 3.6 technical revision for 0–4 YOE: docs/content/source-notes/hld-phase36.md; independent review/publication pending. Claims: docs/content/SOURCES.md. -->

## Overview

A rate limiter protects a service by refusing or deferring work beyond a stated allowance. The contract includes bursts, sustained rate, caller scope and what happens when shared state fails. A local fallback can improve availability while weakening a global quota. We make that trade-off explicit instead of presenting one policy as correct for every API. For learners with 0–4 years of experience, explain the normal path first, then use the worked case to defend failure and recovery choices. The workloads are teaching assumptions, not company benchmarks.

## Topic: Requirements and scope

**Definition:** We answer allowed/refused under an explicit per-caller/resource rule. Define burst allowance, sustained rate, extra latency and the permitted error/overshoot. A store outage needs a per-operation failure policy; keeping every request available and enforcing an exact global limit may conflict. Network DDoS protection and billing are outside this case.

**Why:** What you limit and how much burst you accept decide the algorithm, so clarify them first.

**Example:** (1) Limit 100 requests a minute per API key. (2) A lower limit on an expensive endpoint. (3) Short bursts allowed. (4) Rules changeable without a restart. (5) Return 429 and Retry-After (see System Design: APIs, Gateways and Rate Limiting).

**Failure:** If "per IP" is skipped, one anonymous caller is not limited. The follow-up: many users behind one office address share an IP, so an IP limit may refuse honest people.

## Topic: Numbers

**Definition:** The memory and request rate of the limiter. All inputs are assumptions:
- 10,000,000 active users.
- One token bucket (a count of tokens and a time) per user: two numbers, 8 bytes each.
- A key (the name that finds the bucket) of 50 bytes.
- Each user sends one request every 10 seconds on average.

**Why:** They show whether memory or rate is the limit.

**Example:** 8 + 8 + 50 = 66 bytes a user. 66 x 10,000,000 = 660,000,000 bytes = 660 MB. Request rate: 10,000,000 users / 10 seconds = 1,000,000 a second, and each request needs one store check.

**Failure:** 660 MB is raw field/key arithmetic, excluding allocator, key, timestamp, replication and runtime overhead. One million checks/s is a load assumption, not a measured node limit. Benchmark capacity; sharding and replicas introduce coordination and failure costs.

## Topic: API and data

**Definition:** One internal call and two kinds of data. `allow(key, rule)` returns allowed or refused, tokens left, and seconds to wait. A rule record: rule id, what it applies to (user, key, IP, endpoint), bucket size, refill rate. A state record per key and rule: tokens left and last-refill time.

**Why:** The check reads and updates one small record by key, so a fast key-value store (a store that finds a value by key) in memory fits (see System Design: Choosing a Database).

**Example:** `allow("key:abc|POST /search", rule 7)` returns `{allowed: true, tokens: 9}`.

**Failure:** The model cannot answer "who is near their limit now" without scanning all keys. That is a report, not a request path.

## Topic: The first design

**Definition:** The gateway (the single entry point in front of services) runs the limiter check before forwarding. It reads the rule, then asks a shared store for the caller's tokens. See diagram 1.

**Why:** The chosen public path passes a trusted gateway; internal or alternate paths must enforce the same required policy. A shared store provides one atomic decision while reachable, not perfect protection through every failover.

**Example:** (1) Request arrives at a gateway server. (2) The gateway finds the rule for this caller and endpoint. (3) It asks the shared store to take one token. (4) If allowed, it forwards the request; if not, it answers 429 with Retry-After. See diagram 2.

**Failure:** The shared state and hot callers are candidate bottlenecks. Measure check latency, saturation, denied work and store failures rather than asserting a fixed product throughput ceiling.

## Topic: Where it runs and which algorithm

**Definition:** Three places. In the client, the caller limits itself (cheap but cannot be trusted). In a gateway, one layer in front of all services. As middleware (code inside each service), where it sees business facts but is repeated everywhere. Algorithm: token bucket (tokens refill steadily, each request takes one, none left means refused).

**Why:** Our token bucket admits bounded bursts and uses a small state. Stripe’s 2017 post described centralized Redis buckets, fail-open handling and a dark launch; that historical policy is not mandatory for every operation. A fixed-window counter is exact for its own clock-window contract, but allows a different rolling-window burst. Raw timestamp memory comparisons exclude runtime overhead.

**Example:** Assumption: capacity 10 tokens, refill 5 a second, bucket starts full. 15 requests arrive at time 0: 10 take a token, 5 are refused. After 1 second the bucket holds 5 tokens, so of the next 15 requests 5 are allowed.

**Failure:** A large bucket admits a large burst. Publish rule versions and define how cached rules and existing bucket state change; resetting a full bucket on every refresh can accidentally create extra allowance.

## Topic: Counting across many servers

**Definition:** The count is shared by many gateway servers. Three ways: a central store, local counters synced later, or a quota split.

**Why:** Read-then-write is unsafe. Assumption: limit 5, and ten requests all read the counter (0) before any of them writes it: all ten are allowed. An atomic increment (one step no other request can interrupt) allows only 5. This bug, which depends on whose step lands first, is a race.
In Redis, the INCR page describes INCR as atomic and shows two counter patterns. In the first, INCR and EXPIRE (a time after which the key disappears) run in a MULTI/EXEC block (commands run together), so the key always gets an expiry. In the second, a client that does INCR but not EXPIRE would leak the key, and the page fixes that with a Lua script (code that runs inside Redis as one step). The page does not show a token bucket. A bucket has two fields (tokens and time), so its read-change-write must also be one step; running it as a Lua script is our own design choice.
Quota split (assumption: limit 100 a minute, 5 servers): each server gets 20, so a user whose requests all land on one server can use only 20 of 100 (20%). If each server instead checks its own counter against the full 100, one user spread over 5 servers can send 500 a minute, 5x the limit.

**Example:** Choose a shared atomic token-bucket decision for this contract. Route a caller/rule key consistently and update tokens plus refill time together, with expiry policy in the same atomic operation where needed. If using local reservations, lease disjoint allowances already charged against the global budget; do not add a fresh local free allowance on top of it.

**Failure:** Local quota blocks reduce round trips but can strand unused allowance. Failover, reset, time basis, membership and in-flight reservations affect strictness. A hot key cannot be safely split just by giving every gateway an extra unchecked allowance.

## Topic: Failures and scaling

**Definition:** The limiter's store goes down. Two choices: fail open (allow every request) or fail closed (refuse every request).

**Why:** Choose the failure policy for each protected action. A bounded local fallback can preserve partial service, but it is a weaker guarantee unless allowances were reserved and their ownership survives failure. For sensitive operations, refusing or deferring may be appropriate. A dependency outage is not proof that a caller exceeded quota.

**Example:** The store times out. Under this assumed ordinary-read policy, a gateway uses a documented emergency local bound, reports a degraded decision internally and alerts. Under a strict operation policy, return a controlled unavailable response. Do not label every store outage 429.

Worked case — an emergency fallback must not silently double the quota. Assumptions: one interval allows 100 decisions and two fixed gateways receive non-overlapping reservations of 50 each from that budget. Their total cannot exceed 100, but one quiet gateway can strand 50. If each gateway instead grants 100, up to 200 pass. If the global budget is already spent and every gateway invents ten emergency tokens, that extra allowance breaks the strict contract. A restart must not refill an already-spent reservation. Check the separate token example: capacity ten, refill five/s, 15 arrivals at t=0 admit ten; 15 at t=1 admit five. For 2–4 YOE: change membership during a store failure and state whether ownership survives or the policy deliberately degrades. Return a truthful unavailable/degraded outcome when the exact decision cannot be made.

Practice ladder — Explain burst versus sustained rate. Trace the last-token race. Then fail the store and restart one gateway without accidentally recreating a spent global reservation.

**Failure:** Dividing quota by a guessed server count is not a strict global guarantee through restarts or changing membership. Test burst boundaries, clock behaviour, quota versions and the chosen failure mode.

## Questions

### Why must a bucket update be atomic?

Two requests must not both spend the same last token. Refill time, available tokens and the decision belong to one protected update.

### Can local fallback enforce an exact global quota?

Not just by dividing by a current server count. It needs safe reservation/ownership and restart rules, or must be labelled a weaker emergency bound.

### Should every limiter error return 429?

No. 429 describes too much caller traffic; a decision-store outage can require an unavailable or explicitly degraded response under the chosen contract.

## Mistakes

- Giving every gateway the entire global quota.
- Calling a fixed-window counter inaccurate because it does not enforce a different rolling-window policy.
- Calling fail-open, fail-closed or local fallback universally correct without defining the protected operation.

## Quiz

### Assumption: limit 5. Ten requests all read the counter before any of them writes it back. How many are allowed?

- [ ] 5
- [ ] 0
- [x] 10
- [ ] 15

Explanation: Each request saw 0, so each one passes. An atomic increment would allow 5.

### Limit 100 a minute, 5 servers, each checking its own counter against the full limit. What is the most one user can send in a minute?

- [ ] 100
- [ ] 20
- [x] 500
- [ ] 50

Explanation: 5 servers x 100 = 500.

### Capacity 10 tokens, refill 5 a second, bucket starts full. 15 requests arrive at time 0 and 15 more at 1 second. How many of the second 15 are allowed?

- [ ] 10
- [x] 5
- [ ] 15
- [ ] 0

Explanation: The first 15 empty the bucket (10 allowed). One second refills 5 tokens, so 5 of the next 15 pass.

### What did Stripe describe in 2017 about limiter errors?

- [ ] They should refuse all requests
- [x] They should fail open
- [ ] They should be ignored in logs
- [ ] They should restart the API

Explanation: Stripe engineering blog, 30 March 2017.

### Under the assumed 10 million users / 10 seconds workload, how many shared-store decisions per second must be provisioned and measured?

- [ ] Memory of 660 MB
- [x] A request rate of 1,000,000 a second
- [ ] Rule size
- [ ] Key length

Explanation: 10,000,000 / 10 = 1,000,000 decisions/s. This is offered load, not proof of a particular node’s maximum throughput.

## Diagram

```json
{"kind":"graph","caption":"The first design. A client sends a request (1) to a gateway server, which keeps its rules in memory. It asks the shared counter store to take a token (2). If allowed, the gateway forwards to the service (3); if not, it answers 429.","groups":[{"id":"edge","label":"Edge"}],"nodes":[{"id":"c","label":"Client","x":8,"y":50,"shape":"client"},{"id":"g","label":"Gateway servers","x":38,"y":50,"group":"edge"},{"id":"s","label":"Counter store","x":38,"y":14,"shape":"cache","group":"edge"},{"id":"r","label":"Rules store","x":38,"y":88,"shape":"database","group":"edge"},{"id":"a","label":"Service","x":82,"y":50}],"edges":[{"from":"c","to":"g","step":1},{"from":"g","to":"s","step":2},{"from":"g","to":"a","step":3},{"from":"r","to":"g","dashed":true}]}
```

## Diagram

```json
{"kind":"sequence","caption":"The decision. The gateway asks the store to take a token in one atomic step. With tokens left it forwards and the service answers. For a later request the store has none left, so the gateway answers 429 and a wait time.","actors":[{"id":"c","label":"Client"},{"id":"g","label":"Gateway"},{"id":"s","label":"Store"},{"id":"v","label":"Service"}],"messages":[{"from":"c","to":"g","label":"Request"},{"from":"g","to":"s","label":"Take a token"},{"from":"s","to":"g","label":"Allowed, 9 left","dashed":true},{"from":"g","to":"v","label":"Forward"},{"from":"v","to":"c","label":"200 OK","dashed":true},{"from":"c","to":"g","label":"Later request"},{"from":"g","to":"s","label":"Take a token"},{"from":"s","to":"g","label":"None left","dashed":true},{"from":"g","to":"c","label":"429, Retry-After","dashed":true}]}
```

## Diagram

```json
{"kind":"sequence","caption":"A small version of the read-then-write race. Two requests both read the counter as 4 before either writes. Each writes 5 and each is allowed, though the limit allows only one more. An atomic increment would give one of them 5 and the other 6; 6 is over the limit, so that request is refused.","actors":[{"id":"a","label":"Request A"},{"id":"s","label":"Store"},{"id":"b","label":"Request B"}],"messages":[{"from":"a","to":"s","label":"Read counter"},{"from":"s","to":"a","label":"4","dashed":true},{"from":"b","to":"s","label":"Read counter"},{"from":"s","to":"b","label":"4","dashed":true},{"from":"a","to":"s","label":"Write 5"},{"from":"b","to":"s","label":"Write 5"}]}
```

## Diagram

```json
{"kind":"graph","caption":"Chosen degraded fallback when the store cannot answer. A local bound can preserve partial service, but dividing by a server count alone does not enforce an exact global quota through resets or membership changes.","nodes":[{"id":"g","label":"Gateway","x":12,"y":50},{"id":"s","label":"Store (down)","x":50,"y":16,"shape":"external"},{"id":"l","label":"Local limit","x":50,"y":84,"shape":"cache"},{"id":"v","label":"Service","x":88,"y":84}],"edges":[{"from":"g","to":"s","step":1},{"from":"g","to":"l","step":3},{"from":"l","to":"v","step":4},{"from":"s","to":"g","step":2,"dashed":true}]}
```
