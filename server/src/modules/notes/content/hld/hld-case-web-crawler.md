---
id: hld-case-web-crawler
title: "Case Study: Web Crawler"
lastChecked: 2026-11-13
next: hld-case-ticket-booking
roadmapSteps: dsa:graphs-traversal, dsa:heaps-tries, backend:deployment-cloud
---
<!-- Published 13 Nov 2026 WITHOUT an outside reader (none has agreed yet; see docs/content/SOURCES.md). lastChecked is the date the author checked this section against its sources, and AI reviewers read it (two for accuracy, one for plain words); no second person did. Written from docs/content/source-notes/hld-cases.md and hld-phase1.md. Numbers computed by docs/content/checks/hld-case-check.py. Phase 3.6 technical revision for 0–4 YOE: docs/content/source-notes/hld-phase36.md; independent review/publication pending. Claims: docs/content/SOURCES.md. -->

## Overview

A crawler discovers and fetches permitted web pages under a bounded network policy. URL identity, scheduling, successful fetching and content similarity are separate concerns. This case explains origin-level politeness, robots rules, safe destination checks and recovery after a worker stops. It avoids assuming every query-string order means the same resource or that a Bloom positive proves a page was fetched. For learners with 0–4 years of experience, explain the normal path first, then use the worked case to defend failure and recovery choices. The workloads are teaching assumptions, not company benchmarks.

## Topic: Requirements and scope

**Definition:** We build a crawler that starts from seed URLs (a given list of first pages), downloads HTML pages, extracts links and stores the pages for a later indexer. We leave out the indexer, ranking and pages that need JavaScript.

**Why:** Ask first: how many pages, and how fresh?

**Example:** Assumptions: crawl one billion HTML pages in 30 days where allowed, use a bounded per-origin fetch policy, deduplicate scheduling and recover crashed workers. The target is best effort subject to robots rules, response limits and available eligible origins; no rate policy can promise never to affect an unknown remote server.

**Failure:** If "be polite" is skipped, the crawler works in a test and then takes a small site down.

## Topic: Numbers

**Definition:** An estimate is a rough calculation done before building. Every input is an assumption.

**Why:** It gives the download speed and whether the visited set fits in memory.

**Example:** Assumption: 1 billion pages in 30 days, 100 KB a page.
- Pages a second: 1,000,000,000 / (30 x 86,400 s) = 386.
- Bandwidth: 386 x 100 KB = 38.6 MB/s; x 8 = 309 Mbit/s.
- Storage: 1,000,000,000 x 100 KB = 100 TB.
- Assumption: at most 1 request a second to one site. 386 pages a second need 386 sites at once. 10,000 pages from one site take 10,000 s, about 2.8 hours.
- Assumption: 10 billion URLs seen, 8-byte hash each: 10,000,000,000 x 8 = 80 GB as an exact set.

**Failure:** An eight-byte fingerprint array uses 80 GB before indexing/allocator overhead, but a fingerprint-only set is not an exact set of full URLs. Higher bandwidth and concurrency need measurement; politeness can dominate even when the machine has spare resources.

## Topic: API and data

**Definition:** Internal operations submit a URL, lease eligible work, store a bounded response and commit discovery. Track canonical URL, per-origin policy, attempt/lease generation, fetch outcome and retry eligibility. Keep full canonical URL identity where exact deduplication matters; page-body similarity is a separate choice.

**Why:** Pages are large and written once, so they go to a blob store (a store for big files). Per-site data is small and read often, so it sits in a key-value store.

**Example:** `next_url() -> url`; `add_urls(list)`; a page record: `url_hash, fetched_at, status, content_hash, blob_id`.

**Failure:** A seen URL is not proof of a successfully fetched page. Define pending, leased, completed and retryable states so a failed first attempt is not skipped forever.

## Topic: The first design

**Definition:** Diagram 1 shows the parts. The frontier (the URLs still to fetch) hands a URL to a fetcher. The fetcher asks DNS (the internet's address book: it turns a name like a.com into a machine address) for the address, checks robots.txt rules, downloads the page, and stores it. A parser extracts links and the seen check passes new URLs back to the frontier.

**Why:** Each part is a different bottleneck (the part that limits the whole system): the frontier decides order and politeness, DNS and the network make waiting time, the seen check guards memory.

**Example:** Validate permitted HTTP(S) targets and ports; resolve and enforce the network destination policy; check robots and per-origin eligibility; fetch with redirect, time, response-size and decompression limits; persist result and discovered intents before marking work complete. Reapply destination and robots policies after redirects.

**Failure:** Untrusted URLs and redirects can point at private/local services. Enforce public-destination/egress policy at connection time, including DNS changes and redirects; never use the crawler as an unrestricted internal network client.

## Topic: Choosing the next page politely

**Definition:** The frontier keeps one queue per site, and a timer per site says when it may be contacted again. A fetcher takes the next URL from the site whose time has come.

**Why:** A queue and next-eligible time per origin avoid a burst of same-site requests. In a distributed frontier, one atomic owner/reservation must enforce each origin’s eligibility across workers; local sleeps on several workers do not combine into one limit. The one-request/s rule here is a chosen policy, not a robots.txt standard.

**Example:** The retained three-origin trace uses a two-second minimum start gap and half-second fetches. RFC 9309 requires matching crawler groups and the most specific applicable rule, preferring Allow for an equivalent tie. A robots 4xx response permits access under that protocol, while network/5xx failure initially requires complete disallow, subject to the RFC’s cache/long-unreachable rules. Our crawler may choose a more cautious response to 429 or an explicit site policy. Keep a bounded robots cache and handle redirects as the RFC specifies.

**Failure:** robots.txt is not authorization and does not override network safety or owner permission. Share origin ownership during scheduler failover, bound outstanding requests and slow down on errors/Retry-After under policy.

## Topic: Not fetching the same thing twice

**Definition:** Before a URL enters the frontier, we check whether we have seen it. We also check whether a downloaded page has the same content as a page seen before.

**Why:** An exact canonical-URL set decides identity; a Bloom filter can reduce negative lookups but a positive is only a candidate. If losing a new URL is unacceptable, confirm positives against the exact set rather than discarding them. Marking a URL scheduled and recording its work intent need one atomic boundary or a recoverable outbox.

**Example:** Conservative policy: lowercase scheme/host, remove default port and HTTP fragment, and use an established URL parser for path resolution. Preserve path case, trailing slash, reserved escapes and query order unless a site-specific contract establishes equivalence. https://a.example/?x=1&x=2 is not generally interchangeable with ?x=2&x=1. Cap depth, pages/origin and response bytes to bound traps; do not mistake those safety caps for full crawl completeness.

**Failure:** An intact current insert-only Bloom filter has no false negatives for inserted keys, but concurrency, stale snapshots and unsafe deletion can invalidate that assumption. Repeated content can also contain changed links or permissions; define what content deduplication is allowed to skip.

## Topic: Failures and scaling

**Definition:** Fetchers, the frontier and the stores can fail. The crawler must continue without starting over.

**Why:** Lease expiry allows retry of abandoned work. Persist fetched results and discovery progress under an explicit recovery boundary; duplicate network fetches may still occur.

**Example:** A worker saves a response but stops before completing the task. After lease expiry, retry or reuse a verified saved result under policy. A late acknowledgement from the old lease cannot complete or overwrite the replacement lease.

Worked case — retry ownership is separate from URL identity. Assumptions: canonical URL U is durably queued; worker W1 leases generation one, saves a bounded response and stops before completion. W2 receives generation two after expiry. W1’s delayed acknowledgement cannot complete or overwrite W2. Reusing a verified saved response is a policy choice; a repeated remote fetch is still possible. For identity checks, host case/default HTTP port and fragment can be normalized under this policy, but /A and /a, /x and /x/, or repeated query fields in a different order remain distinct. A Bloom positive only triggers an exact lookup. For 2–4 YOE: race two workers for the same origin; only an atomic origin reservation may set its next eligible slot. A redirect to a non-public destination is refused under the connection-time egress policy, even when robots would permit the path.

Practice ladder — Explain queued versus successfully fetched. Trace lease expiry and stale completion. Then test query-order identity, origin concurrency and redirect/network boundaries.

**Failure:** Partition origin queues with safe ownership and retain state/checkpoints. Track oldest eligible work, per-origin errors, retry volume and response sizes; more workers must not bypass politeness or public-network restrictions.

## Questions

### Does seen mean fetched?

No. Store task states and retries; a crashed scheduled attempt must not be skipped forever.

### Can query parameters always be sorted?

No. Order, repeated fields and encoded values may affect the resource. Preserve them unless a verified site-specific rule says otherwise.

### Does robots.txt protect a private network?

No. Apply independent target/egress validation and resource limits, including redirects and connection-time addresses.

### When may a Bloom positive be discarded?

Only if the product accepts approximate omissions. For exact URL identity, check the authoritative canonical-URL set.

## Mistakes

- Sorting arbitrary query parameters or dropping path differences as if all sites interpret them identically.
- Treating a Bloom positive as exact proof of a successful fetch.
- Using local per-worker delays or robots rules as a substitute for shared origin limits and safe outbound network policy.

## Quiz

### How many sites must be crawled at the same time to reach 386 pages a second at 1 request a second per site?

- [ ] 1
- [ ] About 40
- [x] About 386
- [ ] About 38,600

Explanation: 386 / 1.

### An intact current Bloom filter reports a URL “seen”. What does this establish?

- [ ] It was surely fetched
- [x] It may have been inserted; confirm against exact state if omissions are unacceptable
- [ ] It was surely not fetched
- [ ] It was fetched twice

Explanation: A positive can be false and inserted/scheduled state is different from a successful fetch.

### No robots.txt group (block of rules for one crawler name) matches the crawler. What does RFC 9309 say?

- [ ] Fetch nothing
- [x] Use the `*` group if there is one
- [ ] Ask the site owner
- [ ] Use the longest group

Explanation: With no `*` group either, no rules apply.

### Why one queue per site?

- [ ] To save memory
- [x] A single queue puts many URLs of one site in a row, so fetchers hit it together
- [ ] To sort by size
- [ ] To avoid DNS

Explanation: Per-site queues with a timer give a rate limit per site.

### Which stops an endless calendar of links?

- [ ] A bigger Bloom filter
- [x] A depth limit and a pages-per-site cap
- [ ] More fetchers
- [ ] A shorter DNS cache

Explanation: The URLs are all new, so only a limit stops them.

## Diagram

```json
{"kind":"graph","caption":"Crawler parts. The frontier gives a URL to a fetcher (1). The fetcher asks DNS (2), downloads from the internet (3) and saves the page in the page store (4). The parser reads the stored page and finds links (5); the seen check keeps only new URLs (6) and returns them to the frontier (7, dashed).","groups":[{"id":"dc","label":"Crawler"}],"nodes":[{"id":"f","label":"Frontier","x":14,"y":18,"shape":"queue","group":"dc"},{"id":"w","label":"Fetcher","x":50,"y":18,"group":"dc"},{"id":"dns","label":"DNS cache","x":30,"y":52,"shape":"cache","group":"dc"},{"id":"net","label":"Internet","x":86,"y":18,"shape":"external"},{"id":"s","label":"Page store","x":66,"y":52,"shape":"database","group":"dc"},{"id":"p","label":"Parser","x":66,"y":86,"group":"dc"},{"id":"d","label":"Seen check","x":14,"y":86,"shape":"cache","group":"dc"}],"edges":[{"from":"f","to":"w","step":1},{"from":"w","to":"dns","step":2},{"from":"w","to":"net","step":3},{"from":"w","to":"s","step":4},{"from":"s","to":"p","step":5},{"from":"p","to":"d","step":6},{"from":"d","to":"f","step":7,"dashed":true}]}
```

## Diagram

```json
{"kind":"sequence","caption":"Fetching one page. The fetcher asks the frontier for a URL (1, 2) and downloads the page from the site (3, 4); its DNS and robots.txt answers come from caches, so no message is drawn. The page is saved to the page store (not drawn). The fetcher sends the links it found to the seen check (5), which returns only new URLs to the frontier (6).","actors":[{"id":"f","label":"Frontier"},{"id":"w","label":"Fetcher"},{"id":"s","label":"Site"},{"id":"d","label":"Seen check"}],"messages":[{"from":"w","to":"f","label":"Next URL, please"},{"from":"f","to":"w","label":"a.com/page","dashed":true},{"from":"w","to":"s","label":"GET /page"},{"from":"s","to":"w","label":"Page bytes","dashed":true},{"from":"w","to":"d","label":"Links found"},{"from":"d","to":"f","label":"Only new URLs"}]}
```

## Diagram

```json
{"kind":"graph","caption":"Polite frontier. A router puts each URL in its site's queue (1). A heap holds one entry per site, ordered by the time the site may be contacted again (2). The fetcher takes the earliest ready site from the heap (3), fetches the head URL of that queue (4, dashed) and puts the site back in the heap with a later time (5, dashed).","groups":[{"id":"fr","label":"Frontier"}],"nodes":[{"id":"u","label":"New URLs","x":14,"y":50,"shape":"client"},{"id":"qa","label":"Queue a.com","x":40,"y":14,"shape":"queue","group":"fr"},{"id":"qb","label":"Queue b.com","x":40,"y":50,"shape":"queue","group":"fr"},{"id":"qc","label":"Queue c.com","x":40,"y":86,"shape":"queue","group":"fr"},{"id":"h","label":"Heap by time","x":66,"y":16,"group":"fr"},{"id":"w","label":"Fetcher","x":88,"y":66}],"edges":[{"from":"u","to":"qb","step":1},{"from":"qb","to":"h","step":2},{"from":"h","to":"w","step":3},{"from":"w","to":"qb","step":4,"dashed":true},{"from":"w","to":"h","step":5,"dashed":true}]}
```

## Diagram

```json
{"kind":"sequence","caption":"A fetcher dies. The frontier hands a URL to fetcher 1 with a timeout (1). Fetcher 1 crashes and sends no reply (2). When the timeout ends, the frontier gives the URL to fetcher 2 (3), which confirms (4).","actors":[{"id":"f","label":"Frontier"},{"id":"a","label":"Fetcher 1"},{"id":"b","label":"Fetcher 2"}],"messages":[{"from":"f","to":"a","label":"URL x, timeout 60 s"},{"from":"a","to":"f","label":"(crashed: no reply)","dashed":true},{"from":"f","to":"b","label":"Timeout: URL x again"},{"from":"b","to":"f","label":"Done","dashed":true}]}
```
