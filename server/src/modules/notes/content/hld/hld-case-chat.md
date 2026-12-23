---
id: hld-case-chat
title: "Case Study: Chat System"
lastChecked: 2026-11-13
next: hld-case-notifications
roadmapSteps: backend:deployment-cloud, fullstack:deployment-scaling
---
<!-- Published 13 Nov 2026 WITHOUT an outside reader (none has agreed yet; see docs/content/SOURCES.md). lastChecked is the date the author checked this section against its sources, and AI reviewers read it (two for accuracy, one for plain words); no second person did. Written from docs/content/source-notes/hld-cases.md and hld-phase1.md. Numbers computed by docs/content/checks/hld-case-check.py. Phase 3.6 technical revision for 0–4 YOE: docs/content/source-notes/hld-phase36.md; independent review/publication pending. Claims: docs/content/SOURCES.md. -->

## Overview

A chat service connects people in real time and keeps history for reconnecting devices. Sending, durable acceptance, recipient delivery and reading are separate steps. This case explains per-conversation order, retry identity, live-session ownership and offline catch-up. Its main challenge is preserving those boundaries when a reply disappears, messages arrive out of order or an old connection closes late. For learners with 0–4 years of experience, explain the normal path first, then use the worked case to defend failure and recovery choices. The workloads are teaching assumptions, not company benchmarks.

## Topic: Requirements and scope

**Definition:** We build text chat, group delivery, offline catch-up and approximate presence. Choose a per-conversation server order and a stated retention/durability boundary for acknowledged messages. Sender accepted, recipient delivered and user read are separate states; no protocol promises that every offline user eventually reads everything.

**Why:** Ask first: groups or not, how many users, how long history is kept. These decide fan-out (copying one message to many people) and storage.

**Example:** (1) Send a message. (2) Receive it live. (3) Fetch what was missed. (4) Groups of up to 500 members (assumption). (5) Show online status.

**Failure:** Skipping "must it work offline?" brings the question what happens to a message sent to a phone that is off. The answer needs a store.

## Topic: Numbers

**Definition:** An estimate. Every input is an assumption:
- 50 million daily users, each sending 40 messages a day, 300 bytes stored per message with metadata.
- 10 million users connected at once, 10 KB of memory per connection, 100,000 connections per server.

**Why:** The numbers decide how many connection servers we need and how much we store.

**Example:** - Messages: 50,000,000 x 40 = 2,000,000,000 a day. / 86,400 seconds = 23,148 a second. Peak at 3x (assumption): 69,444.
- Storage: 2,000,000,000 x 300 bytes x 365 days = 219 TB a year.
- Connections: 10,000,000 x 10 KB = 100 GB of memory. 10,000,000 / 100,000 = 100 connection servers.

**Failure:** The per-connection memory and connections/server are assumptions requiring measurement with TLS, buffers, heartbeat load and reconnect headroom. Ten times the users increases several resources, not only disk count.

## Topic: API and data

**Definition:** Messages travel over a live connection. An ack (short for acknowledgement, a reply that says "I got it") answers each step. `send {conversation, client_msg_id, text}` is answered by `ack {seq}`; client_msg_id is an id the client makes up, to recognise a resend. The server pushes (sends without being asked) `message {conversation, seq, sender, text, time}` and the client answers `ack {conversation, seq}`. For catch-up: `GET /conversations/{id}/messages?after=40`. A message record: conversation id, seq (a number that grows by one inside the conversation), sender, text, time.

**Why:** Query messages by conversation and sequence. A bounded bucket such as (conversation,bucket) limits growth, but each partition can have replicas and a busy conversation can still be hot. Authorize membership for sends, history and every catch-up request.

**Example:** `send {c42, "9f3a", "hi"}` returns `ack {seq: 41}`. A phone that last saw seq 40 asks `after=40` and gets 41 onward.

**Failure:** Bind client_msg_id to authenticated sender and conversation; reject conflicting payload reuse. A client-supplied conversation ID is not permission. Define history retention and cursor-too-old recovery.

## Topic: The first design

**Definition:** Connection servers hold live sessions; the chat workflow stores durable messages and a delivery intent. In this chosen relational baseline, sequence allocation, sender-scoped message deduplication, message persistence and an outbox record share one per-conversation transaction before sender acknowledgement. A notification relay delivers after commit; reconnect can read persisted history.

**Why:** Connection servers scale with the user count, the chat service with the message rate. The lookup store finds the target.

**Example:** Write path (diagrams 2 and 3): (1) the sender's client sends over its connection; (2) the connection server forwards to the chat service; (3) it takes the next seq and stores the message; (4) it acks the sender with the seq; (5) it looks up each member's connection server; (6) those servers push; (7) recipients ack. Read path (diagram 4): a client reconnects, says its last seq, and gets everything after it.

**Failure:** Allocating a sequence separately can leave holes after a crash. Either allocate it in the same durable workflow with defined rollback, or allow gaps and use a server continuation cursor that does not wait forever for an abandoned number.

## Topic: Keeping millions of connections open

**Definition:** We choose WebSocket. RFC 6455 (2011) defines it as two-way messages over one connection. It starts as a normal web request that asks to upgrade. The server agrees with the reply 101 (Switching Protocols). After that, either side sends frames (pieces of a message) at any time. A ping frame is answered with a pong (unless the connection is closing), and the RFC says a ping can be a keepalive (a regular "still there?").

**Why:** WebSocket provides a bidirectional connection; the RFC 6455 HTTP/1.1 handshake uses 101. Long polling is another possible design, with different request/buffering costs. Neither protocol provides durable history, authorization or an offline-delivery guarantee.

**Example:** Map a user/device session to a connection generation, not only user→server. Heartbeats renew only that live generation, and disconnect removes it only if the stored generation still matches. Assuming 10,000,000 sessions and a 30-second heartbeat period gives about 333,333 session heartbeats/s; registry write frequency is a separate design choice.

**Failure:** On reconnect, use bounded jitter/backoff and resume history. A late close callback from the old session must not delete the replacement. Presence is approximate and not a reason to discard stored messages.

## Topic: Delivering messages in order, once, to everyone

**Definition:** Assign an agreed per-conversation order at a durable serialization boundary, not by device clocks. Commit message identity/content/order together before acknowledging acceptance. Delivery retries can repeat messages; each recipient keeps a durable per-conversation cursor or deduplicates message IDs within the supported replay horizon.

**Why:** Sender typing time is not an authoritative global order. A serialized conversation has a throughput cost. Sequence allocation and durable insertion cannot be treated as unrelated success steps.

**Example:** - Lost ack: A sends id `9f3a`; stored as seq 41; the ack is lost; A resends `9f3a`; the service finds it stored and returns 41 again (the check and the write are one atomic step, our design).
- Offline user (assumption: 5 messages an hour for 8 hours): 5 x 8 = 40 messages wait. B returns, says "last seq 40", and receives the rest in order. If 20 percent of 50 million users, 10,000,000, were offline like this (busier than the average above, assumption): 10,000,000 x 40 = 400,000,000 messages x 300 bytes = 120 GB.
- Group of 500: about 500 deliveries (499 recipients, rounded), one stored copy. If 1 percent of 23,148 messages a second go to such groups: 231.5 x 500 = 115,741 deliveries a second.

**Failure:** At-least-once delivery needs retention, availability and retry assumptions; it does not mean never lost under every failure. A client cannot infer that every missing sequence must eventually appear unless the server promises gap-free committed numbering. ACK of a higher number must not skip a lower unseen message.

## Topic: Failures and scaling

**Definition:** The parts that can fail: a connection server, the chat service, a store node, the lookup store. The connection server matters most: it holds state, but nothing is lost, because the message was stored first.

**Why:** A lost connection should be recoverable from retained durable history. This depends on the acknowledged-storage boundary, read freshness, cursor validity and client state.

**Example:** After a connection-server failure, reconnect with bounded jitter, replace the registry entry by generation and fetch after the last contiguous applied cursor. Catch-up and live delivery may overlap, so deduplicate them. If history has expired, return a clear resync boundary rather than pretending nothing is missing.

Worked case — store, crash and reconnect without a duplicate conversation entry. Assumptions: sender U in conversation C sends client message m1. The transaction allocates committed sequence 41, stores m1 plus delivery intent and commits; its reply is lost. U retries the same identity/content and receives 41 again; another body with m1 is rejected. A failed transaction before commit leaves neither a message nor a committed counter increment in this teaching contract. Recipient B receives 42 before 41 and buffers it: B’s last contiguous applied cursor stays 40. Once 41 arrives, apply 41 then 42 exactly once locally and advance to 42. A duplicate 41 from catch-up/live overlap has no extra local effect. A new device session g2 replaces g1; a delayed close for g1 cannot delete g2. For 2–4 YOE: discuss cursor retention, a permanently missing number and authentication after group membership changes.

Practice ladder — Explain accepted/delivered/read. Trace lost sender acknowledgement, reordered delivery and reconnect overlap. Then handle an old session callback without deleting its replacement.

**Failure:** Scale connection handling, routing, history and hot conversations from measurements. Stale presence and a failed push notification do not erase the durable message or prove recipient delivery.

## Questions

### What must commit before the sender gets accepted?

The message and its sender/conversation-scoped identity/order under the chosen transaction contract, plus a durable delivery intent if delivery is queued.

### How do reconnect and live delivery overlap safely?

Read retained history from the last contiguous applied position and deduplicate IDs/sequence numbers arriving through either path.

### Why include a connection generation?

A delayed disconnect from an old connection must not remove a newer session’s registry entry.

## Mistakes

- Treating WebSocket acceptance or a push-provider reply as proof a user read the message.
- Acknowledging a message before its durable identity/order/content boundary is complete.
- Deleting a replacement session from an old disconnect callback, or advancing a cursor across an unseen gap.

## Quiz

### How is the 100 GB of connection memory worked out?

- [ ] 100 servers x 100 GB
- [x] 10 million connections x 10 KB
- [ ] 2 billion messages x 300 bytes
- [ ] 23,148 messages a second x 10 KB

Explanation: 10,000,000 x 10 KB = 100 GB.

### In the RFC 6455 HTTP/1.1 Upgrade handshake, which successful status is returned?

- [ ] 301
- [ ] 200 with a cookie
- [x] 101 Switching Protocols
- [ ] 404

Explanation: 101 Switching Protocols is used with the required Upgrade/Connection/accept headers. Other WebSocket transport mechanisms are outside this handshake example.

### Why sort by seq and not by the sender's clock?

- [ ] Seq is shorter
- [x] Every client sees the same order, and clocks may disagree
- [ ] Clocks are always wrong
- [ ] It saves memory

Explanation: The server saw B's message first, so B comes first for everyone.

### A sender's ack is lost and it resends. Why is there no duplicate?

- [ ] The network drops copies
- [ ] The receiver's clock decides
- [x] The service finds the same client message id already stored
- [ ] Resends are forbidden

Explanation: The id `9f3a` maps to seq 41 again.

### One message to a group of 500 members costs about how many deliveries?

- [ ] 1
- [ ] 50
- [x] 500
- [ ] 5,000

Explanation: One stored copy, about 500 deliveries.

## Diagram

```json
{"kind":"graph","caption":"The first design. A phone keeps a WebSocket to a connection server (1). That server passes messages to the chat service (2), which stores them (3) and looks up where each member is connected (4). Connection servers and stores sit in one data centre. A push service outside it (5, dashed) wakes phones that are offline.","groups":[{"id":"dc","label":"Data centre"}],"nodes":[{"id":"u","label":"Phone","x":10,"y":20,"shape":"client"},{"id":"cs","label":"Connection servers","x":50,"y":20,"group":"dc"},{"id":"ch","label":"Chat service","x":90,"y":20,"group":"dc"},{"id":"lk","label":"Lookup store","x":50,"y":80,"shape":"cache","group":"dc"},{"id":"ms","label":"Message store","x":90,"y":80,"shape":"database","group":"dc"},{"id":"pu","label":"Push service","x":10,"y":80,"shape":"external"}],"edges":[{"from":"u","to":"cs","step":1},{"from":"cs","to":"ch","step":2},{"from":"ch","to":"ms","step":3},{"from":"ch","to":"lk","step":4},{"from":"ch","to":"pu","step":5,"dashed":true}]}
```

## Diagram

```json
{"kind":"sequence","caption":"Write path, part 1: store first. Sender A's message goes through its connection server to the chat service, which stores it with the next seq and only then acks A through the same connection server. In this design, identity deduplication, committed conversation order and delivery intent share the durable transaction before sender acceptance.","actors":[{"id":"a","label":"Sender A"},{"id":"x","label":"Connection server"},{"id":"c","label":"Chat service"},{"id":"s","label":"Message store"}],"messages":[{"from":"a","to":"x","label":"send id 9f3a"},{"from":"x","to":"c","label":"Forward"},{"from":"c","to":"s","label":"Store as seq 41"},{"from":"s","to":"c","label":"Stored","dashed":true},{"from":"c","to":"x","label":"ack seq 41","dashed":true},{"from":"x","to":"a","label":"ack seq 41","dashed":true}]}
```

## Diagram

```json
{"kind":"sequence","caption":"Write path, part 2: deliver. The chat service asks the lookup store where receiver B is, gets server 17, and tells that connection server to push seq 41. The server pushes it to B, and B's ack comes back.","actors":[{"id":"c","label":"Chat service"},{"id":"l","label":"Lookup store"},{"id":"x","label":"Server 17"},{"id":"b","label":"Receiver B"}],"messages":[{"from":"c","to":"l","label":"Where is B?"},{"from":"l","to":"c","label":"Server 17","dashed":true},{"from":"c","to":"x","label":"Push seq 41"},{"from":"x","to":"b","label":"Push seq 41"},{"from":"b","to":"x","label":"ack seq 41","dashed":true},{"from":"x","to":"c","label":"ack seq 41","dashed":true}]}
```

## Diagram

```json
{"kind":"sequence","caption":"Read path after being offline. B reconnects through a connection server and says its last seq is 40. The chat service reads the messages after 40 from the store and pushes 41 and 42 in order. B acks the last one.","actors":[{"id":"b","label":"Receiver B"},{"id":"x","label":"Connection server"},{"id":"c","label":"Chat service"},{"id":"s","label":"Message store"}],"messages":[{"from":"b","to":"x","label":"Connect, last seq 40"},{"from":"x","to":"c","label":"Last seq 40"},{"from":"c","to":"s","label":"Read after 40"},{"from":"s","to":"c","label":"Seq 41, 42","dashed":true},{"from":"c","to":"b","label":"Push 41, 42","dashed":true},{"from":"b","to":"x","label":"ack seq 42","dashed":true}]}
```

## Diagram

```json
{"kind":"sequence","caption":"A connection-server failure interrupts the phone. After bounded reconnect, use the last contiguous applied cursor to fetch retained messages and deduplicate overlapping delivery. Recovery depends on the declared durable-history and retention contract.","actors":[{"id":"p","label":"Phone"},{"id":"y","label":"Server 4"},{"id":"c","label":"Chat service"}],"messages":[{"from":"p","to":"y","label":"Connect after random wait"},{"from":"y","to":"c","label":"Last seq 40"},{"from":"c","to":"y","label":"Seq 41 onward","dashed":true},{"from":"y","to":"p","label":"Seq 41 onward","dashed":true}]}
```

## Diagram

```json
{"kind":"layers","caption":"How one conversation is stored. The partition key is the conversation plus a bucket (seq divided by 10,000), so a partition stays small. Inside it rows are sorted by seq, so 'after 40' is a short range read.","layers":[{"label":"Conversation c42, bucket 0 (one partition)"},{"label":"seq 39: sender, text, time"},{"label":"seq 40: sender, text, time"},{"label":"seq 41: sender, text, time"},{"label":"seq 42: sender, text, time"}]}
```
