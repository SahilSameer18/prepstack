---
id: hld-case-key-value-store
title: "Case Study: Distributed Key-Value Store"
lastChecked: 2026-11-13
next: hld-case-chat
roadmapSteps: backend:database-design, devops-cloud:cloud-aws-basics
---
<!-- Published 13 Nov 2026 WITHOUT an outside reader (none has agreed yet; see docs/content/SOURCES.md). lastChecked is the date the author checked this section against its sources, and AI reviewers read it (two for accuracy, one for plain words); no second person did. Written from docs/content/source-notes/hld-cases.md and hld-phase1.md. Numbers computed by docs/content/checks/hld-case-check.py. Phase 3.6 technical revision for 0–4 YOE: docs/content/source-notes/hld-phase36.md; independent review/publication pending. Claims: docs/content/SOURCES.md. -->

## Overview

A distributed key-value store places and copies records across machines. This case follows the historical Dynamo-style choice of available writes with explicit stale/conflicting-version handling. Acknowledgement thresholds, membership, deletions and repair matter more than the product names in a diagram. We trace a stale replica returning after a deletion and distinguish quorum overlap from a complete consistency guarantee. For learners with 0–4 years of experience, explain the normal path first, then use the worked case to defend failure and recovery choices. The workloads are teaching assumptions, not company benchmarks.

## Topic: Requirements and scope

**Definition:** We build small-key get/put operations over replicated partitions. The chosen goal favours write availability during some failures, while explicitly allowing conflict/stale-read handling. It cannot promise writes when no suitable replica is reachable or resources are exhausted. Transactions, range scans, secondary indexes and multiple data centres are outside the case.

**Why:** Each item left out would add machinery. Ask first: "which is worse, a refused write or an old read?"

**Example:** (1) Small values. (2) Writes succeed while a copy is down. (3) Three copies per key. (4) Add machines live. (5) Tunable strictness.

**Failure:** Define required acknowledgements, reachable replicas, durability and error outcomes. “Always writable” is a design aim in the historical Dynamo paper, not permission to acknowledge data that was stored nowhere.

## Topic: Numbers

**Definition:** Machine count and load. Assumptions: 10 TB of data, 3 copies of everything, 2 TB per machine kept under 60% full, 100,000 reads and 20,000 writes a second.

**Why:** They decide how many machines share the work.

**Example:** Assume 10 TB of logical data and three copies: 30 TB. Each 2 TB node is allowed at most 60% occupancy, or 1.2 TB: ceil(30/1.2)=25 is only a raw minimum. Exactly 25 reaches 60%, not strictly below it. Writes target three copies: 20,000 × 3 = 60,000 replica writes/s; reads at R=2: 100,000 × 2 = 200,000 replica reads/s. Their sum is 260,000 operations/s, averaging 10,400 across 25 nodes before skew, repair, coordination and protocol overhead.

**Failure:** Extra failure/repair headroom may need more than 25 nodes. A 10× load change does not imply perfectly linear scaling; hot keys and background repair can dominate.

## Topic: API and data

**Definition:** `get(key)` returns one value or several conflicting values plus a context (a small label that records which version was read). `put(key, context, value)` stores a value. A record: key, value (bytes), version label (a vector clock, below). Dynamo (section 4.1) had this two-call interface.

**Why:** Only lookups by key are needed, so a hashed key can be placed on any machine without a central directory.

**Example:** `get("cart:42")` returns `["milk"]` with context c1; `put("cart:42", c1, ["milk", "eggs"])` writes the next version.

**Failure:** The store cannot answer "all carts that contain milk". A second system (see System Design: Choosing a Database) must do that.

## Topic: The first design

**Definition:** Every node is equal. N is the number of copies of each key (here 3); the key's preference list is the N nodes that hold them. W is how many copies must confirm a write before it counts as done; R is how many must answer a read. Such a required group is a quorum. A client sends a request to any node. That node, or if it is not in the key's list the first node of the list, acts as coordinator (the node that runs the request). See diagram 1.

**Why:** Any eligible coordinator can route a request, reducing reliance on one front door. A leaderless design still has quorum, membership, resource and coordinator-failure limits.

**Example:** Write: (1) client sends `put`; (2) coordinator hashes the key onto the ring (next topic); (3) sends to the 3 nodes of the preference list; (4) replies when W have confirmed. Read: the same, with R replies. See diagrams 2 and 3.

**Failure:** Tail latency depends on the responses required for R/W and the handling of slow/failed replicas. If requests are sent to more candidates and only the first sufficient replies are used, it is not necessarily the slowest configured replica that decides latency.

## Topic: Spreading and copying the data

**Definition:** A hash turns a key into a number. Place all numbers round a circle, the ring. Each machine sits at many points on it, called virtual nodes. A key is stored on the first node you meet going clockwise from its number. Copies go to the next different machines clockwise: the preference list. See System Design: Replication, Sharding and Consistent Hashing.

**Why:** Virtual positions reduce ownership imbalance under the original synthetic assumptions; they do not balance one hot key. For a fixed replica set, R+W>N gives set intersection. It does not by itself prove linearizability, choose a newest value or cover sloppy stand-ins. With N=3,R=W=2, one unavailable normal replica still leaves a read/write quorum. The independent 99%-up calculation is illustrative and excludes correlated outages, networks and capacity.

**Example:** A write to a key whose list is A, D, C: the coordinator sends to all three and replies after 2 confirm. Read: asks all three, waits for 2.

**Failure:** Moving data needs a versioned ownership plan, base copy/catch-up and safe acceptance rules for old routers. Merely making old and new nodes serve reads does not prevent missed writes. Dynamo 2007 and modern products have distinct contracts.

## Topic: Staying correct after failures

**Definition:** Hinted handoff temporarily stores a replica’s update elsewhere. Version vectors track causal ancestry: A strictly dominates B when every counter is at least as large and at least one is larger, with missing counters treated as zero; equal vectors are equal. Neither dominating means concurrent versions. A repair tree narrows ranges whose summaries differ; it assumes matching range boundaries, encoding and comparison configuration.

**Why:** A strict quorum does not fail merely because one of three replicas is down when W=2. Hinted handoff adds another failure/recovery path; sloppy stand-ins can break normal-set intersection. Repair must run before retained deletion information is discarded, under an explicit policy.

**Example:** - Vector clocks (made-up object, servers X, Y, Z). Write 1 at X: {X:1}. Write 2 at X: {X:2}. Y saw write 2 and writes {X:2, Y:1}. Z saw write 2 and writes {X:2, Z:1}. The first has Y:1 and the second has no Y; the second has Z:1 and the first has no Z. Neither is bigger on every counter: conflict. The client merges them (for a cart, joins the items) and X writes {X:3, Y:1, Z:1}, bigger than both.
- Merkle tree (assumption: 1,048,576 keys in a range, 32-byte hashes, one key differs). 2^20 = 1,048,576, so 20 levels. At each level a node sends 2 child hashes: 2 x 20 = 40 hashes x 32 bytes = 1,280 bytes (the other node sends the same, plus the roots). Sending every key's hash would be 1,048,576 x 32 = 33.6 MB.

**Failure:** Business conflict resolution is application-specific. Joining cart contents can resurrect a removed item. Persist deletion/version information long enough for stale replicas and supported restore paths, and compare final repaired records; a matching summary is not an unconditional proof about arbitrary inputs or implementations.

## Topic: Failures and scaling

**Definition:** What fails: a node for minutes (hinted handoff), a node for good (repair on a replacement), and a whole data centre (out of scope here).

**Why:** A node down for good needs its data rebuilt from the other two copies. Dynamo used an administrator's command to add or remove a node, because short outages are common and should not move data.

**Example:** Node D is down while a client writes. The coordinator writes to A, C and the next healthy node with a hint for D (see diagram 4). The client sees success. When D returns, the hint is delivered and deleted.

Worked case — a deletion must survive repair. Assumptions: normal replicas A,B,C, W=2,R=2. v1 exists everywhere. A deletion at version v2 reaches A,B; C is offline with v1. Returning C to service must not resurrect v1: compare versions, retain the deletion marker and repair under the stated retention policy. If the marker is removed while a supported stale C can still return, the system has lost the information suppressing v1. Check equal vectors separately from strict dominance; {X:2,Y:1} and {X:2,Z:1} are concurrent. For 2–4 YOE: put an acknowledged update on temporary stand-ins outside the normal read set and show why the normal-set R+W arithmetic no longer establishes that the read encounters it. This is a bounded version/set model, not a Dynamo cluster or consistency proof.

Practice ladder — Explain placement and the acknowledgement boundary. Trace one unavailable replica, then compare stale deletion repair and a sloppy stand-in read.

**Failure:** At 10x traffic, add nodes; each takes keys from its neighbours. During the move, both old and new owners must serve reads (our reasoning). Repair traffic and hot keys become the next limits.

## Questions

### What does N=3,R=2,W=2 establish?

Fixed read/write sets overlap and one unavailable normal replica can be tolerated for these thresholds. The full concurrent read/write protocol still decides consistency.

### Can handoff replace repair forever?

No. Bound temporary hints, handle prolonged failure and repair versions/deletions before cleanup can resurrect data.

### What do equal versus concurrent version vectors mean?

Equal vectors describe the same causal counters. Concurrent vectors each contain an update not included by the other; a business merge rule is still needed.

## Mistakes

- "R + W > N gives strong consistency." It gives overlap only.
- "Last write wins is safe." Clocks differ, so the real later write can lose.
- "More copies always means more availability." W = 3 reduces write availability.

## Quiz

### Ignoring all overhead/headroom, assume 10 TB, three copies and at most 60% of each 2 TB node. What is the raw minimum node count?

- [ ] 15
- [x] 25
- [ ] 30
- [ ] 50

Explanation: 30 TB / 1.2 TB = 25.

### What does a hinted handoff do?

- [ ] Deletes old data
- [x] Stores a write for a down node on another and hands it back later
- [ ] Locks the key
- [ ] Merges conflicts

Explanation: Dynamo section 4.6.

### Two copies of one key carry the version labels {X:2, Y:1} and {X:2, Z:1}. How do the two versions relate?

- [ ] First is newer
- [ ] Second is newer
- [x] Conflict
- [ ] Equal

Explanation: Each has a counter the other lacks, so neither is bigger on every counter.

### Assume three independently reachable nodes, each with probability 0.99, and fixed membership. Which write threshold has the lowest success probability?

- [ ] W = 1
- [ ] W = 2
- [x] W = 3
- [ ] All the same

Explanation: W = 3 needs all 3 nodes: 97.0299%.

### A key range of 1,048,576 keys is compared with a Merkle tree of 20 levels, and one node sends 2 hashes per level. How many hashes does it send?

- [ ] 1,048,576
- [x] 40
- [ ] 20,000
- [ ] 1

Explanation: 2 x 20 = 40 hashes, 1,280 bytes.

## Diagram

```json
{"kind":"graph","caption":"The first design. A client sends a request (1) to any node; if that node is not in the key's list it forwards to the first node of the list, which acts as coordinator. The coordinator sends the request to the three nodes of the key's list (2). All nodes are equal and there is no leader.","groups":[{"id":"ring","label":"Cluster"}],"nodes":[{"id":"c","label":"Client","x":6,"y":50,"shape":"client"},{"id":"k","label":"Coordinator","x":36,"y":50,"group":"ring"},{"id":"a","label":"Node A","x":74,"y":14,"shape":"database","group":"ring"},{"id":"d","label":"Node D","x":74,"y":50,"shape":"database","group":"ring"},{"id":"e","label":"Node C","x":74,"y":86,"shape":"database","group":"ring"}],"edges":[{"from":"c","to":"k","step":1},{"from":"k","to":"a","step":2},{"from":"k","to":"d","step":2},{"from":"k","to":"e","step":2}]}
```

## Diagram

```json
{"kind":"sequence","caption":"Write with W = 2. The coordinator sends the value to the three copies; two are drawn and the third works the same. After two confirm, it tells the client the write succeeded. The third copy may confirm later.","actors":[{"id":"c","label":"Client"},{"id":"k","label":"Coordinator"},{"id":"a","label":"Copy 1"},{"id":"b","label":"Copy 2"}],"messages":[{"from":"c","to":"k","label":"put(key, value)"},{"from":"k","to":"a","label":"Write"},{"from":"k","to":"b","label":"Write"},{"from":"a","to":"k","label":"Done","dashed":true},{"from":"b","to":"k","label":"Done","dashed":true},{"from":"k","to":"c","label":"Success (W = 2)","dashed":true}]}
```

## Diagram

```json
{"kind":"sequence","caption":"Read with R = 2. The coordinator asks the copies and waits for two answers. If they hold versions that conflict, it returns both to the client with their context so the client can merge.","actors":[{"id":"c","label":"Client"},{"id":"k","label":"Coordinator"},{"id":"a","label":"Copy 1"},{"id":"b","label":"Copy 2"}],"messages":[{"from":"c","to":"k","label":"get(key)"},{"from":"k","to":"a","label":"Read"},{"from":"k","to":"b","label":"Read"},{"from":"a","to":"k","label":"Version 1","dashed":true},{"from":"b","to":"k","label":"Version 2","dashed":true},{"from":"k","to":"c","label":"Both, if conflict","dashed":true}]}
```

## Diagram

```json
{"kind":"graph","caption":"Hinted handoff. Node D is down. The coordinator writes to A and C (1, 2) and to the next healthy node E with a hint that the copy belongs to D (3). When D returns, E hands the data back (4, dashed).","nodes":[{"id":"k","label":"Coordinator","x":10,"y":50},{"id":"a","label":"Node A","x":50,"y":12,"shape":"database"},{"id":"c","label":"Node C","x":50,"y":50,"shape":"database"},{"id":"e","label":"Node E + hint","x":50,"y":88,"shape":"database"},{"id":"d","label":"Node D (was down)","x":90,"y":88,"shape":"external"}],"edges":[{"from":"k","to":"a","step":1},{"from":"k","to":"c","step":2},{"from":"k","to":"e","step":3},{"from":"e","to":"d","step":4,"dashed":true}]}
```

## Diagram

```json
{"kind":"flow","caption":"Merkle-tree repair. Two nodes compare the top hash of a key range. If it differs, they compare the next level, and repeat for 20 levels until they reach the one key that differs. Only that key is copied.","steps":[{"label":"Compare top hash"},{"label":"Differs: compare children"},{"label":"Walk down 20 levels"},{"label":"Copy the one key"}]}
```
