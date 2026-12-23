---
id: dbms-transactions
title: Transactions
lastChecked: 2026-11-10
next: dbms-concurrency-control
roadmapSteps: backend:database-design
---

<!-- Published 10 Nov 2026 WITHOUT an outside reader (none has agreed yet; see docs/content/SOURCES.md). lastChecked is the date this section was checked against its sources by the author, not by a second person.
     Written from docs/content/source-notes/dbms-batch-b.md (S1b slides ch17, S7b Wikipedia ACID and schedules, S4b supplied notes).
     Claims and sources: docs/content/SOURCES.md (rows for dbms-transactions). When an outside reader has gone through it, fill the "Checked by" cells of those rows. -->

<!-- Phase 3.1 technical self-review: 22 December 2026. Independent human review and release approval remain pending. Sources, interview-depth choices and executable evidence: docs/content/source-notes/dbms-phase31.md. Historical publication metadata above is retained. -->

<!-- Applied-depth follow-up: worked cases and practice ladders; sources/checks in docs/content/source-notes/phase3-applied-depth.md. Independent review/publication remain pending. -->

## Overview

A transaction is a group of operations that the database treats as one unit: all of it happens or none of it does. Interviewers ask about transactions because ACID (four safety guarantees), schedules (the order in which operations run) and serializability (the result matches running them one by one) test whether you understand what can go wrong when programs fail or run at the same time. After this section you can explain ACID with a bank transfer, draw the states a transaction passes through, check whether a schedule is conflict serializable using a precedence graph, and say what recoverable and cascadeless mean.

## Topic: What a transaction is

**Definition:** A transaction is a unit of program execution that reads and possibly updates data. It either completes and is committed (made permanent), or it fails and is rolled back (undone).

**Why:** Two things go wrong in real systems. Programs and machines fail halfway, and many programs run at the same time. Transactions give the database a unit it can undo or protect.

**Example:** Transfer 50 from account A to account B: read A, subtract 50, write A, read B, add 50, write B. If the system stops after the third step and before the sixth, 50 has vanished.
```sql
BEGIN;
UPDATE account SET balance = balance - 50 WHERE id = 'A';
UPDATE account SET balance = balance + 50 WHERE id = 'B';
COMMIT;   -- or ROLLBACK; to undo both updates
```

**Failure:** In most databases each successful statement commits by itself (this is called autocommit) unless you start a transaction or turn autocommit off. Two separate UPDATE statements outside BEGIN are two transactions, and a crash between them leaves the first one committed.

Follow-up question: What if the commit succeeds but the client loses the reply?

Answer: The client may not know whether the work committed. A retry can duplicate a business action; use an appropriate operation identity and transactional handling, not a blind retry.

## Topic: Atomicity and durability

**Definition:** Atomicity (all or nothing) means all operations of a transaction are reflected in the database or none are. Durability (changes survive a crash) means that once the user is told the transaction completed, its changes survive the failures covered by the configured storage and replication guarantees.

**Why:** Atomicity protects against half-finished work, such as the lost 50 above. Durability protects against losing a confirmed payment because the server restarted.

**Example:** The transfer fails after step 3. Atomicity requires the debit of A to be undone, so the database looks as if the transfer never started. If the transfer committed and the machine loses power a second later, durability requires the new balances to be there after restart.

**Failure:** Durability is a promise made after the commit is acknowledged, not before. A transaction that was not committed must not leave a partially committed result. Durability depends on settings and storage honoring durable writes; it does not replace backups against destroyed storage or accidental deletion.

Follow-up question: Do durable commits replace backups?

Answer: No. They protect a defined class of failures under the configured settings. Backups and restore procedures address other losses, including accidental deletion and destroyed storage.

## Topic: Write-ahead logging and crash recovery

**Definition:** PostgreSQL write-ahead logging, or WAL, records changes before the corresponding changed data pages are written to permanent storage. Recovery can replay necessary log records instead of requiring every data page to be flushed at each commit.

**Why:** It connects the durability promise to the write and recovery mechanism.

**Example:** With durable settings, commit a change, then interrupt the database process. On restart, recovery uses the log to recover committed changes. Uncommitted work must not become committed data. This process-crash test is different from a power-loss or storage-destruction test.

**Failure:** Durability depends on settings and the storage system honoring writes. WAL, checkpoints (known recovery starting points), replication and backups serve related but different purposes; keeping a log does not make every failure harmless.

Follow-up question: Does a checkpoint make WAL unnecessary?

Answer: No. A checkpoint limits recovery work from a known point; later changes still need the relevant log records.

## Topic: Consistency and isolation

**Definition:** Consistency means that a transaction run alone takes the database from one valid state to another. Valid means the rules (keys, foreign keys, and rules about the data) hold. Isolation controls what concurrent transactions may observe. Serializable execution gives the strongest as-if-serial guarantee; weaker levels deliberately permit some anomalies.

**Why:** Without isolation, a reader can see a half-finished transfer. Without consistency, valid data turns into invalid data.

**Example:** For the transfer, consistency means A + B stays the same. Isolation matters if T2 (a second transaction) reads A and B between the third and sixth step of the transfer. It sees a total that is 50 too low, even though the database is correct before and after.

**Failure:** The database can only enforce rules that were declared. If the transaction's own logic is wrong, such as adding 50 to B twice, the database does not notice, and the result is inconsistent. Also, consistency in ACID is not the same idea as consistency in the CAP theorem (a rule about distributed databases), which concerns operations behaving like one up-to-date copy with real-time ordering.

Follow-up question: Can two individually valid transactions break a rule together?

Answer: Yes at an insufficient isolation level. Write skew is one example; choose a suitable constraint, locking design or Serializable execution and handle retries.

## Topic: Transaction states

**Definition:** A transaction is active while it runs. It is partially committed after its last statement, committed once it has finished successfully, failed when it cannot continue, and aborted after it has been rolled back.

**Why:** The states say what is true about the data at each point, and what the system has to do next.

**Example:** The transfer is active during its six steps. After the last write it is partially committed; if the commit succeeds it moves to committed. If step 6 hits a constraint violation, it becomes failed, then aborted once A has been restored.

**Failure:** After an abort the transaction can be restarted (usually by the application), but only if the failure was not caused by an internal logical error in the transaction itself. Otherwise it must be killed (given up for good).

Follow-up question: After an abort, should the application retry only the failed statement?

Answer: Not as a general rule. Re-evaluate the whole transaction from a valid starting point and make retries bounded; handle irreversible external effects separately.

## Topic: Savepoints and transaction error handling

**Definition:** A savepoint marks a position inside one transaction. ROLLBACK TO SAVEPOINT discards later work while allowing earlier work to remain in that transaction. It does not commit the earlier changes.

**Why:** It gives a controlled way to recover from an expected local failure without pretending that nested BEGIN statements are independent transactions.

**Example:** Run BEGIN, insert a valid row, set SAVEPOINT optional_part, then attempt a statement that violates a constraint. In PostgreSQL, roll back to the savepoint before continuing. A final COMMIT keeps the valid earlier row; a full ROLLBACK discards it too.

**Failure:** After a PostgreSQL statement error, the failed transaction or subtransaction cannot continue normally until the appropriate rollback. A savepoint cannot undo an external email or HTTP request.

Follow-up question: Is releasing a savepoint the same as committing?

Answer: No. The outer transaction still controls the final commit or rollback.

## Topic: Schedules and conflict serializability

**Definition:** A schedule is the time order in which the operations of several transactions run, with each transaction's own order kept. A schedule is serializable if it is equivalent to a serial one, where transactions run one after another. Two operations conflict when they come from different transactions, touch the same item, and at least one of them writes it.

**Why:** If each transaction preserves the intended rules when run alone, a serial execution preserves them too. Serializability lets the database interleave them (mix their steps together) and still give the same result as some serial order.

**Example:** T1 and T2 each read and write A, then read and write B. (R1(A) means T1 reads A; W1(A) means T1 writes A.) The schedule R1(A) W1(A) R2(A) W2(A) R1(B) W1(B) R2(B) W2(B) has conflicts only from T1 to T2 (T1 touches each item first). So its precedence graph has one arrow T1 to T2 and no cycle, and it is equivalent to T1 followed by T2. The schedule R1(A) R2(A) W1(A) W2(A) has R1(A) before W2(A), an arrow T1 to T2, and R2(A) before W1(A), an arrow T2 to T1. That is a cycle, so it is not conflict serializable. T2 reads A before T1 writes it and then writes A, so one of the two updates is lost.

**Failure:** The test is a precedence graph over the transactions: draw an arrow Ti to Tj when an operation of Ti conflicts with a later operation of Tj. A schedule is conflict serializable exactly when the graph has no cycle, and a topological order of the graph (a way to line up the nodes so every arrow points forward) is an equivalent serial order. A wider notion, view serializability, accepts more schedules but is NP-complete to test (no fast method is known). Systems can enforce serializable execution through suitable locking or other mechanisms; PostgreSQL also uses serializable snapshot isolation.

Follow-up question: Does an acyclic conflict graph prove the application logic itself is correct?

Answer: No. It establishes an equivalent serial order for that schedule. Each transaction must still preserve the intended rules when run alone.

## Topic: Recoverable and cascadeless schedules

**Definition:** A schedule is recoverable if, whenever a transaction reads a value written by another transaction, the writer commits before that reader commits. It is cascadeless (avoids cascading rollbacks) if a transaction only reads an item after the transaction that last wrote it has committed.

**Why:** If a reader commits on the strength of data that is later rolled back, the commit cannot be undone, and the database is left inconsistent.

**Example:** T8 writes A. T9 reads A and commits. Then T8 aborts. T9 has committed using a value that never officially existed, so the schedule is not recoverable. If T9 had not committed yet, the schedule would be recoverable. But T9 would still have to be rolled back with T8, which is called a cascading rollback (one abort forces other transactions to abort).

Practice ladder — try before checking.
Prompt: An order commit succeeds, but the client loses the reply. Should it create a new order?
Check: The outcome is uncertain to the client, not necessarily rolled back. Reconcile by a stable operation identity and retry under an explicit duplicate-handling contract.
Change the requirement: If sending an email is outside the transaction, rolling back the database cannot unsend it. Separate durable business work from retryable delivery.

**Failure:** Every cascadeless schedule is recoverable, but not every recoverable schedule is cascadeless. Cascading rollbacks can undo a lot of work, so systems prefer cascadeless schedules.

Follow-up question: Can a schedule be recoverable but still need cascading rollbacks?

Answer: Yes. A transaction may read an uncommitted value while waiting for its writer to commit before it commits. Cascadeless schedules rule out that dirty read.

## Questions

### Explain ACID with an example.

Take a bank transfer. Atomicity: both the debit and the credit happen, or neither. Consistency: the total stays the same and constraints hold. Isolation: the chosen level controls interference; Serializable provides an as-if-serial result, and weaker levels need their own anomaly analysis. Durability: once the transfer is confirmed, it survives a crash.

### What states does a transaction go through?

Active while running, partially committed after the last statement, then committed. If something goes wrong it becomes failed, then aborted after rollback. After an abort it can be restarted or killed.

### What is the difference between a serial and a serializable schedule?

A serial schedule runs transactions one after another. A serializable schedule may interleave them but gives the same result as some serial schedule.

### How do you test whether a schedule is conflict serializable?

Draw a precedence graph with one node per transaction and an arrow Ti to Tj when an operation of Ti conflicts with a later operation of Tj. If the graph has no cycle, it is conflict serializable.

## Mistakes

- Saying consistency in ACID and consistency in the CAP theorem are the same thing. In ACID it means rules are kept; in CAP it means reads see the latest write.
- Saying serializable means transactions really run one after another. It means the result equals some serial order; the operations can still interleave.
- Thinking a single UPDATE outside BEGIN is not a transaction. With autocommit, each successful statement is its own transaction.

## Quiz

### A transfer debits account A, then crashes before crediting account B. Which ACID property makes the database undo the debit?

- [x] Atomicity
- [ ] Consistency
- [ ] Isolation
- [ ] Durability

Explanation: Atomicity means all operations of a transaction are reflected or none are, so the half-finished transfer is rolled back.

### Schedule: R1(A) W1(A) R2(A) W2(A) R1(B) W1(B) R2(B) W2(B). Which serial order is it equivalent to?

- [x] T1 then T2
- [ ] T2 then T1
- [ ] Both orders
- [ ] Neither: it is not serializable

Explanation: Every conflict goes from T1 to T2 because T1 touches each item first, so the precedence graph has one arrow T1 to T2 and no cycle.

### Schedule: R1(A) R2(A) W1(A) W2(A). Why is it not conflict serializable?

- [ ] Because T1 and T2 both read A
- [x] Because its precedence graph has a cycle between T1 and T2
- [ ] Because it has no commit statements
- [ ] Because two transactions cannot write the same item

Explanation: R1(A) before W2(A) gives T1 to T2, and R2(A) before W1(A) gives T2 to T1. The two arrows form a cycle.

### T8 writes A. T9 reads A and commits. T8 then aborts. What is wrong with this schedule?

- [ ] It is not conflict serializable
- [ ] It breaks durability
- [x] It is not recoverable
- [ ] Nothing: T9 read committed data

Explanation: In a recoverable schedule the writer must commit before a reader that used its data commits. T9 committed on a value that was later rolled back.

### Which statement is true?

- [ ] Every recoverable schedule is cascadeless
- [x] Every cascadeless schedule is recoverable
- [ ] Every serializable schedule is serial
- [ ] A cascadeless schedule can contain a dirty read

Explanation: Cascadeless schedules forbid reading uncommitted data (a dirty read), which makes them recoverable. A recoverable schedule can still read uncommitted data and cause a cascading rollback.

## Diagram

```json
{ "kind": "graph", "caption": "The states of a transaction. A failed transaction ends up aborted.", "nodes": [{ "id": "active", "label": "Active", "x": 10, "y": 50 }, { "id": "partial", "label": "Partially committed", "x": 42, "y": 20 }, { "id": "committed", "label": "Committed", "x": 84, "y": 20 }, { "id": "failed", "label": "Failed", "x": 42, "y": 80 }, { "id": "aborted", "label": "Aborted", "x": 84, "y": 80 }], "edges": [{ "from": "active", "to": "partial" }, { "from": "partial", "to": "committed" }, { "from": "active", "to": "failed" }, { "from": "partial", "to": "failed" }, { "from": "failed", "to": "aborted" }] }
```

## Diagram

```json
{ "kind": "graph", "caption": "Precedence graph of R1(A) R2(A) W1(A) W2(A): the cycle between T1 and T2 means it is not conflict serializable.", "nodes": [{ "id": "t1", "label": "T1", "x": 25, "y": 50 }, { "id": "t2", "label": "T2", "x": 75, "y": 50 }], "edges": [{ "from": "t1", "to": "t2", "label": "A" }, { "from": "t2", "to": "t1", "label": "A" }] }
```
