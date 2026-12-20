# Repo Audit #5: `donnemartin/system-design-primer`

- **Repository:** https://github.com/donnemartin/system-design-primer
- **Audited:** 20 Dec 2026 (verified against full 1,839-line `README.md` + complete `solutions/` tree, matched against PrepStack's 23 `hld-*.md` files)
- **Repo Type:** Classic System Design interview primer (theory summaries + 8 HLD case studies + 6 OOD/LLD Python solutions + Anki decks). Note: parts of its case studies (e.g., MapReduce snippets) reflect ~2016–2018 era examples.

---

## 1. Topic-by-Topic Comparison vs. PrepStack (`hld/` & `cn/`)

| SDP Topic / Solution | PrepStack Coverage | Honest Verdict |
| :--- | :--- | :--- |
| **4-step approach & back-of-the-envelope math** | `hld-approach-estimation.md` (45-min structure, reqs, traffic/storage math, latency ladder, nines, SLI/SLO/SLA) | **PrepStack matches & adds SLO/error budgets** |
| **Performance vs scalability, Latency vs throughput** | `hld-scaling-basics.md` | **Covered** |
| **CAP theorem, Weak/Eventual/Strong consistency** | `hld-consistency-cap.md` (plus PACELC, R+W>N quorums, vector clocks) | **PrepStack is deeper** |
| **Failover, Replication, Availability in numbers** | `hld-replication-partitioning.md`, `hld-reliability.md`, `hld-approach-estimation.md` | **Covered (plus circuit breakers, bulkhead, load shedding)** |
| **DNS** | `cn-dns-email.md` | **Covered** |
| **Load balancer (L4/L7) & Reverse proxy** | `hld-scaling-basics.md`, `cn-system-design-concepts.md` | **Covered** |
| **RDBMS vs NoSQL & Storage** | `hld-choosing-databases.md`, `hld-storage-indexes.md` (Spanner, LSM trees, Bloom filters, Geohash) | **PrepStack is deeper & more modern** |
| **Caching (Client, CDN, DB, App, Write policies)** | `hld-caching.md` (Cache-aside, read/write-through, write-behind, refresh-ahead, LRU/LFU, stampede) | **Covered** |
| **Asynchronism (Queues, Back pressure)** | `hld-messaging-streaming.md` (queues vs logs, partitioning, delivery semantics, idempotency, backpressure) | **PrepStack is deeper** |
| **Consensus & Coordination (Raft, Paxos, Leases)** | `hld-consensus-coordination.md` | **PrepStack has it; SDP doesn't** |
| **CDN (Push vs Pull CDNs)** | Mentioned in `hld-case-video-streaming.md` / CN | **Minor gap:** Push vs Pull CDN trade-offs could be crisper |
| **Communication: RPC vs REST & Service Discovery** | `hld-api-rate-limiting.md` covers REST API surface/gateway; RPC vs REST & Service Discovery are light | **Minor gap:** Add RPC (gRPC) vs REST & Service Discovery |
| **HLD Case Studies (SDP: 8)** (`Pastebin`, `Twitter`, `Web Crawler`, `Mint`, `Social Graph`, `Query Cache`, `Sales Rank`, `Scaling AWS`) | **PrepStack: 12 modern case studies** (`chat`, `file-storage`, `key-value-store`, `news-feed`, `notifications`, `rate-limiter`, `ride-sharing`, `ticket-booking`, `top-k-counting`, `url-shortener`, `video-streaming`, `web-crawler`) | **PrepStack is broader and more modern** |
| **OOD / LLD Solutions (SDP: 6 in Python)** (`parking_lot`, `lru_cache`, `online_chat`, `call_center`, `deck_of_cards`, `hash_table`) | **PrepStack: 0 LLD case studies** (`oops/` has theory/patterns only) | **Real gap (already tracked in Track 4B: LLD in Java)** |

---

## 2. Honest Verdict

1. **PrepStack's 23 HLD notes ALREADY beat `system-design-primer`.** Your notes are more modern (no 2016 MapReduce boilerplate), cover deeper distributed-systems mechanics (Raft/Paxos, PACELC, LSM trees, circuit breakers, idempotency), and include 12 modern case studies vs. SDP's 8.
2. **Your decision not to touch OS/DBMS/CN/OOP/HLD theory notes is 100% validated.** Do not rewrite HLD.

---

## 3. Concrete Upgrades to Take for PrepStack (and What to Skip)

### Adopt
1. **Add 2–3 concise Q&As to our Practical Backend / Architecture track:**
   - **gRPC / RPC vs. REST** (when to use each internally vs. externally)
   - **Service Discovery** (client-side vs. server-side, DNS/registry)
   - **Push vs. Pull CDNs** (invalidation & cache-miss trade-offs)
2. **Keep LLD Case Studies (`Track 4B`) focused on modern Java:** Use `Parking Lot`, `LRU Cache`, `Online Chat`, and `Call Center` as reference problem ideas (already aligned with `CONTENT_DEPTH_AUDIT.md`), implemented in clean Java rather than SDP's Python notebooks.

### Skip
- **Do NOT rewrite or reorganize PrepStack's HLD notes** around `system-design-primer`.
- **Skip MapReduce-heavy case study patterns** (`Mint`, `Sales Rank` MapReduce snippets) — modern interviews expect streaming/Kafka/Flink/Redis/ClickHouse-style thinking (which PrepStack's `hld-case-top-k-counting.md` already covers).
