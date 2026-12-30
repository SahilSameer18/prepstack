# DBMS Phase 3.1: interview depth, sources and self-review

22 December 2026. Research preceded authoring. All ten existing lessons were read; their 68 original topics remain, with eight scoped additions (76 total). MAANG-level preparation is the minimum depth target. Simple English, correct existing explanations, identifiers, quiz order and answer indices are preserved. Independent human review is pending; these are author/AI technical checks, not independent certification. No publication or seed ran.

## Interview evidence and its limits

| ID | Source read | Context and dates | Limited observation used |
| --- | --- | --- | --- |
| I1 | [Amazon software-development topics](https://atoz.amazon/en-us/jobs/hiring-process/interview-prep/software-development-topics) | Official guidance, page undated; accessed 22 Dec 2026 | Databases appear among preparation areas; application of knowledge matters. This does not prescribe a DBMS question list. |
| I2 | [Microsoft technical interviewing](https://careers.microsoft.com/v2/global/en/hiring-tips/technical-interviewing.html) | Official guidance, page undated; accessed 22 Dec 2026 | Role scenarios, testing and design trade-offs support moving beyond definitions. |
| I3 | [Databricks engineering interview guide](https://www.databricks.com/sites/default/files/2025-04/engineering-careers-site-interview-prep-april-2025-002.pdf) | Official April 2025 PDF, backend architecture/domain sections | Storage, architecture and experience-based discussion justify optional deeper operational follow-ups. |
| I4 | [Visa campus account](https://www.geeksforgeeks.org/interview-experiences/visa-interview-experience-on-campus-4/) | Unverified candidate report; updated 23 Jul 2025; actual event date not established | Reports SQL, a 3NF example and project/schema discussion. Date wording is not enough to infer an interview year. |
| I5 | [FICO graduate account](https://www.geeksforgeeks.org/interview-experiences/fico-interview-experience-1/) | Unverified MCA-graduate account; updated 23 Jul 2025; role/event date not established | Reports SQL and normalization; used only as an entry-level coverage signal. |
| I6 | [Backend SDE-II experiences](https://www.reddit.com/r/LeetcodeDesi/comments/1y6soj4/sharing_all_my_interview_experiences_that_i_went/) | First-person but unverified; page showed relative age 22 days at access; interview dates unspecified | Reports index diagnosis, B/B+ trees, normalization, sharding and transaction-boundary discussion. |

This is a qualitative sample, not a frequency survey or proof of any company's current interview format. Several LeetCode/Reddit/Code360 results were inaccessible beyond search excerpts and were not treated as fully read sources. Questions in the lessons are original PrepStack practice. Reports guide depth; technical answers use the primary sources below. No protected question bank was copied.

## Topic and depth decisions

Entry-level preparation covers an accurate explanation, example and basic failure case. Experienced preparation adds mechanism, diagnosis, concurrency/recovery and trade-off reasoning where useful. A minor definition does not need artificial complexity. The table is our editorial map, not an employer rubric. Research gaps retain prerequisites instead of deleting them.

| Topic ID | Topic | Depth target / original follow-up | Basis |
| --- | --- | --- | --- |
| `dbms-introduction/why-a-dbms-and-not-files` | Why a DBMS and not files | Explain, work an example, then: Does using a DBMS automatically stop duplicate customers? | I1–I6 themes plus the section's technical references; no per-topic frequency claim |
| `dbms-introduction/data-models-and-the-relational-model` | Data models and the relational model | Explain, work an example, then: Should every service use a document database because it avoids joins? | I1–I6 themes plus the section's technical references; no per-topic frequency claim |
| `dbms-introduction/schema-instance-and-data-independence` | Schema, instance and data independence | Explain, work an example, then: Is adding a column the same kind of independence as adding an index? | I1–I6 themes plus the section's technical references; no per-topic frequency claim |
| `dbms-introduction/ddl-dml-and-sql` | DDL, DML and SQL | Explain, work an example, then: Who chooses the scan or join algorithm for a declarative query? | I1–I6 themes plus the section's technical references; no per-topic frequency claim |
| `dbms-introduction/relational-algebra-selection-and-projection` | Relational algebra: selection and projection | Explain, work an example, then: Does moving a filter always preserve the result? | Coverage gap from technical sources and applied-depth goals; not a claimed reported question |
| `dbms-introduction/what-is-inside-a-dbms` | What is inside a DBMS | Explain, work an example, then: Can the optimizer pick a slow plan even when an index exists? | I1–I6 themes plus the section's technical references; no per-topic frequency claim |
| `dbms-introduction/tiers-users-and-the-administrator` | Tiers, users and the administrator | Explain, work an example, then: Should a browser receive a database administrator password? | I1–I6 themes plus the section's technical references; no per-topic frequency claim |
| `dbms-er-model/entities-and-attributes` | Entities and attributes | Explain, work an example, then: Does a generated ID stop the same student enrolling twice? | I1–I6 themes plus the section's technical references; no per-topic frequency claim |
| `dbms-er-model/types-of-attributes` | Types of attributes | Explain, work an example, then: When does a phone-number table help more than a comma-separated string? | I1–I6 themes plus the section's technical references; no per-topic frequency claim |
| `dbms-er-model/relationships-degree-and-roles` | Relationships, degree and roles | Explain, work an example, then: Can three pairwise links always replace a three-way relationship? | I1–I6 themes plus the section's technical references; no per-topic frequency claim |
| `dbms-er-model/cardinality-and-participation` | Cardinality and participation | Explain, work an example, then: Does a student-side foreign key force every department to have a student? | I1–I6 themes plus the section's technical references; no per-topic frequency claim |
| `dbms-er-model/weak-entity-sets` | Weak entity sets | Explain, work an example, then: Can a weak entity also have a generated row ID in SQL? | I1–I6 themes plus the section's technical references; no per-topic frequency claim |
| `dbms-er-model/keys-of-relationship-sets` | Keys of relationship sets | Explain, work an example, then: What changes when a student may retake the same course? | I1–I6 themes plus the section's technical references; no per-topic frequency claim |
| `dbms-er-model/from-an-er-diagram-to-tables` | From an ER diagram to tables | Explain, work an example, then: How would you enforce a one-to-one relationship? | I1–I6 themes plus the section's technical references; no per-topic frequency claim |
| `dbms-keys-constraints/super-key-and-candidate-key` | Super key and candidate key | Explain, work an example, then: Does minimal mean the candidate key with the fewest columns overall? | I1–I6 themes plus the section's technical references; no per-topic frequency claim |
| `dbms-keys-constraints/primary-key` | Primary key | Explain, work an example, then: Does a surrogate primary key replace all business constraints? | I1–I6 themes plus the section's technical references; no per-topic frequency claim |
| `dbms-keys-constraints/unique-key-and-null` | Unique key and NULL | Explain, work an example, then: Is a nullable UNIQUE email automatically a classical candidate key? | I1–I6 themes plus the section's technical references; no per-topic frequency claim |
| `dbms-keys-constraints/alternate-key-and-composite-key` | Alternate key and composite key | Explain, work an example, then: Can an alternate key itself be composite? | I1–I6 themes plus the section's technical references; no per-topic frequency claim |
| `dbms-keys-constraints/foreign-key-and-referential-integrity` | Foreign key and referential integrity | Explain, work an example, then: Why can a parent delete be slow even with a foreign key? | I1–I6 themes plus the section's technical references; no per-topic frequency claim |
| `dbms-keys-constraints/what-happens-on-delete` | What happens on delete | Explain, work an example, then: When can NO ACTION be checked at transaction end in PostgreSQL? | I1–I6 themes plus the section's technical references; no per-topic frequency claim |
| `dbms-keys-constraints/not-null-and-check` | NOT NULL and CHECK | Explain, work an example, then: Does CHECK (price > 0) also require a price? | I1–I6 themes plus the section's technical references; no per-topic frequency claim |
| `dbms-functional-dependency/what-a-functional-dependency-is` | What a functional dependency is | Explain, work an example, then: Can two rows share X but have different Y when X determines Y? | Prerequisite reasoning; T7; not claimed reported frequently |
| `dbms-functional-dependency/trivial-and-non-trivial-dependencies` | Trivial and non-trivial dependencies | Explain, work an example, then: Why does a trivial dependency not expose a normalization problem? | Prerequisite reasoning; T7; not claimed reported frequently |
| `dbms-functional-dependency/a-dependency-is-a-rule-not-a-pattern-in-the-data` | A dependency is a rule, not a pattern in the data | Explain, work an example, then: Can a sample disprove a dependency without proving one? | Prerequisite reasoning; T7; not claimed reported frequently |
| `dbms-functional-dependency/keys-written-as-dependencies` | Keys written as dependencies | Explain, work an example, then: How do you check minimality after finding a super key? | Prerequisite reasoning; T7; not claimed reported frequently |
| `dbms-functional-dependency/armstrong-s-axioms` | Armstrong's axioms | Explain, work an example, then: Does AB → C let you remove B from the left? | Prerequisite reasoning; T7; not claimed reported frequently |
| `dbms-functional-dependency/attribute-closure` | Attribute closure | Explain, work an example, then: Why can dependency order change the number of closure passes? | Prerequisite reasoning; T7; not claimed reported frequently |
| `dbms-functional-dependency/canonical-cover` | Canonical cover | Explain, work an example, then: Is the smallest-looking dependency list enough to call it a cover? | Prerequisite reasoning; T7; not claimed reported frequently |
| `dbms-normalization/why-normalize-the-three-anomalies` | Why normalize: the three anomalies | Explain, work an example, then: Can normalization slow a particular read? | I1–I6 themes plus the section's technical references; no per-topic frequency claim |
| `dbms-normalization/first-normal-form-1nf` | First normal form (1NF) | Explain, work an example, then: Does a SQL product accepting an array settle the modelling question? | I1–I6 themes plus the section's technical references; no per-topic frequency claim |
| `dbms-normalization/second-normal-form-2nf` | Second normal form (2NF) | Explain, work an example, then: Does choosing a one-column surrogate primary key automatically establish 2NF? | I1–I6 themes plus the section's technical references; no per-topic frequency claim |
| `dbms-normalization/third-normal-form-3nf` | Third normal form (3NF) | Explain, work an example, then: Must the right-side attribute belong to the same candidate key as another right-side attribute? | I1–I6 themes plus the section's technical references; no per-topic frequency claim |
| `dbms-normalization/boyce-codd-normal-form-bcnf` | Boyce-Codd normal form (BCNF) | Explain, work an example, then: Does BCNF remove every possible repeated fact? | I1–I6 themes plus the section's technical references; no per-topic frequency claim |
| `dbms-normalization/a-split-must-be-lossless` | A split must be lossless | Explain, work an example, then: Can a split retain every column and still lose information? | I1–I6 themes plus the section's technical references; no per-topic frequency claim |
| `dbms-normalization/dependency-preservation-and-the-bcnf-trade-off` | Dependency preservation and the BCNF trade-off | Explain, work an example, then: How can you choose 3NF over BCNF without ignoring correctness? | I1–I6 themes plus the section's technical references; no per-topic frequency claim |
| `dbms-normalization/denormalization-and-deliberate-redundancy` | Denormalization and deliberate redundancy | Explain, work an example, then: What makes a cached total safe to use? | Coverage gap from technical sources and applied-depth goals; not a claimed reported question |
| `dbms-transactions/what-a-transaction-is` | What a transaction is | Explain, work an example, then: What if the commit succeeds but the client loses the reply? | I1–I6 themes plus the section's technical references; no per-topic frequency claim |
| `dbms-transactions/atomicity-and-durability` | Atomicity and durability | Explain, work an example, then: Do durable commits replace backups? | I1–I6 themes plus the section's technical references; no per-topic frequency claim |
| `dbms-transactions/write-ahead-logging-and-crash-recovery` | Write-ahead logging and crash recovery | Explain, work an example, then: Does a checkpoint make WAL unnecessary? | Coverage gap from technical sources and applied-depth goals; not a claimed reported question |
| `dbms-transactions/consistency-and-isolation` | Consistency and isolation | Explain, work an example, then: Can two individually valid transactions break a rule together? | I1–I6 themes plus the section's technical references; no per-topic frequency claim |
| `dbms-transactions/transaction-states` | Transaction states | Explain, work an example, then: After an abort, should the application retry only the failed statement? | I1–I6 themes plus the section's technical references; no per-topic frequency claim |
| `dbms-transactions/savepoints-and-transaction-error-handling` | Savepoints and transaction error handling | Explain, work an example, then: Is releasing a savepoint the same as committing? | Coverage gap from technical sources and applied-depth goals; not a claimed reported question |
| `dbms-transactions/schedules-and-conflict-serializability` | Schedules and conflict serializability | Explain, work an example, then: Does an acyclic conflict graph prove the application logic itself is correct? | I1–I6 themes plus the section's technical references; no per-topic frequency claim |
| `dbms-transactions/recoverable-and-cascadeless-schedules` | Recoverable and cascadeless schedules | Explain, work an example, then: Can a schedule be recoverable but still need cascading rollbacks? | I1–I6 themes plus the section's technical references; no per-topic frequency claim |
| `dbms-concurrency-control/the-problem-lost-updates` | The problem: lost updates | Explain, work an example, then: Why can UPDATE balance = balance + 50 avoid the simple lost-update pattern? | I1–I6 themes plus the section's technical references; no per-topic frequency claim |
| `dbms-concurrency-control/locks-shared-and-exclusive` | Locks: shared and exclusive | Explain, work an example, then: Does a row lock prevent an ordinary PostgreSQL SELECT from reading? | I1–I6 themes plus the section's technical references; no per-topic frequency claim |
| `dbms-concurrency-control/two-phase-locking-2pl` | Two-phase locking (2PL) | Explain, work an example, then: Is two-phase locking the same as two-phase commit? | I1–I6 themes plus the section's technical references; no per-topic frequency claim |
| `dbms-concurrency-control/deadlock` | Deadlock | Explain, work an example, then: What else belongs in a deadlock retry policy? | I1–I6 themes plus the section's technical references; no per-topic frequency claim |
| `dbms-concurrency-control/isolation-levels-and-read-problems` | Isolation levels and read problems | Explain, work an example, then: Does PostgreSQL Repeatable Read permit phantoms just because the standard table does? | I1–I6 themes plus the section's technical references; no per-topic frequency claim |
| `dbms-concurrency-control/multiversion-concurrency-mvcc-and-snapshot-isolation` | Multiversion concurrency (MVCC) and snapshot isolation | Explain, work an example, then: Why can two transactions writing different rows still violate a rule? | I1–I6 themes plus the section's technical references; no per-topic frequency claim |
| `dbms-concurrency-control/optimistic-concurrency-and-safe-retries` | Optimistic concurrency and safe retries | Explain, work an example, then: Should a version conflict always trigger an automatic retry? | Coverage gap from technical sources and applied-depth goals; not a claimed reported question |
| `dbms-concurrency-control/phantoms-gap-locks-and-locking-granularity` | Phantoms, gap locks and locking granularity | Explain, work an example, then: Why is a lock on existing rows insufficient to protect every absence condition? | I1–I6 themes plus the section's technical references; no per-topic frequency claim |
| `dbms-indexing-file-organization/what-an-index-is-and-what-it-costs` | What an index is and what it costs | Explain, work an example, then: Why might the optimizer ignore a usable index? | I1–I6 themes plus the section's technical references; no per-topic frequency claim |
| `dbms-indexing-file-organization/b-tree` | B+ tree | Explain, work an example, then: Does the toy height estimate tell you the actual PostgreSQL page reads? | I1–I6 themes plus the section's technical references; no per-topic frequency claim |
| `dbms-indexing-file-organization/range-queries-and-which-searches-an-index-helps` | Range queries and which searches an index helps | Explain, work an example, then: Why might a prefix LIKE query need a different operator class? | I1–I6 themes plus the section's technical references; no per-topic frequency claim |
| `dbms-indexing-file-organization/clustered-and-secondary-indexes` | Clustered and secondary indexes | Explain, work an example, then: Does PostgreSQL CLUSTER behave like an always-maintained InnoDB primary-key layout? | I1–I6 themes plus the section's technical references; no per-topic frequency claim |
| `dbms-indexing-file-organization/composite-multi-column-indexes` | Composite (multi-column) indexes | Explain, work an example, then: When is a later-column condition worth checking with an existing composite B-tree? | I1–I6 themes plus the section's technical references; no per-topic frequency claim |
| `dbms-indexing-file-organization/covering-partial-and-expression-indexes` | Covering, partial and expression indexes | Explain, work an example, then: Can a query use a partial index just because the table has one? | Coverage gap from technical sources and applied-depth goals; not a claimed reported question |
| `dbms-indexing-file-organization/hash-index-and-hashing` | Hash index and hashing | Explain, work an example, then: Why is a B-tree still useful for exact equality if a hash index exists? | I1–I6 themes plus the section's technical references; no per-topic frequency claim |
| `dbms-indexing-file-organization/how-rows-are-stored-file-organization` | How rows are stored: file organization | Explain, work an example, then: Does partitioning eliminate the need for indexes? | I1–I6 themes plus the section's technical references; no per-topic frequency claim |
| `dbms-sql/what-order-a-query-runs-in` | What order a query runs in | Explain, work an example, then: Can a SELECT alias always be used in WHERE? | I1–I6 themes plus the section's technical references; no per-topic frequency claim |
| `dbms-sql/null-and-three-valued-logic` | NULL and three-valued logic | Explain, work an example, then: How do you keep NULL rows when excluding a known value? | I1–I6 themes plus the section's technical references; no per-topic frequency claim |
| `dbms-sql/joins` | Joins | Explain, work an example, then: How do you preserve unmatched left rows while filtering right-side matches? | I1–I6 themes plus the section's technical references; no per-topic frequency claim |
| `dbms-sql/group-by-and-having` | GROUP BY and HAVING | Explain, work an example, then: Why can COUNT(*) differ from COUNT(right_table.id) after a LEFT JOIN? | I1–I6 themes plus the section's technical references; no per-topic frequency claim |
| `dbms-sql/subqueries` | Subqueries | Explain, work an example, then: Does a correlated subquery force the same physical evaluation strategy every time? | I1–I6 themes plus the section's technical references; no per-topic frequency claim |
| `dbms-sql/union-intersect-and-except` | UNION, INTERSECT and EXCEPT | Explain, work an example, then: When would replacing UNION ALL with UNION change correctness? | I1–I6 themes plus the section's technical references; no per-topic frequency claim |
| `dbms-sql/window-functions` | Window functions | Explain, work an example, then: How do you make a per-group top-N result deterministic? | I1–I6 themes plus the section's technical references; no per-topic frequency claim |
| `dbms-sql/views-and-ctes` | Views and CTEs | Explain, work an example, then: Is a CTE a guaranteed performance barrier in PostgreSQL? | I1–I6 themes plus the section's technical references; no per-topic frequency claim |
| `dbms-advanced-concepts/how-a-query-is-optimized` | How a query is optimized | Explain, work an example, then: What would you inspect when estimated and actual row counts differ sharply? | I1–I6 themes plus the section's technical references; no per-topic frequency claim |
| `dbms-advanced-concepts/reading-a-query-plan-with-explain` | Reading a query plan with EXPLAIN | Explain, work an example, then: Why is EXPLAIN ANALYZE dangerous on a write statement? | I1–I6 themes plus the section's technical references; no per-topic frequency claim |
| `dbms-advanced-concepts/join-algorithms` | Join algorithms | Explain, work an example, then: Does the smaller table always have to be the first table written in SQL? | I1–I6 themes plus the section's technical references; no per-topic frequency claim |
| `dbms-advanced-concepts/mvcc-cleanup-and-vacuum` | MVCC cleanup and vacuum | Explain, work an example, then: Why can an idle transaction cause operational trouble? | Coverage gap from technical sources and applied-depth goals; not a claimed reported question |
| `dbms-advanced-concepts/connection-pooling-and-transaction-boundaries` | Connection pooling and transaction boundaries | Explain, work an example, then: Does sending BEGIN on one connection start a transaction on another? | Coverage gap from technical sources and applied-depth goals; not a claimed reported question |
| `dbms-advanced-concepts/replication` | Replication | Explain, work an example, then: Can a synchronous setup still lose acknowledged data after a poor promotion choice? | I1–I6 themes plus the section's technical references; no per-topic frequency claim |
| `dbms-advanced-concepts/partitioning-and-sharding` | Partitioning and sharding | Explain, work an example, then: What makes a good shard key harder than choosing a hash function? | I1–I6 themes plus the section's technical references; no per-topic frequency claim |
| `dbms-advanced-concepts/the-cap-theorem` | The CAP theorem | Explain, work an example, then: Does returning errors on one side of a partition satisfy CAP availability? | I1–I6 themes plus the section's technical references; no per-topic frequency claim |

## Primary technical references consulted

Relevant sections/extracts were consulted; this is not a claim that every entire manual or PDF was read. Existing historical source notes remain available. Version-specific comparisons are labelled.

| ID | Primary reference | Scope / version |
| --- | --- | --- |
| T1 | [Chapter 1: relevant definitions, examples and algorithms; seventh-edition slides](https://www.db-book.com/slides-dir/PDF-dir/ch1.pdf) | Database System Concepts, 7th edition |
| T2 | [Chapter 2: relevant definitions, examples and algorithms; seventh-edition slides](https://www.db-book.com/slides-dir/PDF-dir/ch2.pdf) | Database System Concepts, 7th edition |
| T6 | [Chapter 6: relevant definitions, examples and algorithms; seventh-edition slides](https://www.db-book.com/slides-dir/PDF-dir/ch6.pdf) | Database System Concepts, 7th edition |
| T7 | [Chapter 7: relevant definitions, examples and algorithms; seventh-edition slides](https://www.db-book.com/slides-dir/PDF-dir/ch7.pdf) | Database System Concepts, 7th edition |
| T14 | [Chapter 14: relevant definitions, examples and algorithms; seventh-edition slides](https://www.db-book.com/slides-dir/PDF-dir/ch14.pdf) | Database System Concepts, 7th edition |
| T15 | [Chapter 15: relevant definitions, examples and algorithms; seventh-edition slides](https://www.db-book.com/slides-dir/PDF-dir/ch15.pdf) | Database System Concepts, 7th edition |
| T17 | [Chapter 17: relevant definitions, examples and algorithms; seventh-edition slides](https://www.db-book.com/slides-dir/PDF-dir/ch17.pdf) | Database System Concepts, 7th edition |
| T18 | [Chapter 18: relevant definitions, examples and algorithms; seventh-edition slides](https://www.db-book.com/slides-dir/PDF-dir/ch18.pdf) | Database System Concepts, 7th edition |
| PG-CONSTRAINT | [5.5 Constraints](https://www.postgresql.org/docs/18/ddl-constraints.html) | PostgreSQL 18 |
| PG-ARRAY | [8.15 Arrays; modelling note](https://www.postgresql.org/docs/18/arrays.html) | PostgreSQL 18 |
| PG-TRANSACTIONS | [3.4 Transactions; savepoints](https://www.postgresql.org/docs/18/tutorial-transactions.html) | PostgreSQL 18 |
| PG-ISOLATION | [13.2 Transaction Isolation](https://www.postgresql.org/docs/18/transaction-iso.html) | PostgreSQL 18 |
| PG-LOCKS | [13.3 Explicit Locking](https://www.postgresql.org/docs/18/explicit-locking.html) | PostgreSQL 18 |
| PG-RETRY | [13.5 Serialization Failure Handling](https://www.postgresql.org/docs/18/mvcc-serialization-failure-handling.html) | PostgreSQL 18 |
| PG-WAL | [28.3 Write-Ahead Logging](https://www.postgresql.org/docs/18/wal-intro.html) | PostgreSQL 18 |
| PG-RELIABILITY | [28.1 Reliability](https://www.postgresql.org/docs/18/wal-reliability.html) | PostgreSQL 18 |
| PG-INDEX-TYPES | [11.2 Index Types](https://www.postgresql.org/docs/18/indexes-types.html) | PostgreSQL 18 |
| PG-MULTICOLUMN | [11.3 Multicolumn Indexes](https://www.postgresql.org/docs/18/indexes-multicolumn.html) | PostgreSQL 18 |
| PG-COVERING | [11.9 Index-Only Scans and Covering Indexes](https://www.postgresql.org/docs/18/indexes-index-only-scans.html) | PostgreSQL 18 |
| PG-PARTIAL | [11.8 Partial Indexes](https://www.postgresql.org/docs/18/indexes-partial.html) | PostgreSQL 18 |
| PG-EXPRESSION | [11.7 Indexes on Expressions](https://www.postgresql.org/docs/18/indexes-expressional.html) | PostgreSQL 18 |
| PG-CLUSTER | [CLUSTER; one-time reordering](https://www.postgresql.org/docs/18/sql-cluster.html) | PostgreSQL 18 |
| PG-TABLES | [7.2 Table Expressions](https://www.postgresql.org/docs/18/queries-table-expressions.html) | PostgreSQL 18 |
| PG-SUBQUERY | [9.24 Subquery Expressions](https://www.postgresql.org/docs/18/functions-subquery.html) | PostgreSQL 18 |
| PG-WINDOW | [3.5 Window Functions](https://www.postgresql.org/docs/18/tutorial-window.html) | PostgreSQL 18 |
| PG-AGGREGATE | [9.21 Aggregate Functions](https://www.postgresql.org/docs/18/functions-aggregate.html) | PostgreSQL 18 |
| PG-CTE | [7.8 WITH Queries; materialization](https://www.postgresql.org/docs/18/queries-with.html) | PostgreSQL 18 |
| PG-UNION | [7.4 Combining Queries](https://www.postgresql.org/docs/18/queries-union.html) | PostgreSQL 18 |
| PG-EXPLAIN | [14.1 Using EXPLAIN; estimates and execution](https://www.postgresql.org/docs/18/using-explain.html) | PostgreSQL 18 |
| PG-PARTITION | [5.12 Table Partitioning](https://www.postgresql.org/docs/18/ddl-partitioning.html) | PostgreSQL 18 |
| PG-REPLICATION | [26.2 Standby Servers; synchronous acknowledgement and failover](https://www.postgresql.org/docs/18/warm-standby.html) | PostgreSQL 18 |
| PG-MATERIALIZED | [39.3 Materialized Views](https://www.postgresql.org/docs/18/rules-materializedviews.html) | PostgreSQL 18 |
| PG-VACUUM | [24.1 Routine Vacuuming](https://www.postgresql.org/docs/18/routine-vacuuming.html) | PostgreSQL 18 |
| PG-PARAMS | [32.3 Command Execution Functions; parameter separation](https://www.postgresql.org/docs/18/libpq-exec.html) | PostgreSQL 18 |
| MYSQL-FK | [15.1.20.5 Foreign Key Constraints; deprecated non-standard targets](https://dev.mysql.com/doc/refman/8.4/en/create-table-foreign-keys.html) | MySQL 8.4 manual; documentary comparison, not executed |
| MYSQL-LOCKS | [17.7.3 Locks Set by SQL Statements](https://dev.mysql.com/doc/refman/8.4/en/innodb-locks-set.html) | MySQL 8.4 manual; documentary comparison, not executed |
| MYSQL-INDEX | [17.6.2.1 Clustered and Secondary Indexes](https://dev.mysql.com/doc/refman/8.4/en/innodb-index-types.html) | MySQL 8.4 manual; documentary comparison, not executed |
| MYSQL-ISOLATION | [17.7.2.1 Transaction Isolation Levels](https://dev.mysql.com/doc/refman/8.4/en/innodb-transaction-isolation-levels.html) | MySQL 8.4 manual; documentary comparison, not executed |
| MYSQL-JOIN | [15.2.13.2 JOIN Clause](https://dev.mysql.com/doc/refman/8.4/en/join.html) | MySQL 8.4 manual; documentary comparison, not executed |
| MYSQL-GROUP | [14.19.3 GROUP BY Handling](https://dev.mysql.com/doc/refman/8.4/en/group-by-handling.html) | MySQL 8.4 manual; documentary comparison, not executed |
| PG-POOL | [Pooling modes and SQL feature compatibility](https://www.pgbouncer.org/features.html) | PgBouncer feature documentation, accessed 22 December 2026; no pooler execution |
| CAP | [Sections 2–3: atomic consistency, availability and partitions](https://www.comp.nus.edu.sg/~gilbert/pubs/BrewersConjecture-SigAct.pdf) | Gilbert and Lynch, 2002 |
| BREWER | [Partition-time choices and limits of the pick-two slogan](https://www.infoq.com/articles/cap-twelve-years-later-how-the-rules-have-changed/) | Eric Brewer, 2012 |

## Check scope and interpretation

Run `python docs/content/checks/dbms-check.py --pg-bin .tmp/phase31/runtime/pgsql/bin --restart-check` from the root against the owned temporary PostgreSQL 18 cluster. The committed [check program](../checks/dbms-check.py) and [actual output](../checks/dbms-check-output.txt) record explicit expected/actual results. The program verifies the cluster data-directory guard before changing synthetic data. It uses bundled libpq and Python standard library, with no application dependency.

The PostgreSQL Windows archive was obtained through the official download path, version 18.7, and matched the published SHA-256 checksum `c9bf7cec5fc3943bd89a3212db22d23394b1b14fa021432395bd1cbd05e77347`. No system service was installed. The sandbox initially prevented Windows restricted-token launch; the owned loopback cluster was run with normal process permissions. A first recovery-harness run revealed inherited-output/port handling; the final program uses a regular control log and an explicit test port.

Checks cover actual fenced SQL and fixture-supported statements, NULL/constraints, relationships, joins, duplicates, windows, plans, snapshots, write skew, locking/deadlock, optimistic updates, savepoints, materialized views, vacuum, arithmetic, closure/decomposition and conflict graphs. The controlled process-crash/restart retains a committed row and excludes uncommitted work. It is not a power-loss test. MySQL 8.4, PgBouncer behavior and multi-server replication were checked against their documentation, not executed as those products. Cost units, fanout and workloads are named assumptions, not performance measurements. Conceptual definitions are source/logic checked; passing finite examples is not proof of all schedules or deployments.

## Corrections and retained history

The composite-index contradiction is technically corrected across the lesson and quiz, with a real later-column index-eligibility check. CONTENT-001 stays awaiting review until the required human review and owner approval. The original contradictory record is retained in claim history. Other corrections qualify isolation/MVCC blocking, arrays and relational modelling, nullable keys, MySQL foreign-key compatibility, deferrable constraints, normal forms, join multiplicity, CTE behavior, index layout/collation, replication guarantees and CAP wording.

The active register binds exact topic fields and section overview/questions/mistakes/quizzes/diagrams to current content snapshots. Source/self-review and executable applicability are separate from independent review and release. Original lesson destinations and the 50 existing quiz answer positions remain. Knowledge topic aliases are preserved even when a new topic is inserted; eight new topics get new stable IDs without taking a legacy alias. Generated search manifests must be refreshed locally, while live reindex/seed/publication remains held.

## Knowledge re-sync after each subject

Owner requirement: keep Ask PrepStack aligned after each verified subject batch. From `server/`, rebuild `npm run build:knowledge-manifest` and `npm run build:seo-content`, then verify strict content, stable chunk IDs and manifest drift tests. Phase 3.1 produces 631 chunks (623 previous IDs retained, eight stable new IDs). The chunker now uses assigned identities instead of current topic positions, so insertions do not rename existing chunks.

Disposable ingestion was tested with real MongoDB and synthetic embeddings: a stale existing DBMS chunk and one missing new topic were refreshed, then an identical replay embedded zero chunks. This validates ingestion behavior without paid provider calls; it is not a semantic retrieval benchmark or production re-seed.

After independent review and explicit publication approval, use the approved release database and backed-up notes version. From `server/`, run:

```powershell
npm run seed:notes
npm run seed:knowledge -- --dry-run
npm run seed:knowledge
```

The last two commands use the configured database, and actual ingestion calls the configured embedding provider. A manifest rebuild alone changes neither live notes nor stored vectors. Review dry-run counts before actual ingestion; complete the full incremental run, then verify stored chunk count/model, corpus version and representative DBMS retrieval/Ask citations against the approved notes. Check Redis invalidation when enabled. Keep rollout controlled while notes and chunks are being updated; do not announce synchronization before both stores and retrieval checks agree. Preserve the prior approved release for rollback. Record the deployment/re-seed result separately from local tests. No live notes or Knowledge seed, paid embeddings or deployment ran in Phase 3.1; the pending review/release gate is unchanged.


## Indexing explanation correction — 26 December 2026

Re-read [PostgreSQL 18 Using EXPLAIN](https://www.postgresql.org/docs/18/using-explain.html), especially plan choice, scan types, costs/statistics and the example index lookup. The first indexing topic now puts assumptions beside its example: one matching row, secondary B+ tree and an optimizer-selected index plan. Table size alone does not establish exact physical page reads. The wording distinguishes an illustrative input from measurement and explains optimizer in simple English.

Only Why/Example wording changed. SQL, topic/quiz identities and every other topic remain unchanged. Notes parsing/schema and affected real-content planner checks pass. No fresh PostgreSQL execution is claimed for this documentary correction. The register retains the teacher's original checksum-bound review and archives the two old claims; the revised explanation is self-reviewed, not newly teacher-reviewed. [Current results](../../../TESTING.md#cross-module-gap-correction--26-december-2026).

## CONTENT-001 closure — 30 December 2026

The old awaiting-review status is superseded for this correction only. [Reproducible comparison evidence](../checks/content-001-resolution.json) matches the pre-change Git section hash to the existing owner-attested teacher review dated 23 December. The affected range/composite-index topics and Questions/Mistakes/Quiz/Diagram blocks remain byte-identical after newline normalization. Existing PostgreSQL evidence covers later-column results and index eligibility; it was inspected, not freshly executed. The two first-topic fields revised later are outside that carried review. The owner approved publication and requested closure; CONTENT-001 is resolved without inventing a new reviewer report or changing any topic's pending formal review/release gate.
