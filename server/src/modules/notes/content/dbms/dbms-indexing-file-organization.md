---
id: dbms-indexing-file-organization
title: Indexing & File Organization
lastChecked: 2026-11-10
next: dbms-sql
roadmapSteps: backend:database-design
---

<!-- Published 10 Nov 2026 WITHOUT an outside reader (none has agreed yet; see docs/content/SOURCES.md). lastChecked is the date this section was checked against its sources by the author, not by a second person.
     Written from docs/content/source-notes/dbms-batch-c.md (S1c slides ch13 and ch14, S2c PostgreSQL index types and EXPLAIN, S8c MySQL clustered indexes, S7c Use The Index Luke and Wikipedia B+ tree).
     Claims and sources: docs/content/SOURCES.md (rows for dbms-indexing-file-organization). When an outside reader has gone through it, fill the "Checked by" cells of those rows. -->

<!-- Phase 3.1 technical self-review: 22 December 2026. Independent human review and release approval remain pending. Sources, interview-depth choices and executable evidence: docs/content/source-notes/dbms-phase31.md. Historical publication metadata above is retained. -->

<!-- Applied-depth follow-up: worked cases and practice ladders; sources/checks in docs/content/source-notes/phase3-applied-depth.md. Independent review/publication remain pending. -->

## Overview

An index is an access structure that can help the database find rows without reading the whole table. Interviewers ask about it because the B+ tree (a balanced, many-branched search tree), clustered versus secondary indexes, and the order of columns in a multi-column index decide whether a query takes milliseconds or minutes. After this section you can explain how a B+ tree lookup works and why it stays shallow, say what an index costs, choose the column order of a composite index, and compare B+ tree and hash indexes.

## Topic: What an index is and what it costs

**Definition:** An index is an access structure that organizes search keys with references to the matching records. A secondary index is extra data maintained alongside the table; in a clustered organization the table records themselves live in the index leaves. Not every index is sorted.

**Why:** Without a suitable index, finding matching rows may require a full table scan. An appropriate index can narrow the search, but the optimizer (the part that chooses how to run a query) still selects a plan from the query, statistics and estimated cost. Having an index does not guarantee that it will be used.

**Example:** Assume a table of 1,000,000 students, one matching `roll_no = 42`, and a secondary B+ tree index. If the optimizer chooses an index scan, it can follow the index to the matching row instead of scanning the table. The table size alone does not tell us the exact number of page reads: the chosen plan, index structure, cache and database implementation matter. Use `EXPLAIN` to inspect the plan, and measured execution with buffer information when available to investigate actual work. This is an illustrative lookup, not a measured block-count claim.
```sql
CREATE INDEX idx_student_roll ON student (roll_no);
```

**Failure:** An index is not free. It takes space and adds maintenance work when data changes. The exact work depends on the index type and database implementation. Too many indexes slow down writes. Also, when a query needs a large part of the table anyway, a full scan (reading every row) can be the cheapest plan.

Follow-up question: Why might the optimizer ignore a usable index?

Answer: The query may need many rows, and scattered row fetches can cost more than a scan. Compare the real plan and statistics before forcing an access path.

## Topic: B+ tree

**Definition:** A B+ tree is a balanced tree where all leaves (the bottom nodes) are at the same depth. Internal nodes (the nodes above the leaves) only route the search by key ranges. The leaves hold the keys with pointers to the rows (in a B+ tree file organization they hold the rows themselves), and each leaf points to the next leaf in key order.

**Why:** A B+ tree can stay shallow because one node holds many keys or child references. The actual capacity depends on page size, key size, entry format and occupancy.

**Example:** To find 45 in a tree whose root (the top node) has keys 30 and 60: 45 is at least 30 and below 60, so go to the middle child, a leaf holding 30, 40, 50. Look inside the leaf for 45. It is not there, so there is no such row. For a toy height estimate, assume every non-root internal node has at least 50 children, every leaf has at least 50 entries, and an internal root has at least 2 children. A five-level tree would then need at least 2 × 50 × 50 × 50 × 50 = 12,500,000 entries, so 1,000,000 entries need no more than four levels under these assumptions. This is a model, not a measured PostgreSQL tree height.

**Failure:** Each node access can be a disk read, which is why 4 versus 20 matters. Inserting into a full leaf splits it and pushes a key up to the parent. Splits can reach the root and make the tree one level taller. Deleting from a node that gets too empty merges it with a neighbour or borrows entries from it. A B+ tree is not a binary tree, and it differs from the textbook B-tree organization, where data entries may also be stored in internal nodes. B+ internal separator keys route searches; the data entries remain in the leaves.

Follow-up question: Does the toy height estimate tell you the actual PostgreSQL page reads?

Answer: No. Capacity, occupancy, cached pages and the need for table-row visits all matter. Treat the model as an explanation, then measure the actual workload.

## Topic: Range queries and which searches an index helps

**Definition:** A B+ tree on a column supports equality (exact match), range (between two values) and sorted-order searches on that column, because the leaves are sorted and linked.

**Why:** After finding the first matching leaf entry, the database follows the leaf links until the range ends. It does not go back to the root.

**Example:** WHERE marks BETWEEN 80 AND 90 finds the leaf entry for 80 and reads along the leaves until it passes 90. PostgreSQL's B-tree (its name for this kind of index) supports =, <, <=, >=, > and also BETWEEN, IN, IS NULL and IS NOT NULL.
```sql
SELECT * FROM student WHERE marks BETWEEN 80 AND 90;
```

**Failure:** In PostgreSQL, a B-tree can serve a LIKE pattern only when it starts with fixed text, such as 'Ra%'. A pattern like '%rao' has no fixed prefix to narrow a normal B-tree range. Prefix LIKE searches also depend on collation: PostgreSQL may need a pattern operator class outside the C locale. This is different from saying no index scan of any kind is possible.

Follow-up question: Why might a prefix LIKE query need a different operator class?

Answer: Text ordering depends on collation. PostgreSQL documents pattern operator classes for applicable prefix searches outside the C locale.

## Topic: Clustered and secondary indexes

**Definition:** In a clustering index, the order of the index decides the order in which the rows are stored. A secondary (non-clustering) index has an order different from the stored order. MySQL's InnoDB stores the table as a clustered index, normally on the primary key (the column or columns that identify each row).

**Why:** In InnoDB, a clustered lookup goes straight to the row, and a secondary index lookup needs an extra step to reach the row.

**Example:** In InnoDB, a secondary index on email stores each email together with the row's primary key. Finding a student by email searches the email index to get the primary key, then searches the clustered index with that key to get the full row. Without a declared primary key, InnoDB uses the first UNIQUE index whose columns are all NOT NULL, and if there is none it creates a hidden row id.

**Failure:** InnoDB secondary entries contain the primary key, so a wide primary key can increase secondary-index storage. A covering secondary index can answer some queries without fetching the full clustered row. PostgreSQL normally stores table rows separately from indexes; its CLUSTER command can reorder a table once but does not continuously maintain that order. Dense versus sparse describes the textbook organization; a partial index intentionally indexes only rows matching its predicate.

Follow-up question: Does PostgreSQL CLUSTER behave like an always-maintained InnoDB primary-key layout?

Answer: No. CLUSTER physically reorders a PostgreSQL table as an operation; later writes are not kept in that order automatically.

## Topic: Composite (multi-column) indexes

**Definition:** A composite index indexes more than one column. For a B-tree on (last_name, first_name), entries are ordered by last_name and then by first_name within equal last names. Other index methods have different rules.

**Why:** Leading equality conditions often narrow a B-tree scan efficiently, but a missing leading condition does not make every later-column query unable to use the index.

**Example:** On person(last_name, first_name), WHERE last_name = 'Rao' fixes the leading key, and adding first_name can narrow the search further. PostgreSQL 18 can also use later-column conditions. When few distinct leading values exist, skip scan can repeat smaller searches for those values. When many exist, a table scan may be cheaper.
```sql
CREATE INDEX idx_name ON person (last_name, first_name);
```
Compare EXPLAIN output for the actual data and query; index eligibility is different from the plan the optimizer chooses.

**Failure:** Choose column order from equality/range filters, ordering, selectivity and the wider query workload. Do not use a universal "most selective first" or "later columns can never be used" rule. Check write/storage cost and measured plans before adding another index.

Follow-up question: When is a later-column condition worth checking with an existing composite B-tree?

Answer: Check the real PostgreSQL 18 plan, especially with few distinct leading values where skip scan may help. Do not assume either automatic benefit or automatic ineligibility.

## Topic: Covering, partial and expression indexes

**Definition:** A covering index contains the columns a query needs. A partial index includes only rows matching a predicate (its condition). An expression index stores a derived key, such as lower(name), rather than only the original column.

**Why:** An index should match the actual query and workload rather than simply exist on a related column.

**Example:** In PostgreSQL, INCLUDE can add payload columns to an index, a WHERE clause can restrict indexed rows, and an index on lower(name) can support a matching expression search. Inspect EXPLAIN for the corresponding query.

**Failure:** A covering index does not guarantee zero heap visits: PostgreSQL also checks row visibility, often using the visibility map (which records pages whose rows are visible to all relevant transactions). A partial index needs a query predicate the planner can establish implies the index predicate. Expressions and extra columns add maintenance cost.

Follow-up question: Can a query use a partial index just because the table has one?

Answer: No. Its condition must make the relevant rows eligible for that partial index, in a form the planner can recognize.

## Topic: Hash index and hashing

**Definition:** A hash index applies a hash function (a rule that turns a key into a number) to the search key to pick a bucket, a block that holds the matching entries. Different keys can land in the same bucket, so the bucket is searched.

**Why:** For a lookup of one exact value it goes almost straight to the bucket without descending a tree.

**Example:** WHERE roll_no = 42 hashes 42 to a bucket and reads it. WHERE roll_no BETWEEN 40 AND 50 cannot use the hash index, because hashing destroys the order of the keys. PostgreSQL's hash index stores a 32-bit hash and supports equality only.

**Failure:** Static hashing has a fixed number of buckets. With too few, buckets overflow into chains, and with too many, space is wasted. Dynamic schemes (linear and extendable hashing) change the number of buckets as the table grows. If range queries are common, use an ordered index. The current PostgreSQL manual lists Hash as an equality-only index type.

Follow-up question: Why is a B-tree still useful for exact equality if a hash index exists?

Answer: One B-tree can also serve ranges and ordering. Compare workload, write/storage cost and measured plans rather than declaring one structure always faster.

## Topic: How rows are stored: file organization

**Definition:** A file organization is the way records are placed in a file. In a heap file (an unordered pile) a record goes anywhere there is room. In a sequential file records are ordered by a key. A hash file puts a record in the block chosen by hashing its key. In a B+ tree file organization the leaves hold the records themselves.

**Why:** The layout decides which accesses are cheap. A heap can be searched by scanning it; an index may make selective searches cheaper. A sorted file is cheap to scan in order.

**Example:** A heap table with 1,000 blocks and no index may have to read up to all 1,000 blocks for a single lookup. Table partitioning (splitting a big table into smaller parts) is a related idea: a transactions table split into one table per year lets a query with year = 2019 read only that year's partition.

Practice ladder — try before checking.
Prompt: An index exists but a query still scans the table. Is the database broken?
Check: Not necessarily. Check predicate compatibility, selectivity, table size, statistics and the actual chosen plan. Index eligibility does not require the planner to use it.
Change the requirement: After adding a covering index, inspect visibility-related heap fetches and write cost too; extra columns do not promise zero table access or a faster total workload.

**Failure:** Inserts into a sequential file that do not fit in the right block go to an overflow block, and the file is reorganized from time to time. The system catalog (data dictionary) stores metadata (data about the data) about all of this: relation and column definitions, views, constraints, statistics such as row counts, and which indexes exist.

Follow-up question: Does partitioning eliminate the need for indexes?

Answer: No. Pruning can remove unrelated partitions, while each remaining partition may still need an efficient access path. Verify both pruning and row access in the plan.

## Questions

### What is an index and what does it cost?

An access structure that can help find rows without a full table scan. Ordered indexes can also support ranges and ordering. Indexes cost space and maintenance work; the optimizer may still prefer a table scan.

### How does a B+ tree lookup work, and why is it fast?

Start at the root, follow the child whose key range contains the value, repeat down to a leaf, then look in the leaf. Each node holds many entries, so relatively few levels can address many rows. A height estimate needs explicit assumptions about page capacity and occupancy; it is not a fixed fact about every engine.

### What is the difference between a B-tree and a B+ tree?

In the textbook B+ organization, data entries are in linked leaves and internal separator keys route searches. A textbook B-tree can also store data entries in internal nodes. Focus on this data-placement distinction rather than claiming every implementation has an identical layout.

### How do you choose the column order of a composite index?

Start from the query workload: equality filters, range filters, sort order and selectivity. Leading equality predicates often narrow a B-tree scan well, while PostgreSQL 18 can also use later-column conditions, including skip scan when worthwhile. Compare actual EXPLAIN plans and write/storage cost.

### When would you use a hash index instead of a B+ tree?

When your queries are exact-match lookups, hashing is generally good for them. A B+ tree also handles equality, plus ranges and sorted output, which a hash index cannot.

## Mistakes

- Saying an index always makes a query faster. It slows writes and costs space, and a full scan can be the best plan when much of the table is needed.
- Saying an index on (a, b) can never serve a filter on b alone. PostgreSQL 18 can consider it; efficiency and plan choice depend on the data and available alternatives.
- Saying a B-tree is a binary tree. It is a balanced tree where each node holds many entries.

## Quiz

### Under the stated toy assumptions (at least 50 children per non-root internal node and 50 entries per leaf), what is the tightest listed upper bound on levels with 1,000,000 entries?

- [ ] About 1
- [x] About 4
- [ ] About 20
- [ ] About 1,000

Explanation: A five-level tree would require at least 2 × 50 × 50 × 50 × 50 = 12,500,000 entries. One million cannot require that height under these assumptions, so four levels is the upper bound in this model, not a universal database measurement.

### A composite index exists on person(last_name, first_name). Which filter directly constrains its leading sort column by equality?

- [ ] WHERE first_name = 'Asha'
- [x] WHERE last_name = 'Rao'
- [ ] WHERE last_name LIKE '%rao'
- [ ] WHERE city = 'Pune'

Explanation: The index is sorted by last_name first, so a filter on last_name can use it. The other options do not impose that leading equality condition. This does not mean every other option is ineligible for all index access: PostgreSQL 18 can consider later-column predicates too.

### Why are the leaf nodes of a B+ tree linked to each other?

- [ ] To make deletes faster
- [x] To make range scans and sorted reads simple
- [ ] To let two trees share a root
- [ ] To keep the tree balanced

Explanation: After finding the first matching leaf entry, a range scan just follows the links until the range ends, without going back up the tree.

### In MySQL InnoDB, what does a secondary index entry contain?

- [ ] A pointer to the physical block of the row
- [x] The indexed columns plus the row's primary key
- [ ] A copy of the whole row
- [ ] Only the row number

Explanation: InnoDB looks up the primary key in the secondary index, then searches the clustered index with it to get the full row. That is why a long primary key makes secondary indexes larger.

### Which search can a hash index NOT serve?

- [ ] WHERE roll_no = 42
- [ ] WHERE roll_no = 7
- [x] WHERE roll_no BETWEEN 40 AND 50
- [ ] WHERE roll_no = 1000

Explanation: A hash function scatters keys, so neighbouring values are in unrelated buckets. Only exact-match lookups work.

## Diagram

```json
{ "kind": "graph", "caption": "A small B+ tree. The root keys 30 and 60 split the keys into three leaves. The leaves are linked in order, so a range scan follows the links.", "nodes": [{ "id": "root", "label": "Root: 30 | 60", "x": 50, "y": 12 }, { "id": "l1", "label": "Leaf: 10 20", "x": 15, "y": 75 }, { "id": "l2", "label": "Leaf: 30 40 50", "x": 50, "y": 75 }, { "id": "l3", "label": "Leaf: 60 70 80", "x": 85, "y": 75 }], "edges": [{ "from": "root", "to": "l1", "label": "below 30" }, { "from": "root", "to": "l2", "label": "30 to 59" }, { "from": "root", "to": "l3", "label": "60 and up" }, { "from": "l1", "to": "l2", "label": "next" }, { "from": "l2", "to": "l3", "label": "next" }] }
```
