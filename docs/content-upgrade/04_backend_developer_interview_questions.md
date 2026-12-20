# Repo Audit #4: `arialdomartini/Back-End-Developer-Interview-Questions`

- **Repository:** https://github.com/arialdomartini/Back-End-Developer-Interview-Questions
- **Audited:** 20 Dec 2026 (full 1,107-line `README.md` inspected line-by-line)
- **Repo Type:** Open-ended **backend engineering discussion-question bank** (~150+ questions across 15 categories, plus code-snippet prompts).
- **Important Caveat:** The repo **does not include answers** (the author intentionally left answers out to spark open-ended engineering discussions). It also contains some dated/niche items (`Mercurial HG vs SVN`, `CGI/Perl`, `SOAP`, `Cobol`, `Bill Gates` riddle-style questions).

---

## 1. Full Category-by-Category Comparison vs. PrepStack

Checked against PrepStack's actual 64 notes (`server/src/modules/notes/content/{cn,dbms,hld,oops,os}`) and `client/src/data/roadmaps.js`.

| Repo Category | What the Repo Asks | What PrepStack Already Covers | Genuine Gaps Exposed in PrepStack |
| :--- | :--- | :--- | :--- |
| **Design Patterns & Code Design** (28 Qs) | Globals, IoC, Law of Demeter, Active-Record vs Data-Mapper, Null ("Billion-Dollar Mistake"), Inheritance vs Composition, Anti-Corruption Layer, Singleton, DRY, Cohesion vs Coupling, TDD, Stored Procedures | `oops-solid-principles.md`, `oops-design-patterns.md`, `oops-relationships.md`, `oops-abstraction.md` | **IoC / Dependency Injection**, **Active-Record vs Data-Mapper**, **Law of Demeter**, **Anti-Corruption Layer**, **High Cohesion / Loose Coupling**, **TDD**, **Avoiding `null`**. |
| **Languages** (22 Qs) | FP vs OOP, Closures, Generics, Higher-Order Functions, Static vs Dynamic typing, Stack vs Heap, Exceptions, Node.js on backend, Eliminating Null | `oops-basics.md`, `oops-constructors.md`, `oops-java-keywords.md` (Java-focused) | **Closures**, **Static vs Dynamic typing**, **FP concepts**, **Node.js runtime trade-offs**, **Stack vs Heap** in language context. |
| **Web Development** (6 Qs) | 1st vs 3rd-party cookies, API Versioning, SPAs backend drawbacks, Statelessness, REST vs SOAP, MVC vs MVVM | `cn-http-https-tls.md`, `hld-scaling-basics.md` (statelessness) | **API Versioning**, **3rd-party cookies**, **MVC vs MVVM**, **SPA trade-offs** from backend view. |
| **Databases & NoSQL** (14 Qs) | DB & Schema Migrations, `NULL` in SQL (`= NULL` trap), ACID, Lazy Loading, **N+1 Problem**, Slowest Queries, Normalization, Blue/Green DB deploys, CAP, Eventual Consistency | `dbms-transactions.md` (ACID), `dbms-normalization.md`, `hld-consistency-cap.md`, `hld-choosing-databases.md`, `dbms-indexing-file-organization.md` | **N+1 Query Problem & Lazy Loading**, **Schema Migrations & zero-downtime Blue/Green DB changes**, **Query profiling (`EXPLAIN` / slow queries)**, **SQL `NULL` comparison trap**. |
| **Concurrency** (6 Qs) | Why concurrency, Testing concurrency, Race conditions, Deadlocks, Starvation, Wait-free algorithms | `os-threads.md`, `os-synchronization.md`, `os-deadlocks.md` | **How to test concurrent code**, **Wait-free / lock-free concepts**. |
| **Distributed Systems, Architecture & Microservices** (38 Qs) | Testing distributed systems, RPC pitfalls, Fallacies of distributed computing, CQRS, Sagas & compensations, C10K, Failover & User Sessions, Vendor lock-in, Defending monoliths, "Too Micro" | `hld-reliability.md`, `hld-messaging-streaming.md`, `hld-scaling-basics.md`, `hld-caching.md`, `hld-consistency-cap.md` | **Sagas & compensating transactions**, **CQRS**, **RPC pitfalls & Fallacies of Distributed Computing**, **Testing distributed systems**, **C10K**, **Monolith vs Microservices trade-offs ("Too Micro")**, **When NOT to cache**. |
| **Security** (11 Qs) | Security by default, Don't invent crypto, 2FA, Secrets in logs, **SQL Injection (fix + static detection)**, **XSS**, **CSRF**, HTTPS, MITM, **Session Hijacking** | `cn-http-https-tls.md` (HTTPS/TLS), `hld-api-rate-limiting.md`, `os-linux-security-interview.md` | **OWASP Web App Security**: SQL Injection, XSS, CSRF, Session/Cookie hijacking, 2FA, Secret-redaction in logs. |
| **Code Versioning** (5 Qs) | GitFlow vs GitHub Flow, Rebase vs Merge, DVCS | Mentioned only as roadmap links | Concise **Git workflows** guide (Rebase vs Merge, GitHub Flow vs GitFlow). |
| **Code Snippets** (6 Qs) | JS `var`-in-loop closure bug, Java Type Erasure, Java `Stack.pop()` memory leak, refactoring nested `if` / `switch` | None in live practice yet | **Goldmine for DebugLab!** Exact style of short bug-spot / refactor items needed for Track A/B. |
| **Software Lifecycle & Management** (15 Qs) | Legacy code, Agile vs Kanban, Late projects, Tech debt | Partially overlaps with Behavioral | Feeds directly into **Track 2 (Switcher Behavioral Qs)** — e.g. handling legacy code & late projects. |

---

## 2. Honest Verdict: Where Each Side Wins

- **Where PrepStack already beats this repo:** PrepStack actually has **structured, cited answers, worked math, failure modes, and quizzes** for OS, DBMS, CN, OOP, and HLD. `Back-End-Developer-Interview-Questions` has **zero answers** and many outdated/unmaintained prompts.
- **Where this repo exposes real gaps in PrepStack:** PrepStack's `Backend Development` roadmap has steps for `Authentication & Security`, `Database Design`, `Testing & Debugging`, and `Express.js`, yet PrepStack's own notes currently miss **practical backend engineering topics**: **N+1 queries**, **Schema Migrations**, **OWASP Security (SQLi/XSS/CSRF/Session hijacking)**, **API Versioning**, **IoC/DI**, **Sagas/CQRS**, and **short buggy-code-snippet challenges**.

---

## 3. Concrete Upgrades to Take for PrepStack (and What to Skip)

### Adopt (High ROI for Backend & Full-Stack Learners)
1. **Practical Backend & Security Engineering Pack (with crisp PrepStack answers, not unanswered prompts):**
   - **Database in Production:** N+1 Query Problem + Lazy/Eager Loading, Zero-downtime Schema Migrations, Slow Query Profiling (`EXPLAIN`), SQL `NULL` traps.
   - **Web & API Security (OWASP Core):** SQL Injection, XSS, CSRF, Session/Cookie Hijacking, 2FA, Redacting secrets from logs.
   - **API & Architecture Patterns:** API Versioning, IoC / Dependency Injection, Active-Record vs. Data-Mapper, Sagas & Compensations, CQRS, Monolith vs. Microservices trade-offs (*"when is a microservice too micro?"*).
2. **Feed 6 Code-Snippet Challenges into DebugLab:**
   - Adapt the JS closure loop bug, Java `Stack.pop()` loitering memory leak, and nested-conditional refactoring prompts into DebugLab Track A / Track B items (with PrepStack's own verified code & explanations).
3. **Feed Legacy-Code / Tech-Debt Prompts into Behavioral Track 2:**
   - Ensure Switcher Behavioral Qs cover *"How do you handle legacy code / late projects / explaining tech debt to a PM?"*.

### Skip
- **Do NOT copy its "no answers" style** — learners need clear answers, trade-offs, and sources.
- **Skip dated/irrelevant sections:** `Mercurial (HG) vs SVN`, `CGI`, `SOAP` deep-dives, `Cobol`, and `Bill Gates` brainteaser riddles (`"mirror in a scanner"`).
- **Do NOT touch existing CS theory notes** (`OS`, `DBMS`, `CN`, `OOP`, `HLD`).
