---
id: hld-case-url-shortener
title: "Case Study: URL Shortener"
lastChecked: 2026-11-13
next: hld-case-rate-limiter
roadmapSteps: backend:database-design, java-spring:spring-rest-api
---
<!-- Published 13 Nov 2026 WITHOUT an outside reader (none has agreed yet; see docs/content/SOURCES.md). lastChecked is the date the author checked this section against its sources, and AI reviewers read it (two for accuracy, one for plain words); no second person did. Written from docs/content/source-notes/hld-cases.md and hld-phase1.md. Numbers computed by docs/content/checks/hld-case-check.py. Phase 3.6 technical revision for 0–4 YOE: docs/content/source-notes/hld-phase36.md; independent review/publication pending. Claims: docs/content/SOURCES.md. -->

## Overview

A URL shortener creates a public code and redirects readers to a saved destination. The interesting decisions are code ownership, concurrent aliases, expiry, caching and what a lost reply means. We compare a simple durable allocation path with measured cache behaviour, then examine disabling a link while an old read is still in flight. For learners with 0–4 years of experience, explain the normal path first, then use the worked case to defend failure and recovery choices. The workloads are teaching assumptions, not company benchmarks.

## Topic: Requirements and scope

**Definition:** We build link creation and redirects, with optional custom aliases and expiry. A successful create owns one code; two concurrent creators cannot claim it. Decide whether destinations can change and how quickly deletion must take effect. Accounts and full analytics are outside this example, but URL validation, abuse reporting and creation limits still belong at the boundary.

**Why:** Reads far outnumber writes, so protect the redirect.

**Example:** Create a public short link, open it, expire or disable it. This design records service-observed redirect requests asynchronously if analytics is enabled. That is not a count of verified people or every browser navigation.

**Failure:** Skipping "can links expire or be deleted?" bites later: what happens to a deleted link that browsers remember (see Fast redirects)?

## Topic: Numbers

**Definition:** An estimate of traffic and storage. Every input is an assumption: 100 million new links a month, 100 reads per write, 500 bytes a record, kept 5 years, and a peak of 2 times the average.

**Why:** The numbers decide code length, whether one database is enough, and how much cache pays off.

**Example:** - Writes: 100,000,000 / (30 x 86,400 seconds) = 38.6 a second.
- Reads: 38.6 x 100 = 3,858 a second; at the peak, x 2 = 7,716.
- Five years: 100,000,000 x 12 x 5 = 6,000,000,000 links; x 500 bytes = 3.0 TB.
- Codes of 7 characters from 62 symbols: 62^7 = 3,521,614,606,208. 6 billion / 3.52 trillion = 0.17 percent of them used.

**Failure:** Ten times the traffic or storage is a changed input, not proof that a particular database cannot cope. Benchmark the representative workload, index/cache behaviour, failure headroom and cost before choosing replicas or sharding.

## Topic: API and data

**Definition:** Two calls and one table. `POST /links` with the long URL, optional alias and optional expiry returns the code. `GET /{code}` answers with a redirect (a reply that tells the browser to go to another address). One record per link: code (the primary key, the field that finds the record), long URL, created time, expiry time, owner.

**Why:** Every read asks for one exact key: no combining of tables and no ranges of keys. A key-value store (a store that finds a value by its key) or a simple table with the code as primary key fits (see System Design: Choosing a Database).

**Example:** `POST /links {"url": "https://example.com/very/long", "alias": "spring-sale"}` returns `{"code": "spring-sale"}`. `GET /spring-sale` returns a redirect with the long URL in the Location header (the line of the reply that carries the new address).

**Failure:** The model cannot answer "all links of one owner, newest first" well. Add a second index on owner if that matters.

## Topic: The first design

**Definition:** Clients call a few identical app servers behind a load balancer (a machine that spreads requests, see Computer Networks: System Design Concepts). The app uses a cache (fast memory store) in front of the database. A small number service hands out numbers. See diagram 1.

**Why:** App servers keep nothing between requests, so any server can take any request and we add more when reads grow. The cache takes repeated reads off the database, which holds the real data.

**Example:** Read path: (1) the browser asks the app; (2) the app checks the cache; (3) on a miss it reads the database and fills the cache; (4) it replies with a redirect. Write path: (1) the app gets the next number, (2) turns it into a code, (3) writes the record, (4) returns the code. See diagrams 2 and 3.

**Failure:** Candidate bottlenecks include database misses, hot codes and ID allocation. Measure them. Cache loss can require admission limits rather than sending all misses to an already saturated database.

## Topic: Making short codes

**Definition:** Base 62 encodes an integer using 62 symbols; it is not access control. With digits 0–9, a–z and A–Z, integer 62 is 10, 1,000,000 is 4c92 and 6,000,000,000 is 6y3o5y. A public-code design can allocate unique counter ranges, encode the assigned number and insert it under a database uniqueness rule. Random candidate codes are another design, with conditional insertion and bounded retries.

**Why:** Range allocation reduces calls to the allocator. The allocator must durably grant disjoint ranges and never reissue a range after restart. The code space is finite: detect exhaustion rather than wrapping. Choosing a code by a shortened fingerprint also needs duplicate handling; it does not remove the ownership decision.

**Example:** Assume app A receives [1,1000] and app B [1001,2000]. If A crashes after using 10, its unused IDs are gaps, not IDs B may reuse. A retried create request needs a separate operation key if the caller expects the same short link.

**Failure:** Generated codes and custom aliases share one namespace unless explicitly separated. Conditional insert must enforce uniqueness for both. Public link codes are identifiers; private links need an independently enforced authorization policy.

## Topic: Fast redirects

**Definition:** Hit ratio is the share of reads answered by the cache. Assumption: a program simulated 100,000 links where a few links get most of the reads, with a cache that drops the entry unused longest. A cache holding 0.5% of links: 43.8% hit; 1%: 50.3%; 5%: 66.0%; 10%: 72.5%.

**Why:** The original synthetic cache trace gives 50.3% hits for a 1% cache and 72.5% for a 10% cache; these are workload results, not universal ratios. A 301 can be heuristically cached. A 302 describes a temporary redirect, but does not by itself prohibit caching. For this chosen mutable/expiring-link contract, return 302 with response Cache-Control: no-store. Request counts still include bots/retries and can miss requests that never reach this service.

**Example:** Expiry: store the expiry time in the record; on a read, if it has passed, answer "not found" and drop the cache entry. Give cache entries a time to live (how long an entry may stay) no longer than the link's remaining life. See System Design: Caching.

**Failure:** Database-first invalidation alone has a stale-refill race: a reader can fetch an old record before deletion, then fill it after invalidation. TTL limits residence time, not a universal freshness guarantee. Check absolute expiry on every redirect; for immediate disablement use an authoritative check or a correctly coordinated version/tombstone barrier. Never reuse a disabled code for another owner.

## Topic: Failures and scaling

**Definition:** What fails: a cache node, the database leader, an app server. Servers are replaceable. The cache and database need a plan. See diagram 4.

**Why:** Replicas can help permitted stale reads, but lag can hide a new link or revive a disabled one. Match the redirect freshness policy to its read path.

**Example:** A cache outage raises the modeled database demand from the cached share to all requests. Bound refill/fallback work, shed excess load and observe errors and latency. Slower redirects without errors are a goal, not an automatic failover guarantee.

Worked case — a delayed cache fill follows deletion. Assumptions: code k names U and reader A has already fetched that row. B disables k and invalidates its cache entry. A then refills the old row. An ordinary cache hit would still redirect, so this design checks the absolute expiry/disabled policy at the authoritative boundary where immediate disablement is required. Keep a tombstone/version barrier or bypass the cache for that decision; a plain TTL is only a weaker policy. Separately, two concurrent creates request alias sale: one atomic insert wins and the loser reports conflict, never overwriting the winner. Check that a retried same operation returns its stored result, a changed-body replay conflicts, and disabled codes are not reassigned. For 2–4 YOE: fail between the durable create and its reply; preserve the stored operation result and allocator range ownership rather than issuing a new owner silently.

Practice ladder — First draw create and redirect paths. Explain the alias winner and absolute expiry. Then replay the stale fill and lost reply, identifying the exact consistency and retry boundary.

**Failure:** A sudden hot link may overwhelm one cache key or destination. Scale the measured bottleneck and protect the database; split data only with a safe routing/migration plan.

## Questions

### How do many creators avoid alias/code clashes?

Use disjoint durable ID allocation where applicable, plus one conditional uniqueness boundary for every generated code and custom alias.

### Why choose 302 with no-store here?

The chosen link can change or expire. The response policy asks compliant caches not to retain it; 302 alone is not a no-cache policy.

### Does TTL guarantee immediate deletion?

No. An old in-flight load can refill stale data. Define a disablement freshness guarantee and enforce it on the redirect path.

## Mistakes

- Treating a short code as permission to read private content.
- Assuming 302 alone prevents caching or proves complete click analytics.
- Assuming delete-then-invalidate prevents every stale refill or that cache failure is always harmless.

## Quiz

### How many different codes can 7 characters from a-z, A-Z and 0-9 make?

- [ ] 62 million
- [ ] 916 million
- [x] 3.5 trillion
- [ ] 218 trillion

Explanation: 62^7 = 3,521,614,606,208.

### If a service picks random codes, what is the chance a new random code is already taken?

- [ ] Always 50%
- [x] The share of the code space already used
- [ ] Zero
- [ ] Equal to the cache hit ratio

Explanation: At 0.17% used about 1 try; at 90% about 10.

### Why does a 301 make click counting hard?

- [ ] It is slower
- [x] A browser may remember it and not contact us again
- [ ] It deletes the link
- [ ] It needs a cookie

Explanation: RFC 9110 section 15.4.2 says a 301 is heuristically cacheable.

### How do servers avoid one counter bottleneck?

- [ ] Use random codes only
- [x] Each takes a block of numbers and hands them out itself
- [ ] Hash each URL
- [ ] Give every server the same counter

Explanation: One call per block, for example 1,000 numbers.

### In the simulation above, a cache holding 10 percent of the links answered 72.5 percent of reads. What share of reads still reaches the database?

- [ ] 72.5%
- [x] 27.5%
- [ ] 10%
- [ ] 50%

Explanation: 100 - 72.5 = 27.5 percent.

## Diagram

```json
{"kind":"graph","caption":"The first design. A user sends a short-link request (1) to the app servers. The app checks the cache (2); on a miss it reads the database (3). For a new link, the app gets numbers from the number service (4, dashed).","groups":[{"id":"dc","label":"Data centre"}],"nodes":[{"id":"u","label":"User","x":6,"y":50,"shape":"client"},{"id":"app","label":"App servers","x":36,"y":50,"group":"dc"},{"id":"c","label":"Cache","x":72,"y":16,"shape":"cache","group":"dc"},{"id":"db","label":"Database","x":72,"y":50,"shape":"database","group":"dc"},{"id":"n","label":"Number service","x":36,"y":88,"group":"dc"}],"edges":[{"from":"u","to":"app","step":1},{"from":"app","to":"c","step":2},{"from":"app","to":"db","step":3},{"from":"app","to":"n","step":4,"dashed":true}]}
```

## Diagram

```json
{"kind":"sequence","caption":"Write path. The app gets a number from its own block, turns it into a code, stores the record, and returns the code. If the block is used up, it first asks the number service (\"Numbers\") for another block.","actors":[{"id":"u","label":"User"},{"id":"a","label":"App"},{"id":"n","label":"Numbers"},{"id":"d","label":"Database"}],"messages":[{"from":"u","to":"a","label":"Create link"},{"from":"a","to":"n","label":"Get block if empty"},{"from":"n","to":"a","label":"1,000 numbers","dashed":true},{"from":"a","to":"d","label":"Insert if absent"},{"from":"d","to":"a","label":"Stored","dashed":true},{"from":"a","to":"u","label":"Short code","dashed":true}]}
```

## Diagram

```json
{"kind":"sequence","caption":"Read path. The app asks the cache first. On a miss it reads the database, fills the cache, and the user gets a 302 redirect either way.","actors":[{"id":"u","label":"Browser"},{"id":"a","label":"App"},{"id":"c","label":"Cache"},{"id":"d","label":"Database"}],"messages":[{"from":"u","to":"a","label":"GET /code"},{"from":"a","to":"c","label":"Look up code"},{"from":"c","to":"a","label":"Miss","dashed":true},{"from":"a","to":"d","label":"Read record"},{"from":"d","to":"a","label":"Long URL","dashed":true},{"from":"a","to":"c","label":"Fill cache","dashed":true},{"from":"a","to":"u","label":"302 + Location","dashed":true}]}
```

## Diagram

```json
{"kind":"graph","caption":"Assumed replica read path. The leader copies writes asynchronously. During cache loss, a replica can answer only within the chosen freshness and capacity policy; lag and overload may require bounded rejection or authoritative reads.","nodes":[{"id":"a","label":"App servers","x":10,"y":50},{"id":"l","label":"Leader","x":60,"y":18,"shape":"database"},{"id":"r","label":"Replica","x":60,"y":82,"shape":"database"}],"edges":[{"from":"a","to":"l","step":1},{"from":"a","to":"r","step":2},{"from":"l","to":"r","step":3,"dashed":true}]}
```

## Diagram

```json
{"kind":"flow","caption":"Counter to code. The counter 1,000,000 is divided by 62 again and again. The remainders come out as 2, 9, c (the value 12) and 4; read backwards they give the code 4c92.","steps":[{"label":"Counter 1,000,000"},{"label":"Divide by 62 repeatedly"},{"label":"Remainders 2, 9, c, 4"},{"label":"Read backwards: 4c92"}]}
```
