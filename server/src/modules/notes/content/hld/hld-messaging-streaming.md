---
id: hld-messaging-streaming
title: Queues, Logs and Streaming
lastChecked: 2026-11-13
next: hld-api-rate-limiting
roadmapSteps: backend:deployment-cloud, java-spring:spring-rest-api
---
<!-- Published 13 Nov 2026 WITHOUT an outside reader (none has agreed yet; see docs/content/SOURCES.md). lastChecked is the date the author checked this section against its sources, and AI reviewers read it (two for accuracy, one for plain words); no second person did. Written from docs/content/source-notes/hld-drafts.md and hld-phase1.md. Historical numbers: docs/content/checks/hld-check.py. Phase 3.5 technical revision: docs/content/source-notes/hld-phase35.md; current examples: docs/content/checks/hld-foundations-check.py. Independent human review and publication remain pending. Claims: docs/content/SOURCES.md. -->

## Overview

Queues and logs move work between components without requiring the receiver to finish during the sender’s request. They help with background work and bursts, but introduce delay, retries and duplicate handling. This section explains ordering, consumer progress, backlog recovery and replay. It also connects a database write to an event using a transactional outbox. For 0–4 YOE, trace what happens if a process stops between any two steps. “Exactly once” must name a boundary; it is not a promise that every outside payment or email happens once.

## Topic: Why put a queue between services

**Definition:** A message queue lets a producer hand work to consumers for later processing. Acceptance, persistence, delivery and processing are separate stages with product-specific guarantees.

**Why:** A bounded buffer can absorb temporary bursts and let workers scale separately. It cannot make a permanently overloaded dependency faster.

**Example:** After storing an uploaded photo, schedule a resize job and return a pending status. Workers create the derived image later; clients need an honest way to observe completion or failure.

Follow-up — How do you avoid storing the photo but losing its event? Use an atomic local intent record, such as the outbox discussed below, then deliver it with retries.

Worked case — an order commits, then the relay loses its acknowledgement. Assumptions: a local SQLite database represents each service’s transaction boundary; an in-memory list represents broker deliveries, not a production broker. Predict the result, then run this original Python 3 example. The relay deliberately publishes the same event twice; the consumer’s primary-key check and effect share one transaction.

```python
import sqlite3

# Each connection is one local service boundary; this is not a broker implementation.
source = sqlite3.connect(":memory:")
source.executescript("""
CREATE TABLE orders(id TEXT PRIMARY KEY);
CREATE TABLE outbox(id TEXT PRIMARY KEY, order_id TEXT NOT NULL);
""")
with source:
    source.execute("INSERT INTO orders VALUES (?)", ("order-1",))
    source.execute("INSERT INTO outbox VALUES (?, ?)", ("event-1", "order-1"))

# Simulate publish success followed by relay failure before recording success.
event = source.execute("SELECT id, order_id FROM outbox").fetchone()
deliveries = [event, event]
sink = sqlite3.connect(":memory:")
sink.executescript("""
CREATE TABLE seen(id TEXT PRIMARY KEY);
CREATE TABLE effects(order_id TEXT PRIMARY KEY);
""")
for event_id, order_id in deliveries:
    with sink:
        inserted = sink.execute(
            "INSERT OR IGNORE INTO seen VALUES (?)", (event_id,)
        ).rowcount
        if inserted:
            sink.execute("INSERT INTO effects VALUES (?)", (order_id,))
effects = sink.execute("SELECT COUNT(*) FROM effects").fetchone()[0]
print(f"deliveries: {len(deliveries)}; effects: {effects}")
source.close()
sink.close()
```

Output: deliveries: 2; effects: 1. The checker also injects rollback, consumer failure and restart boundaries using temporary on-disk databases. Check: a rolled-back order has no outbox intent; a consumer failure before commit leaves neither its ID nor its effect; replay after commit has no second effect. Follow-up: the teaching consumer effect is local database state. Sending an outside email inside that transaction would not make the email rollback-safe; give that external boundary its own reliable workflow.

**Failure:** Queues have retention, size and capacity limits. If the user needs the computed result before proceeding, asynchronous acceptance is a different API contract.

## Topic: Queue against log

**Definition:** A work queue normally hides or removes acknowledged work. A retained log stores an ordered sequence and tracks each reader’s position. Kafka classic consumer groups assign each partition to one group member at a time.

**Why:** Logs suit independent readers and replay. A queue suits distributing work, though exact capabilities and retention vary by product.

**Example:** SQS standard can deliver duplicates. A visibility timeout temporarily hides received work; delete/acknowledge it only after the required processing boundary. SQS FIFO preserves order within a message group even in high-throughput mode; available throughput depends on region, batching and group distribution.

Follow-up — What if a FIFO group’s first job repeatedly fails? Later jobs in that group can be delayed; moving a job aside changes the business ordering policy.

**Failure:** A visibility timeout is not proof of exclusive processing: duplicates and expired visibility still need safe handling. Do not claim high-throughput FIFO relaxes order within a group.

## Topic: Partitions, keys and ordering

**Definition:** A partition is an ordered log slice. A key-based partitioner routes related records together under a stable mapping. Kafka’s order is per partition, not a total order across the whole topic.

**Why:** Partitions permit parallel readers but constrain the parallelism of a classic consumer group. A hot key can concentrate work.

**Example:** Six partitions with ten classic-group consumers leave at most six consumers assigned partitions and four idle. Adding consumers does not split a single ordered partition.

Follow-up — How keep account events ordered? Define stable key routing, per-key processing order and what happens at repartitioning or retries.

**Failure:** Changing partition count or partitioning can change key placement. Parallel application processing can finish side effects out of log order even when fetch order is correct.

## Topic: Delivery semantics

**Definition:** At-most-once processing can skip work after failures. At-least-once processing permits repeats under its durability, retention and retry assumptions. Exactly-once effects require a specified transactional/deduplication boundary, not just a broker setting.

**Why:** A crash between an effect and saving progress creates uncertainty. A producer’s deduplication guarantee is separate from a consumer’s outside effects.

**Example:** Save an offset before applying work and a crash can skip it. Apply first and save later and a crash can repeat it. Kafka transactions can combine Kafka output and consumed offsets for correctly configured transactional readers; an external database or payment needs cooperation.

Follow-up — What must be atomic? The chosen effect and its durable progress/deduplication record, or a reliable protocol connecting those boundaries.

**Failure:** “Never lost” without retention and failure assumptions is too strong. Producer idempotence does not make an arbitrary email or payment exactly once.

## Topic: Idempotent consumers

**Definition:** An idempotent operation has the same intended effect when repeated with the same identity. A consumer can record a message ID atomically with its database effect and skip IDs already handled.

**Why:** A relay can legitimately deliver the same event again after losing an acknowledgement. Consumers must distinguish repeats from new business events.

**Example:** Within one database transaction, insert message ID e1 if absent and apply its balance delta only for the new ID. A second delivery of e1 changes nothing. A new event e2 is not a duplicate even if its payload is similar.

Follow-up — How long keep IDs? At least the supported retry/replay horizon under the application contract; deleting them too early can re-enable old effects.

**Failure:** Saving the ID separately can skip or repeat work after a crash. A repeated identical row write may still trigger timestamps, notifications or other effects.

## Topic: Backlog and back pressure

**Definition:** Backlog is waiting work. Backpressure limits or slows intake. Recovery capacity must exceed continuing arrival rate for a backlog to shrink.

**Why:** Message age measures how long users wait; count alone misses processing cost and priority. Adding consumers can overload the database behind them.

**Example:** Assume 100 messages/s arrive during a one-hour consumer outage: 360,000 queued. At 125/s processing, net drain is 25/s, so recovery takes 14,400 s or 240 minutes. At 150/s it takes 120 minutes; at 200/s, 60 minutes.

Follow-up — What if some jobs are no longer useful? Expire them only if the business contract permits it; financial work cannot simply be discarded to improve lag.

**Failure:** At service rate equal to arrivals, the backlog never drains in this constant-rate model. Real systems also need retry, poison-message, expiry and fairness policies.

## Topic: Retention and replay

**Definition:** Retention defines how long or how much log data remains. Replay restarts a reader from an earlier position. Kafka compaction retains a latest key state subject to its cleanup and tombstone rules; it is not an unlimited immutable event history.

**Why:** Replay helps repair derived data after a bug. It requires available source history and safe reprocessing.

**Example:** Rebuild a search projection into a new index, catch up and switch readers only after validation. Replaying a notification consumer into the real email service may resend mail unless effects are guarded.

Follow-up — How would you replay safely? Use an isolated target or a deduplication policy, validate counts/content and define cutover and rollback.

**Failure:** Readers that lag beyond retention can lose their restart point. Tombstone cleanup and old backups can make naive reconstruction unsafe.

## Topic: Transactional outbox and change data capture

**Definition:** A transactional outbox records a business change and an event intent in the same local database transaction. A relay later publishes committed intents. Change data capture (CDC) reads committed database changes to feed another system; its exact ordering and recovery depend on the tool.

**Why:** Writing the database and publishing directly to a broker are two failure boundaries. An outbox prevents a committed local change from having no durable publish intent, but relay duplicates remain possible.

**Example:** Commit an order and its OrderCreated intent together. If the transaction rolls back, neither remains. If publishing succeeds but the relay stops before marking completion, it publishes again after restart. The consumer must deduplicate the event ID with its effect.

Follow-up — Is CDC automatically an outbox? No. State what committed records it reads, how semantic event identity is formed, and how duplicates and schema changes are handled.

Practice ladder — Choose queue or retained log and explain per-key order. Run the outbox example. For a 2–4 YOE follow-up, crash at each transaction boundary and design safe replay.

**Failure:** An outbox is not a cross-service transaction or guaranteed instant delivery. Monitor age, retries, storage growth and failed events; do not delete pending records before reliable handoff.

## Questions

### How do you avoid storing the photo but losing its event?

Use an atomic local intent record, such as the outbox discussed below, then deliver it with retries.

### What if a FIFO group’s first job repeatedly fails?

Later jobs in that group can be delayed; moving a job aside changes the business ordering policy.

### How keep account events ordered?

Define stable key routing, per-key processing order and what happens at repartitioning or retries.

### What must be atomic?

The chosen effect and its durable progress/deduplication record, or a reliable protocol connecting those boundaries.

## Mistakes

- Naming a component without explaining the request path, data rule and trade-off it supports.
- Treating an example, product setting or simplified model as a universal correctness or performance guarantee.
- Ignoring retries, stale state or the recovery boundary when a dependency or release fails.

## Quiz

### In Kafka, what decides at-most-once or at-least-once when a consumer crashes?

- [ ] The partition count
- [x] Whether the position is saved before or after processing
- [ ] The key hash
- [ ] The producer's language

Explanation: Save before processing and a crash loses messages; save after and a crash repeats them.

### 6 partitions in one classic consumer group, 10 consumers. How many are busy?

- [ ] 10
- [ ] 4
- [x] 6
- [ ] 1

Explanation: Each partition is read by one consumer of the group, so 4 are idle.

### What does an SQS visibility timeout do?

- [ ] Deletes the message
- [x] Hides a received message from other consumers until it is deleted or the time ends
- [ ] Encrypts the message
- [ ] Orders the queue

Explanation: If the consumer does not delete the message in time, it becomes visible again.

### Which is the better alarm for a lagging consumer?

- [ ] CPU of the producer
- [x] How long messages wait
- [ ] Number of partitions
- [ ] Message size

Explanation: AWS's team measures message age, the time spent waiting.

### Why must the id and the effect be saved atomically?

- [ ] To keep messages in order
- [x] A crash between two separate steps would skip or repeat the work
- [ ] To reduce partitions
- [ ] To make the broker faster

Explanation: One atomic step keeps the duplicate check and the work consistent.

## Diagram

```json
{
  "kind": "graph",
  "caption": "Kafka topic with three partitions. Producers choose a partition from the message key (1). A consumer group reads: each partition is read by exactly one consumer of the group (2); consumer 1 reads partitions 0 and 1, consumer 2 reads partition 2.",
  "groups": [
    {
      "id": "t",
      "label": "Topic (Kafka)"
    },
    {
      "id": "g",
      "label": "Consumer group"
    }
  ],
  "nodes": [
    {
      "id": "p1",
      "label": "Producer 1",
      "x": 8,
      "y": 25,
      "shape": "client"
    },
    {
      "id": "p2",
      "label": "Producer 2",
      "x": 8,
      "y": 78,
      "shape": "client"
    },
    {
      "id": "q0",
      "label": "Partition 0",
      "x": 45,
      "y": 15,
      "shape": "queue",
      "group": "t"
    },
    {
      "id": "q1",
      "label": "Partition 1",
      "x": 45,
      "y": 50,
      "shape": "queue",
      "group": "t"
    },
    {
      "id": "q2",
      "label": "Partition 2",
      "x": 45,
      "y": 85,
      "shape": "queue",
      "group": "t"
    },
    {
      "id": "c1",
      "label": "Consumer 1",
      "x": 84,
      "y": 30,
      "group": "g"
    },
    {
      "id": "c2",
      "label": "Consumer 2",
      "x": 84,
      "y": 75,
      "group": "g"
    }
  ],
  "edges": [
    {
      "from": "p1",
      "to": "q0",
      "step": 1
    },
    {
      "from": "p1",
      "to": "q1",
      "step": 1
    },
    {
      "from": "p2",
      "to": "q2",
      "step": 1
    },
    {
      "from": "q0",
      "to": "c1",
      "step": 2
    },
    {
      "from": "q1",
      "to": "c1",
      "step": 2
    },
    {
      "from": "q2",
      "to": "c2",
      "step": 2
    }
  ]
}
```

## Diagram

```json
{
  "kind": "sequence",
  "caption": "At-least-once delivery with a crash: consumer 1 fetches message 7 (1, 2) and applies it (3), then crashes before saving its offset. Consumer 2 takes over, asks for the saved position, which is still 7 (4, 5), fetches message 7 again (6, 7) and applies it a second time (8). An idempotent consumer makes step 8 harmless.",
  "actors": [
    {
      "id": "a",
      "label": "Consumer 1"
    },
    {
      "id": "b",
      "label": "Consumer 2"
    },
    {
      "id": "k",
      "label": "Broker"
    },
    {
      "id": "d",
      "label": "Database"
    }
  ],
  "messages": [
    {
      "from": "a",
      "to": "k",
      "label": "Fetch from offset 7"
    },
    {
      "from": "k",
      "to": "a",
      "label": "Message 7",
      "dashed": true
    },
    {
      "from": "a",
      "to": "d",
      "label": "Apply 7"
    },
    {
      "from": "b",
      "to": "k",
      "label": "Last saved offset?"
    },
    {
      "from": "k",
      "to": "b",
      "label": "Saved offset: 7",
      "dashed": true
    },
    {
      "from": "b",
      "to": "k",
      "label": "Fetch from offset 7"
    },
    {
      "from": "k",
      "to": "b",
      "label": "Message 7 again",
      "dashed": true
    },
    {
      "from": "b",
      "to": "d",
      "label": "Apply 7 again"
    }
  ]
}
```
