---
id: hld-case-notifications
title: "Case Study: Notification Service"
lastChecked: 2026-11-13
next: hld-case-news-feed
roadmapSteps: backend:deployment-cloud, java-spring:spring-rest-api
---
<!-- Published 13 Nov 2026 WITHOUT an outside reader (none has agreed yet; see docs/content/SOURCES.md). lastChecked is the date the author checked this section against its sources, and AI reviewers read it (two for accuracy, one for plain words); no second person did. Written from docs/content/source-notes/hld-cases.md and hld-phase1.md. Numbers computed by docs/content/checks/hld-case-check.py. Phase 3.6 technical revision for 0–4 YOE: docs/content/source-notes/hld-phase36.md; independent review/publication pending. Claims: docs/content/SOURCES.md. -->

## Overview

A notification service accepts work and attempts handoff to push, email or SMS providers. Campaigns and login codes have different urgency, consent and expiry needs. A queue and internal send identity help recovery, but they cannot prove what an external provider did after its reply disappeared. We separate durable acceptance, provider acceptance, unknown outcomes and actual delivery evidence. For learners with 0–4 years of experience, explain the normal path first, then use the worked case to defend failure and recovery choices. The workloads are teaching assumptions, not company benchmarks.

## Topic: Requirements and scope

**Definition:** We accept durable notification intents, choose allowed channels, check current preferences, attempt provider handoff and expose honest status. Set expiry and latency targets by message type. Providers can delay or reject delivery; “nothing lost” and “arrives in seconds” need explicit scope and cannot be guaranteed by our queue alone.

**Why:** Ask which messages are urgent and whether users can opt out. Urgency decides the queues.

**Example:** (1) A request carries user, type (login code or marketing), content, optional send time. (2) Choose the channel. (3) Respect opt-out and quiet hours (hours the user asked not to be disturbed). (4) Retry failures. (5) Keep a status per notification.

**Failure:** Skipping "are all messages equally urgent?" leads to one queue where a login code waits behind a campaign.

## Topic: Numbers

**Definition:** All inputs are assumptions: a burst of five million marketing pushes; an unconstrained worker can attempt 1,000/s; a shared example path can accept 10,000/s. The latter cap is a separate bottleneck. The 50/500-worker arithmetic below assumes that shared/provider limits have also been raised. One event targets 2,000 followers on three channels.

**Why:** They decide how many workers we need and whether urgent messages need their own path.

**Example:** - One worker: 5,000,000 / 1,000 = 5,000 s (83.3 min). 50 workers: 5,000,000 / 50,000 = 100 s. 500 workers: 10 s.
- One event: 2,000 x 3 = 6,000 deliveries.

**Failure:** Actual completed handoffs are bounded by the minimum of worker capacity, provider quotas, network capacity and downstream acceptance. Fifty or 500 workers do not bypass a fixed 10,000/s shared cap.

## Topic: API and data

**Definition:** `POST /notifications {send_id, user_id, type, payload, send_at?, expires_at}` answers 202 (accepted, work comes later). The payload is the message content. `GET /notifications/{send_id}` gives the status. `PUT /users/{id}/preferences {channels, quiet_hours, marketing_opt_in}`. Records: notification (send_id, user, type, status, tries, expires), device (user, platform, token, last seen), preferences. A device token is an address the push provider gives for one app on one phone.

**Why:** The caller chooses `send_id` (for example "order-81-shipped"), so a repeated request is recognised (see System Design: APIs, Gateways and Rate Limiting).

**Example:** `POST` with send_id `order-81-shipped` returns 202. Repeated, it returns the same record, not a second send.

**Failure:** The model cannot answer "did the user read it?". The providers' reports are limited (see Not losing and not repeating).

## Topic: The first design

**Definition:** The API atomically saves the notification and an outbox intent, then returns 202. A relay enqueues committed work with possible duplicates. Separate urgent/marketing resources prevent one backlog from consuming everything. Workers check preferences/expiry and provider limits before handoff; a scheduler handles future eligibility.

**Why:** Queues absorb bursts and let the API answer fast (see System Design: Queues, Logs and Streaming). Separate queues keep urgent work apart.

**Example:** Commit send identity, normalized request and intent together. Relay after commit; a worker calls the provider and records accepted, permanent failure or unknown/retryable outcome. A crash after provider acceptance but before recording it leaves uncertainty, not proof it is safe to send again without consequence.

**Failure:** First bottleneck: the providers' acceptance rate, then the one queue per type.

## Topic: Bursts and priorities

**Definition:** Four decisions. Separate queues and workers for login codes and marketing. A rate limit towards each provider. Preferences and quiet hours checked at send time. Scheduling for future send times.

**Why:** A code behind five million marketing jobs at an assumed 10,000/s waits about 500 seconds. Separate queues also need reserved workers, connection capacity and provider allowance. Check current preferences, consent, timezone and expiry at handoff, including after rescheduling. Each channel/provider has its own quotas and error contract; do not hardcode an old global throughput number.

**Example:** Assumption: the limiter lets marketing through at 2,000 a second. 5,000,000 / 2,000 = 2,500 s (41.7 min), while codes use their own allowance.

**Failure:** An urgent queue can still wait behind a shared exhausted provider budget. Apply bounded fairness, measure oldest eligible age and drop expired work under its contract.

## Topic: Not losing and not repeating

**Definition:** The internal send identity prevents accepting the same logical intent twice under an atomic uniqueness rule. The external provider handoff remains a separate boundary: a worker can crash after the provider acts but before recording the reply. No local status check alone can guarantee zero duplicate external effects.

**Why:** Use a provider-supported idempotency contract if available; otherwise expose unknown outcomes, reconcile where possible and choose a documented duplicate-versus-delay policy. Collapse labels can replace waiting updates; they do not prove a user saw exactly one message. The assumed retry waits 1+2+4+8+16=31 seconds are illustrative, not a rule overriding provider retry guidance or expiry.

**Example:** FCM documents that a returned message ID means accepted for delivery, not delivered to the device. APNs error handling depends on both status and reason. For an Unregistered token, stop using that stale registration; do not erase a newer re-registration from a delayed error. Correct provider authentication/configuration errors rather than deleting every recipient. Retry only appropriate errors within the remaining useful lifetime. Android/Web FCM TTL=0 discards work that cannot be delivered immediately; APNs has its own expiration header. Provider-controlled expiry does not replace the application’s expiry check before sending.

**Failure:** Track accepted, failed, expired and unknown separately. Do not report provider acceptance as read/delivered. Dead-letter work needs inspection and safe replay; it is not successful delivery.

## Topic: Failures and scaling

**Definition:** What fails: a worker, a provider, the queue. The provider outage matters most for login codes.

**Why:** Durable intent and retriable internal delivery protect the handoff workflow, not guaranteed presentation to a user.

**Example:** A provider outage increases queued age. Stop attempts when the message expires, use bounded backoff and isolate the provider. Optional SMS fallback needs the user’s permitted channel, a current destination and a separate duplicate/expiry policy; it can add cost and does not cancel an already accepted push.

Worked case — the provider accepts but its response is lost. Assumptions: one durable notification N and its outbox intent commit. The provider acts; the worker stops before storing accepted. On restart, local state cannot tell success from a failed handoff. A simple send-ID lookup does not resolve that uncertainty. Use the provider’s supported idempotency/reconciliation where available, or explicitly choose bounded retry with duplicate risk versus possible omission. Internal state records unknown until evidence arrives. Check that a repeated API request creates one internal intent, expired work never starts another provider attempt, an opt-out takes effect at send time, and a stale invalid-token report cannot delete a newer registration. For 2–4 YOE: move from push to an allowed fallback channel without claiming the accepted push was cancelled or that the user sees just one alert.

Practice ladder — Explain durable acceptance and channel permission. Trace one duplicate internal delivery, an expired code and an unknown external outcome. Then reserve urgent capacity across every shared resource.

**Failure:** Preference caches must meet the consent/revocation promise. Monitor expiry, permanent failures, unknown outcomes and provider acceptance separately; adding workers cannot defeat provider limits.

## Questions

### What does 202 from our API mean?

The validated, authorized notification intent was durably accepted under this contract. It does not mean the provider or user received it.

### What happens if the provider acted but the response is lost?

The outcome is unknown. Use supported provider idempotency/reconciliation or the explicitly chosen retry policy; an internal send ID alone cannot remove that external ambiguity.

### What protects a login code during a campaign?

Separate bounded queues and workers, reserved provider capacity and expiry checks, not merely a different queue name.

## Mistakes

- "Retry every failure." Apple's page lists errors that should not be retried, such as BadDeviceToken.
- "A send id gives exactly-once." A crash between provider and record can still repeat.
- "A 200 means the user saw it." It means the provider accepted the request.

## Quiz

### Assumption: the system sends 10,000 messages a second, and 5,000,000 marketing messages are in one shared queue when a login code arrives. How long does the code wait?

- [ ] 5 s
- [ ] 50 s
- [x] 500 s
- [ ] 5,000 s

Explanation: 5,000,000 / 10,000 = 500 s.

### Retries wait 1, 2, 4, 8 and 16 seconds in turn. How long after the first failure does the fifth retry start?

- [ ] 16 s
- [ ] 24 s
- [x] 31 s
- [ ] 62 s

Explanation: The fifth retry starts after 1 + 2 + 4 + 8 + 16 = 31 s.

### APNs reports Unregistered for the stale device registration you used. What should happen?

- [ ] Retry in 1 s
- [x] Remove the token
- [ ] Send twice
- [ ] Ignore it

Explanation: Stop using that invalid registration. Check the error/registration timing before removing a newer valid token registration.

### Under an immediate-only APNs policy, why set expiration to 0?

- [ ] To make it faster to write
- [ ] To collapse it
- [x] So APNs tries once and does not keep the code to deliver it much later
- [ ] To skip the provider

Explanation: APNs requests non-storage for later delivery under this header; it does not guarantee instantaneous presentation or replace application expiry checks.

### Ignoring provider/shared bottlenecks, assume 500 workers each sustain 1,000 handoffs/s. How long for 50 million pushes?

- [ ] 10 s
- [ ] 50 s
- [x] 100 s
- [ ] 500 s

Explanation: 50,000,000 / (500 x 1,000) = 100 s.

## Diagram

```json
{"kind":"graph","caption":"The first design. A calling service calls the API (1), which saves the record and puts it on the code queue or the marketing queue (2). Workers take from their queue (3), pass a rate limiter and call the providers (push, email, SMS) (4). Messages that give up go to the dead-letter queue (\"Dead letters\", 5, dashed). Saving the notification and a durable outbox intent is one local transaction; relay-to-queue handoff can repeat.","groups":[{"id":"n","label":"Notification service"}],"nodes":[{"id":"s","label":"Caller","x":6,"y":25,"shape":"client"},{"id":"api","label":"API","x":50,"y":25,"group":"n"},{"id":"qc","label":"Code queue","x":30,"y":52,"shape":"queue","group":"n"},{"id":"qm","label":"Marketing queue","x":68,"y":52,"shape":"queue","group":"n"},{"id":"w","label":"Workers + limiter","x":64,"y":82,"group":"n"},{"id":"dl","label":"Dead letters","x":32,"y":82,"shape":"queue","group":"n"},{"id":"p","label":"Providers","x":98,"y":82,"shape":"external"}],"edges":[{"from":"s","to":"api","step":1},{"from":"api","to":"qc","step":2},{"from":"api","to":"qm","step":2},{"from":"qc","to":"w","step":3},{"from":"qm","to":"w","step":3},{"from":"w","to":"p","step":4},{"from":"w","to":"dl","step":5,"dashed":true}]}
```

## Diagram

```json
{"kind":"sequence","caption":"Commit notification plus outbox intent before 202. A relay later enqueues it. Provider acceptance, recording its outcome and user presentation are separate boundaries; duplicate internal deliveries and unknown provider outcomes need explicit handling.","actors":[{"id":"s","label":"Service"},{"id":"a","label":"API"},{"id":"q","label":"Queue"},{"id":"w","label":"Worker"},{"id":"p","label":"Provider"}],"messages":[{"from":"s","to":"a","label":"POST send_id"},{"from":"a","to":"q","label":"Save, queue"},{"from":"a","to":"s","label":"202 Accepted","dashed":true},{"from":"q","to":"w","label":"Job"},{"from":"w","to":"p","label":"Send push"},{"from":"p","to":"w","label":"Accepted","dashed":true},{"from":"w","to":"a","label":"Record: sent"}]}
```

## Diagram

```json
{"kind":"sequence","caption":"Read path. The caller asks for the status of a send id (1). The API reads the stored record (2, 3) and answers with the status, for example 'accepted by provider' (4).","actors":[{"id":"s","label":"Service"},{"id":"a","label":"API"},{"id":"d","label":"Status store"}],"messages":[{"from":"s","to":"a","label":"GET status"},{"from":"a","to":"d","label":"Read record"},{"from":"d","to":"a","label":"sent, 1 try","dashed":true},{"from":"a","to":"s","label":"accepted by provider","dashed":true}]}
```

## Diagram

```json
{"kind":"sequence","caption":"Retry with backoff, shortened: only the first retry is drawn. The worker's first send to an email provider (assumption: one that states no wait) fails (1, 2). It waits 1 s and fails again (3, 4). Retries 2 to 5 wait 2, 4, 8 and 16 s and are not drawn; after the last one, 31 s after the first failure, the message goes to the dead-letter queue (5).","actors":[{"id":"w","label":"Worker"},{"id":"p","label":"Email provider"},{"id":"d","label":"Dead-letter queue"}],"messages":[{"from":"w","to":"p","label":"Send, try 1"},{"from":"p","to":"w","label":"Timeout","dashed":true},{"from":"w","to":"p","label":"After 1 s: retry"},{"from":"p","to":"w","label":"Timeout","dashed":true},{"from":"w","to":"d","label":"After 5 retries: park"}]}
```

## Diagram

```json
{"kind":"flow","caption":"What a worker does with an answer: success is recorded; a bad token is removed and not retried; a temporary error is retried with growing waits; after the last try the message is parked in the dead-letter queue.","steps":[{"label":"Provider answer"},{"label":"Success: record"},{"label":"Bad token: remove"},{"label":"Temporary: retry later"},{"label":"Give up: dead-letter queue"}]}
```
