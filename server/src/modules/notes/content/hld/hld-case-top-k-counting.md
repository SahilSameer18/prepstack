---
id: hld-case-top-k-counting
title: "Case Study: Top-K and Click Counting"
lastChecked: 2026-11-13
next: none
roadmapSteps: dsa:heaps-tries, backend:deployment-cloud
---
<!-- Published 13 Nov 2026 WITHOUT an outside reader (none has agreed yet; see docs/content/SOURCES.md). lastChecked is the date the author checked this section against its sources, and AI reviewers read it (two for accuracy, one for plain words); no second person did. Written from docs/content/source-notes/hld-cases.md and hld-phase1.md. Numbers computed by docs/content/checks/hld-case-check.py. Phase 3.6 technical revision for 0–4 YOE: docs/content/source-notes/hld-phase36.md; independent review/publication pending. Claims: docs/content/SOURCES.md. -->

## Overview

A top-K service ranks events for a declared time window. Exact counting is the starting point; compact sketches estimate counts but do not enumerate every item or guarantee a complete candidate list. This case separates ranking, event identity, event time and checkpoint recovery. A small counterexample shows why a union of local winners can miss the true overall winner. For learners with 0–4 years of experience, explain the normal path first, then use the worked case to defend failure and recovery choices. The workloads are teaching assumptions, not company benchmarks.

## Topic: Requirements and scope

**Definition:** We build a service that takes click events and answers "top K items in the last hour", refreshed every minute. We leave out per-user history and billing.

**Why:** Ask first how exact the answer must be. "Top 10 trending videos" can be approximate; "ad clicks to bill" cannot.

**Example:** Assumptions: accept authorized event identities, report top ten for a declared event-time hour at minute boundaries, expose freshness/provisional state and recover from checkpoints/logs. State whether counts represent unique events or deliveries. Exact counts and complete candidates are the baseline; approximation must disclose its limits.

**Failure:** If exactness is not asked about, the follow-up is "what if the number is used for payment?" (see Failures and scaling).

## Topic: Numbers

**Definition:** An estimate is a rough calculation done before building. Each input is an assumption.

**Why:** It shows when exact counting stops fitting in memory.

**Example:** Exact counting, 16 bytes per item (id and count): 100,000 items x 16 = 1,600,000 bytes = 1.6 MB; 100,000,000 items = 1,600 MB; 1,000,000,000 items = 16 GB. A sketch of width 2,719 and depth 5 (sizing: see Counting without storing everything): 2,719 x 5 = 13,595 counters x 4 bytes = 54.4 KB. A one-hour window made of 60 one-minute buckets: 60 x 54.4 KB = 3,264 KB = 3.3 MB.

**Failure:** These are raw counter-size estimates, excluding candidate IDs, hash state, indexes, checkpoints and overhead. Finite four-byte counters can overflow; select width/retention accordingly. A sketch’s fixed dimensions do not bound absolute error as total window traffic grows.

## Topic: API and data

**Definition:** Ingest (event_id,item_id,event_time) under a bounded deduplication contract. Query a declared window and K. Keep raw accepted events under retention, worker state plus its matching progress/checkpoint, and versioned window results. Start with exact item/window counts; a sketch cannot enumerate its items and needs an independently justified candidate mechanism.

**Why:** Reads ask for a ranking, so we keep a ranking.

**Example:** A bucket: `minute, sketch (5 rows of 2,719 counters), candidates (item, estimate)`. The raw events go to a log (a record of events written in order and never changed; see System Design: Queues, Logs and Streaming) so a bucket can be rebuilt.

**Failure:** Deduplication state, retained event history and correction semantics have cost. A retained log is not unlimited history, and a unique event ID must be scoped and validated rather than trusting arbitrary replayed client data.

## Topic: The first design

**Definition:** Append accepted events to a retained log. Workers maintain event-time buckets and checkpoint state together with the matching input position. Merge exact per-item partials, or compatible approximate summaries under an explicitly approximate contract. Serve a versioned result with its window/freshness.

**Why:** The log absorbs bursts and lets a worker restart from its position. Counting is split over workers by item id, so one item is counted by one worker (see System Design: Scaling Basics).

**Example:** If a worker restores a checkpoint through offset 40, it resumes after 40 using that state. Restoring an empty counter but resuming after 40 loses counts; replaying old inputs into already-counted state duplicates them. Late corrections replace the same window result version rather than adding another entire window total.

**Failure:** For a hot item, merge exact disjoint partial counts or compatible sketch cells, with duplicate/replay control. More partitions alone do not split an unchanged single item key.

## Topic: Counting without storing everything

**Definition:** The count-min sketch (Cormode and Muthukrishnan, 2005). It is a table of counters with `d` rows and `w` columns and one hash function (a rule that turns an item into a number) per row. To add an item, add 1 to one cell in each row, the cell chosen by that row's hash. To ask for an item's count, read its cell in each row and take the smallest. Picture: 3 rows, 4 columns; "cat" hashes to column 2, 4 and 1 in rows 1, 2, 3. Adding "cat" adds 1 to those three cells; asking reads them and takes the smallest.

**Why:** For non-negative updates, intact non-overflowing cells do not undercount an inserted item. The paper’s probabilistic error bound also assumes its stated randomized hash construction; the old CRC-based demonstration is an empirical model and does not establish that bound for its hash choices. A point-query bound is not a complete top-K or ranking guarantee. Exact counts are the first baseline when they fit.

**Example:** The retained million-event synthetic run reports estimate errors and overlap with the known exact top ten. Treat those measurements as one workload only. A K-sized heap or union of short per-minute candidate lists can omit the true hourly winner. Exact recounting improves counts for included candidates but cannot discover an omitted item. See the worked counterexample below.

**Failure:** Near ties, candidate omissions, stale heap estimates and hash/counter configuration affect output. If exact top K is required, aggregate all eligible distinct items (or use a candidate method with the required proven coverage), then rank with a deterministic tie-breaker. Do not equate “no undercount for a queried item” with “all top items are listed”.

## Topic: Windows and late events

**Definition:** Event time is when an event occurred; processing time is when the system handles it. A watermark is an estimate of event-time progress, not proof no older event can arrive. A tumbling window does not overlap; a sliding hour evaluated each minute overlaps. This design defines half-open windows [start,end).

**Why:** Sixty aligned minute buckets represent a minute-aligned hour, not an arbitrary sub-minute exact “now minus one hour” query. Compatible sketch cells can be added only with the same hash configuration/dimensions and counter meaning. Exact top K also needs complete candidate IDs. Define finalization and late-event repair explicitly.

**Example:** The Flink window documentation distinguishes firing from cleanup. With allowed lateness, an event can update a window after its first result but before that window’s cleanup boundary; publish a replacement/correction for that window. With zero allowed lateness, a time window is cleaned up when the watermark passes its end boundary. Merely having event_time below the watermark does not by itself prove its entire window was already cleaned up. Idle inputs and watermark policy affect progress. The old 5% delayed-arrival simulation assumes a wall-time cutoff; it is not a Flink execution.

**Failure:** A quiet input can hold watermark progress unless idleness is handled. A larger allowance increases retained state and can produce revised results; it need not delay the initial provisional result by that whole allowance. Route too-late data to repair/side output if required rather than silently reporting exact final counts.

## Topic: Failures and scaling

**Definition:** Counter workers, the log and the cache can fail.

**Why:** State and input progress must be recovered as one consistent boundary; a log alone does not guarantee no loss/double count.

**Example:** Restore an actual checkpoint and replay only its later inputs. If rebuilding from empty state, replay the complete required retained window instead. Keep result-window/version identity so repeated publication replaces the same result. An exact billing pipeline additionally needs authenticated input, deduplication, audited corrections and durable records; “batch from a log” alone is insufficient.

Worked case — local winners can omit the global winner. Assumptions: two minute buckets, K=1. Minute one has A=6,X=5; minute two has B=6,X=5. The union of local top-one lists contains A and B, but X=10 is the true total winner. Even a larger fixed local list has no unconditional coverage guarantee: an item can sit just below every cutoff. Recounting A/B cannot discover missing X. Exact aggregation of all accepted distinct IDs returns X. Separately, checkpoint state contains events through offset two; restore that state and replay only later offsets, not earlier ones. For an event-time minute [0,60), watermark 30 does not close the window merely because an event has timestamp ten. Before the declared cleanup boundary it may still contribute; after cleanup it needs the configured late-data path. For 2–4 YOE: publish a correction under the same window/version identity so a late firing does not double the hour’s total.

Practice ladder — Start with exact counts and a deterministic tie-breaker. Reproduce the missing-candidate counterexample. Then restore a matching state/offset checkpoint and distinguish initial result, late correction and cleanup.

**Failure:** Monitor input lag, late/duplicate rates, checkpoint age, retained-history coverage, missing candidates and counter overflow. Approximate rankings need freshness/error labels. Capacity and accuracy are separate tests.

## Questions

### Does a sketch enumerate the true top K?

No. It estimates counts for queried IDs. Candidate coverage and ranking require separate reasoning.

### Can exact recounting fix a missing candidate?

No. It corrects only IDs that are recounted. Exact ranking needs all relevant IDs or a method establishing sufficient coverage.

### What must a checkpoint contain?

Counter/window state and the matching consumed input position, plus compatible deduplication/correction state under the chosen contract.

### Does allowed lateness always delay the first result?

No. A provisional result may fire earlier; later accepted events can emit corrections until the cleanup policy finalizes state.

## Mistakes

- Treating count estimates as a complete list of candidate items.
- Expecting exact recounting to recover an item omitted from every candidate list.
- Assuming an event timestamp below the watermark means its window has already been removed.

## Quiz

### With non-negative updates and no overflow, two items share one sketch cell. What is true of that cell’s contribution to either item’s estimate?

- [ ] It can be too low
- [x] It can only be too high or exact
- [ ] It is always exact
- [ ] It becomes negative

Explanation: The shared cell has both counts added.

### How does the sketch answer a count query?

- [ ] The largest cell
- [ ] The average cell
- [x] The smallest of the item's cells, one per row
- [ ] The first row

Explanation: The smallest is least affected by collisions.

### 60 one-minute buckets of 54 KB. How much memory?

- [ ] 54 KB
- [x] About 3.3 MB
- [ ] 330 MB
- [ ] 16 GB

Explanation: 60 x 54.4 KB is 3,264 KB.

### For a time window with zero allowed lateness, what happens to an event for that window AFTER its cleanup boundary has passed?

- [ ] Adds it to the window anyway
- [x] Drops it (allowed lateness is 0)
- [ ] Holds it for 5 minutes
- [ ] Asks the sender to resend

Explanation: The cleaned-up window no longer accepts it under this policy. An older event timestamp alone is not enough to say every window containing it has already been removed.

### Which count must be exact?

- [ ] Trending searches
- [x] Ad clicks that are billed
- [ ] Popular videos
- [ ] Hot hashtags

Explanation: Money needs exact counts from the stored log.

## Diagram

```json
{"kind":"graph","caption":"Counting pipeline. Web servers append events to a log (1). Counter workers read the log (2) and update the minute's sketch and candidate list (3). A merge job adds the 60 newest sketches and keeps the top K (4), and writes it to a cache (5) that the dashboard reads (6). This is an approximate candidate pipeline, not an exact top-K guarantee. The exact baseline retains complete eligible item IDs/counts; replay requires state and matching offsets.","groups":[{"id":"dc","label":"Our system"}],"nodes":[{"id":"w","label":"Web servers","x":12,"y":18,"shape":"client"},{"id":"l","label":"Event log","x":44,"y":18,"shape":"queue","group":"dc"},{"id":"c","label":"Workers","x":82,"y":18,"group":"dc"},{"id":"s","label":"Minute sketches","x":82,"y":52,"shape":"database","group":"dc"},{"id":"m","label":"Merge, top K","x":82,"y":86,"group":"dc"},{"id":"k","label":"Cache","x":44,"y":86,"shape":"cache","group":"dc"},{"id":"dash","label":"Dashboard","x":12,"y":86,"shape":"client"}],"edges":[{"from":"w","to":"l","step":1},{"from":"l","to":"c","step":2},{"from":"c","to":"s","step":3},{"from":"s","to":"m","step":4},{"from":"m","to":"k","step":5},{"from":"k","to":"dash","step":6}]}
```

## Diagram

```json
{"kind":"sequence","caption":"One click. The server appends the event to the log (1). The worker reads it (2), adds 1 to one cell in each of the 5 rows (3) and asks for the item's estimate, the smallest of the 5 cells (4). If the estimate beats the heap's smallest entry, the heap is updated (5).","actors":[{"id":"s","label":"Web server"},{"id":"l","label":"Log"},{"id":"w","label":"Worker"},{"id":"h","label":"Sketch and heap"}],"messages":[{"from":"s","to":"l","label":"Append click"},{"from":"w","to":"l","label":"Read next event"},{"from":"w","to":"h","label":"Add 1 in 5 rows"},{"from":"h","to":"w","label":"Estimate = min of 5","dashed":true},{"from":"w","to":"h","label":"Update top-K heap"}]}
```

## Diagram

```json
{"kind":"graph","caption":"Aligned minute buckets with the same sketch dimensions and hash functions can be added cell by cell for the selected hour. This gives a count sketch, not an item list or a complete top-K ranking. Candidate coverage is a separate requirement. Remove the oldest whole bucket as the aligned window advances.","groups":[{"id":"b","label":"Minute buckets"}],"nodes":[{"id":"m1","label":"Minute 1","x":15,"y":20,"shape":"database","group":"b"},{"id":"m2","label":"Minutes 2 to 59","x":15,"y":50,"shape":"database","group":"b"},{"id":"m3","label":"Minute 60","x":15,"y":80,"shape":"database","group":"b"},{"id":"a","label":"Add cell by cell","x":55,"y":50},{"id":"r","label":"Hour count sketch","x":88,"y":50,"shape":"cache"}],"edges":[{"from":"m1","to":"a","step":1},{"from":"m2","to":"a","step":1},{"from":"m3","to":"a","step":1},{"from":"a","to":"r","step":2}]}
```

## Diagram

```json
{"kind":"sequence","caption":"Two alternative late-event paths, not successive updates: after window cleanup, use the chosen drop/repair path; before cleanup, an accepted late event may update the retained window and emit a replacement result. An event timestamp below the watermark alone does not prove its window was removed.","actors":[{"id":"e","label":"Late click"},{"id":"w","label":"Worker"},{"id":"b","label":"Minute 10:05"}],"messages":[{"from":"w","to":"b","label":"Cleanup passed"},{"from":"e","to":"w","label":"Click from 10:05"},{"from":"w","to":"e","label":"Late-data path","dashed":true},{"from":"w","to":"b","label":"Before cleanup: update"}]}
```
