---
id: hld-case-ticket-booking
title: "Case Study: Ticket Booking"
lastChecked: 2026-11-13
next: hld-case-top-k-counting
roadmapSteps: backend:database-design, java-spring:spring-rest-api
---
<!-- Published 13 Nov 2026 WITHOUT an outside reader (none has agreed yet; see docs/content/SOURCES.md). lastChecked is the date the author checked this section against its sources, and AI reviewers read it (two for accuracy, one for plain words); no second person did. Written from docs/content/source-notes/hld-cases.md and hld-phase1.md. Numbers computed by docs/content/checks/hld-case-check.py. Phase 3.6 technical revision for 0–4 YOE: docs/content/source-notes/hld-phase36.md; independent review/publication pending. Claims: docs/content/SOURCES.md. -->

## Overview

Ticket booking combines a scarce seat with a slower external payment. The database can decide one seat owner, but it cannot make the provider part of its local transaction. This case uses PostgreSQL conditional updates, exact hold identities, deadlines and a recoverable payment workflow. A late success must never claim a replacement hold, even if the buyer is the same person. For learners with 0–4 years of experience, explain the normal path first, then use the worked case to defend failure and recovery choices. The workloads are teaching assumptions, not company benchmarks.

## Topic: Requirements and scope

**Definition:** We build a service where a buyer picks seats for one event, holds them briefly, pays, and gets a ticket. We leave out seat maps with prices, resale and fraud checks.

**Why:** Ask first: is there a seat map or general entry, and how many buyers at once? These decide whether each seat can be its own record in the database.

**Example:** Requirements (assumptions): 1. Show free seats. 2. Hold chosen seats for 10 minutes. 3. Charge once, then confirm the seats. 4. Never sell a seat to two buyers. 5. Stay up when 1,000,000 people arrive at once for 50,000 seats.

**Failure:** If "never twice" is not a hard rule, a fast design that sometimes double-sells passes.

## Topic: Numbers

**Definition:** An estimate is a rough calculation done before building. Each input is an assumption.

**Why:** The burst, not the average, is the problem.

**Example:** Assumption: 1,000,000 people arrive at once and the booking service finishes at most 2,000 purchases a second.
- Letting everyone through: 1,000,000 / 2,000 = 500 s, 8.3 minutes.
- 50,000 seats at 2,000 a second: 50,000 / 2,000 = 25 s at the earliest to sell out, if every admitted person buys one seat. After that the rest of the line gets seats only from holds that expire.
- Suppose all 50,000 seats get held and 70% of holds are abandoned (never paid): 0.70 x 50,000 = 35,000 seats sit held for up to 10 minutes without being bought.

**Failure:** With 10,000,000 people the line takes 5,000 s = 83 minutes at the same rate: the line is what people see first.

## Topic: API and data

**Definition:** The API lists seat candidates, creates an owned hold and starts an order with a stable operation key. Store seat identity, state, hold_id, owner, deadline and version. Store order/payment identity and reconciliation state separately. Scope all keys to the authenticated owner/operation and reject same-key different-request reuse.

**Why:** One row per seat lets the database decide who gets it. A relational database (tables with rules) fits because we need transactions (a group of steps that succeed or fail together) and constraints (rules the database enforces, such as no two rows with the same seat); see System Design: Choosing Databases.

**Example:** `seat` has a primary key on `(event_id, seat_id)`. An `orders` table has a unique idempotency key.

**Failure:** A cached seat map is advisory. Persist the unique active seat/ticket rule and all-or-none multi-seat transitions in short transactions. Do not expose another buyer’s hold or payment state.

## Topic: The first design

**Definition:** Diagram 1 shows it. The buyer goes through a waiting room (it admits people at a set rate) to the booking service. The service reads and changes the seat table, and calls a payment provider.

**Why:** Admission limits protect resources; the database transaction/constraints protect seat state. Payment is an external boundary and needs its own identity, verified events and reconciliation.

**Example:** A short transaction claims all requested seats or none, recording an owned hold identity and deadline. Release row locks before waiting on a person or provider. Start/retry one payment identity, then conditionally confirm the still-eligible exact hold or queue a durable compensation decision.

**Failure:** The first bottleneck is the popular seats: all buyers aim at the same few rows.

## Topic: Never selling a seat twice

**Definition:** Make a seat claim one conditional database update, then check its RETURNING result. In PostgreSQL Read Committed a competing updater waits and rechecks the row condition after the winner. A single-row invariant is useful, but all seats in one order and the associated records still need a transaction.

**Why:** Use a distinct hold_id/version so a late operation for an old hold cannot affect a newer hold by the same buyer. PostgreSQL now() is transaction-start time, not the wall clock after a long wait. This example uses clock_timestamp() for the stated current-time deadline policy; it is evaluated at the guarded transition, not a universal promise about commit instant.

**Example:** Run this original PostgreSQL 18 fixture in a disposable session. It uses TEMP state and two sequential contenders; the companion checker also runs two real sessions with a deliberately blocked second contender. The first claim returns H1, the second returns no row, and the valid confirmation returns sold.

```sql
CREATE TEMP TABLE case_seat (
    event_id integer NOT NULL,
    seat_id text NOT NULL,
    state text NOT NULL CHECK (state IN ('free', 'held', 'sold')),
    hold_id text,
    buyer text,
    expires_at timestamptz,
    version integer NOT NULL DEFAULT 0,
    PRIMARY KEY (event_id, seat_id)
);
INSERT INTO case_seat(event_id, seat_id, state) VALUES (1, '12A', 'free');

UPDATE case_seat
SET state='held', hold_id='H1', buyer='A',
    expires_at=clock_timestamp() + interval '10 minutes', version=version+1
WHERE event_id=1 AND seat_id='12A'
  AND (state='free' OR (state='held' AND expires_at<=clock_timestamp()))
RETURNING hold_id;

UPDATE case_seat
SET state='held', hold_id='H2', buyer='B',
    expires_at=clock_timestamp() + interval '10 minutes', version=version+1
WHERE event_id=1 AND seat_id='12A'
  AND (state='free' OR (state='held' AND expires_at<=clock_timestamp()))
RETURNING hold_id;

UPDATE case_seat SET state='sold', version=version+1
WHERE event_id=1 AND seat_id='12A' AND state='held'
  AND hold_id='H1' AND buyer='A' AND version=1
  AND expires_at>clock_timestamp()
RETURNING state;
```

This demonstrates one seat/hold transition, not charging a provider. Set statement/lock time limits in the application. For several seats, lock in a consistent order, check every requested seat, and roll back all claims if any is unavailable.

**Failure:** A unique ticket constraint is a final safety net, not a full payment workflow. Expiry equality, identity, ownership and state must be checked under the chosen policy; never hold row locks across user input or an external payment call.

## Topic: Holds, waiting rooms and payment

**Definition:** A hold keeps the seat for one buyer until `hold_expires_at`. A waiting room admits people to the booking service at a fixed rate. An idempotency key (a unique id per order attempt, so a repeated request has the same effect as one) protects payment retries.

**Why:** A hold deadline trades inventory availability against user completion time. Admission rate is an assumption that needs load testing and fair eligibility checks. For payment retries, the external provider must support the same stable operation identity/contract; a unique local order row alone cannot stop two external charges.

**Example:** Chosen policy: confirmation requires the exact current owned hold, held state, expected version and unexpired deadline. If payment becomes confirmed after that eligibility is lost, never reclaim a sold seat: durably schedule a refund with its own stable operation key and reconcile its result. If payment outcome is unknown, query/reconcile the original operation instead of charging again or assuming failure. Hold extension, if allowed, is a capped identity-checked transition before eligibility is lost.

**Failure:** A cleanup timer is not the authoritative expiry decision. Duplicate/out-of-order verified webhooks must not regress final state, double-issue a ticket or refund twice. Persist reconciliation work so a crash cannot forget it.

## Topic: Failures and scaling

**Definition:** The database, the booking service and the payment provider can each fail. Correctness must hold through a crash.

**Why:** Payment success and seat confirmation cannot be treated as one local atomic operation. The invariant is one current seat owner/ticket, plus a recoverable paid/confirmed/refund workflow.

**Example:** After a crash, inspect durable pending orders and reconcile provider state using their original identities. Confirm only a currently eligible exact hold under this policy; otherwise retain a durable compensation intent. Retry failed refunds with the same refund operation identity, and do not call “refund scheduled” the same as “money returned”.

Worked case — a late paid order must not claim a replacement hold. Assumptions: buyer A holds seat S with hold H1/version one; H1 expires. The seat is then held by H2/version two, possibly by A again. A late success for the H1 payment must compare H1 and version one, not just the buyer ID, so confirmation fails without changing H2. Persist one compensation intent for that original order and use one separate refund identity across retries. Duplicate/out-of-order verified payment events cannot issue another ticket or recreate a completed refund. Check two real contenders for S: only one claim returns a row. For a multi-seat order, if any required seat is unavailable, roll back all its claims. For 2–4 YOE: lose the payment reply before recording success; reconcile the original provider operation rather than creating a new charge. This checker uses a simulated provider boundary, not a live charge.

Practice ladder — Run the conditional SQL, then explain locks and clock choice. Trace expiry/re-hold, duplicate payment events and durable compensation. Finally claim several seats all-or-none.

**Failure:** A hot event can bottleneck its ownership partition. Admission/fairness and bounded transactions still matter after sharding by event. Monitor unknown payments, expired paid holds, compensation age, contention and timeouts.

## Questions

### What decides a seat claim?

The authoritative conditional transition and its result, followed by commit of the required records; an earlier seat-map read is advisory.

### Is holder_id enough for confirming an old hold?

No. Compare the exact hold identity/version, owner, held state and deadline under the chosen policy, including when the same buyer holds it again.

### Can an order-table uniqueness rule alone prevent two provider charges?

No. Use the provider’s supported stable payment identity and reconcile unknown results. Database and provider are separate boundaries.

### What if payment is confirmed after eligibility is lost?

Do not steal the seat. Persist a compensation/refund intent with a separate stable key and reconcile it until its actual outcome is known.

## Mistakes

- "Read the seat, check it is free, then write." That is the race: 10 buyers all pass the check.
- "A cache of free seats prevents double sale." The cache can be stale; only the database write decides.
- "Retry the payment until it works." Without an idempotency key a retry can charge twice.

## Quiz

### 10 buyers read "free" and then write "mine", with no atomic update. What happens?

- [ ] One wins
- [ ] None wins
- [x] All 10 can succeed
- [ ] The database picks the fastest

Explanation: Check and write are two steps; the atomic update joins them.

### In PostgreSQL's default Read Committed level, what does a conditional update return to the loser?

- [ ] An error always
- [x] Zero rows changed
- [ ] The winner's name
- [ ] One row

Explanation: The WHERE condition no longer matches after the winner's change.

### Why not hold a row lock during payment?

- [ ] Locks are free
- [x] A long payment wait holds locks and blocks other buyers
- [ ] Payment is fast
- [ ] Locks cannot be released

Explanation: Long open transactions increase contention and failure risk; use configured lock/statement limits. Do not keep a row lock while waiting for a buyer/provider.

### 1,000,000 people, 2,000 purchases a second. How long to admit all?

- [ ] 25 s
- [x] 500 s
- [ ] 50 s
- [ ] 2,000 s

Explanation: 1,000,000 / 2,000 = 500 s.

### Under a correctly enforced provider idempotency contract and supported retry horizon, what does reusing the SAME payment operation key protect against?

- [ ] A slow page
- [x] A repeated request being charged twice
- [ ] A stale cache
- [ ] A deadlock

Explanation: It prevents a retry becoming a second charge under that contract. A local unique order row alone cannot provide the provider guarantee.

## Diagram

```json
{"kind":"graph","caption":"Ticket booking. Buyers enter a waiting room (1), which admits them at a fixed rate to the booking service (2). The service updates seats in the database (3) and calls the payment provider (4).","groups":[{"id":"dc","label":"Our system"}],"nodes":[{"id":"u","label":"Buyers","x":12,"y":50,"shape":"client"},{"id":"w","label":"Waiting room","x":38,"y":50,"shape":"queue","group":"dc"},{"id":"b","label":"Booking","x":64,"y":50,"group":"dc"},{"id":"db","label":"Seat table","x":64,"y":85,"shape":"database","group":"dc"},{"id":"p","label":"Payment","x":90,"y":50,"shape":"external"}],"edges":[{"from":"u","to":"w","step":1},{"from":"w","to":"b","step":2},{"from":"b","to":"db","step":3},{"from":"b","to":"p","step":4}]}
```

## Diagram

```json
{"kind":"sequence","caption":"Two buyers want one seat. Both send the conditional update (1, 2). B waits while A's change is made (3). A gets 1 row changed (4); B re-checks, finds the seat held and gets 0 rows changed (5), so B is told it is taken.","actors":[{"id":"a","label":"Buyer A"},{"id":"b","label":"Buyer B"},{"id":"d","label":"Database"}],"messages":[{"from":"a","to":"d","label":"Hold 12A if free"},{"from":"b","to":"d","label":"Hold 12A if free"},{"from":"d","to":"b","label":"Row locked by A: B waits","dashed":true},{"from":"d","to":"a","label":"1 row changed","dashed":true},{"from":"d","to":"b","label":"Re-check: 0 rows","dashed":true}]}
```

## Diagram

```json
{"kind":"sequence","caption":"Payment after the hold expired. The buyer pays (1) and the provider takes the money (2). The service tries to confirm the seat (3), but the seat is no longer the buyer's, so 0 rows change (4). The service refunds with a new key, k1-refund (5) and tells the buyer (6).","actors":[{"id":"u","label":"Buyer"},{"id":"s","label":"Service"},{"id":"p","label":"Payment"},{"id":"d","label":"Seat table"}],"messages":[{"from":"u","to":"s","label":"Pay (hold ended)"},{"from":"s","to":"p","label":"Charge, key k1"},{"from":"s","to":"d","label":"Confirm if still mine"},{"from":"d","to":"s","label":"0 rows changed","dashed":true},{"from":"s","to":"p","label":"Refund (new key)"},{"from":"s","to":"u","label":"Seat lost, refunded","dashed":true}]}
```

## Diagram

```json
{"kind":"graph","caption":"Waiting room. A burst of buyers arrives at once (1) and waits in a line. A gate releases people at the rate the booking service can finish, for example 2,000 a second (2). The booking service sees a steady flow (3).","groups":[{"id":"dc","label":"Our system"}],"nodes":[{"id":"u","label":"1M buyers","x":12,"y":50,"shape":"client"},{"id":"q","label":"Line","x":38,"y":50,"shape":"queue","group":"dc"},{"id":"g","label":"Gate 2,000/s","x":64,"y":50,"group":"dc"},{"id":"b","label":"Booking","x":88,"y":50,"group":"dc"}],"edges":[{"from":"u","to":"q","step":1},{"from":"q","to":"g","step":2},{"from":"g","to":"b","step":3}]}
```
