---
id: hld-caching
title: Caching
lastChecked: 2026-11-13
next: hld-choosing-databases
roadmapSteps: backend:database-design, fullstack:deployment-scaling
---

<!-- Published 13 Nov 2026 WITHOUT an outside reader (none has agreed yet; see docs/content/SOURCES.md). lastChecked is the date the author checked this section against its sources, and AI reviewers read it (two for accuracy, one for plain words); no second person did. Written from docs/content/source-notes/hld-drafts.md and hld-phase1.md. Historical numbers: docs/content/checks/hld-check.py. Phase 3.5 technical revision: docs/content/source-notes/hld-phase35.md; current examples: docs/content/checks/hld-foundations-check.py. Independent human review and publication remain pending. Claims: docs/content/SOURCES.md. -->

## Overview

A cache keeps a reusable copy closer to readers. It can save database work and improve response time, but a hit is only useful when its data is fresh enough for the task. This section explains how entries are loaded, updated, evicted and expired. It also covers stale reads, simultaneous refills and what happens when the cache disappears. For 0–4 YOE interviews, be ready to walk through a read and a write, then show a failure race. Avoid promising that adding Redis makes every read correct or every outage harmless.

## Topic: Why cache, and when not to

**Definition:** A cache stores a reusable result. A hit finds it; a miss must load or compute it. Hit ratio is hits divided by lookups for a defined workload and interval.

**Why:** Caching helps repeated expensive reads. It adds lookup cost, memory use, invalidation work and another failure boundary; it may be poor value for rarely reused data.

**Example:** Assume hit time 1 ms and full miss path 21 ms. At 90% hits, mean time is 0.9 × 1 + 0.1 × 21 = 3 ms. This mean says nothing by itself about p99 latency.

Follow-up — What if hit ratio falls? Measure database load and tail latency, not only the cache’s own response time.

Worked case — trace the stale-refill race. Assume database value v1 and an empty cache. Reader A fetches v1 but pauses. Writer B commits v2 and deletes the cache key. A resumes and fills v1. The next cache reader sees v1: database-first invalidation alone did not prevent this. A teaching repair maintains an atomic minimum acceptable source version per key: B advances it to 2 before reporting its freshness guarantee complete; A’s attempted fill with version 1 is refused. Keep that barrier until every older in-flight fill is impossible, including after restart, and make the read path respect it. Check: the stale fill is rejected and a new load of v2 succeeds. This is an explicit coordinated model, not a free property of Redis or a general linearizability proof. For strict permissions, an authoritative read may be the simpler design. Follow-up: explain what happens if B commits but cannot advance the barrier; do not report the stronger freshness guarantee as successful.

A content delivery network (CDN) can cache public static content at edge locations near readers and fetch misses from an origin. State cache keys, freshness and invalidation rules; do not share private user content through a public cache policy.

**Failure:** Serving a fast outdated permission or balance can be worse than a slow correct answer. Specify whether a cache is allowed on that decision path.

## Topic: Cache-aside and read-through

**Definition:** In cache-aside, the application checks the cache, loads a missing value from the source and fills the cache. In read-through, the cache-facing layer performs that load on the caller’s behalf.

**Why:** Read and write paths need a freshness policy. A common cache-aside write updates the database and then invalidates the cached key.

**Example:** Read key 42: miss, load database value, store it with expiry, return it. After a write, invalidate the key. This sequence alone does not prevent an earlier reader from later refilling an old value.

Follow-up — Can an in-flight reader refill stale data after invalidation? Yes. Use a freshness-appropriate policy, such as source versions with enforced invalidation barriers, or bypass the cache for strict decisions.

**Failure:** Database and cache operations are separate unless the chosen system explicitly coordinates them. Reversing delete/write order introduces another race rather than solving all races.

## Topic: Write-through, write-behind and refresh-ahead

**Definition:** Write-through waits for the backing write before reporting success through the cache layer. Write-behind accepts a cache write and persists it later. Refresh-ahead reloads likely-needed entries before expiry.

**Why:** The policies trade write latency, durability exposure and background work. Their exact failure behaviour depends on implementation.

**Example:** If a write-behind value exists only in volatile cache memory, a cache loss before persistence can lose it. A durable write-behind log changes that failure model but adds recovery work.

Follow-up — What must a write-through acknowledgement mean? Define the durable boundary, what happens if either side fails and how partial success is repaired.

**Failure:** Write-through is not an automatic cross-system transaction and does not guarantee every reader is never stale. Other writers, failures and concurrent reads still need rules.

## Topic: Eviction: LRU and LFU

**Definition:** Eviction removes entries to stay within a memory budget. LRU prefers recently used entries; LFU prefers frequently used entries. Redis uses sampled approximations for its LRU and LFU policies.

**Why:** Recency reacts to changing popularity; frequency can protect repeatedly used items. Real policies include sampling, ageing and metadata costs.

**Example:** In a two-entry teaching LRU cache, read A, B, A, C. A becomes recent before C arrives, so B is evicted. This exact trace describes the teaching policy, not a promise about sampled Redis choices.

Follow-up — Which policy wins? Replay representative traces and compare hit ratio, memory and backend cost; no one policy wins every workload.

**Failure:** A one-time scan can displace useful entries. LFU counts without decay can preserve yesterday’s popular keys too long.

## Topic: Expiry and stale data

**Definition:** Expiry limits an entry’s lifetime. A time to live (TTL) is an allowed residence time under the cache’s expiry policy. Invalidation removes a known outdated entry. Neither term alone defines a whole-system consistency model.

**Why:** Different data needs different freshness. A public description can tolerate delay; a revoked permission may require an authoritative check.

**Example:** Assume an entry loaded at time 0 expires at time 60 seconds. A database update at time 10 can leave readers seeing old data until expiry if no invalidation occurs. Reloading from a lagging replica can extend stale visibility further.

Follow-up — What if the cache format changes during deployment? Version the format or keys and make old/new readers compatible during overlap.

**Failure:** TTL is not a universal bound on how old a source value can be. Negative caching of “not found” must respect tenant/permission boundaries and a chosen shorter or separate lifetime.

## Topic: Stampede, cold caches and cache addiction

**Definition:** A stampede is many callers refilling the same missing entry. Request coalescing shares one in-progress load within a defined coordination scope. Cache addiction means the backend cannot handle ordinary demand without cache hits.

**Why:** A restart or outage can turn hits into a database surge. Controlled refill, bounded concurrency and expiry jitter reduce that surge.

**Example:** Assume a hot key receives 2,000 requests/s and refill takes 50 ms: about 2,000 × 0.05 = 100 requests arrive during that refill. One coalesced load can serve that waiting group if all callers share the same coordination boundary.

Follow-up — What if the refill fails? Release waiters with a defined failure/stale response, bound retries and ensure a failed “in progress” marker cannot block the key forever.

Practice ladder — Draw a hit and miss, then reproduce the stale-refill race. For a 2–4 YOE follow-up, fail the barrier update and explain which freshness promise must be withheld.

**Failure:** Per-process coalescing still allows one refill per process. Blind database fallback during a cache outage can collapse the database; decide what to shed or serve stale within the allowed policy.

## Questions

### What if hit ratio falls?

Measure database load and tail latency, not only the cache’s own response time.

### Can an in-flight reader refill stale data after invalidation?

Yes. Use a freshness-appropriate policy, such as source versions with enforced invalidation barriers, or bypass the cache for strict decisions.

### What must a write-through acknowledgement mean?

Define the durable boundary, what happens if either side fails and how partial success is repaired.

### Which policy wins?

Replay representative traces and compare hit ratio, memory and backend cost; no one policy wins every workload.

## Mistakes

- Naming a component without explaining the request path, data rule and trade-off it supports.
- Treating an example, product setting or simplified model as a universal correctness or performance guarantee.
- Ignoring retries, stale state or the recovery boundary when a dependency or release fails.

## Quiz

### In cache-aside, what does the application do on a miss?

- [ ] Returns an error
- [x] Reads the database, stores the result in the cache, and returns it
- [ ] Waits until the cache fills itself
- [ ] Deletes all entries from the cache

Explanation: Cache-aside means the application loads data into the cache on demand.

### A hit takes 1 ms and a miss takes 21 ms. With a 90% hit ratio, what is the average time?

- [ ] 2.0 ms
- [x] 3.0 ms
- [ ] 5.0 ms
- [ ] 11.0 ms

Explanation: 0.9 × 1 + 0.1 × 21 = 0.9 + 2.1 = 3.0 ms.

### At an assumed 2,000 requests/s and 50 ms refill, about how many requests arrive during one refill without coalescing?

- [ ] 1
- [ ] 10
- [x] 100
- [ ] 2,000

Explanation: 2,000 × 0.05 = about 100 arrivals. A single shared coalescing boundary can reduce them to one backend load; separate processes may each load.

### What is the main risk of write-behind?

- [ ] Reads become slower
- [ ] The cache is never stale
- [x] A change held only in the cache can be lost before it is saved to the database
- [ ] It needs two writes per request

Explanation: The two-trip cost belongs to write-through.

### Which statement about Redis eviction is correct?

- [ ] Redis always removes the exact least recently used key
- [ ] Redis has only two eviction policies
- [x] Redis LRU is an approximation made by sampling a few keys
- [ ] LFU was in Redis from the first version

Explanation: Redis’s LRU eviction is sampled rather than exact. Frequency, ageing and other policies are documented separately; policy counts are not the concept.

## Diagram

```json
{
  "kind": "sequence",
  "caption": "Cache-aside read of key 42. The app asks the cache (1) and gets a miss (2). It reads the database (3), gets the value (4), and then stores the value in the cache with an expiry (5) before replying. On a hit the app would stop after step 2 and the database would not be touched.",
  "actors": [
    {
      "id": "a",
      "label": "App"
    },
    {
      "id": "c",
      "label": "Cache"
    },
    {
      "id": "d",
      "label": "Database"
    }
  ],
  "messages": [
    {
      "from": "a",
      "to": "c",
      "label": "Get key 42"
    },
    {
      "from": "c",
      "to": "a",
      "label": "Miss",
      "dashed": true
    },
    {
      "from": "a",
      "to": "d",
      "label": "Read key 42"
    },
    {
      "from": "d",
      "to": "a",
      "label": "Value",
      "dashed": true
    },
    {
      "from": "a",
      "to": "c",
      "label": "Store value + expiry"
    }
  ]
}
```

## Diagram

```json
{
  "kind": "sequence",
  "caption": "Assumed request coalescing across these callers: only A loads the missing key; B waits for that result. This requires an explicit coordination mechanism, not ordinary GET/SET alone. Per-process coordination does not promise one refill across the whole fleet.",
  "actors": [
    {
      "id": "a",
      "label": "Request A"
    },
    {
      "id": "b",
      "label": "Request B"
    },
    {
      "id": "c",
      "label": "Cache"
    },
    {
      "id": "d",
      "label": "Database"
    }
  ],
  "messages": [
    {
      "from": "a",
      "to": "c",
      "label": "Get hot key"
    },
    {
      "from": "c",
      "to": "a",
      "label": "Miss: refill it",
      "dashed": true
    },
    {
      "from": "b",
      "to": "c",
      "label": "Get hot key"
    },
    {
      "from": "c",
      "to": "b",
      "label": "Miss: wait for A",
      "dashed": true
    },
    {
      "from": "a",
      "to": "d",
      "label": "Read key"
    },
    {
      "from": "d",
      "to": "a",
      "label": "Value",
      "dashed": true
    },
    {
      "from": "a",
      "to": "c",
      "label": "Store value"
    },
    {
      "from": "c",
      "to": "b",
      "label": "Value",
      "dashed": true
    }
  ]
}
```

## Diagram

```json
{
  "kind": "sequence",
  "caption": "Write-through against write-behind with an inline cache (the cache itself writes the database). Write-through (messages 1 to 4): the cache writes x=5 to the database and only then tells the app it is done. Write-behind (messages 5 to 8): the cache answers done for x=6 at once, and saves it to the database later, so a change in that gap lives only in the cache. These are normal-path examples; partial failures and concurrent writers still need a defined policy.",
  "actors": [
    {
      "id": "a",
      "label": "App"
    },
    {
      "id": "c",
      "label": "Cache"
    },
    {
      "id": "d",
      "label": "Database"
    }
  ],
  "messages": [
    {
      "from": "a",
      "to": "c",
      "label": "Write x = 5"
    },
    {
      "from": "c",
      "to": "d",
      "label": "Write x = 5"
    },
    {
      "from": "d",
      "to": "c",
      "label": "Saved",
      "dashed": true
    },
    {
      "from": "c",
      "to": "a",
      "label": "Done",
      "dashed": true
    },
    {
      "from": "a",
      "to": "c",
      "label": "Write x = 6"
    },
    {
      "from": "c",
      "to": "a",
      "label": "Done (not saved yet)",
      "dashed": true
    },
    {
      "from": "c",
      "to": "d",
      "label": "Later: write x = 6"
    },
    {
      "from": "d",
      "to": "c",
      "label": "Saved",
      "dashed": true
    }
  ]
}
```
