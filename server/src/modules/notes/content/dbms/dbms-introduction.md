---
id: dbms-introduction
title: Introduction
lastChecked: 2026-11-10
next: dbms-er-model
roadmapSteps: backend:database-design
---

<!-- Published 10 Nov 2026 WITHOUT an outside reader (none has agreed yet; see docs/content/SOURCES.md). lastChecked is the date this section was checked against its sources by the author, not by a second person.
     Written from docs/content/source-notes/dbms-batch-d.md (S1d slides ch1, S4d supplied notes for the definitions of database and DBMS).
     Claims and sources: docs/content/SOURCES.md (rows for dbms-introduction). When an outside reader has gone through it, fill the "Checked by" cells of those rows. -->

<!-- Phase 3.1 technical self-review: 22 December 2026. Independent human review and release approval remain pending. Sources, interview-depth choices and executable evidence: docs/content/source-notes/dbms-phase31.md. Historical publication metadata above is retained. -->

<!-- Applied-depth follow-up: worked cases and practice ladders; sources/checks in docs/content/source-notes/phase3-applied-depth.md. Independent review/publication remain pending. -->

## Overview

A database management system, or DBMS, is the software that stores data and lets many programs read and change it safely. This section explains why applications use a DBMS instead of managing every storage rule in their own files. After this section you can list the problems of file-based storage with an example for each. You can also explain schema (the structure), instance (the data at one moment) and data independence, say what DDL and DML are, and describe what happens inside the system when a query (a request for data) arrives.

## Topic: Why a DBMS and not files

**Definition:** Early applications kept data directly in files. That caused redundancy (the same data stored in many places) and inconsistency (those copies disagreeing), difficulty accessing data, and data isolation (data scattered in separate files and formats). It also caused integrity problems (rules about valid data are not enforced), lost atomicity (an operation is not all-or-nothing), trouble with concurrent users (many people using the data at once), and security problems. A DBMS provides mechanisms for these problems, but the schema, constraints and application logic still have to be designed correctly.

**Why:** Each problem is something you would otherwise have to rebuild inside every program.

**Example:** Redundancy: a customer's address is copied into the billing file and the shipping file, and one copy is updated. Difficult access: a new question needs a new program. Integrity: the rule "balance must be above zero" is buried in code and is easy to miss when you change it. Atomicity: a transfer fails halfway and the money has gone. Concurrency: two people read a balance of 100 and each withdraw 50 at the same moment, and the balance can end at 50 instead of 0. Security: it is hard to let someone see some data and not all.

**Failure:** A DBMS is the software and a database is the data; keep the two words apart.

Follow-up question: Does using a DBMS automatically stop duplicate customers?

Answer: No. A generated row ID distinguishes rows, but a business rule such as unique verified email still needs an appropriate constraint and application policy.

## Topic: Data models and the relational model

**Definition:** A data model is a set of tools for describing data, the relationships between data, their meaning and their constraints (the rules the data must follow). The relational model stores all data in tables with rows and columns.

**Why:** The model decides how you think about the data and which queries are easy.

**Example:** A student table has columns roll_no, name and dept, and one row per student. Other models exist: the entity-relationship model (mainly for design), object-based models, semi-structured models such as XML, and the older network and hierarchical models. Relational tables describe the data logically; they do not prescribe one physical file layout.

**Failure:** The entity-relationship model is mostly a design tool: you draw a design in it and then turn it into relational tables. NoSQL is an umbrella label for several approaches, including document, key-value and graph databases. Choose a model from the relationships, queries and guarantees you need; the label alone does not tell you whether a system supports transactions or a SQL-like language.

Follow-up question: Should every service use a document database because it avoids joins?

Answer: No. Start from the relationships, access patterns and consistency needs. A document layout can make one read simpler while duplicating facts that updates must keep in sync.

## Topic: Schema, instance and data independence

**Definition:** The logical schema is the overall logical structure of the database, such as which tables and columns exist. The physical schema is how the data is physically stored. An instance is the actual content at one moment in time. Physical data independence means you can change the physical schema without changing the logical schema. In other words, you can change how data is stored without changing how it is described.

**Why:** Programs depend on the logical schema, so storage can be improved without rewriting them.

**Example:** The schema student(roll_no, name, dept) stays the same while rows come and go; the set of rows at 10 a.m. is an instance. Adding an index (a lookup structure that speeds up searches) or moving a table to faster storage is a physical change, and the queries written against student keep working.

**Failure:** A useful comparison for programmers: the schema is like a type and the instance is like the value of a variable of that type.

Follow-up question: Is adding a column the same kind of independence as adding an index?

Answer: No. A column changes the logical structure and may affect clients; an index usually changes the access path without changing the query result.

## Topic: DDL, DML and SQL

**Definition:** A data definition language (DDL) defines the schema. A data manipulation language (DML) reads and changes the data, and is also called the query language. SQL (the standard language for talking to databases) has both. A declarative language says what data you want. A procedural one also says how to get it.

**Why:** Declarative queries are usually easier to use, and they leave the DBMS free to choose how to run them (see the optimizer, the part that picks the best way to run a query).

**Example:** CREATE TABLE instructor (...) is DDL; the DBMS stores the definition in the data dictionary. The data dictionary holds metadata (data about data) such as the schema, integrity constraints (rules the data must obey) and who may access what. SELECT name FROM instructor WHERE dept_name = 'Comp. Sci.' is DML, and says what, not how.
```sql
SELECT name FROM instructor WHERE dept_name = 'Comp. Sci.';
```

**Failure:** SQL is not a general-purpose language: it does not handle user input, screen output or network communication. Applications usually send SQL through a database driver or an interface such as JDBC or ODBC. Send untrusted values as parameters rather than joining them into SQL text; identifiers such as table names need a separate trusted selection policy.

Follow-up question: Who chooses the scan or join algorithm for a declarative query?

Answer: The optimizer chooses a plan. You describe the required result and provide useful schema, indexes and statistics rather than assuming SQL text is a fixed physical execution order.

## Topic: Relational algebra: selection and projection

**Definition:** Relational algebra describes queries as operations on relations. Selection keeps rows satisfying a condition; projection keeps chosen attributes. A join combines related rows. These logical operations help explain a query without choosing a physical execution algorithm.

**Why:** It connects a SQL request to the transformations an optimizer can consider.

**Example:** For student(roll_no, name, dept), selecting dept = Computer Science keeps the matching students. Projecting name keeps their names. Classical relational algebra uses sets, so duplicates are removed; SQL SELECT normally keeps duplicate result rows unless DISTINCT is requested.

**Failure:** Do not confuse selection with the SQL SELECT keyword: relational selection filters rows, while projection chooses attributes. Rewriting an outer join or moving a filter can change NULL-preserving behavior.

Follow-up question: Does moving a filter always preserve the result?

Answer: No. Check the operator and the columns involved. A filter after a LEFT JOIN can remove unmatched rows that an ON condition would preserve.

## Topic: What is inside a DBMS

**Definition:** A useful conceptual breakdown is storage management, query processing and transaction management. Actual products divide these responsibilities differently.

**Why:** Naming the parts shows you understand a query does not just "run".

**Example:** The storage manager talks to the operating system's files and holds the data files, the data dictionary and the indexes. It includes the buffer manager, which keeps copies of disk blocks in memory. The query processor has a DDL interpreter, a DML compiler that turns a query into a plan and chooses a considered plan with a low estimated cost, and an evaluation engine that executes the plan. The steps are parsing and translation (reading the query and converting it to an internal form), optimization (choosing the cheapest plan), then evaluation (running the plan). The transaction management component keeps the database consistent despite crashes. A transaction is one unit of work that must happen completely or not at all. Its concurrency-control manager controls how concurrent transactions interact.

**Failure:** The optimizer chooses among several plans using estimated costs. A query can therefore be fast or slow depending on the plan and on the indexes available, not only on how it is written.

Follow-up question: Can the optimizer pick a slow plan even when an index exists?

Answer: Yes. Estimates can be wrong, and an index can be more expensive when much of the table is needed. Compare estimates with actual work on safe test data.

## Topic: Tiers, users and the administrator

**Definition:** A tier is one layer of the setup. In a two-tier design the application runs on the client (the user's machine) and talks to the database server. In a three-tier design the client is only a front end that talks to an application server, which talks to the database. The database administrator (DBA) is the person responsible for the system's schema, storage, access and upkeep.

**Why:** Web applications are typically built three-tier: the browser talks to an application server, not to the database.

**Example:** The DBA defines the schema and storage structures, grants access, does routine maintenance and backups, keeps enough disk space, and watches for jobs that slow the system down. Users include naive users who use ready-made applications, application programmers, sophisticated users who write queries or use analysis tools, and specialized users with CAD (computer-aided design) or multimedia data.

Practice ladder — try before checking.
Prompt: A spreadsheet imports the same customer twice. What would moving it into a DBMS fix automatically?
Check: Nothing about business identity automatically. Define the customer rule, a suitable unique constraint and error handling; a generated row ID alone permits both rows.
Change the requirement: If two imports run together, the database constraint must still decide the conflict; a prior application lookup is not enough.

**Failure:** Do not confuse the DBA's job with the programmer's: the DBA manages the system, the programmer writes the application.

Follow-up question: Should a browser receive a database administrator password?

Answer: No. Put access control and application operations behind an appropriate server interface, with limited database privileges. Having three tiers alone does not make authorization correct.

## Questions

### What are the advantages of a DBMS over a file system?

It provides queries, constraints, transactions, access controls and shared storage management. These tools reduce repeated application work; a poor schema or incorrect transaction can still create duplicate or inconsistent facts.

### What is the difference between a schema and an instance?

The schema is the structure of the database; the instance is the data it holds at a given moment.

### What is physical data independence?

The ability to change how data is stored, such as adding an index, without changing the logical schema or the programs that use it.

### What happens inside the DBMS when you run a query?

The query is parsed and translated, the optimizer chooses a plan using estimated costs, and the evaluation engine executes it against the data.

## Mistakes

- Saying SQL is a database. SQL is a language; MySQL and PostgreSQL are database systems that use it.
- Using database and DBMS as the same word. The database is the data; the DBMS is the software that manages it.
- Thinking SQL alone can build a whole application. It does not handle user input, output or the network, so a host language is needed.

## Quiz

### Two people read a balance of 100 and each withdraw 50 at the same time. Which file-system problem is this?

- [ ] Data redundancy
- [ ] Security problems
- [x] Concurrent access by multiple users
- [ ] Data isolation

Explanation: Uncontrolled concurrent access (many users at once) can leave the balance wrong, because both updates start from the same value. A DBMS controls this.

### Which component records the definitions from CREATE TABLE in the data dictionary?

- [ ] The buffer manager
- [x] The DDL interpreter
- [ ] The evaluation engine
- [ ] The concurrency-control manager

Explanation: The DDL interpreter (the slides also call it the DDL compiler) interprets DDL statements and records the definitions in the data dictionary.

### The rows of the student table at 10 a.m. are best described as:

- [ ] The logical schema
- [ ] The physical schema
- [x] An instance
- [ ] The data dictionary

Explanation: An instance is the actual content of the database at a particular moment. The schema is the structure.

### What does physical data independence allow?

- [ ] Changing the columns of a table without changing queries
- [x] Changing how data is stored without changing the logical schema
- [ ] Running queries without a schema
- [ ] Removing the need for indexes

Explanation: It is the ability to change the physical schema, for example by adding an index, while the logical schema and programs stay the same.

### In a three-tier architecture, what does the client talk to?

- [ ] The database server directly
- [x] An application server
- [ ] The data dictionary
- [ ] The DBA

Explanation: The client is a front end with no direct database calls (it never asks the database itself). The application server talks to the database.

## Diagram

```json
{ "kind": "layers", "caption": "A three-tier application: the client never talks to the database directly.", "layers": [{ "label": "Client (front end)" }, { "label": "Application server" }, { "label": "Database system" }] }
```

## Diagram

```json
{ "kind": "flow", "caption": "The three steps of query processing.", "steps": [{ "label": "Parse and translate" }, { "label": "Optimize using estimated costs" }, { "label": "Evaluate the plan" }] }
```
