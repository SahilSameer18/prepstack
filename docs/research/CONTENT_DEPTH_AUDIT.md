# PrepStack Content & Depth Audit (Freshers vs. Job Switchers)

**Date:** 16 December 2026  
**Purpose:** Audit PrepStack's exact content inventory and topic depth against real 2025–2026 **SDE-1 (fresher)** and **SDE-2 (1–4 YOE job switcher)** interview expectations, to answer: *"Is this enough, and what is genuinely missing to become a one-stop platform?"*

---

## 1. What You Already Have (Exact Repo Inventory)

Measured directly from disk (`server/src/modules/notes/content/`, `client/src/data/`):

- **CS Notes (`64` sections, `426` topics total):**
  - **Operating Systems (`11` sections, `76` topics):** Introduction, Processes, Threads, CPU Scheduling, Synchronization, Deadlocks, IPC, Memory Management, Virtual Memory, File Systems & Disk, Linux & Security Interview.
  - **DBMS (`10` sections, `68` topics):** Introduction, ER Model, Keys & Constraints, Functional Dependency, Normalization, Indexing & File Organization, Transactions, Concurrency Control, SQL, Advanced Concepts.
  - **Computer Networks (`10` sections, `61` topics):** Basics, OSI & TCP/IP, IP Addressing, Subnetting, Transport Layer, DNS & Email, HTTP/HTTPS/TLS, Devices/Routing/Security, Key Flows, System Design Concepts.
  - **OOP in Java (`10` sections, `66` topics):** Basics, Pillars, Constructors, Polymorphism, Abstraction, Relationships, Java Keywords, SOLID Principles, Design Patterns, Interview Questions.
  - **HLD / System Design (`23` sections, `155` topics):** 11 core concepts (Scaling, Estimation, Storage & Indexes, Choosing DBs, Caching, Replication & Partitioning, Consistency & CAP, Messaging & Streaming, Consensus, API & Rate Limiting, Reliability) + **12 case studies** (URL Shortener, Rate Limiter, Chat, News Feed, Notifications, KV Store, File Storage, Ticket Booking, Ride Sharing, Video Streaming, Web Crawler, Top-K Counting).
- **Roadmaps (`9` tracks, `83` steps):** Frontend (9), Backend (8), Full Stack MERN (9), Android (8), Data Analytics (9), Machine Learning (9), DSA & Problem Solving (13), Java & Spring Boot (9), DevOps & Cloud (9).
- **DSA Sheets (`5` sheets, `1,276` entries):** Blind 75 (75), NeetCode 150 (150), Striver SDE (179), Striver A2Z (453), Love Babbar (419).
- **Behavioral Guide:** `50` STAR questions across `10` categories.
- **Resume Guide:** `6` section audits, `4` role variants, `1` complete student resume example + 1-page PDF checklist.

---

## 2. Depth & Coverage Check vs. Real 2025–2026 Interviews

Comparing PrepStack's actual topic lists against SDE-1 and SDE-2 (1–4 YOE) interview loops:

| Area | PrepStack Coverage | Verdict | Notes |
| :--- | :--- | :--- | :--- |
| **OS, DBMS theory, CN, OOP basics** | `41` sections, `271` topics | **Enough (90–95%)** | Covers processes/threads, scheduling, synchronization, deadlocks, virtual memory/paging, ACID/isolation levels, B/B+ trees, normalization, TCP 3-way/4-way, HTTP/1.1–3, TLS, DNS, SOLID, design patterns. Even `dbms-sql.md` already covers Query Order, `NULL`, Joins, `GROUP BY/HAVING`, Subqueries, `Window functions`, and `Views/CTEs`. **Do not bloat or rewrite these.** |
| **HLD / System Design** | `23` sections (`155` topics) | **Strong (85–90%)** | Covers SDE-1 and early SDE-2 fundamentals well (caching, sharding, CAP, queues, rate limiting, WebSockets, Stripe idempotency keys, 12 full case studies). *Optional future add:* a **UPI / Double-Entry Payment Ledger** case study for Indian fintech loops. |
| **DSA Sheets** | `5` sheets (`1,276` entries) | **Complete (100%)** | Already covers beginner through Big Tech. No new sheets needed. |
| **LLD & Machine Coding** | `0` end-to-end case studies | **Missing (Major Gap)** | Only theory (`oops-solid-principles`, `oops-design-patterns`). No full LLD/Machine Coding problems. |
| **Practical Debugging & Stack Guides** | `0` live modules | **Missing (Major Gap)** | No `DebugLab` yet, and no JS/React/Node/Auth stack interview notes. |
| **SQL Coding Drills** | Theory in `dbms-sql.md` | **Needs Practice Drills** | Syntax/concepts are covered, but lacks 15–25 hands-on SQL interview query puzzles. |
| **Switcher Behavioral & Resume** | Student-only examples | **Needs Switcher Track** | Great for freshers; misses 1–4 YOE switcher scenarios and impact-focused resume examples. |
| **Roadmaps** | `9` tracks, `83` steps | **Good, 2 Gaps** | Missing a `Strings` step in DSA roadmap; `36 of 83` steps lack `practice` links. |

---

## 3. The 5 Real Content Gaps to Close

> **TL;DR — The 5 Real Gaps to Become One-Stop for Both Freshers & Job Switchers:**
> - **Gap #1 (Switchers):** **LLD & Machine Coding** (`0` end-to-end case studies right now — Parking Lot, Splitwise, BookMyShow, LRU Cache, Rate Limiter).
> - **Gap #2 (Both):** **DebugLab + JS/React/Node/Auth** practical engineering notes.
> - **Gap #3 (Switchers):** **10–15 Switcher Behavioral Qs** (outages, architecture disagreements, tech debt) + **1–2 experienced Resume examples** (impact/latency/scale metrics).
> - **Gap #4 (Both):** **Top 20–25 SQL Query Drills** (Top-N per group, self-joins, deduplication) + adding the missing **`Strings`** step to the DSA roadmap.
> - **Gap #5 (Roadmaps):** Filling the **`36 of 83`** roadmap steps (Frontend, DevOps, Data Analytics, ML, Android) that currently have no `practice` links.

### Gap #1: Low-Level Design (LLD) & Machine Coding *(Critical for Job Switchers)*
In India (Flipkart, PhonePe, Swiggy, Razorpay, Rippling, Meesho, Amazon), **1–4 YOE job switchers** are heavily tested on **60–120 minute Machine Coding** and **LLD** rounds:
- Core OOP modeling + SOLID + Design Patterns + thread-safe concurrency in code.
- **What to add (`6–8` sections in `LLD_NOTES_PLAN.md`):** Parking Lot, Splitwise, BookMyShow, LRU/LFU Cache, Rate Limiter, Elevator System, Logging Framework.

### Gap #2: Practical Debugging & Stack Interview Guides (`DebugLab` + JS/React/Node)
CS Notes cover textbook CS, not the daily web/backend stack most students and switchers interview on:
- **What to add:** **DebugLab** (10–15 realistic bug hunts in JS, React, Node/Express, SQL, and Auth) + short failure-first notes on **JS Event Loop/Async**, **React Rendering/Hooks**, and **Backend Auth/Security**.

### Gap #3: Job-Switcher Track in Behavioral & Resume Guides
Today, PrepStack's `50` Behavioral sample answers and `Rahul Kumar` example resume are built for college students.
- **Behavioral additions (`10–15` switcher Qs):** Handling a production outage, disagreeing with a senior engineer/PM on architecture, technical debt vs. delivery trade-offs, mentoring juniors, owning an ambiguous migration.
- **Resume additions (`1–2` experienced examples):** Show impact metrics (latency, throughput, error rate, cost reduction) for Backend SDE-2 and Full-Stack switchers.

### Gap #4: Practical SQL Query Drills + Missing `Strings` Step in DSA Roadmap
- **SQL Query Practice:** `dbms-sql.md` explains `Window functions` and `Joins`, but interviews test coding patterns: **Top-N per group (`DENSE_RANK`)**, **hierarchical self-joins**, **deduplication (`ROW_NUMBER`)**, and **moving-average window frames (`ROWS BETWEEN`)**. Add a **"Top 20–25 SQL Interview Queries"** practice section in DBMS.
- **DSA Roadmap (`client/src/data/roadmaps.js`):** Add a dedicated **`Strings and Text Processing`** step linking to `striver-a2z:strings-basic-and-medium`, `love-babbar:string`, and `striver-sde:strings` (currently 0 String steps in the DSA roadmap).

### Gap #5: Uneven Practice Links on Non-DSA Roadmaps
- `Backend` and `DSA` roadmaps link directly to PrepStack `practice` items on every step, while **`36 of 83` steps** (mostly in Frontend, Android, Data Analytics, ML, DevOps) currently have no `practice` links.
- Add curated external practice exercises (or DebugLab / SQL drills once built) so those tracks feel equally actionable.

---

## 4. What NOT to Add
- **Aptitude / TCS-style puzzles:** PrepInsta/IndiaBIX already own that, and adding it dilutes PrepStack's software engineering identity.
- **More DSA sheets:** 5 sheets (`1,276` problems) is already more than needed.
- **More OS/CN/DBMS theory sections:** Current depth (`41` sections) already covers 90–95% of interviews.
