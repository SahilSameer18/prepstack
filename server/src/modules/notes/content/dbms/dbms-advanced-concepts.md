---
id: dbms-advanced-concepts
title: Advanced Concepts
lastChecked: 2026-11-10
next: none
roadmapSteps: backend:database-design
---

<!-- Published 10 Nov 2026 WITHOUT an outside reader (none has agreed yet; see docs/content/SOURCES.md). lastChecked is the date this section was checked against its sources by the author, not by a second person.
     Written from docs/content/source-notes/dbms-batch-d.md (S1d slides ch15, ch16, ch21; S7d Wikipedia CAP, shard, replication; S2d PostgreSQL chapter 26) and dbms-batch-c.md (S2c EXPLAIN, S8c MySQL EXPLAIN).
     Claims and sources: docs/content/SOURCES.md (rows for dbms-advanced-concepts). When an outside reader has gone through it, fill the "Checked by" cells of those rows. -->

<!-- Phase 3.1 technical self-review: 22 December 2026. Independent human review and release approval remain pending. Sources, interview-depth choices and executable evidence: docs/content/source-notes/dbms-phase31.md. Historical publication metadata above is retained. -->

<!-- Applied-depth follow-up: worked cases and practice ladders; sources/checks in docs/content/source-notes/phase3-applied-depth.md. Independent review/publication remain pending. -->

## Overview

This section covers what a database does behind the scenes and what happens when one machine is not enough. Interviewers ask about query optimization to see whether you can read a plan, and about replication (keeping copies), sharding (splitting data) and the CAP theorem to see whether you can reason about trade-offs in a distributed system (one spread over several machines). After this section you can explain how a query is optimized, read the cost numbers of an EXPLAIN plan, name the join algorithms, contrast replication with sharding, and state the CAP theorem correctly, without the "pick any two" shortcut.

## Topic: How a query is optimized

**Definition:** The query processor translates a query, conceptually into relational algebra (the mathematical form of a query). Then the optimizer selects a low-estimated-cost plan from the alternatives it considers; it need not enumerate every possible plan. A plan says which algorithm to use for each operation. The cost of each plan is estimated from statistics kept in the catalog (the database's own records about its tables), such as estimated row counts, distinct values and value distributions. Correlated columns can make simple estimates inaccurate.

**Why:** A different access path or join order can change how much data the engine reads and how many intermediate rows it processes.

**Example:** Find the titles of courses taught by Music instructors, with 1,000 instructors (20 in Music), 4,000 teaches rows and about 4 teaches rows per instructor (an invented illustration). Joining instructor and teaches first creates an intermediate result (a temporary table between steps) of 4,000 rows, and then the Music filter cuts it to 80. Filtering instructors to Music first gives 20 rows, and joining those with teaches gives 80 rows at once. Doing the selection (the filter) as early as possible is called pushing the selection down.

**Failure:** The optimizer chooses the lowest estimated cost, and estimates come from statistics that can be inaccurate. Join order matters too. Smaller intermediate results can reduce work, but input order, indexes, memory and operator costs matter too. The optimizer compares legal alternatives using estimates. Equivalence rules (rules for rewriting a query without changing its answer) do not hold for every operation. For example, an outer join is not the same as an inner join with the same filter, and outer joins are not associative (changing the grouping of joins can change the result).

Follow-up question: What would you inspect when estimated and actual row counts differ sharply?

Answer: Data distribution, stale statistics, correlations and the query predicates. Fix the evidence behind the estimate before assuming that adding an index is the answer.

## Topic: Reading a query plan with EXPLAIN

**Definition:** EXPLAIN shows the plan the optimizer chose, as a tree of operations with cost estimates. PostgreSQL's EXPLAIN ANALYZE also runs the query and adds the real timings.

**Why:** It is how you find out whether an index (a lookup structure that speeds up searches) is used.

**Example:** As an illustrative PostgreSQL plan line, EXPLAIN on a hypothetical 10,000-row table could show Seq Scan on tenk1 (cost=0.00..445.00 rows=10000 width=244). Seq Scan means reading the whole table row by row. The two cost numbers are the estimated start-up cost and total cost. The 445 is 345 pages at 1.0 each plus 10,000 rows at 0.01 each. For these assumed cost inputs, 345 × 1.0 + 10,000 × 0.01 = 445. An actual fixture can produce different numbers. A selective WHERE unique1 = 42 may use an index; inspect its real output instead of expecting this illustration's costs.
```sql
EXPLAIN SELECT * FROM tenk1 WHERE unique1 = 42;
```

Worked case — investigate a slow recent-orders query.
Try first: state the filter, required order and row limit. In a disposable PostgreSQL 18 session, run the following original fixture. It deliberately creates no useful secondary index at first. Inputs are assumptions, not a production workload.

```sql
CREATE TEMP TABLE depth_orders AS
SELECT n AS id, n % 1000 AS customer_id,
       CASE WHEN n % 3 = 0 THEN 'paid' ELSE 'pending' END AS status,
       n AS created_at, repeat('x', 100) AS payload
FROM generate_series(1, 100000) AS n;
ANALYZE depth_orders;
EXPLAIN (ANALYZE, BUFFERS, FORMAT JSON)
SELECT id, created_at FROM depth_orders
WHERE customer_id = 42 AND status = 'paid'
ORDER BY created_at DESC, id DESC LIMIT 5;
CREATE INDEX depth_recent_orders
ON depth_orders(customer_id, status, created_at DESC, id DESC);
EXPLAIN (ANALYZE, BUFFERS, FORMAT JSON)
SELECT id, created_at FROM depth_orders
WHERE customer_id = 42 AND status = 'paid'
ORDER BY created_at DESC, id DESC LIMIT 5;
```

Check your reasoning: start at Limit, then inspect its child operations. Before the index, identify the scan, rows discarded and sort. Afterward, check whether an index scan supplies the filter and order directly. Compare estimated rows with actual rows and loops; for repeated nodes the displayed actual rows are per-loop averages. Parent buffer totals include children, so do not add them again. This temporary-table fixture uses local buffer counters; ordinary shared tables use shared counters. A buffer hit is not a fresh read from storage, and a buffer read can still be served by the operating system cache.
One captured PostgreSQL 18.7 run had this shape (estimates and buffer counts can change):
Before: Limit 5 -> top-N Sort -> Seq Scan, estimated 33 matching rows, actual 34, removed 99966.
After: Limit 5 -> Index Only Scan, actual 5, Heap Fetches 5.
The sort consumed the matching rows even though Limit returned only five. The index avoided scanning the unrelated rows and supplied the requested order; its name did not eliminate heap visibility checks.

Both queries must return the same IDs: 99042, 96042, 93042, 90042, 87042. The checker records the actual plans, buffers and execution times separately. No particular milliseconds, speed multiplier or identical plan on every installation is promised. Table visibility can still require heap visits for an index-only scan.
Experienced follow-up: if most customers now match most rows, the chosen plan can change. Re-test representative distributions and write/storage cost before recommending another index. If estimates are wrong, inspect statistics and correlations before blaming the scan method.

**Failure:** Costs are in arbitrary units that only make sense as a comparison between plans. A parent node's cost includes its children. EXPLAIN ANALYZE executes the statement, including writes and triggers: use safe test data. A rollback does not undo every possible effect, such as sequence advancement or an external side effect. MySQL has EXPLAIN too, with traditional, JSON and tree output formats, and the details of the output differ between databases.

Follow-up question: Why is EXPLAIN ANALYZE dangerous on a write statement?

Answer: It executes the statement and its effects. Use isolated test data; a rollback does not reverse every possible effect, such as sequence advancement or external work.

## Topic: Join algorithms

**Definition:** The same join can be run in different ways. A nested-loop join compares every row of one table with every row of the other and needs no index. A block nested-loop join does the same one block (a chunk of rows read from disk together) at a time. An indexed nested-loop join uses an index on the inner table. A merge join needs both inputs sorted on the join key (the column the two tables are matched on). A hash join builds a hash table (a lookup table keyed by a hash of the value) on one input.

**Why:** The right algorithm depends on table sizes, indexes and the join condition, and it is the optimizer's choice.

**Example:** The textbook's example: 5,000 student rows in 100 blocks and 10,000 takes rows in 400 blocks. A worst-case nested-loop join with student as the outer table needs 5,000 x 400 + 100 = 2,000,100 block transfers (disk reads). If the smaller table, student, fits in memory, it needs only 100 + 400 = 500.

**Failure:** A plain nested loop works for any join condition but is expensive. Merge and hash joins usually need equality conditions on the join keys. Interview answer: the database picks the algorithm, and you influence it with indexes and with queries that let the optimizer use them.

Follow-up question: Does the smaller table always have to be the first table written in SQL?

Answer: No. SQL text order does not generally force the physical inner/outer choice. The optimizer considers legal plans under the joins and predicates.

## Topic: MVCC cleanup and vacuum

**Definition:** PostgreSQL updates and deletes can leave old row versions. VACUUM reclaims versions that are no longer needed and performs other maintenance. ANALYZE collects statistics used by the planner; autovacuum automates eligible maintenance work.

**Why:** Knowing how a snapshot reads old data also requires understanding when that data can be removed.

**Example:** An update creates a newer visible version. A long-running transaction may still need an older snapshot, preventing some cleanup. After such snapshots end, vacuum can make eligible space reusable. Run EXPLAIN against fresh statistics when investigating estimates.

**Failure:** Ordinary VACUUM generally makes space reusable inside the table rather than returning all of it to the operating system. VACUUM FULL rewrites the table and needs stronger locking. Do not use it as a casual substitute for investigating long transactions and maintenance settings. Vacuum also has transaction-ID safety duties; do not disable it merely because a table looks small.

Follow-up question: Why can an idle transaction cause operational trouble?

Answer: An open transaction can retain a snapshot or locks, depending on what it has done. Keep transaction boundaries short and inspect the actual sessions before blaming the query plan.

## Topic: Connection pooling and transaction boundaries

**Definition:** A connection pool reuses a bounded set of database connections across application work. Session pooling assigns a server connection for a client session; transaction pooling can release it at transaction end.

**Why:** Connection reuse and bounded concurrency affect database load, but a pool must preserve the semantics of each unit of work.

**Example:** Every statement in one transaction must use the same checked-out connection until commit or rollback. In a transaction pool, do not assume the next transaction will receive that same server connection. Use transaction-local settings where appropriate and check the pooler's feature support.

**Failure:** A larger pool is not automatically faster; it can increase contention. Leaked connections and long transactions can exhaust the pool. PgBouncer transaction pooling has documented restrictions on session features; application pooling is not itself a substitute for transactions.

Follow-up question: Does sending BEGIN on one connection start a transaction on another?

Answer: No. PostgreSQL transaction state belongs to the connection. Passing unrelated queries through a pool without retaining the transaction connection can break the intended unit of work.

## Topic: Replication

**Definition:** Replication keeps copies of the same data on several servers. In a single-leader (primary-replica) setup, the leader (also called the primary) takes the writes and sends the changes to the replicas (the copies), which mostly serve reads.

**Why:** It gives availability (the service keeps working) when a machine fails, lower latency (shorter waiting time) when a copy is nearby, and more read capacity.

**Example:** One primary and two replicas. A write goes to the primary and is copied to both. Replicas can answer reads. If the primary fails, a replica has to be promoted, which needs a failover procedure (switching over to a backup). The number and placement of copies are design choices. Replication does not replace backups: accidental deletes can be copied too.

**Failure:** Synchronous replication waits for the configured acknowledgement from the selected standby or standbys. Data-loss and read-freshness guarantees depend on whether the setting waits for receipt, durable flush or replay, and on promoting a suitable up-to-date replica. Fence the old primary to avoid two leaders accepting writes. Asynchronous replication can lag and lose recent acknowledged writes on failover. Multi-leader designs need explicit conflict handling.

Follow-up question: Can a synchronous setup still lose acknowledged data after a poor promotion choice?

Answer: Yes. Its guarantee depends on the configured acknowledgement and the chosen up-to-date standby, with the old primary prevented from continuing as another writer.

## Topic: Partitioning and sharding

**Definition:** Partitioning splits a table into pieces. Horizontal partitioning splits by rows. A horizontal partition, often kept on its own server, is called a shard. Vertical partitioning splits by columns.

**Why:** One machine eventually cannot hold all the data or take all the load. Shards also make tables and indexes smaller.

**Example:** In a toy routing example, assume h(user_id) = user_id and choose one of 3 shards with h(user_id) mod 3 (the remainder after dividing by 3), the user with id 7 goes to node 1, and the user with id 9 goes to node 0. A lookup of one user visits one node. A range query on user_id from 7 to 9 has to ask all three. With range partitioning (each node holds a range of values) and a partitioning vector [5, 11], value 2 goes to node 0, value 8 to node 1 and value 20 to node 2, so a range query touches only a few nodes.
```text
hash: a known point key routes to its shard; ranges may need several or all shards
range: the bounds determine which shards overlap; a wide range can still reach all shards
```

**Failure:** Sharding makes queries more complex. A query that joins across shards is harder, backups need coordination, and schema changes (changes to the table layout) are harder. Replication copies the same data, and sharding splits different data. They are often combined, with each shard replicated. A commonly given advice is to shard only after cheaper optimizations have been tried.

Follow-up question: What makes a good shard key harder than choosing a hash function?

Answer: It must fit routing and transaction needs while avoiding skew and difficult cross-shard work. Plan for growth, rebalancing and hot keys.

## Topic: The CAP theorem

**Definition:** During a network partition, a distributed store cannot guarantee both linearizable operations (behaving like one up-to-date copy with real-time ordering) and availability of every operation at every non-failing node. A partition means communication between some nodes can be lost or delayed.

**Why:** It forces a design decision for when the network splits (a network partition).

**Example:** Two data centres lose their connection. If a client writes to one, the system must choose. It can refuse requests that could not be consistent (keep consistency, lose availability), or answer from each side with possibly different data (keep availability, risk inconsistency). Without a partition, a system can have both.

Practice ladder — try before checking.
Prompt: A replica serves an older order after the primary confirms it. What evidence and requirement do you need?
Check: Check which server answered, replication progress and the required read-after-write guarantee. Replication lag is different from a failed commit or a missing cache invalidation.
Change the requirement: A synchronous label alone is insufficient: name the acknowledgement setting, read target and failover choice before promising freshness or no acknowledged-data loss.

**Failure:** "Pick any two of three" is misleading. Partitions cannot be avoided in a real distributed system, so partition tolerance is generally required and the real choice is between consistency and availability while a partition lasts. CAP consistency (latest write) is not the same as ACID consistency (constraints hold), and CAP availability is not the same as high availability. A refinement, PACELC, adds that even without a partition there is a trade-off between latency (waiting time) and consistency.

Follow-up question: Does returning errors on one side of a partition satisfy CAP availability?

Answer: No. Availability in that model requires operations to complete, not merely receive an error. State the model and the specific operation when explaining the trade-off.

## Questions

### What does the query optimizer do?

It takes the many equivalent ways to run a query and picks the one with the lowest estimated cost, using statistics from the catalog.

### What do the two numbers in an EXPLAIN cost, such as cost=0.00..445.00, mean?

The estimated start-up cost (before the first row can be returned) and the estimated total cost, in arbitrary units used to compare plans.

### What is the difference between synchronous and asynchronous replication?

Synchronous waits for the copies before committing, with guarantees depending on the acknowledgement setting and the replica chosen for promotion; waiting can increase write latency. Asynchronous does not wait for a standby acknowledgement, reducing that wait but permitting lag and possible loss of recent transactions on failover.

### What is the difference between replication and sharding?

Replication copies the same data to several nodes for availability and read capacity. Sharding splits different data across nodes for capacity.

### State the CAP theorem.

During a network partition, the model does not allow both linearizable operations and every operation completing at every non-failing node. Rejecting a request to preserve consistency sacrifices availability for that operation; returning an error is not a trick that satisfies both guarantees.

## Mistakes

- Saying CAP means you can pick any two of the three. Partition tolerance is generally required in a distributed system; the choice is consistency or availability during a partition.
- Treating replication and sharding as the same thing. One copies data, the other splits it.
- Assuming the optimizer knows the true cost. It picks the lowest estimated cost, using statistics that can be inaccurate.

## Quiz

### Instructors: 1,000 rows, 20 in Music. Teaches: 4,000 rows, about 4 per instructor. Which plan creates the smaller intermediate result?

- [ ] Join instructor and teaches first, then filter on Music
- [x] Filter instructor to Music first, then join with teaches
- [ ] Both create the same intermediate result
- [ ] Neither: the optimizer ignores the filter

Explanation: Joining first creates 4,000 rows before filtering. Filtering first leaves 20 rows to join and gives 80 rows directly. Pushing selections down shrinks the work.

### An EXPLAIN line reads Seq Scan on t (cost=0.00..445.00 rows=10000). What is 445.00?

- [ ] The number of milliseconds
- [x] The estimated total cost, in the planner's units
- [ ] The number of rows
- [ ] The number of pages

Explanation: The first number (0.00) is the estimated start-up cost and the second (445.00) the estimated total cost. They are units for comparing plans, not time.

### With hash partitioning on user_id across 3 nodes, which query is cheapest?

- [ ] A range query on user_id from 1 to 1000
- [x] A lookup of one user by user_id
- [ ] A full scan
- [ ] They all cost the same

Explanation: A point query hashes to one node. A range usually cannot be routed to one hash shard from its endpoints alone. The shards touched depend on the actual values and partition scheme; the illustrated range spans all three.

### Asynchronous replication: the primary commits a transaction and then fails before the replica gets it. What can happen?

- [ ] Nothing: the replica always has it
- [x] The transaction can be lost when the replica is promoted
- [ ] The replica refuses to start
- [ ] Both servers hold two copies

Explanation: Asynchronous replication does not wait for the replica, so a failover can lose the latest committed transactions. Configured synchronous acknowledgement can protect the acknowledged data on the appropriate replica; promotion, storage and fencing assumptions still matter.

### During a network partition, a distributed store must choose between:

- [ ] Consistency and partition tolerance
- [ ] Availability and partition tolerance
- [x] Consistency and availability
- [ ] Speed and cost

Explanation: Partitions cannot be avoided, so tolerating them is generally required. While the partition lasts, the system either refuses some requests to stay consistent or answers them and risks inconsistent data.

## Diagram

```json
{ "kind": "flow", "caption": "How a query gets its plan.", "steps": [{ "label": "Parse and translate to relational algebra" }, { "label": "Generate equivalent plans" }, { "label": "Estimate each cost from statistics" }, { "label": "Pick the cheapest plan" }, { "label": "Evaluate it" }] }
```

## Diagram

```json
{ "kind": "graph", "caption": "Single-leader replication: writes go to the primary, which sends the changes to the replicas. Replicas serve reads.", "nodes": [{ "id": "client", "label": "Application", "x": 12, "y": 50 }, { "id": "primary", "label": "Primary", "x": 45, "y": 50 }, { "id": "r1", "label": "Replica 1", "x": 85, "y": 22 }, { "id": "r2", "label": "Replica 2", "x": 85, "y": 78 }], "edges": [{ "from": "client", "to": "primary", "label": "writes" }, { "from": "primary", "to": "r1", "label": "changes" }, { "from": "primary", "to": "r2", "label": "changes" }] }
```
