---
id: hld-consistency-cap
title: Consistency Models, CAP and PACELC
lastChecked: 2026-11-13
next: hld-consensus-coordination
roadmapSteps: backend:database-design, devops-cloud:monitoring-reliability
---

<!-- Published 13 Nov 2026 WITHOUT an outside reader (none has agreed yet; see docs/content/SOURCES.md). lastChecked is the date the author checked this section against its sources, and AI reviewers read it (two for accuracy, one for plain words); no second person did. Written from docs/content/source-notes/hld-drafts.md and hld-phase1.md. Historical numbers: docs/content/checks/hld-check.py. Phase 3.5 technical revision: docs/content/source-notes/hld-phase35.md; current examples: docs/content/checks/hld-foundations-check.py. Independent human review and publication remain pending. Claims: docs/content/SOURCES.md. -->

## Overview

When data has several copies, you need to say which answers are allowed. “Consistent” is too vague: a user seeing their own update is different from every operation respecting real-time order. This section explains those promises, the CAP limit during network partitions and the latency trade-off even without a partition. It also shows why quorum arithmetic alone is not enough and how conflicting versions arise. For 0–4 YOE, use a small operation history and a concrete product rule instead of memorising database labels.

## Topic: What "consistent" means

**Definition:** A consistency model defines allowed observations. Linearizability makes operations on a specified object appear atomic and respect real-time completion. Sequential consistency preserves one legal order with each client’s program order, without the same cross-client real-time rule. Causal consistency preserves cause-before-effect. Session promises include read-your-writes and monotonic reads. Eventual convergence needs updates to propagate and conflicts to be resolved; it has no built-in deadline.

**Why:** Different promises apply to different scopes. This list is not a universal speed ranking or a complete ordering of all models.

**Example:** Ana writes a comment and receives success, then refreshes against a lagging follower and cannot see it. That violates read-your-writes for her session. It does not prove every operation in the whole database has one particular model.

Follow-up — Can a fresh like count and a safe seat reservation use different rules? Yes; choose promises per operation and explain how dependent actions interact.

Worked case — separate overlap from a consistency claim. Assume fixed replicas A, B, C, no concurrent writes and a version-comparison rule that recognises v2 as newer than v1. A completed write places v2 on A and B; a read from B,C sees both versions and chooses v2. Now acknowledge on A and temporary stand-in D while B,C still hold v1: a read of B,C misses v2. Check: all size-two subsets of A,B,C intersect each other, but A,D and B,C do not. For a separate CAP trace, complete a write on one side before starting a read on an isolated other side; explain why an old successful answer violates the required real-time order. Follow-up: add a concurrent write or a write that times out after reaching one replica. Quorum arithmetic no longer settles which value is legal; name the missing protocol rules rather than claiming linearizability.

**Failure:** ACID consistency means preserving data rules, not the same thing as CAP’s linearizable object. Say the operation, session or transaction scope.

## Topic: CAP stated exactly

**Definition:** In the CAP model, consistency is an atomic/linearizable read-write object. Availability requires every request received by a non-failing node to eventually complete with the operation’s permitted result. A partition can prevent messages crossing between groups indefinitely. A system cannot guarantee both properties in all executions of that model.

**Why:** A disconnected replica cannot discover a completed remote write merely by waiting a fixed timeout.

**Example:** A write of v1 completes on side A. Afterward a client reads on isolated side B. B must either risk returning an outdated value or withhold a successful read until it can establish a legal result.

Follow-up — Why specify that the write completed before the read began? That real-time order makes the old value illegal for a linearizable register.

**Failure:** An arbitrary error reply is not a successful read satisfying CAP availability. The theorem’s eventual response is not a bounded-latency uptime SLO.

## Topic: What CAP does not say

**Definition:** CAP is an impossibility result under a stated failure model, not a menu of three product features. Ignoring partitions does not make a distributed deployment immune to them. Availability and consistency labels must specify operations and configuration.

**Why:** A whole-product CP/AP label hides transactional boundaries, stale-read options, routing and recovery choices.

**Example:** During isolation, reject a seat reservation that cannot safely reach its owner, while continuing to show a possibly stale public catalogue with an honest freshness policy.

Follow-up — What happens when the network heals? Resolve versions, repair replicas and reconcile external effects under defined rules; healing does not undo conflicting business actions.

**Failure:** Partition frequency depends on the deployment. Do not assume it is universally rare, or treat an ordinary low-latency target as the theorem’s availability definition.

## Topic: PACELC

**Definition:** PACELC asks two questions: during a partition (P), what availability/consistency (A/C) trade-off is made; else (E), what latency/consistency (L/C) trade-off is made? It highlights normal-operation coordination costs as well as failures.

**Why:** Even a healthy wide-area network has distance and waiting costs. Stronger coordination can require additional communication.

**Example:** An assumed service favours lower-latency weaker reads normally and blocks an operation during a partition rather than weaken its chosen consistency promise further. Describe that choice explicitly; the old paper’s product labels are historical, not today’s defaults.

Follow-up — How would you compare two settings? State the same operation guarantee, geography, workload and failure case before comparing latency.

**Failure:** PC/EL is shorthand, not proof of linearizability or a benchmark. A single system can offer several operation modes.

## Topic: Quorums, R + W > N, and why it is not "strong"

**Definition:** For a fixed set of N replicas, every size-R read set intersects every size-W write set when R + W > N. The arithmetic does not decide how reads choose versions or how concurrent and incomplete writes behave.

**Why:** Overlap is useful only with the protocol assumptions that turn it into a meaningful observation.

**Example:** With replicas A, B, C and W=2, R=2, every pair intersects. With W=1, R=1, writing A and reading B can be disjoint. With a temporary stand-in D, acknowledging A,D and reading B,C can be disjoint even though 2 + 2 > 3 for the original configured size.

Follow-up — Does W=N solve all consistency problems? It intersects every non-empty fixed read set but still does not define the complete concurrent read/write protocol.

**Failure:** A strict quorum is not automatically linearizable. Sloppy membership, concurrent versions and a partially successful write require more reasoning than the sum.

## Topic: Conflicts: last write wins or vector clocks

**Definition:** Conflicting versions can be concurrent in the causal sense: neither includes the other’s update. Last-write-wins chooses an ordering value such as a timestamp; it can discard changes. A vector clock tracks per-writer counters so versions can be compared by causal ancestry.

**Why:** Clock synchronization reduces skew but does not prove causal order. Detecting a conflict is different from knowing a correct business merge.

**Example:** Assume A writes blue at real time 100 with timestamp 105; B writes green at real time 103 with timestamp 103. Timestamp-based LWW keeps blue. For vectors, {X:2,Y:1} and {X:2,Z:1} are concurrent: each has a counter the other lacks, treating missing counters as zero. {X:3,Y:1,Z:1} dominates both.

Follow-up — Who decides how to merge? The application’s rules: a set union is not a safe generic merge for payments, inventory or removals.

**Failure:** Strict domination needs at least one larger counter; identical vectors are equal, not a new causal update. Merging cart sets can resurrect removed items unless deletion has a defined representation.

## Topic: What the product shows the user

**Definition:** Choose consistency around a user-visible invariant, a rule that must remain true. A product can need different guarantees for a counter, a saved profile and a reservation.

**Why:** The user experiences missing updates or duplicate bookings, not a database acronym. Correct storage guarantees still need correct application code.

**Example:** A public like count may lag. The author may need read-your-writes after editing a profile. Reserving the last seat needs an atomic claim/constraint or another correctly enforced single-winner mechanism.

Follow-up — If a reservation reply is lost, should the user retry? Retry the same operation identity and return its recorded outcome; a new request identity can describe a second operation.

Practice ladder — Explain a missing own update, then enumerate quorum sets. For a 2–4 YOE follow-up, introduce a stand-in or incomplete write and identify the lost assumptions.

**Failure:** A fresh read followed by an unprotected write can still race. Read freshness alone does not enforce a multi-step business invariant.

## Questions

### Can a fresh like count and a safe seat reservation use different rules?

Yes; choose promises per operation and explain how dependent actions interact.

### Why specify that the write completed before the read began?

That real-time order makes the old value illegal for a linearizable register.

### What happens when the network heals?

Resolve versions, repair replicas and reconcile external effects under defined rules; healing does not undo conflicting business actions.

### How would you compare two settings?

State the same operation guarantee, geography, workload and failure case before comparing latency.

## Mistakes

- Naming a component without explaining the request path, data rule and trade-off it supports.
- Treating an example, product setting or simplified model as a universal correctness or performance guarantee.
- Ignoring retries, stale state or the recovery boundary when a dependency or release fails.

## Quiz

### For fixed replicas, which (N, R, W) example has overlapping size-two read and write sets?

- [ ] (3, 1, 1)
- [x] (3, 2, 2)
- [ ] (5, 1, 5)
- [ ] (2, 1, 1)

Explanation: For (3,2,2), 2 + 2 > 3, so those fixed sets intersect. That is not by itself a linearizability proof.

### In the proof sketch of CAP, why can the cut-off server not answer correctly?

- [ ] Because its clock is wrong
- [x] Because messages from the other side are lost, so it cannot know the latest write
- [ ] Because writes are not allowed
- [ ] Because all servers crashed

Explanation: It must risk a wrong answer or not answer.

### In the clock example, which value does last write wins keep?

- [ ] green, because it was written later in real time
- [x] blue, because its stamp 105 is bigger than 103
- [ ] both
- [ ] neither

Explanation: Server A's clock is 5 ms fast, so blue gets 105 although green came later.

### In this section’s assumed PC/EL shorthand, what choice is described?

- [ ] Fully consistent and never fast
- [x] Fast but weaker normally; gives up availability in a partition
- [ ] Available in a partition, consistent normally
- [ ] No replication, so no trade-off

Explanation: The shorthand describes a stated partition/normal-operation trade-off, not a current product classification or proof of full linearizability.

### Which claim about R + W > N is right?

- [ ] It guarantees linearizability
- [ ] It guarantees nothing
- [x] Read and write sets overlap, yet that alone is not full consistency
- [ ] It removes write conflicts

Explanation: Fixed-set intersection does not define version choice or safe handling of concurrent/incomplete operations.

## Diagram

```json
{
  "kind": "sequence",
  "caption": "A read that breaks read your writes (made-up). Ana writes a name to the leader (1) and is told OK (2). Her next read goes to a follower (3) that has not yet received the copy, so it returns the old name (4). The copy arrives later (5).",
  "actors": [
    {
      "id": "c",
      "label": "Ana"
    },
    {
      "id": "l",
      "label": "Leader"
    },
    {
      "id": "f",
      "label": "Follower"
    }
  ],
  "messages": [
    {
      "from": "c",
      "to": "l",
      "label": "Write name = Ana"
    },
    {
      "from": "l",
      "to": "c",
      "label": "OK",
      "dashed": true
    },
    {
      "from": "c",
      "to": "f",
      "label": "Read name"
    },
    {
      "from": "f",
      "to": "c",
      "label": "Old name, copy missing",
      "dashed": true
    },
    {
      "from": "l",
      "to": "f",
      "label": "Copy name, late",
      "dashed": true
    }
  ]
}
```

## Diagram

```json
{
  "kind": "graph",
  "caption": "A partition with two sides. Client 1 writes v1 to p1 (1). The messages between p1 and p2 are lost (dashed line). Client 2 reads from p2 (2). Server p2 can answer with an old value or not answer at all, which is the choice CAP describes.",
  "groups": [
    {
      "id": "s1",
      "label": "Side 1"
    },
    {
      "id": "s2",
      "label": "Side 2"
    }
  ],
  "nodes": [
    {
      "id": "c1",
      "label": "Client 1",
      "x": 8,
      "y": 50,
      "shape": "client",
      "group": "s1"
    },
    {
      "id": "p1",
      "label": "Server p1",
      "x": 32,
      "y": 50,
      "group": "s1"
    },
    {
      "id": "p2",
      "label": "Server p2",
      "x": 66,
      "y": 50,
      "group": "s2"
    },
    {
      "id": "c2",
      "label": "Client 2",
      "x": 92,
      "y": 50,
      "shape": "client",
      "group": "s2"
    }
  ],
  "edges": [
    {
      "from": "c1",
      "to": "p1",
      "step": 1
    },
    {
      "from": "p1",
      "to": "p2",
      "dashed": true,
      "label": "lost"
    },
    {
      "from": "c2",
      "to": "p2",
      "step": 2,
      "label": "read"
    }
  ]
}
```

## Diagram

```json
{
  "kind": "layers",
  "caption": "A vocabulary guide, not a universal speed/strength ladder. The operation/session scope and protocol matter; eventual convergence also needs propagation and conflict resolution. A weaker promise does not automatically mean every implementation is faster or available through every partition.",
  "layers": [
    {
      "label": "Linearizable: acts like one copy, respects real time"
    },
    {
      "label": "Sequential: everyone sees one order, real time ignored"
    },
    {
      "label": "Causal: causes appear before effects (includes read your writes)"
    },
    {
      "label": "Session promises: read your writes, monotonic reads"
    },
    {
      "label": "Eventual: all updates reach all copies, no time limit"
    }
  ]
}
```
