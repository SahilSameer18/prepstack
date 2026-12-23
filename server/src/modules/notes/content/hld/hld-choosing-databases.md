---
id: hld-choosing-databases
title: Choosing a Database
lastChecked: 2026-11-13
next: hld-replication-partitioning
roadmapSteps: backend:database-design, java-spring:spring-rest-api
---

<!-- Published 13 Nov 2026 WITHOUT an outside reader (none has agreed yet; see docs/content/SOURCES.md). lastChecked is the date the author checked this section against its sources, and AI reviewers read it (two for accuracy, one for plain words); no second person did. Written from docs/content/source-notes/hld-drafts.md and hld-phase1.md. Historical numbers: docs/content/checks/hld-check.py. Phase 3.5 technical revision: docs/content/source-notes/hld-phase35.md; current examples: docs/content/checks/hld-foundations-check.py. Independent human review and publication remain pending. Claims: docs/content/SOURCES.md. -->

## Overview

Choose a database from the data rules and access patterns, not from a product logo. Start with the exact reads and writes, the operations that must succeed together and the expected size. A relational database is a useful baseline when relationships and transactions matter. Other stores suit different access paths, but each adds limits and operational work. This section compares the main models and shows how schema design follows a query. For 0–4 YOE, explain one sound choice and its trade-offs before adding several databases.

## Topic: Start from the questions, not the product

**Definition:** An access pattern states how data is read or changed: lookup by ID, ordered range, search, aggregation or relationship traversal. A data model describes records, relationships and constraints.

**Why:** The same entities can be stored in different ways. The useful choice supports important operations without breaking data rules or creating unnecessary operational cost.

**Example:** For orders, list “create order and items together”, “latest orders for one customer” and “lookup by order ID”. These requirements suggest transactions plus indexes, before any need for sharding.

Follow-up — When add a second store? Only for an unmet access need with an explicit synchronization and failure plan.

Worked case — change a customer field while releases overlap. Assumptions: old code reads name; new code can read display_name with a fallback to name. Start with name=Ada and display_name absent. Expand the schema, then make new writes update both fields in one database transaction. A bounded backfill fills display_name only when it is still absent. If a user changes their name before their row is backfilled, preserve the newer value rather than overwriting it from a stale snapshot. Verify missing rows and mismatches before switching all reads. Check: old and new readers both see Ada initially and the same new value after a compatible write; backfill retries do not erase it. Rollback to old code still works before contraction. Follow-up: once the old field is dropped, rolling back to an old reader is no longer a safe recovery; treat contraction as a separate release decision.

**Failure:** Read/write ratio alone cannot choose a store. Include skew, record size, transaction boundaries, team skills and backup/restore needs.

## Topic: Relational tables, SQL and transactions

**Definition:** Relational databases store related rows and support declarative SQL queries. Constraints enforce selected data rules. A transaction groups operations with the database’s chosen atomicity and isolation guarantees.

**Why:** Joins avoid keeping every relationship duplicated in application-managed copies. Transactions can keep an order and its items consistent within one database boundary.

**Example:** orders(id, customer_id, created_at) and order_items(order_id, sku, quantity) separate orders from their items. A foreign key can reject an item for a missing order; a transaction can create both together.

Follow-up — Can a database transaction include charging an outside payment provider? Not automatically. Use a defined cross-system workflow and deduplicate retries.

**Failure:** “SQL” does not mean every read is serializable or every query is cheap. An index can be ordered, hashed or specialized depending on the engine/type; each adds write and storage work.

## Topic: Key-value stores (Dynamo)

**Definition:** A key-value model retrieves a value by key. The 2007 Dynamo paper exposes get(key) and put(key, context, object), and keeps concurrent versions for application reconciliation. That paper is not the present-day DynamoDB product contract.

**Why:** Key lookup suits sessions or objects when the key is already known. Secondary searches and transactions vary by product; they are not properties of every key-value system.

**Example:** Store user:17 as an opaque profile value in the paper-style model. Fetching it is simple; listing all users in a city needs another maintained access path.

Follow-up — What if the value must be queried by several fields? Compare secondary indexes, a separate projection or a different primary model, including synchronization cost.

**Failure:** A huge frequently updated value can become a hot key. Replacing it without a concurrency rule can overwrite another client’s changes.

## Topic: Wide-column stores (Bigtable and Cassandra)

**Definition:** Wide-column stores arrange data by row or partition keys with ordered columns/rows inside the model’s boundaries. Bigtable uses sorted row ranges called tablets. Cassandra uses a partition key for replica placement and clustering columns for order within a partition.

**Why:** A query-shaped partition can make a bounded read efficient without a cross-cluster join. The partition must stay within useful size and traffic limits.

**Example:** For recent messages, consider a partition by (conversation_id, month) and order by message time plus unique ID. Monthly buckets bound growth, but reading across months needs more than one query. This is a design sketch, not executable CQL.

Follow-up — Why does the partition include a time bucket? To bound growth; explain the extra reads at bucket boundaries and how a hot conversation is handled.

**Failure:** One partition per user forever can grow without bound. A partition is served by a replica set, not necessarily exactly one machine.

## Topic: Document and graph stores

**Definition:** A document model stores nested records with embedding or references. A property graph stores nodes, relationships and their properties. Product-level validation, indexes and transaction support must be checked separately.

**Why:** MongoDB’s guidance groups data accessed together. Graph traversal can express connected-data queries naturally, but does not make every relationship query faster than SQL.

**Example:** Embed a bounded set of shipping addresses commonly read with a customer. Reference an unbounded event history instead. A graph can represent people and FOLLOWS relationships for bounded multi-hop exploration.

Follow-up — What changes the choice? Expected traversal depth, result size, update patterns, index support and measured query cost.

**Failure:** Flexible documents still need application rules and migration. Unlimited embedding can create oversized hot records; unbounded graph traversal can explore too much.

## Topic: A globally consistent relational database (Spanner)

**Definition:** Spanner is a distributed relational database. Its serializable read-write transactions provide external consistency: transaction ordering respects real-time completion. TrueTime represents clock uncertainty as an interval.

**Why:** Global correctness is not achieved by assuming perfectly synchronized clocks. Replication protocols and transaction rules still do the coordination.

**Example:** Commit wait delays visibility until TrueTime can establish that the chosen commit timestamp is in the past. It does not wait for the uncertainty interval to shrink to zero.

Follow-up — When would you justify it? State the cross-region data rules and availability needs, then compare latency, cost and operational alternatives.

**Failure:** Different transaction/read options have different guarantees. Network distance and coordination still cost time; a global database is not a default requirement for a small application.

## Topic: Design the tables for the queries

**Definition:** Schema and index design start from important queries and invariants. An index is an additional access path with storage and write cost; copying data for a query is a maintained projection, not free duplication.

**Why:** A good access path reduces scanned or sorted data. Every extra projection needs an update and repair policy.

**Example:** For a customer’s latest orders, an ordered index on (customer_id, created_at, id) can support filtering and a stable order. Assumption: one billion 200-byte rows plus a fictional 16-byte index entry per row require 200 GB + 16 GB = 216 GB, before real engine overhead.

Follow-up — What if the query changes to all customers’ latest orders? The old leading customer key may no longer provide the required access path.

**Failure:** A column list alone is not a performance proof. Check actual plans, selectivity, tie-breaking, write cost and growth using representative data.

## Topic: Schema changes and safe migration

**Definition:** A schema migration changes the stored shape while software may still be running. Expand–migrate–contract first adds a compatible shape, then moves and validates data, and only later removes the old shape.

**Why:** Old and new application versions can overlap during deployment. A destructive rename or long locking change can break working requests and make rollback impossible.

**Example:** Add a nullable display_name column; release readers that tolerate it being absent; write compatible values; backfill bounded batches; verify results; switch reads; remove the old field only after old readers and the rollback window are gone.

Follow-up — How do you know it is safe to contract? Check data completeness, constraints, old-version traffic and rollback needs, rather than using a calendar date alone.

Practice ladder — Choose a store for the stated queries and constraints. Trace the field migration. For a 2–4 YOE follow-up, pause the backfill, change a row and explain safe retry and rollback.

**Failure:** Database DDL can take locks. Test the exact engine/version and table size; adding a field is not universally instant. A failed backfill must be restartable without overwriting newer user changes.

## Questions

### When add a second store?

Only for an unmet access need with an explicit synchronization and failure plan.

### Can a database transaction include charging an outside payment provider?

Not automatically. Use a defined cross-system workflow and deduplicate retries.

### What if the value must be queried by several fields?

Compare secondary indexes, a separate projection or a different primary model, including synchronization cost.

### Why does the partition include a time bucket?

To bound growth; explain the extra reads at bucket boundaries and how a hot conversation is handled.

## Mistakes

- Naming a component without explaining the request path, data rule and trade-off it supports.
- Treating an example, product setting or simplified model as a universal correctness or performance guarantee.
- Ignoring retries, stale state or the recovery boundary when a dependency or release fails.

## Quiz

### Which operations does a client mainly use in Dynamo's interface?

- [ ] SQL joins and transactions
- [x] get(key) and put(key, context, object)
- [ ] Graph traversals
- [ ] Range scans over sorted rows

Explanation: Dynamo's interface is get and put on keys; the value is opaque to the store.

### Why is a bounded query-shaped partition useful in the Cassandra-style example?

- [ ] Because joins are faster than in SQL
- [ ] Because tables take no disk space
- [x] Because there are no joins, and a read of one partition is the cheap case
- [ ] Because sorting is done by the client

Explanation: The partition provides the data/order needed for that access pattern. Its size, skew and replica placement still need limits.

### In the made-up example, 1 billion rows of 200 bytes plus a 16 byte index per row is how much in all?

- [ ] 200 GB
- [ ] 16 GB
- [x] 216 GB
- [ ] 2,160 GB

Explanation: 200 GB of rows plus 1,000,000,000 × 16 bytes = 16 GB of index is 216 GB.

### What does MongoDB's data-modeling guidance say about what to store together?

- [ ] Data that has the same type
- [ ] Data with the same author
- [x] Data that is accessed together
- [ ] Data that is updated least

Explanation: The official pages say so, using embedding or references.

### Which property does Spanner's paper claim for transactions?

- [ ] Eventual consistency only
- [x] External consistency, using TrueTime
- [ ] No transactions at all
- [ ] Consistency only inside one data centre

Explanation: Spanner’s serializable read-write transactions use TrueTime and coordination for external consistency; other read/transaction options have their own guarantees.

## Diagram

```json
{
  "kind": "layers",
  "caption": "A decision ladder, read from the top. Start with the questions and let each answer narrow the kind of store: first the shape of the data, then the exact reads and writes, then how fresh a read must be, then the size, and only last a product name.",
  "layers": [
    {
      "label": "1. Shape of the data: rows with links, one blob per key, nested record, or web of links?"
    },
    {
      "label": "2. Exact reads and writes: by key, by range, by many fields, by walking links?"
    },
    {
      "label": "3. Read to write ratio and how fresh a read must be"
    },
    {
      "label": "4. Size and request rate (do the numbers first)"
    },
    {
      "label": "5. Pick the kind of store, then a product, and name what you give up"
    }
  ]
}
```

## Diagram

```json
{
  "kind": "graph",
  "caption": "Two assumed data models: normalized order/item tables can be joined; an opaque key-value model returns one value by key. Real products may add secondary indexes or queries, so this drawing is not a limit on every key-value database.",
  "groups": [
    {
      "id": "t",
      "label": "Relational tables"
    },
    {
      "id": "k",
      "label": "Key-value store"
    }
  ],
  "nodes": [
    {
      "id": "app",
      "label": "App",
      "x": 8,
      "y": 50,
      "shape": "client"
    },
    {
      "id": "o",
      "label": "Orders table",
      "x": 45,
      "y": 14,
      "shape": "database",
      "group": "t"
    },
    {
      "id": "i",
      "label": "Items table",
      "x": 80,
      "y": 14,
      "shape": "database",
      "group": "t"
    },
    {
      "id": "kv",
      "label": "user:17 = one value",
      "x": 55,
      "y": 80,
      "shape": "database",
      "group": "k"
    }
  ],
  "edges": [
    {
      "from": "app",
      "to": "o",
      "step": 1,
      "label": "by user id"
    },
    {
      "from": "o",
      "to": "i",
      "step": 2,
      "label": "join"
    },
    {
      "from": "app",
      "to": "kv",
      "step": 1,
      "label": "get"
    }
  ]
}
```
