# Repo Audit #8: `binhnguyennus/awesome-scalability`

- **Repository:** https://github.com/binhnguyennus/awesome-scalability
- **Audited:** 20 Dec 2026 (verified against full 976-line `README.md`, 12 headings)
- **Repo Type:** Curated **reading list of engineering blog posts, USENIX/ACM papers, and tech talks** from companies like Netflix, Uber, Stripe, Dropbox, Airbnb, and LinkedIn (**zero** original written tutorials inside the repo).

---

## 1. Exact Contents of `awesome-scalability`

1. **Principle:** Classic distributed-systems papers & essays (Brewer, Jeff Dean, 12-Factor App, CAP, ACID vs BASE, Consistent Hashing, Latency, Resiliency).
2. **Scalability:** Microservices/Kubernetes, Distributed Caching (Redis/Memcached), Distributed Locking, **Distributed Tracing**, **Distributed Scheduling (Cron/Airflow)**, **Monitoring & Alerting**, Distributed Security, Messaging/Kafka/Event-Driven/CQRS/Deduplication, **CDC (Change Data Capture)**, Distributed Logging, Search (ELK), Object/In-memory Storage, Relational & NoSQL DBs, CI/CD.
3. **Availability & Stability:** Resilience, Failover, Load Balancing, Rate Limiting, Autoscaling, Circuit Breakers, Timeouts, Bulkheads, Throttling.
4. **Performance:** Profiling, GC tuning, Brotli compression, Media optimization.
5. **Intelligence / Architecture / Interview / Organization / Talks / Books:** Big Data, ML platforms, real-world company architectures, code review practices, and engineering blogs.

---

## 2. Honest Comparison vs. PrepStack

### Where PrepStack already covers what interviews ask
- PrepStack's `23` HLD notes (`hld/`) already teach the **core interview concepts** in plain English with worked numbers, failure modes, diagrams, and quizzes: CAP/PACELC, Sharding & Consistent Hashing, Caching, Queues/Idempotency/Backpressure, Circuit Breakers/Bulkheads/Timeouts/Rate Limiting, Storage/Indexes, and 12 Case Studies.
- `awesome-scalability` is a reference library for **working/senior engineers**, not a beginner/SDE-1/SDE-2 study guide — giving a student 700+ engineering blog links causes instant overwhelm.

### Small, Genuine Gaps It Surfaces for SDE-2 / Backend Interviews
1. **Observability in Practice (Distributed Tracing & Structured Logging):** `hld-reliability.md` covers SLIs/SLOs/Golden Signals, but **Distributed Tracing (`traceId` / spans across services)** and **Correlation IDs in centralized logs** are common SDE-2 backend questions.
2. **CDC (Change Data Capture) & Dead-Letter Queues (DLQs):** Practical event-driven patterns (`Outbox pattern` / `CDC` / `DLQ reprocessing`) that come up frequently in backend interviews.

---

## 3. Concrete Takeaways for PrepStack (and What to Skip)

### Adopt (Small Additions to Practical Backend Track — Not Rewriting HLD)
1. **Add 2–3 concise Practical Backend Q&As:**
   - **Distributed Tracing & Correlation IDs** (how you debug a slow request across 5 microservices).
   - **Dead-Letter Queues (DLQs) & Outbox / CDC** (how you avoid losing events between DB writes and Kafka/queues).
2. *(Optional later)* Add a small **"Further Reading (Engineering Blogs)"** link box on HLD pages using 1–2 timeless links per topic (e.g., Stripe on Rate Limiters, Instagram on Sharding IDs, Kleppmann on Distributed Locking).

### Skip
- **Skip** Big Data (`Hadoop`/`YARN`/`Presto`), ML Infra, and 700+ link dumps — out of scope for core PrepStack prep.
- **Do NOT touch existing CS theory notes** (`OS`, `DBMS`, `CN`, `OOP`, `HLD`).
