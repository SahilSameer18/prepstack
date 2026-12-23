---
id: hld-approach-estimation
title: The Design Interview and Back-of-the-Envelope Numbers
lastChecked: 2026-11-13
next: hld-scaling-basics
roadmapSteps: backend:deployment-cloud, devops-cloud:monitoring-reliability
---

<!-- Published 13 Nov 2026 WITHOUT an outside reader (none has agreed yet; see docs/content/SOURCES.md). lastChecked is the date the author checked this section against its sources, and AI reviewers read it (two for accuracy, one for plain words); no second person did. Written from docs/content/source-notes/hld-drafts.md and hld-phase1.md. Historical numbers: docs/content/checks/hld-check.py. Phase 3.5 technical revision: docs/content/source-notes/hld-phase35.md; current examples: docs/content/checks/hld-foundations-check.py. Independent human review and publication remain pending. Claims: docs/content/SOURCES.md. -->

## Overview

A design interview starts with an unclear request, such as “build a photo service”. Your job is to turn it into a small, understandable design and explain why it meets the important requirements. For learners with 0–4 years of experience, start with the normal request path and the data it changes. Then practise estimates, failure cases and operational choices. This section gives a suggested answer structure, useful units and ways to measure success. Interview formats and expected depth vary by role; a diagram full of product names is not evidence that a design works.

## Topic: How to organise a 45-minute answer

**Definition:** A design answer is a reasoned proposal: clarify the task, state requirements, estimate the important load, describe data and APIs, sketch a simple design, then examine difficult parts and failures. A 45-minute session is an example format, not a universal company rule.

**Why:** An agreed scope prevents solving a different problem. Estimates help decide which parts need attention; they do not require a distributed system for every application.

**Example:** For a photo service, ask whether uploading, viewing, following and private photos are in scope. Start with an application, metadata database and object storage. Add a delivery cache only when read traffic or distance justifies it.

Follow-up — What if the interviewer doubles the traffic? Identify the measured bottleneck and recalculate that part, rather than doubling every component automatically.

Worked case — estimate a study service before choosing infrastructure. Assumptions: 100,000 daily users, 20 reads and 2 saved updates each, with a 4× peak. Average reads are 2,000,000 / 86,400 ≈ 23.15/s and peak reads ≈ 92.59/s. Updates average 2.31/s, peak ≈ 9.26/s. At 1 kB per update, raw growth is 200 MB/day; 30 days with three copies is 18 GB, before indexes and backups. Start with a simple service and a database, then measure. At a stable boundary, Little’s law says average in-flight work = throughput × average time: 100/s × 0.2 s = 20 requests, not necessarily 20 threads. Check: changing a peak factor changes peak sizing, not daily storage. A 99.9% request SLO over one million requests allows 1,000 failures; it says nothing by itself about minutes. Follow-up: double payload size and explain the storage/network change without pretending that request count also doubled.

**Failure:** Spending the whole session naming components leaves no time to explain correctness or failure. Explain what you give up with each choice.

## Topic: Functional and non-functional requirements

**Definition:** Functional requirements describe actions, such as uploading a photo. Non-functional requirements describe limits and promises: latency, throughput, availability, durability, consistency and cost. Durability concerns keeping accepted data through a stated failure model; consistency concerns which values and ordering operations may observe.

**Why:** Different promises need different designs. A public counter can tolerate delay; selling the last seat needs an atomic rule that prevents two successful reservations.

**Example:** Assumptions: 99% of eligible photo reads finish within 300 ms; 99.9% succeed; acknowledged photo data survives one storage-node failure. Define eligible requests, the measurement window and what counts as success.

Follow-up — Which matters most during a failure? Ask whether to reject a reservation or risk selling the same seat twice; do not silently choose for the user.

**Failure:** “Never loses data” and “always fast” hide failure and measurement assumptions. Security, privacy and deletion requirements belong in the scope too.

## Topic: Estimating traffic and storage

**Definition:** A rough estimate turns user activity into requests, bytes and required resources. Average requests per second equal daily requests divided by 86,400. A peak factor is an explicit assumption. Decimal kB, MB and GB mean powers of 1,000; KiB, MiB and GiB mean powers of 1,024. A byte is not always one text character.

**Why:** Storage, network bandwidth and the busiest interval can limit different components. Raw user data excludes indexes, metadata, backups, temporary copies and protocol overhead.

**Example:** Assumptions: 100,000,000 daily users, 20 reads and 2 writes each. Reads: 2,000,000,000 / 86,400 ≈ 23,148/s; writes ≈ 2,315/s. At twice the average, peaks are about 46,296 and 4,630/s. At 1 kB per write: 200 GB/day. Five 365-day years need 365 TB raw, or 1,095 TB for three copies, before overhead.

Follow-up — What if photos are 2 MB each instead of 1 kB records? Recalculate object bytes separately from metadata and include delivery bandwidth; do not reuse the metadata estimate.

**Failure:** Averages hide bursts. A 2× peak factor is not a measurement. Distinguish bytes from bits: 8 bits make a byte.

## Topic: The latency ladder

**Definition:** Latency is elapsed time for an operation. A millisecond is 10^-3 seconds, a microsecond 10^-6 and a nanosecond 10^-9. Local memory, storage and distant network calls have different costs; measure the actual hardware and workload.

**Why:** Repeated network calls, queue waits and slow dependencies can dominate the request even when application computation is small.

**Example:** Teaching assumptions: a memory reference of 100 ns and a disk seek of 10 ms differ by 10,000,000 / 100 = 100,000×. These are hypothetical comparison inputs, not promises about current disks, memory or cloud services.

Follow-up — Will parallel calls make a request faster? Independent work may overlap, but a request waiting for every child is limited by the slowest child and can increase load.

**Failure:** Averages hide the slow tail. A component benchmark is not end-to-end request latency, and a cache hit still has lookup and network cost.

## Topic: Availability and the nines

**Definition:** Availability is a chosen success measure, often successful eligible requests divided by all eligible requests. A time-based measure instead counts good intervals. “Three nines” means 99.9%; these two measurement methods do not have interchangeable error budgets.

**Why:** A target only helps when the observer, failure definition and window are clear. User-visible availability can differ from a server’s health check.

**Example:** For a time-based target over 30 days, 99.9% permits 43,200 × 0.001 = 43.2 bad minutes; 99.95% permits 21.6; 99.99% permits 4.32. For a request-based 99.9% target over 1,000,000 eligible requests, the budget is 1,000 bad requests.

Follow-up — Two required services each succeed independently with probability 0.999. The whole request succeeds with probability 0.999² = 0.998001. Parallel alternatives help only if either can actually serve the request.

**Failure:** Multiplying component availability assumes the stated dependence model. Shared outages or releases can make apparently redundant copies fail together.

## Topic: SLI, SLO, SLA and the error budget

**Definition:** An SLI is a measured service-level indicator. An SLO is a target for it. An SLA is an agreement that defines consequences if a target is missed; a refund is one possible consequence. An error budget is the failure allowed by the chosen SLO over its window.

**Why:** A user-centred measure turns “reliable” into a testable promise. Percentiles describe a latency distribution better than its mean alone.

**Example:** Assume 1,000,000 eligible requests, a 99.9% success target and 700 bad requests so far: budget 1,000, remaining 300. A policy might pause risky releases when the budget is exhausted. That policy is a team decision, not the definition of an SLO.

Follow-up — Why separate successful and failed request latency? Fast failures can make an overall average look better while users receive worse service.

**Failure:** A request-based target does not automatically permit 43.2 minutes of downtime. Define exclusions and measure missing responses; do not improve the graph by hiding failures.

## Topic: Logs, metrics and traces

**Definition:** Logs record selected events, metrics summarize measurements over time, and traces connect steps of one request across services. A trace ID links related observations; it is not an authorization credential.

**Why:** The four golden signals are latency, traffic, errors and saturation (how close a resource is to its useful limit). Together they help distinguish symptoms from likely causes.

**Example:** Assume one trace: gateway 10 ms, application 15 ms, database wait 170 ms and response handling 5 ms, all sequential: 200 ms total. If database pool wait rises with queued requests, investigate pool use and query latency before adding web servers.

Follow-up — What would disprove the database hypothesis? Compare slow traces, pool saturation and database execution time; a large wait before the query runs points to a different boundary than a slow query itself.

Practice ladder — Explain functional requirements, then recompute the study-service estimate for twice the payload. For a 2–4 YOE follow-up, define the request SLI and investigate the slow span without summing overlapping work.

**Failure:** Overlapping spans cannot simply be added. Sampling can miss rare failures. Never log passwords, session tokens or unnecessary personal data; avoid unbounded per-user metric labels.

## Questions

### What if the interviewer doubles the traffic?

Identify the measured bottleneck and recalculate that part, rather than doubling every component automatically.

### Which matters most during a failure?

Ask whether to reject a reservation or risk selling the same seat twice; do not silently choose for the user.

### What if photos are 2 MB each instead of 1 kB records?

Recalculate object bytes separately from metadata and include delivery bandwidth; do not reuse the metadata estimate.

### Will parallel calls make a request faster?

Independent work may overlap, but a request waiting for every child is limited by the slowest child and can increase load.

## Mistakes

- Naming a component without explaining the request path, data rule and trade-off it supports.
- Treating an example, product setting or simplified model as a universal correctness or performance guarantee.
- Ignoring retries, stale state or the recovery boundary when a dependency or release fails.

## Quiz

### 100,000,000 users each make 20 reads a day. What is the average read rate (86,400 seconds in a day)?

- [ ] About 2,315 per second
- [x] About 23,148 per second
- [ ] About 231,481 per second
- [ ] About 46,296 per second

Explanation: 100,000,000 × 20 = 2,000,000,000 reads a day; divided by 86,400 this is 23,148 per second. 46,296 is the peak at twice the average.

### Two services are called one after the other. Each is 99.9% available and they fail independently. What is the availability of the whole request?

- [ ] 99.9%
- [ ] 99.9999%
- [x] 99.8001%
- [ ] 100%

Explanation: Both must work, so you multiply: 0.999 × 0.999 = 0.998001.

### Assume a 10 ms disk seek and a 100 ns memory reference. How many times larger is the seek time?

- [ ] About 100 times
- [ ] About 1,000 times
- [x] About 100,000 times
- [ ] About 10 million times

Explanation: A seek is 10,000,000 ns and a memory reference is 100 ns, so the ratio is 100,000.

### A time-based SLO of 99.9% is set over 30 days. How much bad time does the error budget allow?

- [ ] 4.3 minutes
- [ ] 21.6 minutes
- [x] 43.2 minutes
- [ ] 8.76 hours

Explanation: 30 days is 43,200 minutes and 0.1% of that is 43.2 minutes. 8.76 hours is for a whole year.

### A photo service has these four requirements. Which one is non-functional?

- [ ] A user can upload a photo
- [ ] A user can follow another user
- [x] A photo page opens in under 300 ms for 99% of requests
- [ ] A user can delete a comment

Explanation: Functional requirements say what the system does. A target for speed, availability, durability or scale says how well it must do it.

## Diagram

```json
{
  "kind": "flow",
  "caption": "One way to spend 45 minutes on a design answer, in order: clarify the task, write the requirements, estimate numbers, sketch the data and API, draw a first design, go deep on one or two parts, then failures and trade-offs.",
  "steps": [
    {
      "label": "1 Clarify the task"
    },
    {
      "label": "2 Requirements"
    },
    {
      "label": "3 Rough numbers"
    },
    {
      "label": "4 Data and API"
    },
    {
      "label": "5 First design"
    },
    {
      "label": "6 Deep dive"
    },
    {
      "label": "7 Failures, trade-offs"
    }
  ]
}
```

## Diagram

```json
{
  "kind": "layers",
  "caption": "Places to measure in a request, not universal hardware timings. Sequential waits add; parallel waits overlap. Measure representative workloads and percentiles.",
  "layers": [
    {
      "label": "Client and network"
    },
    {
      "label": "Gateway and application queue"
    },
    {
      "label": "Application work"
    },
    {
      "label": "Cache or database access"
    },
    {
      "label": "Downstream services"
    },
    {
      "label": "Response handling"
    }
  ]
}
```

## Diagram

```json
{
  "kind": "graph",
  "caption": "Traffic estimate with the example numbers (assumptions). 100 million daily users make 20 reads each, which is 23,148 reads per second on average, and 2 writes each, which is 2,315 writes per second. Peak reads are twice the average, 46,296 per second.",
  "nodes": [
    {
      "id": "u",
      "label": "100M users a day",
      "x": 12,
      "y": 50,
      "shape": "client"
    },
    {
      "id": "r",
      "label": "Reads 23,148/s",
      "x": 50,
      "y": 18
    },
    {
      "id": "p",
      "label": "Peak 46,296/s",
      "x": 86,
      "y": 18
    },
    {
      "id": "w",
      "label": "Writes 2,315/s",
      "x": 50,
      "y": 82
    }
  ],
  "edges": [
    {
      "from": "u",
      "to": "r",
      "label": "20 reads each"
    },
    {
      "from": "u",
      "to": "w",
      "label": "2 writes each"
    },
    {
      "from": "r",
      "to": "p",
      "label": "x2 peak"
    }
  ]
}
```

## Diagram

```json
{
  "kind": "graph",
  "caption": "Storage estimate from the same example. The writes add 200 GB a day. Kept for 5 years that is 365 TB, and with 3 copies it is 1,095 TB.",
  "nodes": [
    {
      "id": "d",
      "label": "200 GB a day",
      "x": 14,
      "y": 50,
      "shape": "database"
    },
    {
      "id": "f",
      "label": "365 TB in 5 years",
      "x": 50,
      "y": 50,
      "shape": "database"
    },
    {
      "id": "c",
      "label": "1,095 TB, 3 copies",
      "x": 86,
      "y": 50,
      "shape": "database"
    }
  ],
  "edges": [
    {
      "from": "d",
      "to": "f",
      "label": "x 5 years"
    },
    {
      "from": "f",
      "to": "c",
      "label": "x 3"
    }
  ]
}
```
