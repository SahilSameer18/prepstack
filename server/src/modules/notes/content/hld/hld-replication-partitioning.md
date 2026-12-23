---
id: hld-replication-partitioning
title: Replication, Sharding and Consistent Hashing
lastChecked: 2026-11-13
next: hld-consistency-cap
roadmapSteps: backend:database-design, devops-cloud:cloud-aws-basics
---

<!-- Published 13 Nov 2026 WITHOUT an outside reader (none has agreed yet; see docs/content/SOURCES.md). lastChecked is the date the author checked this section against its sources, and AI reviewers read it (two for accuracy, one for plain words); no second person did. Written from docs/content/source-notes/hld-drafts.md and hld-phase1.md. Historical numbers: docs/content/checks/hld-check.py. Phase 3.5 technical revision: docs/content/source-notes/hld-phase35.md; current examples: docs/content/checks/hld-foundations-check.py. Independent human review and publication remain pending. Claims: docs/content/SOURCES.md. -->

## Overview

Replication keeps copies of data; partitioning divides data into pieces. They solve different problems and are often used together. Copies can help survive failures and serve reads, while partitions spread storage and work. Neither automatically guarantees fresh reads, safe ownership changes or recovery from accidental deletion. This section explains leader-based and leaderless designs, acknowledgement choices, hot partitions and consistent hashing. For 0–4 YOE, practise tracing one accepted write through a failure and explaining what the client can safely assume afterward.

## Topic: Why replicate, and leader-follower replication

**Definition:** Replication maintains copies of the same logical data. In leader–follower replication, a leader orders writes for its partition and followers copy them. Followers may lag unless the chosen protocol prevents the relevant stale read.

**Why:** Copies can support failover and reads, but their placement and acknowledgement policy determine which failures the system can tolerate.

**Example:** A client writes v2 to a leader while a follower still has v1. Reading that follower immediately can return v1. Use an appropriate freshness mechanism when a caller must see its own write.

Follow-up — Will adding read replicas help a write bottleneck? Not directly; the leader and replication work may still limit writes.

Worked case — move a shard without accepting stale-owner writes. Assumptions: ownership version 7 belongs to A; a coordinator has prepared B’s base copy and captured changes. Writes still go through A while B catches up. At a chosen handover point, finish accepted A writes, apply the remaining changes, then atomically install version 8 with owner B in the authoritative routing/acceptance boundary. Storage rejects A’s later request carrying version 7. Check: every acknowledged pre-handover write is copied, and only the current owner can accept post-handover work. A client with old routing must refresh or be forwarded safely. This is a specified handover trace, not a ready-made resharding implementation. Follow-up: fail before the ownership change versus after it; recovery must consult the authoritative version rather than letting both copies accept writes.

**Failure:** Replication is not a backup: an accidental deletion can be copied promptly to every replica. Failover also needs a safe leader-selection and routing policy.

## Topic: Synchronous or asynchronous, and the acknowledged write that is lost

**Definition:** An asynchronous acknowledgement can occur before followers have the write. A synchronous policy waits for a defined set; it is important to say which set and which persistence boundary it acknowledges.

**Why:** Waiting for more copies trades latency and write availability for a different failure risk. “Replicated” is not enough to describe accepted-write durability.

**Example:** Kafka 4.1 acks=1 answers after the partition leader’s local log append, without waiting for followers. acks=all waits for the current in-sync replicas, and min.insync.replicas can reject writes when that set is too small. The in-sync set includes the leader.

Follow-up — What if the leader dies before followers copy an acks=1 write? The acknowledged record may be missing after failover; the client contract must allow or avoid that exposure.

**Failure:** acks=all does not mean every configured replica, nor does it alone promise a physical disk flush on each copy. Raft commitment also has its own current-term protocol rules.

## Topic: Leaderless replication and quorums

**Definition:** A leaderless design can send reads/writes to several replicas. With a fixed replica set of size N, a write quorum W and read quorum R overlap when R + W > N. That is a set-intersection fact, not a complete consistency proof.

**Why:** Version handling, concurrent operations, partial writes and membership changes determine what the overlap actually guarantees.

**Example:** Assume fixed replicas A, B, C, one completed write v2 on A and B and no concurrent writes. A read of B and C encounters v2 on B. Returning the newest valid version still requires a comparison/protocol rule.

Follow-up — Does quorum overlap give linearizability? No. Explain the read/write protocol and concurrent/incomplete operations before making that claim.

**Failure:** A sloppy quorum can acknowledge on temporary stand-ins outside the usual set, breaking this fixed-set argument. A leaderless system can still reject writes when too few suitable replicas are reachable.

## Topic: Sharding by range or by hash, and the hot partition

**Definition:** Sharding assigns different keys to different partitions. Range sharding uses ordered key intervals; hash sharding uses a hash-derived assignment. A hot partition receives disproportionately much work.

**Why:** Ranges support ordered scans but can concentrate sequential writes. Hashing spreads keys, but equally many keys do not mean equally many requests.

**Example:** A timestamp-leading range key can direct all new records to the newest range. A tenant hash can spread tenants, yet one huge tenant can still dominate its shard.

Follow-up — How would you move a range? Copy a consistent base, capture changes, catch up, change ownership with an enforced routing version, then retire the old copy safely.

**Failure:** Adding shards does not automatically split one hot key. Cross-shard operations, routing, rebalancing and backups become harder.

## Topic: Why hash mod N fails, and consistent hashing

**Definition:** Modulo hashing changes many assignments when the destination count changes. Consistent hashing uses a ring and the next clockwise owner; multiple virtual positions per server reduce ownership imbalance.

**Why:** It reduces expected movement under balanced assumptions while allowing servers to join or leave. It does not make migration atomic.

**Example:** The original synthetic run from 4 to 5 modulo destinations moves about 80% of keys. An ideally balanced new destination needs 20%; an actual ring varies with positions and key distribution. In the old example, 1, 10 and 100 virtual positions gave peak/average ownership of 2.00, 1.64 and 1.14.

Follow-up — Can an old router still write during handover? Only if the storage policy permits it; fence or forward stale ownership rather than letting two owners diverge.

Practice ladder — Explain copies versus shards and an acknowledged-write loss. Trace ownership version 7→8. For a 2–4 YOE follow-up, fail the handover before and after the authoritative change.

**Failure:** Virtual positions balance ownership, not the popularity of individual keys. Migration needs a separately enforced writer/owner boundary.

## Questions

### Will adding read replicas help a write bottleneck?

Not directly; the leader and replication work may still limit writes.

### What if the leader dies before followers copy an acks=1 write?

The acknowledged record may be missing after failover; the client contract must allow or avoid that exposure.

### Does quorum overlap give linearizability?

No. Explain the read/write protocol and concurrent/incomplete operations before making that claim.

### How would you move a range?

Copy a consistent base, capture changes, catch up, change ownership with an enforced routing version, then retire the old copy safely.

## Mistakes

- Naming a component without explaining the request path, data rule and trade-off it supports.
- Treating an example, product setting or simplified model as a universal correctness or performance guarantee.
- Ignoring retries, stale state or the recovery boundary when a dependency or release fails.

## Quiz

### Going from 4 to 5 servers with hash mod N, about how many keys move in the example run?

- [ ] 20.0 percent
- [ ] 50.0 percent
- [x] 80.0 percent
- [ ] 99.0 percent

Explanation: The ideal minimum is 1/5 = 20.0 percent. 99.0 percent is for 100 to 101 servers.

### In Kafka, what does `acks=1` mean?

- [ ] The producer waits for all in-sync replicas
- [x] The leader answers after writing to its own log only
- [ ] The message is never written to disk
- [ ] Followers must write before the leader

Explanation: The leader answers after its own write, so a leader crash before copying can lose the message.

### With one position per server, the busiest node had how much of the average load in the ring example?

- [ ] 1.14 times
- [ ] 1.64 times
- [x] 2.00 times
- [ ] 0.07 times

Explanation: 2.00 times with 1 position, 1.64 with 10 and 1.14 with 100 positions.

### In Dynamo, a key is stored on which nodes?

- [ ] Every node in the cluster
- [ ] The node with the closest hash value in either direction
- [x] The first N distinct nodes found walking clockwise on the ring
- [ ] Only a single leader chosen in advance

Explanation: The coordinator and its N-1 clockwise successors hold the key.

### Which statement about range sharding is right (Bigtable)?

- [ ] Rows are placed by a hash of the key
- [x] Rows are sorted by key and a tablet is a row range
- [ ] It cannot be split while running
- [ ] It needs a quorum for every read

Explanation: A short range of rows is on few machines.

## Diagram

```json
{
  "kind": "graph",
  "caption": "A hash ring of servers A to D with a new server E (clockwise from top: A, B, C, E, D), one position per server. Key k is hashed to a spot on the ring and belongs to the first server clockwise from it, here B (1). When E joins between C and D, only D hands over keys, the ones between C and E, and the other servers keep theirs.",
  "nodes": [
    {
      "id": "a",
      "label": "A",
      "x": 50,
      "y": 8
    },
    {
      "id": "b",
      "label": "B",
      "x": 90,
      "y": 50
    },
    {
      "id": "c",
      "label": "C",
      "x": 50,
      "y": 92
    },
    {
      "id": "e",
      "label": "E (new)",
      "x": 22,
      "y": 78
    },
    {
      "id": "d",
      "label": "D",
      "x": 8,
      "y": 40
    },
    {
      "id": "k",
      "label": "Key k",
      "x": 78,
      "y": 22,
      "shape": "client"
    }
  ],
  "edges": [
    {
      "from": "a",
      "to": "b"
    },
    {
      "from": "b",
      "to": "c"
    },
    {
      "from": "c",
      "to": "e"
    },
    {
      "from": "e",
      "to": "d"
    },
    {
      "from": "d",
      "to": "a"
    },
    {
      "from": "k",
      "to": "b",
      "step": 1,
      "label": "first node clockwise"
    }
  ]
}
```

## Diagram

```json
{
  "kind": "sequence",
  "caption": "Asynchronous replication loses an acknowledged write (Kafka with acks=1, a made-up value x = 5). The client is told the write worked (2) after only the leader saved it. The leader crashes before copying. The controller sees that the leader's heartbeats (regular signs of life) have stopped and makes the follower the new leader (3). A later read finds x missing (4, 5).",
  "actors": [
    {
      "id": "c",
      "label": "Client"
    },
    {
      "id": "l",
      "label": "Leader"
    },
    {
      "id": "f",
      "label": "Follower"
    },
    {
      "id": "k",
      "label": "Controller"
    }
  ],
  "messages": [
    {
      "from": "c",
      "to": "l",
      "label": "Write x = 5"
    },
    {
      "from": "l",
      "to": "c",
      "label": "OK (leader only)",
      "dashed": true
    },
    {
      "from": "k",
      "to": "f",
      "label": "Leader gone: lead"
    },
    {
      "from": "c",
      "to": "f",
      "label": "Read x"
    },
    {
      "from": "f",
      "to": "c",
      "label": "x missing (lost)",
      "dashed": true
    }
  ]
}
```
