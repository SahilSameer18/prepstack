---
id: hld-reliability
title: Reliability: Timeouts, Retries and Failure
lastChecked: 2026-11-13
next: hld-storage-indexes
roadmapSteps: devops-cloud:monitoring-reliability, backend:deployment-cloud, fullstack:security-performance
---

<!-- Published 13 Nov 2026 WITHOUT an outside reader (none has agreed yet; see docs/content/SOURCES.md). lastChecked is the date the author checked this section against its sources, and AI reviewers read it (two for accuracy, one for plain words); no second person did. Written from docs/content/source-notes/hld-drafts.md and hld-phase1.md. Historical numbers: docs/content/checks/hld-check.py. Phase 3.5 technical revision: docs/content/source-notes/hld-phase35.md; current examples: docs/content/checks/hld-foundations-check.py. Independent human review and publication remain pending. Claims: docs/content/SOURCES.md. -->

## Overview

Reliability means keeping useful promises when dependencies slow down, machines fail or changes go wrong. Timeouts and retries are only part of the answer: retries can multiply load, queues can hide overload and backups can be useless without a working restore. This section connects deadlines, retry safety, isolation, overload protection and user-facing measurements. It also adds recovery objectives and drills. For 0–4 YOE, trace a failure through one request and explain which work stops, which effects may already exist and how recovery is checked.

## Topic: Timeouts and deadlines

**Definition:** A timeout limits one wait. A deadline limits the overall operation. Each downstream call should receive a remaining budget expressed with a clock/protocol policy that avoids silently granting a new full timeout at every hop.

**Why:** Without a shared budget, several individually bounded waits can exceed the user’s useful waiting time and consume resources after the caller leaves.

**Example:** A 30-second overall budget spends 7 seconds in A, leaving at most 23 for B. If B spends 4, C has at most 19 before allowing for reply/transport overhead. These are assumed elapsed times.

Follow-up — How choose a timeout? Use the dependency latency distribution, network/setup costs, acceptable false timeouts and the caller’s remaining deadline.

Worked case — use one deadline and measure recovery separately. Assumptions: a request has 1,000 ms overall. Local work takes 100 ms; the first downstream attempt takes 300 ms; backoff takes 200 ms. Only 400 ms remains before reply overhead. A proposed retry needing 450 ms must not start under this policy. This rule prevents excess waiting, not a duplicate effect: reuse operation identity if the first attempt may have succeeded. For a disaster drill, assume the latest usable restore point is 11:55, failure occurs at 12:00 and validated service returns at 12:18. With RPO 10 minutes and RTO 30 minutes, the observed five-minute exposure and 18-minute recovery meet those targets for this drill. Check: using a backup timestamp from 11:40 fails that RPO; merely having a backup without a successful restore proves neither target. Follow-up: repeat with a missing dependency or corrupt backup and explain what the measurement can no longer claim.

**Failure:** Cancellation is best effort: a database commit or external effect may already have happened. A client timeout means unknown outcome, not proof of failure.

## Topic: Safe retries: idempotency, backoff, jitter and a budget

**Definition:** A safe retry repeats an operation only when its identity/effect contract permits it. Exponential backoff increases waits; jitter varies them; an attempt cap and shared retry budget bound extra load.

**Why:** Retries at several layers multiply work. Clients failing together can otherwise retry together and prolong overload.

**Example:** Three layers each making four total attempts can create 4 × 4 × 4 = 64 database attempts. Choose one retry owner where possible. A 10% retry budget is an example policy, not a universal constant.

Follow-up — What stops retries? Success, a permanent error, exhausted attempt/budget limits or insufficient remaining deadline, whichever the policy reaches first.

**Failure:** Retryable status depends on the API and operation. A lost response may hide success; changing the operation key is not a safe retry of that success.

## Topic: Circuit breaker and bulkhead

**Definition:** A circuit breaker temporarily stops calls after a failure threshold, then permits bounded probes. A bulkhead isolates resources, such as separate concurrency pools for tenants or dependencies.

**Why:** Fast rejection limits repeated pressure. Isolation keeps one slow dependency from consuming every shared worker or connection.

**Example:** Closed permits normal calls. Open rejects them until a chosen probe time. Half-open allows a bounded trial group; the outcome determines recovery or reopening under the selected policy.

Follow-up — Can a breaker prevent duplicate payments? No; it limits calls, while operation identity and atomic effect handling protect duplicate business effects.

**Failure:** A timer alone does not prove recovery. Unbounded probes, shared resource pools or a fallback using the same failing dependency can defeat the protection.

## Topic: Load shedding, queue limits and fallback

**Definition:** Load shedding rejects work that cannot be served usefully. Queue limits bound waiting count, age or bytes. Fallback provides an alternative result only within the operation’s allowed correctness/freshness policy.

**Why:** Accepting unlimited work can make every request late and exhaust memory. Rejecting cheaply can preserve useful completed work.

**Example:** If an assumed queue can hold 50 jobs, the next job must be rejected, deferred or replace another job under an explicit policy. Expired requests should not consume expensive work merely because they reached the queue first.

Follow-up — Which work can you drop? Distinguish optional recommendations from an already accepted financial obligation; their recovery contracts differ.

**Failure:** A newest-first queue can starve old jobs. There is no universal queue-to-thread ratio for every workload. Database fallback during a cache outage may overload the database.

## Topic: Cascading failure and bimodal latency

**Definition:** A cascading failure spreads when one degraded component increases pressure on others. Bimodal latency means operations tend to be either fast or very slow, so a minority of slow calls can dominate resource use.

**Why:** Long waits hold concurrency slots; retries and failover then send even more traffic to the remaining capacity.

**Example:** Assume blocking workers, 95% of calls taking 0.1 s and 5% taking 100 s. Mean service time is 0.95 × 0.1 + 0.05 × 100 = 5.095 s. One thousand such workers can sustain about 1,000 / 5.095 ≈ 196.27 calls/s under this simplified steady model.

Follow-up — Where break the feedback loop? Bound work, avoid retry amplification, isolate resources and shed demand before the shared dependency collapses.

**Failure:** This does not predict an exact production error percentage: queueing, timeouts, cancellation and arrival patterns change outcomes. Asynchronous waiting also has different thread use.

## Topic: Hedged requests and the tail

**Definition:** A hedged request sends an extra equivalent request after a chosen delay and uses an acceptable successful result. It targets the slow tail at the cost of extra work.

**Why:** Fan-out makes rare slow child calls common at the parent. Hedging can help only when spare capacity and repeat-safe semantics exist.

**Example:** Assume 100 independent required child calls, each slow with probability 0.01. Probability at least one is slow: 1 − 0.99^100 ≈ 63.4%. Independence is an assumption, not a production observation.

Follow-up — How choose the hedge delay? Measure latency and extra-load cost under a strict budget; compare it with fixing the slow dependency first.

**Failure:** Do not hedge an unsafe mutation or overload an already saturated service. Cancelling a losing request does not guarantee its computation or side effect stops.

## Topic: SLIs, SLOs, error budgets and golden signals

**Definition:** SLIs measure user-visible behaviour; SLOs set targets; error budgets allow a defined amount of bad service. The golden signals are latency, traffic, errors and saturation.

**Why:** A server that is running can still give users wrong or late answers. Measurement needs a clear observer and definition of eligible/successful work.

**Example:** A request-based 99.9% target over one million requests permits 1,000 bad requests. Separately, a time-based 99.9% target over 30 days permits 43.2 bad minutes. Do not convert between them without the appropriate measurement assumptions.

Follow-up — What should page an operator? A user-impacting symptom or sustained budget burn with an actionable response, rather than every harmless metric fluctuation.

**Failure:** CPU alone misses queue or connection-pool saturation. Fast errors can hide a poor successful-request tail if all durations are averaged together.

## Topic: Recovery objectives and restore drills

**Definition:** The recovery point objective (RPO) is the allowed data-loss window. The recovery time objective (RTO) is the target time to restore the defined service after a disruption. A backup is useful only if it can be restored with the required data and access.

**Why:** Replicas can copy deletion or corruption. Recovery needs separate recoverable history, necessary keys/configuration and practiced procedures.

**Example:** Assume failure at 12:00 and the latest valid recoverable point at 11:55: five minutes of exposure. If the service is restored and validated at 12:18, elapsed recovery is 18 minutes. Compare both with the chosen objectives.

Follow-up — What does a drill verify? Restore into an isolated environment, validate important records and service paths, measure elapsed recovery and record missing dependencies before a real incident.

Practice ladder — Trace the shared deadline and explain retry identity. Recalculate the restore drill. For a 2–4 YOE follow-up, lose the newest backup and revisit both objectives.

**Failure:** Backup frequency alone does not prove achieved RPO. Include delayed/failed backups, restore dependencies, log continuity, integrity checks and access to required secrets without exposing them.

## Questions

### How choose a timeout?

Use the dependency latency distribution, network/setup costs, acceptable false timeouts and the caller’s remaining deadline.

### What stops retries?

Success, a permanent error, exhausted attempt/budget limits or insufficient remaining deadline, whichever the policy reaches first.

### Can a breaker prevent duplicate payments?

No; it limits calls, while operation identity and atomic effect handling protect duplicate business effects.

### Which work can you drop?

Distinguish optional recommendations from an already accepted financial obligation; their recovery contracts differ.

## Mistakes

- Naming a component without explaining the request path, data rule and trade-off it supports.
- Treating an example, product setting or simplified model as a universal correctness or performance guarantee.
- Ignoring retries, stale state or the recovery boundary when a dependency or release fails.

## Quiz

### Three layers each make up to 4 attempts in total (the first try and 3 retries). How many attempts can reach the database for one user request?

- [ ] 12
- [x] 64
- [ ] 16
- [ ] 4

Explanation: Attempts multiply: 4 x 4 x 4 = 64.

### Why is jitter added to exponential backoff?

- [ ] To make each wait longer
- [x] To spread retries so clients do not retry together
- [ ] To make the request idempotent
- [ ] To avoid timeouts

Explanation: Clients that failed together would retry together.

### What does a circuit breaker do in the Half-Open state?

- [ ] Rejects every call
- [ ] Passes every call
- [x] Lets trial calls through
- [ ] Doubles the timeout

Explanation: Success closes it; a failure opens it again.

### A time-based 99.9% SLO over 30 days allows how many bad minutes?

- [ ] 4.3
- [ ] 21.6
- [x] 43.2
- [ ] 432

Explanation: 43,200 minutes x 0.001 = 43.2.

### Each of 100 servers is slow in 1 percent of requests, independently, and a request waits for all of them. What share of requests is slow?

- [ ] 1 percent
- [ ] 10 percent
- [x] 63 percent
- [ ] 99 percent

Explanation: 1 - 0.99^100 is about 63 percent.

## Diagram

```json
{
  "kind": "sequence",
  "caption": "Retry with backoff, then a circuit breaker opening and closing. The client calls through a breaker (1 and 2) and gets an error (3 and 4). It retries after a random wait (5), and once enough failures pass the threshold the breaker is open and fails the call at once (6). After the open timer the client calls again (7), the breaker lets a trial call through (8), the service succeeds (9) and the breaker closes (10).",
  "actors": [
    {
      "id": "c",
      "label": "Client"
    },
    {
      "id": "b",
      "label": "Breaker"
    },
    {
      "id": "s",
      "label": "Service"
    }
  ],
  "messages": [
    {
      "from": "c",
      "to": "b",
      "label": "Call, attempt 1"
    },
    {
      "from": "b",
      "to": "s",
      "label": "Forward (closed)"
    },
    {
      "from": "s",
      "to": "b",
      "label": "Error 503",
      "dashed": true
    },
    {
      "from": "b",
      "to": "c",
      "label": "Error",
      "dashed": true
    },
    {
      "from": "c",
      "to": "b",
      "label": "Retry after random wait"
    },
    {
      "from": "b",
      "to": "c",
      "label": "Open: fail at once",
      "dashed": true
    },
    {
      "from": "c",
      "to": "b",
      "label": "Call after open timer"
    },
    {
      "from": "b",
      "to": "s",
      "label": "Half-open: trial call"
    },
    {
      "from": "s",
      "to": "b",
      "label": "Success",
      "dashed": true
    },
    {
      "from": "b",
      "to": "c",
      "label": "Closed: result",
      "dashed": true
    }
  ]
}
```

## Diagram

```json
{
  "kind": "graph",
  "caption": "Retries multiply across three layers. One user request (1) reaches layer A. A tries layer B up to 4 times (2), B tries layer C up to 4 times for each of those, so C can see 16 calls (3), and C tries the database up to 4 times for each of those, so the database can see 4 x 4 x 4 = 64 attempts (4).",
  "nodes": [
    {
      "id": "u",
      "label": "User",
      "x": 10,
      "y": 22,
      "shape": "client"
    },
    {
      "id": "a",
      "label": "Layer A",
      "x": 42,
      "y": 22
    },
    {
      "id": "b",
      "label": "Layer B",
      "x": 74,
      "y": 22
    },
    {
      "id": "c",
      "label": "Layer C",
      "x": 74,
      "y": 78
    },
    {
      "id": "d",
      "label": "Database",
      "x": 42,
      "y": 78,
      "shape": "database"
    }
  ],
  "edges": [
    {
      "from": "u",
      "to": "a",
      "step": 1,
      "label": "1"
    },
    {
      "from": "a",
      "to": "b",
      "step": 2,
      "label": "4"
    },
    {
      "from": "b",
      "to": "c",
      "step": 3,
      "label": "16"
    },
    {
      "from": "c",
      "to": "d",
      "step": 4,
      "label": "64"
    }
  ]
}
```

## Diagram

```json
{
  "kind": "layers",
  "caption": "A ladder of protections, from the outside in: each layer catches what the layer above lets through.",
  "layers": [
    {
      "label": "Deadline: stop work nobody waits for"
    },
    {
      "label": "Timeout on every call"
    },
    {
      "label": "Retry with backoff, jitter and a budget"
    },
    {
      "label": "Circuit breaker and bulkhead"
    },
    {
      "label": "Load shedding with 503"
    },
    {
      "label": "Alerts on SLO and golden signals"
    }
  ]
}
```
