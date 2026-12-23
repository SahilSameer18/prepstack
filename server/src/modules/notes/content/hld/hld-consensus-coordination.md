---
id: hld-consensus-coordination
title: Consensus and Coordination
lastChecked: 2026-11-13
next: hld-messaging-streaming
roadmapSteps: devops-cloud:monitoring-reliability, backend:deployment-cloud
---
<!-- Published 13 Nov 2026 WITHOUT an outside reader (none has agreed yet; see docs/content/SOURCES.md). lastChecked is the date the author checked this section against its sources, and AI reviewers read it (two for accuracy, one for plain words); no second person did. Written from docs/content/source-notes/hld-drafts.md and hld-phase1.md. Historical numbers: docs/content/checks/hld-check.py. Phase 3.5 technical revision: docs/content/source-notes/hld-phase35.md; current examples: docs/content/checks/hld-foundations-check.py. Independent human review and publication remain pending. Claims: docs/content/SOURCES.md. -->

## Overview

Consensus lets replicas agree on decisions despite specified failures. It is used inside replicated logs, leader election and coordination services. For learners with 0–4 years of experience, the useful goal is to understand majority availability, safe leadership and why an expired lock can still leave a dangerous writer. You do not need to build a production consensus protocol to answer these questions well. This section introduces Raft, the role of stable leaders in Paxos and a concrete fencing example, while separating safety from the ability to keep making progress.

## Topic: The problem and split brain

**Definition:** Consensus agrees on one chosen value for a decision or one ordered log position. Future decisions can choose different values. Split brain describes competing actors acting as owners; the required safety property must specify terms, ownership and accepted writes.

**Why:** A timeout cannot distinguish a crashed peer from a delayed peer. A stale server may still believe it is a leader even when it can no longer safely commit work.

**Example:** A leader is isolated while the majority elects a new leader in a later term. The old server’s belief alone must not authorize conflicting committed writes.

Follow-up — Safety or liveness? “No two different values chosen for the same position” is safety; “eventually choose a value” is liveness.

Worked case — a lease expires while a worker is paused. Assumptions: one resource stores its highest accepted token atomically with each update. Accept (33, “old”), then (34, “new”), then receive delayed (33, “stale”). The final write is rejected; the resource stays “new”. Repeating token 34 with a different value is not rejected by the less-than token check alone, so operation identity/order is a separate requirement. Check the same trace with fencing removed: stale content overwrites the new content, showing exactly what the guard protects. In a five-voter fixed-membership cluster, losing two voters still leaves the required three; losing three does not. Follow-up: this arithmetic and token trace are finite models, not a Raft implementation, election proof or distributed power-loss test.

**Failure:** FLP concerns deterministic consensus in a fully asynchronous model with a possible crash: termination cannot be guaranteed in every permitted execution. It does not say real systems never make progress or that every randomized model has the same result.

## Topic: Majority quorums and the 2f + 1 rule

**Definition:** A majority is floor(N/2)+1. Any two majorities of the same membership intersect. A crash-tolerant majority design needs at least 2f+1 voters to keep a majority after f voters are unavailable.

**Why:** Intersection is necessary for the usual majority protocols, but persisted voting and log rules make the shared voter useful. Intersection alone cannot stop a server from voting inconsistently.

**Example:** Five voters need three and can tolerate two unavailable voters. Six need four and still tolerate only two. An even-sized group can add cost without increasing that crash tolerance.

Follow-up — Why not just count replicas? A non-voting copy does not help an election; a stale voter must follow the protocol’s election and log restrictions.

**Failure:** A majority must be able to communicate and satisfy storage/protocol requirements. Correlated zone failures and membership changes require a separately safe configuration.

## Topic: Raft in plain words

**Definition:** Raft replicates a log through terms with a leader, followers and election candidates. Logs may temporarily differ; the safety rules preserve committed entries and the applied command order. Elections and log updates persist required term, vote and log state.

**Why:** A candidate needs a majority and must pass the log freshness rule. This prevents an elected leader from discarding already committed history.

**Example:** For an entry from its current term, a leader can advance commit after that entry is durably replicated on a majority under Raft’s log rules. Committing that entry also commits the preceding log prefix. An older-term entry is not committed merely by counting copies; a current-term entry can commit it indirectly.

Follow-up — What if an old entry is on a majority? Ask its term and the current leader’s commitment state; Raft §5.4.2 explicitly warns against counting replicas alone for older-term entries.

**Failure:** At most one elected leader per term is different from no two servers ever believing themselves leaders across terms. Linearizable reads need the protocol’s additional read-safety conditions too.

## Topic: Paxos and Multi-Paxos

**Definition:** Paxos chooses a value using proposal numbers and intersecting acceptor quorums. Multi-Paxos applies the idea to a sequence of decisions; a stable leader can reuse established leadership rather than repeat its initial preparation for every position.

**Why:** A new proposer must discover and respect values already accepted under the protocol. Several competing proposers can delay progress.

**Example:** After leadership is safely established, a leader proposes the next value to a quorum. A replacement leader first learns the required prior accepted state before safely filling positions.

Follow-up — Should your application implement Paxos for a lock? Normally use a mature coordination/database mechanism and understand its contract instead.

**Failure:** “The new leader just starts writing” omits the safety step. Product implementations have recovery, storage and membership rules beyond this sketch.

## Topic: Distributed locks, leases and fencing tokens

**Definition:** A lease is a time-limited ownership grant. A fencing token is a monotonically increasing ownership number carried to the protected resource. That resource rejects a request whose token is older than the highest accepted ownership token.

**Why:** A paused client can resume after its lease expired. Checking the lease before sending a write cannot stop a pause or delayed packet after the check.

**Example:** Client A receives token 33 and pauses. B receives 34 and writes successfully. A’s delayed write with 33 is rejected by storage that has already accepted 34.

Follow-up — What if the external API cannot check a token? The lease alone cannot provide this correctness guarantee; change the workflow or use another enforced conditional operation.

**Failure:** The storage boundary must enforce fencing atomically with the write. A token does not by itself deduplicate retries or order several writes using that same token.

## Topic: Coordination services

**Definition:** A coordination service provides small shared metadata, leases/locks or leader-election primitives using an established consistency protocol. The service’s exact session, watch and transaction guarantees depend on the product.

**Why:** Applications can use a well-tested primitive rather than reimplementing consensus. They still must handle lost sessions, retries and stale actors.

**Example:** A worker that loses its coordination session stops claiming new tasks. Resource-side ownership checks prevent a delayed old worker from making conflicting changes after takeover.

Follow-up — What should you monitor? Leader existence and changes, quorum reachability, request latency and replica lag, together with the user-visible effect.

Practice ladder — Calculate a majority and explain term-specific leadership. Trace tokens 33/34. For a 2–4 YOE follow-up, distinguish fencing, same-token ordering and operation deduplication.

**Failure:** Do not store high-volume business data in a service designed for small coordination state. Watch notifications are not a substitute for reading and validating authoritative state.

## Questions

### Safety or liveness?

“No two different values chosen for the same position” is safety; “eventually choose a value” is liveness.

### Why not just count replicas?

A non-voting copy does not help an election; a stale voter must follow the protocol’s election and log restrictions.

### What if an old entry is on a majority?

Ask its term and the current leader’s commitment state; Raft §5.4.2 explicitly warns against counting replicas alone for older-term entries.

### Should your application implement Paxos for a lock?

Normally use a mature coordination/database mechanism and understand its contract instead.

## Mistakes

- Naming a component without explaining the request path, data rule and trade-off it supports.
- Treating an example, product setting or simplified model as a universal correctness or performance guarantee.
- Ignoring retries, stale state or the recovery boundary when a dependency or release fails.

## Quiz

### How many of 5 servers can be down while a majority still works?

- [ ] 1
- [x] 2
- [ ] 3
- [ ] 4

Explanation: A majority of 5 is 3, so 2 can be down.

### Why does Raft pick election timeouts at random?

- [ ] So the leader is always the same server
- [x] So usually only one server times out first, which avoids split votes
- [ ] So followers never vote
- [ ] So messages cannot be lost

Explanation: Randomness spreads out the timeouts.

### Under Raft’s log rules, when can a leader directly commit an entry from its current term?

- [ ] When the leader writes it to its own log
- [ ] When every server has stored it
- [x] When the leader has stored it on a majority of servers
- [ ] When the client asks again

Explanation: A current-term entry can advance commit after durable majority replication under the protocol. Older-term entries are not directly committed by counting replicas alone.

### Client 1 holds token 33 and pauses. Client 2 gets token 34 and writes. What happens to Client 1's later write with 33?

- [ ] It is accepted and overwrites
- [x] Storage rejects it because it has already seen 34
- [ ] Client 2's write is undone
- [ ] The lock service accepts it

Explanation: Storage refuses any token lower than the highest seen.

### What does the SRE book advise for leader election and locking in a new design?

- [ ] Every team writes its own gossip protocol with a long timer
- [ ] Heartbeats and timeouts tuned by each team
- [x] A formally proven, well-tested consensus system, for example through ZooKeeper, Consul or etcd
- [ ] A single leader server with a standby that takes over on silence

Explanation: Home-made schemes cause reliability problems in practice.

## Diagram

```json
{
  "kind": "sequence",
  "caption": "Raft current-term write in a fixed three-voter cluster, assuming the protocol’s persisted log/term rules. The leader and follower A durably store the current-term entry, allowing majority commitment; follower B may catch up later. Majority copies alone do not directly commit an older-term entry.",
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
      "id": "a",
      "label": "Follower A"
    },
    {
      "id": "b",
      "label": "Follower B"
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
      "to": "a",
      "label": "AppendEntries x = 5"
    },
    {
      "from": "l",
      "to": "b",
      "label": "AppendEntries x = 5"
    },
    {
      "from": "a",
      "to": "l",
      "label": "Stored",
      "dashed": true
    },
    {
      "from": "l",
      "to": "c",
      "label": "Done (majority)",
      "dashed": true
    }
  ]
}
```

## Diagram

```json
{
  "kind": "sequence",
  "caption": "Raft election in a cluster of five servers, A to E. The old leader E is down and D is not shown. Follower A times out first, raises its term to 2 and asks B and C for votes (1, 2). B and C each vote for A (3, 4). With its own vote, A has 3 of 5, a majority. It becomes leader and sends heartbeats (5, 6) so nobody else starts an election. This assumes persisted single voting per term and Raft’s candidate-log eligibility rule; a stale server in another term may still believe it is leader.",
  "actors": [
    {
      "id": "a",
      "label": "Server A"
    },
    {
      "id": "b",
      "label": "Server B"
    },
    {
      "id": "c",
      "label": "Server C"
    }
  ],
  "messages": [
    {
      "from": "a",
      "to": "b",
      "label": "RequestVote, term 2"
    },
    {
      "from": "a",
      "to": "c",
      "label": "RequestVote, term 2"
    },
    {
      "from": "b",
      "to": "a",
      "label": "Vote granted",
      "dashed": true
    },
    {
      "from": "c",
      "to": "a",
      "label": "Vote granted",
      "dashed": true
    },
    {
      "from": "a",
      "to": "b",
      "label": "Heartbeat, term 2"
    },
    {
      "from": "a",
      "to": "c",
      "label": "Heartbeat, term 2"
    }
  ]
}
```

## Diagram

```json
{
  "kind": "sequence",
  "caption": "Fencing tokens (Kleppmann's example): client 1 gets token 33 (1, 2) and then pauses past its lease. Client 2 gets token 34 (3, 4) and writes (5); storage accepts it (6). Client 1 wakes and writes with 33 (7); storage has seen 34 and rejects it (8).",
  "actors": [
    {
      "id": "c1",
      "label": "Client 1"
    },
    {
      "id": "c2",
      "label": "Client 2"
    },
    {
      "id": "k",
      "label": "Lock service"
    },
    {
      "id": "s",
      "label": "Storage"
    }
  ],
  "messages": [
    {
      "from": "c1",
      "to": "k",
      "label": "Get lock"
    },
    {
      "from": "k",
      "to": "c1",
      "label": "Token 33",
      "dashed": true
    },
    {
      "from": "c2",
      "to": "k",
      "label": "Get lock"
    },
    {
      "from": "k",
      "to": "c2",
      "label": "Token 34",
      "dashed": true
    },
    {
      "from": "c2",
      "to": "s",
      "label": "Write, token 34"
    },
    {
      "from": "s",
      "to": "c2",
      "label": "Accepted",
      "dashed": true
    },
    {
      "from": "c1",
      "to": "s",
      "label": "Write, token 33"
    },
    {
      "from": "s",
      "to": "c1",
      "label": "Rejected: seen 34",
      "dashed": true
    }
  ]
}
```
