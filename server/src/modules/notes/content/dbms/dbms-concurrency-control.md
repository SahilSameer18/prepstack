---
id: dbms-concurrency-control
title: Concurrency Control
lastChecked: 2026-11-10
next: dbms-indexing-file-organization
roadmapSteps: backend:database-design
---

<!-- Published 10 Nov 2026 WITHOUT an outside reader (none has agreed yet; see docs/content/SOURCES.md). lastChecked is the date this section was checked against its sources by the author, not by a second person.
     Written from docs/content/source-notes/dbms-batch-b.md (S1b slides ch17 and ch18, S2b PostgreSQL docs 13.1 to 13.3, S8b MySQL manual, S7b Wikipedia).
     Claims and sources: docs/content/SOURCES.md (rows for dbms-concurrency-control). When an outside reader has gone through it, fill the "Checked by" cells of those rows. -->

<!-- Phase 3.1 technical self-review: 22 December 2026. Independent human review and release approval remain pending. Sources, interview-depth choices and executable evidence: docs/content/source-notes/dbms-phase31.md. Historical publication metadata above is retained. -->

<!-- Applied-depth follow-up: worked cases and practice ladders; sources/checks in docs/content/source-notes/phase3-applied-depth.md. Independent review/publication remain pending. -->

## Overview

Concurrency control is how a database lets many transactions run at once without them corrupting each other's data. Interviewers ask about it because locks, deadlocks (transactions stuck waiting for each other), isolation levels (how much transactions are kept apart) and versions are where real systems differ most, and a safe-sounding answer is often wrong for a particular database. After this section you can explain two-phase locking, handle a deadlock, name the three read problems and which isolation level stops each, say what the default is in PostgreSQL and MySQL, and describe snapshot isolation and its write skew.

## Topic: The problem: lost updates

**Definition:** When transactions run at the same time (concurrently), one can overwrite or read another's half-done work. Concurrency control is the set of rules that stops this while keeping the benefits of running together.

**Why:** Running transactions together gives better use of the processor and disk and shorter response times, because short transactions do not wait behind long ones.

**Example:** Two transactions each add 50 to a balance of 100. Both read 100, T1 writes 150, then T2 writes 150. The final balance is 150 instead of 200, because T1's update is lost (this is called a lost update).

**Failure:** The fix cannot be "run one at a time", which is correct but slow. The goal is schedules (the order in which operations run) that are serializable (equal to some one-at-a-time order) and recoverable, with as much concurrency as possible.

Follow-up question: Why can UPDATE balance = balance + 50 avoid the simple lost-update pattern?

Answer: It updates the stored row under the database write rules instead of writing a stale client-computed constant. More complex cross-row invariants still need their own concurrency design.

## Topic: Locks: shared and exclusive

**Definition:** A lock controls access to a data item. A shared lock (S) allows reading. An exclusive lock (X) allows reading and writing. Any number of transactions can hold S on an item. In this simplified S/X model, X conflicts with both S and X on the same item. Real products have more lock modes.

**Why:** Locks make conflicting operations wait for each other, which forces a safe order.

**Example:** T1 holds S on a row. T2 asks for S: granted. T3 asks for X: it waits until T1 and T2 release. If T1 holds X, both T2's S request and T3's X request wait.
```text
held \ asked   S      X
S              yes    wait
X              wait   wait
```

**Failure:** At their default levels, plain reads in PostgreSQL and MySQL InnoDB take no row read locks; they read a version of the row instead (see the MVCC topic; InnoDB at SERIALIZABLE with autocommit off turns plain SELECTs into shared-lock reads). Locks in those systems matter mainly for writes and for statements like SELECT ... FOR UPDATE (which reads rows and locks them for a later change).

Follow-up question: Does a row lock prevent an ordinary PostgreSQL SELECT from reading?

Answer: Usually not: an ordinary read can use a visible row version. Explicit locking reads and conflicting table/schema locks are different cases.

## Topic: Two-phase locking (2PL)

**Definition:** A transaction following 2PL has a growing phase, where it may take locks but not release any, and then a shrinking phase, where it may release locks but not take new ones. This guarantees conflict-serializable schedules (schedules whose result equals some one-at-a-time order, judged by which operations conflict).

**Why:** The rule is simple and the guarantee is strong. Transactions can be ordered by the moment each took its last lock.

**Example:** T1 locks A, locks B, then unlocks A, then unlocks B: legal. T1 locks A, unlocks A, then locks B: not 2PL, because it took a lock after releasing one.

**Failure:** 2PL does not prevent deadlock. Strict 2PL holds exclusive locks until commit or abort, which prevents cascading rollbacks (one abort forcing other transactions to abort). Rigorous 2PL holds all locks until the end, so transactions are ordered by commit time. Terminology differs across products, so state which locks are held until transaction end (systems with MVCC serve plain reads from row versions instead, see below). 2PL is sufficient for serializability, not necessary: some serializable schedules cannot be produced under it.

Follow-up question: Is two-phase locking the same as two-phase commit?

Answer: No. Two-phase locking controls concurrent data access. Two-phase commit coordinates a commit decision among participants.

## Topic: Deadlock

**Definition:** A deadlock is a set of transactions each waiting for a lock that another in the set holds, so none can move (they would wait forever unless the database steps in).

**Why:** Locking protocols make deadlock possible, so a system allowing such waits needs prevention or a way to detect and break them.

**Example:** T1 updates row 1 and then wants row 2. T2 has updated row 2 and then wants row 1. Each waits for the other. The database detects the cycle in its wait-for graph, where an arrow T1 to T2 means T1 waits for T2. It picks one transaction as the victim and rolls it back. The application receives an error. If retrying is appropriate, retry the whole transaction with bounded attempts and safe handling of external side effects.
```text
T1: UPDATE row1 ... then UPDATE row2
T2: UPDATE row2 ... then UPDATE row1   -- T1 waits for T2, T2 waits for T1
```

**Failure:** Prevention means locking everything before starting, locking in a fixed order, or using timestamps (each transaction gets an age). Wait-die: an older transaction may wait for a younger one, but a younger one that wants a lock held by an older one is rolled back. Wound-wait: an older transaction forces the younger holder to roll back, and a younger one may wait for an older one. To cut deadlocks in practice, keep transactions short and touch rows in the same order every time. In MySQL InnoDB, also index the columns used in SELECT ... FOR UPDATE and UPDATE ... WHERE. Which transaction becomes the victim is hard to predict, so never rely on it.

Follow-up question: What else belongs in a deadlock retry policy?

Answer: A retry limit, backoff and safe handling of repeated business operations. Lock ordering reduces risk but does not justify ignoring deadlock errors.

## Topic: Isolation levels and read problems

**Definition:** The SQL standard describes three read problems. A dirty read sees another transaction's uncommitted change (a change not yet made permanent). A non-repeatable read gets a different value when it reads the same row twice, because another transaction committed a change in between. A phantom read gets a different set of rows when it repeats a query, because another transaction committed an insert, delete or update that changes which rows match. Four isolation levels (settings for how much transactions are kept apart) allow progressively fewer of these problems.

**Why:** Choose a level from the anomalies the application can tolerate. Stronger guarantees can add waiting, checking or retries; the performance effect depends on the workload and implementation.

**Example:** Under the standard, the levels allow these problems:
```text
level              dirty read   non-repeatable read   phantom read
read uncommitted   possible     possible              possible
read committed     no           possible              possible
repeatable read    no           no                    possible
serializable       no           no                    no
```
A phantom: T1 runs SELECT count(*) FROM instructor WHERE dept = 'Physics' and gets 3. T2 inserts a Physics instructor and commits. T1 runs the same query again and gets 4.

**Failure:** Products do not follow the table exactly, so always say which database you mean. PostgreSQL's default is Read Committed, and its Read Uncommitted behaves like Read Committed, so it never shows dirty reads. Its Repeatable Read does not allow phantoms. MySQL InnoDB's default is REPEATABLE READ, and it does allow dirty reads at READ UNCOMMITTED. The textbook lists serializable as the standard's default, which is not what these databases do.

Follow-up question: Does PostgreSQL Repeatable Read permit phantoms just because the standard table does?

Answer: No. PostgreSQL provides a stable snapshot for that level and prevents those phantoms, while serialization anomalies can still occur.

## Topic: Multiversion concurrency (MVCC) and snapshot isolation

**Definition:** Multiversion concurrency (MVCC) keeps old versions of a row so that a reader can use the version that matches its snapshot (a frozen view of the data) and does not wait for writers. Snapshot isolation gives each transaction a stable view of committed data. In PostgreSQL Repeatable Read, the snapshot is established by the first non-transaction-control statement. Its own writes are visible; changes committed after that snapshot are not.

**Why:** Ordinary snapshot reads can avoid waiting for row writers, which helps mixed workloads. This does not mean all reads and writes are nonblocking: explicit row locks, schema changes and conflicting writes can still wait.

**Example:** T1 starts at Repeatable Read and reads a row, establishing its snapshot. T2 then updates that row and commits. T1 still reads the old value from its snapshot. If T1 then tries to update the same row, it fails, because another transaction already wrote that row. This is the first-committer-wins rule. The textbook applies it at commit, while PostgreSQL's Repeatable Read raises the error as soon as T1 tries to change that row. The PostgreSQL error is "could not serialize access due to concurrent update" and the application retries.

**Failure:** Snapshot isolation is not the same as serializable. Write skew is the example: two accounts X and Y each hold 50 and a rule says X + Y must stay at least 0. T1 reads both (100) and takes 80 from X. T2 reads both (100) and takes 80 from Y. They write different rows, so both commit, and the total is -60. PostgreSQL's Serializable level adds checks that stop this and makes one of the two transactions fail with an error to retry.

Follow-up question: Why can two transactions writing different rows still violate a rule?

Answer: Each may decide from the same earlier snapshot without seeing the other write. A rule spanning the rows can fail even though there is no same-row write conflict.

## Topic: Optimistic concurrency and safe retries

**Definition:** Optimistic concurrency checks that the data used for a decision has not changed before applying the update. An application can store a version and include the expected version in a conditional UPDATE.

**Why:** It detects stale application edits instead of silently overwriting newer work.

**Example:** Read an item and its version. Update it with WHERE id = the_item AND version = the_version_you_read, incrementing the version in the same statement. If no row is returned, the old assumption no longer holds; re-read and decide whether to retry or report a conflict.

Worked case — sell the last item without a stale read/write pair.
Assume one inventory row with quantity 1 and a CHECK that quantity is non-negative. In PostgreSQL Read Committed, each buyer runs this statement inside its own transaction:

```sql
UPDATE depth_inventory SET quantity = quantity - 1
WHERE sku = 'book' AND quantity > 0
RETURNING quantity;
```

Trace: buyer A updates the row and holds its write lock. Buyer B reaches the same row and waits. If A commits, B rechecks the condition on the updated row and returns no row. A has quantity 0; B reports unavailable. If A rolls back instead, B can take the item. A prior SELECT followed by writing a stale constant does not provide this decision boundary.
Check before claiming success: exactly one buyer may reserve the initial unit, quantity must never become negative, and an empty RETURNING result is a normal unavailable outcome. The local checker runs two actual sessions and observes the blocked session before release.
Experienced follow-up: this protects the stated single-row stock rule. It does not deduplicate the same buyer's repeated order or atomically charge an external payment service. Put related database changes in the same transaction; define operation identity and external-effect handling separately.

**Failure:** A version check on one row does not by itself protect a rule across several rows. Handle serialization failures by retrying the complete transaction, including its decision logic, with bounded retries and safe external effects.

Follow-up question: Should a version conflict always trigger an automatic retry?

Answer: No. Re-applying a stale user edit may be wrong. Re-evaluate the business operation and distinguish a retryable transaction from an edit that needs user confirmation.

## Topic: Phantoms, gap locks and locking granularity

**Definition:** A phantom is a conflict between a query on a range and an insert into that range, even though they touch no common row. Locking only the rows found cannot see it. Index locking (locking part of an index, a lookup structure that keeps values in order), or InnoDB's next-key lock (a lock on an index record plus the gap before it), blocks inserts into the range.

**Why:** Without it, a transaction that counts rows or finds a maximum can be made wrong by an insert it never saw.

**Example:** Do not generate identifiers by reading MAX(id) and adding one: concurrent transactions can choose the same value. Use an identity/sequence or a unique constraint with a suitable retry strategy. InnoDB locking range reads can use next-key locks, but the locks depend on the isolation level, index and access path; do not treat a generic MAX query as a portable locking recipe.

Practice ladder — try before checking.
Prompt: Two transactions each see enough combined balance and withdraw from different rows. Why can row-version conflict checks miss this?
Check: The writes do not conflict on one row, but the decisions depend on a shared invariant. A snapshot can let both proceed from the same earlier state.
Change the requirement: Explain a suitable serializable transaction/retry or shared locking design, and re-run the whole decision after a retry rather than only the final write.

**Failure:** Locks can be taken at different sizes (database, table, row), called locking granularity. Fine locks give more concurrency but cost more to manage. Coarse locks are the opposite. Intention locks (IS, IX, SIX; markers placed on a table to say which row locks exist below it) let a transaction lock a table without checking every row lock below it. InnoDB generally disables search/index-scan gap locking at READ COMMITTED, but retains it for foreign-key and duplicate-key checks. PostgreSQL uses different mechanisms; a row lock alone is not a portable lock on absent rows.

Follow-up question: Why is a lock on existing rows insufficient to protect every absence condition?

Answer: An insertion may create a new matching row that was not locked. Use an appropriate database-specific range/predicate mechanism or a constraint rather than assuming portable gap behavior.

## Questions

### What is two-phase locking, and what does it guarantee?

A transaction first only acquires locks, then only releases them. It guarantees conflict-serializable schedules. It does not prevent deadlock, and the strict and rigorous versions also avoid cascading rollbacks.

### What is a deadlock and how is it handled?

Transactions each wait for a lock another holds. The database finds the cycle in its wait-for graph, rolls back one victim, and the application retries. To reduce them, keep transactions short and lock in a consistent order.

### Name the isolation levels and the problems each one allows.

Read uncommitted allows dirty, non-repeatable and phantom reads. Read committed allows non-repeatable and phantom reads. Repeatable read allows phantom reads under the standard. Serializable allows none. Real databases differ, so name the database.

### What is MVCC and what is write skew?

MVCC keeps row versions so ordinary snapshot reads can avoid row-writer conflicts; explicit locks and schema operations may still block. Snapshot isolation can still let two transactions write different rows based on a state the other changes, which breaks a rule across rows. That is write skew.

## Mistakes

- Saying serializable is the default in every database. PostgreSQL defaults to Read Committed and MySQL InnoDB to REPEATABLE READ.
- Saying two-phase locking prevents deadlocks. It guarantees serializability, not freedom from deadlock.
- Saying repeatable read always allows phantoms. That is the standard's table; PostgreSQL's Repeatable Read does not allow them.

## Quiz

### What is PostgreSQL's default isolation level?

- [ ] Read uncommitted
- [x] Read committed
- [ ] Repeatable read
- [ ] Serializable

Explanation: PostgreSQL defaults to Read Committed. MySQL InnoDB defaults to REPEATABLE READ, and the textbook lists serializable as the standard's default.

### T1 runs the same count query twice. In between, T2 inserts a matching row and commits. T1's second result is larger. Which problem is this?

- [ ] Dirty read
- [ ] Non-repeatable read
- [x] Phantom read
- [ ] Lost update

Explanation: A phantom read means the set of rows matching a query changed because of committed inserts or deletes. A non-repeatable read is a change to a row already read.

### Which transaction breaks two-phase locking?

- [ ] Lock A, lock B, unlock A, unlock B
- [ ] Lock A, lock B, unlock B, unlock A
- [x] Lock A, unlock A, lock B, unlock B
- [ ] Lock A, lock B, unlock both at commit

Explanation: After the first unlock the transaction is in its shrinking phase and may not take another lock. Locking B after unlocking A breaks the rule.

### How does a database detect a deadlock?

- [ ] By checking whether any transaction is older than the others
- [x] By finding a cycle in the wait-for graph
- [ ] By counting how many locks a transaction holds
- [ ] By waiting for the transaction to commit

Explanation: An arrow from Ti to Tj means Ti waits for a lock Tj holds. The system is deadlocked exactly when this graph has a cycle (a chain of waits that loops back to its start).

### Two accounts hold 50 each, and X + Y must stay at least 0. Under snapshot isolation, T1 reads both and withdraws 80 from X while T2 reads both and withdraws 80 from Y. What happens?

- [ ] One of them is blocked by a read lock
- [ ] The second one fails because both withdrew from the same row
- [x] Both commit and the total becomes -60 (write skew)
- [ ] Both are rolled back

Explanation: They write different rows, so first-committer-wins sees no conflict. Each acted on a snapshot that the other changes, which is write skew. A serializable level would stop it.

## Diagram

```json
{ "kind": "graph", "caption": "A wait-for graph with a cycle: T1 waits for T2 and T2 waits for T1, so the transactions are deadlocked.", "nodes": [{ "id": "t1", "label": "T1", "x": 25, "y": 50 }, { "id": "t2", "label": "T2", "x": 75, "y": 50 }], "edges": [{ "from": "t1", "to": "t2", "label": "waits for row 2" }, { "from": "t2", "to": "t1", "label": "waits for row 1" }] }
```

## Diagram

```json
{ "kind": "layers", "caption": "The four standard isolation levels, with stronger standard anomaly restrictions toward the top. This does not rank real-world throughput or describe every product's behavior.", "layers": [{ "label": "Serializable" }, { "label": "Repeatable read" }, { "label": "Read committed" }, { "label": "Read uncommitted" }] }
```
