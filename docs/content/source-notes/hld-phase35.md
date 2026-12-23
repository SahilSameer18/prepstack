# Phase 3.5 — System Design Foundations

Research and authoring record, 23 December 2026.

## Scope and order

Owner approved end-to-end foundations for **0–4 years of experience**, with missing-topic checks, simple English, worked cases and Knowledge re-sync. Retain the 11 foundation sections and all 71 existing topic identities, add six needed topics within the eight-topic section cap, and preserve the 55 question positions/correct indices. Reword ambiguous questions rather than remapping saved attempts. The 12 full system-design case-study lessons belong to Phase 3.6 and are untouched. This is a technical AI self-check, not an independent human review or a claim that a learner will pass a particular employer.

Workflow: read current notes → research interview depth/follow-ups → re-read primary technical passages → improve explanations and coverage → execute cases/calculations → check quizzes and diagrams → review simple English → verify compatibility → re-sync local Knowledge artifacts and disposable ingestion/retrieval/replay → record results. Sources below were accessed before writing the changed Markdown; historical source files are leads, not fresh verification.

## Interview-depth evidence

- [Amazon SDE II preparation](https://atoz.amazon/en-us/jobs/hiring-process/interview-prep/software-development-engineer-ii): role-specific design preparation is relevant, but its title does not establish that every 0–4 YOE applicant has the same round.
- [Microsoft technical interviewing](https://careers.microsoft.com/v2/global/en/hiring-tips/technical-interviewing.html): role-relevant reasoning, applied experience and scenarios guide our explain/defend/change exercises.
- [Anonymous Flipkart SDE2 report, stated 2.5 YOE](https://www.geeksforgeeks.org/interview-experiences/flipkart-interview-experience-for-sde2-2-5-yr-exp/): reported subscription-design requirements, API/data choices, asynchronous work and failure follow-ups inform practice scope. This is an unverified candidate account, not employer policy or frequency data.
- [Anonymous Amazon campus SDE1 report](https://www.geeksforgeeks.org/interview-experiences/amazon-interview-experience-for-sde-1-on-campus-5/): reports LRU implementation plus CS fundamentals. It does not establish a full distributed-design requirement for every fresher. The page update date is not a verified interview date.

Newcomers should explain the normal path, data model, a sensible component choice and one failure. The 2–4 YOE extension asks for concurrency, unknown outcomes, resource limits, operational recovery and a changed requirement. These are curriculum layers, not a universal employer level mapping. Consensus internals stay conceptual; implementing production Raft/Paxos is outside this batch. No invented “most asked” percentages, leaked question lists or employer endorsement.

## Primary-source passages actually read

Relevant passages were read, not every linked book or paper in full. Product versions and example assumptions stay explicit. All lesson wording, diagrams and teaching code are original; no third-party implementation was copied.

| ID | Source | Verified scope |
|---|---|---|
| SLO | [Primary reference](https://sre.google/sre-book/service-level-objectives/) | SLIs, targets, request availability, distributions and agreements; relevant body passages, not the whole book |
| MON | [Primary reference](https://sre.google/sre-book/monitoring-distributed-systems/) | Golden signals, errors and saturation |
| OTEL | [Primary reference](https://opentelemetry.io/docs/concepts/signals/traces/) | Tracer, context propagation and span sections: correlated request units, parent/child work and timestamps; not a claim that all instrumentation was deployed |
| BAL | [Primary reference](https://sre.google/sre-book/load-balancing-datacenter/) | Load signals, least-loaded choices and draining |
| OVER | [Primary reference](https://sre.google/sre-book/handling-overload/) | Resource limits, differing request costs and per-customer limits |
| CASCADE | [Primary reference](https://sre.google/sre-book/addressing-cascading-failures/) | Shedding, queue/deadline/retry limits and dependent overload |
| COORD | [Primary reference](https://sre.google/sre-book/managing-critical-state/) | Split-brain examples, safety/progress, majority coordination and mature implementations |
| CACHE | [Primary reference](https://aws.amazon.com/builders-library/caching-challenges-and-strategies/) | Cache usefulness, local caches, staleness, refill and cold-cache risk; redirects to AWS Builder |
| ASIDE | [Primary reference](https://learn.microsoft.com/en-us/azure/architecture/patterns/cache-aside) | Solution and consistency/lifetime considerations; body accessible despite the navigation authorization notice |
| EVICT | [Primary reference](https://redis.io/docs/latest/develop/reference/eviction/) | Sampled LRU and decaying LFU; no claim about exact current policy count |
| CDN | [Primary reference](https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/Introduction.html) | Edge locations, origin and hit/miss path; no quota/pricing claims |
| RETRY | [Primary reference](https://aws.amazon.com/builders-library/timeouts-retries-and-backoff-with-jitter/) | Timeout choice, retries, side effects and jitter; redirects to AWS Builder |
| OUTBOX | [Primary reference](https://docs.aws.amazon.com/prescriptive-guidance/latest/cloud-design-patterns/transactional-outbox.html) | Local atomic write/intent, rollback, duplicate relay and consumer handling |
| DR | [Primary reference](https://docs.aws.amazon.com/wellarchitected/latest/reliability-pillar/plan-for-disaster-recovery-dr.html) | RPO/RTO objectives, recovery planning and drills |
| RAFT | [Primary reference](https://raft.github.io/raft.pdf) | Extended paper Figure 2 and §§5.2–5.4.2, especially current-term majority commitment; targeted sections, not a full proof review |
| CAP | [Primary reference](https://groups.csail.mit.edu/tds/papers/Gilbert/Brewer2.pdf) | Perspectives on CAP (2012), definitions/proof model and per-operation choices; not claimed to be the original 2002 paper |
| PACELC | [Primary reference](https://www.cs.umd.edu/~abadi/papers/abadi-pacelc.pdf) | 2012 paper, normal/partition trade-offs, quorum caveat and historical PC/EL explanation |
| DYNAMO | [Primary reference](https://www.allthingsdistributed.com/files/amazon-dynamo-sosp2007.pdf) | 2007 paper §§4.2–4.6: placement, vector versions, get/put and sloppy quorums; not a DynamoDB product reference |
| BIGTABLE | [Primary reference](https://static.googleusercontent.com/media/research.google.com/en/us/archive/bigtable-osdi06.pdf) | 2006 paper: row/tablet model, SSTables, commit log, memtable and compaction, especially pp.5–7 |
| GFS | [Primary reference](https://people.csail.mit.edu/tdanford/6830papers/ghemawat-google-file-system.pdf) | Original 2003 paper hosted at MIT; §§2.4–2.6 read, metadata/direct data path and chunk-size assumptions |
| SPANNER | [Primary reference](https://cloud.google.com/spanner/docs/true-time-external-consistency) | Serializable read-write external consistency and waiting until commit timestamp is in the past; redirected official page |
| KAFKA41 | [Primary reference](https://kafka.apache.org/41/design/design/) | Kafka 4.1, classic group/partition model, delivery/transaction boundaries and acks/all with min ISR; version pinned, not latest-version assertion |
| FIFO | [Primary reference](https://docs.aws.amazon.com/AWSSimpleQueueService/latest/SQSDeveloperGuide/high-throughput-fifo.html) | Strict per-message-group order in high-throughput FIFO; throughput depends on region/batching/groups |
| SQS | [Primary reference](https://docs.aws.amazon.com/AWSSimpleQueueService/latest/SQSDeveloperGuide/standard-queues-at-least-once-delivery.html) | Redelivery and idempotent consumer requirement |
| FENCE | [Primary reference](https://martin.kleppmann.com/2016/02/08/how-to-do-distributed-locking.html) | Author’s original fencing analysis and paused writer example; no one-sided Redlock verdict retained |
| UNITS | [Primary reference](https://physics.nist.gov/cuu/Units/binary.html) | Decimal and binary prefixes |
| PG18 | [Primary reference](https://www.postgresql.org/docs/18/sql-altertable.html) | PostgreSQL 18 ALTER TABLE lock/validation considerations; expand–migrate–contract example is our explicitly chosen workflow |
| PAGING | [Primary reference](https://google.aip.dev/158) | Tokens are not authorization; permission check on every page |
| API | [Primary reference](https://learn.microsoft.com/en-us/azure/architecture/best-practices/api-design) | API version/compatibility considerations |
| BOLA | [Primary reference](https://owasp.org/API-Security/editions/2023/en/0xa1-broken-object-level-authorization/) | OWASP 2023 object/action permission checks; redirects to official api-security domain |
| CQL | [Primary reference](https://cassandra.apache.org/doc/latest/cassandra/developing/data-modeling/intro.html) | Rendered Cassandra 5.0: query-driven modeling, partition/clustering keys, bounded partitions and no server-side relational joins |
| CASS | [Primary reference](https://cassandra.apache.org/doc/latest/cassandra/architecture/dynamo.html) | Rendered Cassandra 5.0: partition replica sets, virtual positions and timestamp-based conflict resolution |
| MONGO | [Primary reference](https://www.mongodb.com/docs/manual/data-modeling/) | Data accessed together, embedding/references |
| GRAPH | [Primary reference](https://neo4j.com/docs/getting-started/appendix/graphdb-concepts/) | Property graph, nodes, relationships and properties; no universal speed claim |
| EC | [Primary reference](https://hadoop.apache.org/docs/stable/hadoop-project-dist/hadoop-hdfs/HDFSErasureCoding.html) | Rendered page identifies Hadoop 3.3.5; coding overhead and CPU/network/rack considerations, no universal durability percentage |
| GEO | [Primary reference](https://redis.io/docs/latest/commands/geoadd/) | Geospatial encoding/distance limitations; Cartesian worked case is explicitly not Redis GEO execution |
| SQLITE | [Primary reference](https://www.sqlite.org/lang_transaction.html) | Python lab’s local transaction/commit/rollback boundary; actual runtime tested separately |
| LINEAR | [Primary reference](https://jepsen.io/consistency/models/linearizable) | Atomic single-object real-time guarantee and scope; not claiming the full model-map page was read |
| SEARCH | [Primary reference](https://www.elastic.co/guide/en/elasticsearch/reference/8.19/near-real-time.html) | Elasticsearch 8.19 refresh visibility versus durable commit; no current-default promise |
| HTTP429 | [Primary reference](https://www.rfc-editor.org/rfc/rfc6585.html) | §4 429 Too Many Requests |
| HTTP | [Primary reference](https://www.rfc-editor.org/rfc/rfc9110.html) | §10.2.3 Retry-After date/delay seconds and §15.6.4 temporary 503 |
| STRIPE | [Primary reference](https://docs.stripe.com/api/idempotent_requests) | Explicit API v1 vs v2 behaviour, parameter mismatch, replay/retention and pre-execution exclusions |

## Coverage and depth map

Each row maps one topic to its follow-up and section authorities. Foundational explanations come first; advanced follow-ups do not gate reading. Original calculations/traces use explicit fictional inputs and are checked separately.

| Section / topic | Follow-up reasoning | Authorities |
|---|---|---|
| hld-approach-estimation / How to organise a 45-minute answer | What if the interviewer doubles the traffic? Identify the measured bottleneck and recalculate that part, rather than doubling every component automatically. | SLO, MON, UNITS, OTEL |
| hld-approach-estimation / Functional and non-functional requirements | Which matters most during a failure? Ask whether to reject a reservation or risk selling the same seat twice; do not silently choose for the user. | SLO, MON, UNITS, OTEL |
| hld-approach-estimation / Estimating traffic and storage | What if photos are 2 MB each instead of 1 kB records? Recalculate object bytes separately from metadata and include delivery bandwidth; do not reuse the metadata estimate. | SLO, MON, UNITS, OTEL |
| hld-approach-estimation / The latency ladder | Will parallel calls make a request faster? Independent work may overlap, but a request waiting for every child is limited by the slowest child and can increase load. | SLO, MON, UNITS, OTEL |
| hld-approach-estimation / Availability and the nines | Two required services each succeed independently with probability 0.999. The whole request succeeds with probability 0.999² = 0.998001. Parallel alternatives help only if either can actually serve the request. | SLO, MON, UNITS, OTEL |
| hld-approach-estimation / SLI, SLO, SLA and the error budget | Why separate successful and failed request latency? Fast failures can make an overall average look better while users receive worse service. | SLO, MON, UNITS, OTEL |
| hld-approach-estimation / Logs, metrics and traces | What would disprove the database hypothesis? Compare slow traces, pool saturation and database execution time; a large wait before the query runs points to a different boundary than a slow query itself. | SLO, MON, UNITS, OTEL |
| hld-scaling-basics / Scalability, performance, latency and throughput | Will adding a server reduce a single request’s time? It can reduce contention or waiting; it does not automatically reduce the request’s inherent work. | BAL, OVER, CASCADE, DYNAMO |
| hld-scaling-basics / Vertical and horizontal scaling, and stateless servers | What happens during a rolling release? Both instance versions must understand shared state and in-flight requests until old instances drain. | BAL, OVER, CASCADE, DYNAMO |
| hld-scaling-basics / How requests are spread | Where does balancing happen? DNS, connection and request-level choices have different caching and reuse boundaries; one long-lived connection may carry many requests. | BAL, OVER, CASCADE, DYNAMO |
| hld-scaling-basics / Health checks, lame duck and subsets | What about a long stream? Set a documented maximum drain period and a client reconnect/resume contract; waiting forever can block deployment. | BAL, OVER, CASCADE, DYNAMO |
| hld-scaling-basics / Why `hash(key) mod N` breaks | When moving durable data, how do writes find the right owner? Define routing versions, copying, catch-up, an ownership handover and rejection of stale writers. | BAL, OVER, CASCADE, DYNAMO |
| hld-scaling-basics / Capacity planning with headroom | How do you validate the plan? Test representative load with the stated units removed, record latency/error limits and stop before harming real users. | BAL, OVER, CASCADE, DYNAMO |
| hld-scaling-basics / Backpressure and safe scaling changes | How would you release a new version safely? Add a small version-compatible group, observe user-facing errors and saturation, expand gradually and retain a tested rollback path. | BAL, OVER, CASCADE, DYNAMO |
| hld-caching / Why cache, and when not to | What if hit ratio falls? Measure database load and tail latency, not only the cache’s own response time. | CACHE, ASIDE, EVICT, CDN |
| hld-caching / Cache-aside and read-through | Can an in-flight reader refill stale data after invalidation? Yes. Use a freshness-appropriate policy, such as source versions with enforced invalidation barriers, or bypass the cache for strict decisions. | CACHE, ASIDE, EVICT, CDN |
| hld-caching / Write-through, write-behind and refresh-ahead | What must a write-through acknowledgement mean? Define the durable boundary, what happens if either side fails and how partial success is repaired. | CACHE, ASIDE, EVICT, CDN |
| hld-caching / Eviction: LRU and LFU | Which policy wins? Replay representative traces and compare hit ratio, memory and backend cost; no one policy wins every workload. | CACHE, ASIDE, EVICT, CDN |
| hld-caching / Expiry and stale data | What if the cache format changes during deployment? Version the format or keys and make old/new readers compatible during overlap. | CACHE, ASIDE, EVICT, CDN |
| hld-caching / Stampede, cold caches and cache addiction | What if the refill fails? Release waiters with a defined failure/stale response, bound retries and ensure a failed “in progress” marker cannot block the key forever. | CACHE, ASIDE, EVICT, CDN |
| hld-choosing-databases / Start from the questions, not the product | When add a second store? Only for an unmet access need with an explicit synchronization and failure plan. | PG18, DYNAMO, BIGTABLE, CQL, MONGO, GRAPH, SPANNER |
| hld-choosing-databases / Relational tables, SQL and transactions | Can a database transaction include charging an outside payment provider? Not automatically. Use a defined cross-system workflow and deduplicate retries. | PG18, DYNAMO, BIGTABLE, CQL, MONGO, GRAPH, SPANNER |
| hld-choosing-databases / Key-value stores (Dynamo) | What if the value must be queried by several fields? Compare secondary indexes, a separate projection or a different primary model, including synchronization cost. | PG18, DYNAMO, BIGTABLE, CQL, MONGO, GRAPH, SPANNER |
| hld-choosing-databases / Wide-column stores (Bigtable and Cassandra) | Why does the partition include a time bucket? To bound growth; explain the extra reads at bucket boundaries and how a hot conversation is handled. | PG18, DYNAMO, BIGTABLE, CQL, MONGO, GRAPH, SPANNER |
| hld-choosing-databases / Document and graph stores | What changes the choice? Expected traversal depth, result size, update patterns, index support and measured query cost. | PG18, DYNAMO, BIGTABLE, CQL, MONGO, GRAPH, SPANNER |
| hld-choosing-databases / A globally consistent relational database (Spanner) | When would you justify it? State the cross-region data rules and availability needs, then compare latency, cost and operational alternatives. | PG18, DYNAMO, BIGTABLE, CQL, MONGO, GRAPH, SPANNER |
| hld-choosing-databases / Design the tables for the queries | What if the query changes to all customers’ latest orders? The old leading customer key may no longer provide the required access path. | PG18, DYNAMO, BIGTABLE, CQL, MONGO, GRAPH, SPANNER |
| hld-choosing-databases / Schema changes and safe migration | How do you know it is safe to contract? Check data completeness, constraints, old-version traffic and rollback needs, rather than using a calendar date alone. | PG18, DYNAMO, BIGTABLE, CQL, MONGO, GRAPH, SPANNER |
| hld-replication-partitioning / Why replicate, and leader-follower replication | Will adding read replicas help a write bottleneck? Not directly; the leader and replication work may still limit writes. | DYNAMO, KAFKA41, RAFT, BIGTABLE, CASS |
| hld-replication-partitioning / Synchronous or asynchronous, and the acknowledged write that is lost | What if the leader dies before followers copy an acks=1 write? The acknowledged record may be missing after failover; the client contract must allow or avoid that exposure. | DYNAMO, KAFKA41, RAFT, BIGTABLE, CASS |
| hld-replication-partitioning / Leaderless replication and quorums | Does quorum overlap give linearizability? No. Explain the read/write protocol and concurrent/incomplete operations before making that claim. | DYNAMO, KAFKA41, RAFT, BIGTABLE, CASS |
| hld-replication-partitioning / Sharding by range or by hash, and the hot partition | How would you move a range? Copy a consistent base, capture changes, catch up, change ownership with an enforced routing version, then retire the old copy safely. | DYNAMO, KAFKA41, RAFT, BIGTABLE, CASS |
| hld-replication-partitioning / Why hash mod N fails, and consistent hashing | Can an old router still write during handover? Only if the storage policy permits it; fence or forward stale ownership rather than letting two owners diverge. | DYNAMO, KAFKA41, RAFT, BIGTABLE, CASS |
| hld-consistency-cap / What "consistent" means | Can a fresh like count and a safe seat reservation use different rules? Yes; choose promises per operation and explain how dependent actions interact. | CAP, PACELC, DYNAMO, LINEAR |
| hld-consistency-cap / CAP stated exactly | Why specify that the write completed before the read began? That real-time order makes the old value illegal for a linearizable register. | CAP, PACELC, DYNAMO, LINEAR |
| hld-consistency-cap / What CAP does not say | What happens when the network heals? Resolve versions, repair replicas and reconcile external effects under defined rules; healing does not undo conflicting business actions. | CAP, PACELC, DYNAMO, LINEAR |
| hld-consistency-cap / PACELC | How would you compare two settings? State the same operation guarantee, geography, workload and failure case before comparing latency. | CAP, PACELC, DYNAMO, LINEAR |
| hld-consistency-cap / Quorums, R + W > N, and why it is not "strong" | Does W=N solve all consistency problems? It intersects every non-empty fixed read set but still does not define the complete concurrent read/write protocol. | CAP, PACELC, DYNAMO, LINEAR |
| hld-consistency-cap / Conflicts: last write wins or vector clocks | Who decides how to merge? The application’s rules: a set union is not a safe generic merge for payments, inventory or removals. | CAP, PACELC, DYNAMO, LINEAR |
| hld-consistency-cap / What the product shows the user | If a reservation reply is lost, should the user retry? Retry the same operation identity and return its recorded outcome; a new request identity can describe a second operation. | CAP, PACELC, DYNAMO, LINEAR |
| hld-consensus-coordination / The problem and split brain | Safety or liveness? “No two different values chosen for the same position” is safety; “eventually choose a value” is liveness. | RAFT, COORD, FENCE |
| hld-consensus-coordination / Majority quorums and the 2f + 1 rule | Why not just count replicas? A non-voting copy does not help an election; a stale voter must follow the protocol’s election and log restrictions. | RAFT, COORD, FENCE |
| hld-consensus-coordination / Raft in plain words | What if an old entry is on a majority? Ask its term and the current leader’s commitment state; Raft §5.4.2 explicitly warns against counting replicas alone for older-term entries. | RAFT, COORD, FENCE |
| hld-consensus-coordination / Paxos and Multi-Paxos | Should your application implement Paxos for a lock? Normally use a mature coordination/database mechanism and understand its contract instead. | RAFT, COORD, FENCE |
| hld-consensus-coordination / Distributed locks, leases and fencing tokens | What if the external API cannot check a token? The lease alone cannot provide this correctness guarantee; change the workflow or use another enforced conditional operation. | RAFT, COORD, FENCE |
| hld-consensus-coordination / Coordination services | What should you monitor? Leader existence and changes, quorum reachability, request latency and replica lag, together with the user-visible effect. | RAFT, COORD, FENCE |
| hld-messaging-streaming / Why put a queue between services | How do you avoid storing the photo but losing its event? Use an atomic local intent record, such as the outbox discussed below, then deliver it with retries. | KAFKA41, FIFO, SQS, OUTBOX, SQLITE |
| hld-messaging-streaming / Queue against log | What if a FIFO group’s first job repeatedly fails? Later jobs in that group can be delayed; moving a job aside changes the business ordering policy. | KAFKA41, FIFO, SQS, OUTBOX, SQLITE |
| hld-messaging-streaming / Partitions, keys and ordering | How keep account events ordered? Define stable key routing, per-key processing order and what happens at repartitioning or retries. | KAFKA41, FIFO, SQS, OUTBOX, SQLITE |
| hld-messaging-streaming / Delivery semantics | What must be atomic? The chosen effect and its durable progress/deduplication record, or a reliable protocol connecting those boundaries. | KAFKA41, FIFO, SQS, OUTBOX, SQLITE |
| hld-messaging-streaming / Idempotent consumers | How long keep IDs? At least the supported retry/replay horizon under the application contract; deleting them too early can re-enable old effects. | KAFKA41, FIFO, SQS, OUTBOX, SQLITE |
| hld-messaging-streaming / Backlog and back pressure | What if some jobs are no longer useful? Expire them only if the business contract permits it; financial work cannot simply be discarded to improve lag. | KAFKA41, FIFO, SQS, OUTBOX, SQLITE |
| hld-messaging-streaming / Retention and replay | How would you replay safely? Use an isolated target or a deduplication policy, validate counts/content and define cutover and rollback. | KAFKA41, FIFO, SQS, OUTBOX, SQLITE |
| hld-messaging-streaming / Transactional outbox and change data capture | Is CDC automatically an outbox? No. State what committed records it reads, how semantic event identity is formed, and how duplicates and schema changes are handled. | KAFKA41, FIFO, SQS, OUTBOX, SQLITE |
| hld-api-rate-limiting / Designing the API surface | When choose RPC over resources? Explain client needs, streaming/schema/tooling and compatibility; do not assume a remote call behaves like a local function. | HTTP, HTTP429, PAGING, STRIPE, API, BOLA, OVER |
| hld-api-rate-limiting / Pagination | What if created_at can change? Page boundaries can shift; choose an immutable order, a snapshot policy or explicitly document the weaker behaviour. | HTTP, HTTP429, PAGING, STRIPE, API, BOLA, OVER |
| hld-api-rate-limiting / Idempotency keys for safe retries | Should a validation failure consume a key? Define it explicitly; a service can decline to save a result before execution begins. | HTTP, HTTP429, PAGING, STRIPE, API, BOLA, OVER |
| hld-api-rate-limiting / API gateway | What if the gateway is down? Explain redundancy, safe configuration deployment and which controls remain enforced at service boundaries. | HTTP, HTTP429, PAGING, STRIPE, API, BOLA, OVER |
| hld-api-rate-limiting / Rate limiting algorithms | Which limit protects the database? A concurrency limit may matter more than requests/second when operations have very different duration or cost. | HTTP, HTTP429, PAGING, STRIPE, API, BOLA, OVER |
| hld-api-rate-limiting / HTTP 429 and Retry-After | What if the date is in the past or the header is malformed? Apply a documented bounded fallback and deadline; do not create a tight retry loop. | HTTP, HTTP429, PAGING, STRIPE, API, BOLA, OVER |
| hld-api-rate-limiting / Distributed counting, client throttling and priorities | How prevent one tenant starving others? Combine bounded per-tenant work with overall resource limits and an explicit scheduling policy. | HTTP, HTTP429, PAGING, STRIPE, API, BOLA, OVER |
| hld-api-rate-limiting / Authorization and API compatibility | How retire a field? Observe usage, communicate the supported transition, keep old/new behaviour compatible during overlap and remove it only under the version/deprecation policy. | HTTP, HTTP429, PAGING, STRIPE, API, BOLA, OVER |
| hld-reliability / Timeouts and deadlines | How choose a timeout? Use the dependency latency distribution, network/setup costs, acceptable false timeouts and the caller’s remaining deadline. | RETRY, CASCADE, SLO, MON, DR |
| hld-reliability / Safe retries: idempotency, backoff, jitter and a budget | What stops retries? Success, a permanent error, exhausted attempt/budget limits or insufficient remaining deadline, whichever the policy reaches first. | RETRY, CASCADE, SLO, MON, DR |
| hld-reliability / Circuit breaker and bulkhead | Can a breaker prevent duplicate payments? No; it limits calls, while operation identity and atomic effect handling protect duplicate business effects. | RETRY, CASCADE, SLO, MON, DR |
| hld-reliability / Load shedding, queue limits and fallback | Which work can you drop? Distinguish optional recommendations from an already accepted financial obligation; their recovery contracts differ. | RETRY, CASCADE, SLO, MON, DR |
| hld-reliability / Cascading failure and bimodal latency | Where break the feedback loop? Bound work, avoid retry amplification, isolate resources and shed demand before the shared dependency collapses. | RETRY, CASCADE, SLO, MON, DR |
| hld-reliability / Hedged requests and the tail | How choose the hedge delay? Measure latency and extra-load cost under a strict budget; compare it with fixing the slow dependency first. | RETRY, CASCADE, SLO, MON, DR |
| hld-reliability / SLIs, SLOs, error budgets and golden signals | What should page an operator? A user-impacting symptom or sustained budget burn with an actionable response, rather than every harmless metric fluctuation. | RETRY, CASCADE, SLO, MON, DR |
| hld-reliability / Recovery objectives and restore drills | What does a drill verify? Restore into an isolated environment, validate important records and service paths, measure elapsed recovery and record missing dependencies before a real incident. | RETRY, CASCADE, SLO, MON, DR |
| hld-storage-indexes / Object, block and file storage | How handle an orphan upload? Track upload state and clean unreferenced objects under a safe age/ownership policy; do not delete an in-progress user upload blindly. | GFS, BIGTABLE, EC, GEO, SEARCH |
| hld-storage-indexes / How a big file system stores a file (GFS) | Why not route every read through the coordinator? It would add data traffic to that component; direct chunk access keeps the metadata and byte paths separate. | GFS, BIGTABLE, EC, GEO, SEARCH |
| hld-storage-indexes / Replication against erasure coding | Can the system survive losing a rack? Count which pieces that rack contains and verify the actual coding/placement policy, not just the parity count. | GFS, BIGTABLE, EC, GEO, SEARCH |
| hld-storage-indexes / LSM tree: memtable and SSTable | Why can deleting a tombstone too early resurrect data? An older file, replica or restore may still supply a value that the deleted marker was meant to suppress. | GFS, BIGTABLE, EC, GEO, SEARCH |
| hld-storage-indexes / Bloom filters | What happens as it fills? False positives increase; choose memory and rebuild policy for the expected population, then measure actual lookup savings. | GFS, BIGTABLE, EC, GEO, SEARCH |
| hld-storage-indexes / Inverted index for text search | What if an item is deleted from the source? Deliver and verify the index deletion, and recheck authorization/current existence where the product requires it. | GFS, BIGTABLE, EC, GEO, SEARCH |
| hld-storage-indexes / Geospatial indexes: geohash | How validate a location query? Compare returned IDs with an independent exact-filter oracle on boundary cases, using the same stated coordinate and distance model. | GFS, BIGTABLE, EC, GEO, SEARCH |

## Six additions and why

- Logs, metrics and traces: turn a “slow request” into an evidence-led investigation.
- Backpressure and safe scaling changes: autoscaling is not instant and a queue needs limits.
- Schema changes and safe migration: cover old/new readers, backfill, rollback and contraction.
- Transactional outbox and change data capture: connect a local commit to events without hiding duplicates.
- Authorization and API compatibility: opaque IDs/cursors do not grant permission; supported clients can overlap.
- Recovery objectives and restore drills: replicas are not backups, and a backup timestamp is not a successful restore.

DNS/TCP/TLS and transaction isolation remain linked prerequisites in CN/DBMS; this batch does not repeat full lessons or add vendor catalogs. CDN/origin cache placement is included inside the existing caching topic. No new section is needed.

## Corrections to inherited material

Distinguish SI/binary units, request/time budgets and average/instantaneous Little’s law. Qualify health propagation, local-only sticky sessions and safe capacity. Remove “write-through is never stale” and show the stale-refill race. Separate Dynamo 2007 from DynamoDB, explain TrueTime commit wait and bound partitions. Qualify fixed-set quorum overlap, CAP successful-operation availability, vector-clock concurrency and real-time scope. Raft only directly commits current-term entries by majority counting under its protocol; a stale server can still believe it is leader. Remove the one-sided Redlock aside. High-throughput SQS FIFO preserves group order. Scope delivery/exactly-once and distinguish consumer side effects. Qualify Stripe API v1, page tie-breakers, limiter atomicity and Retry-After. Storage examples explicitly scope filter correctness, tombstones, search visibility and approximate spatial candidates.

## Access limits and exclusions

Google-hosted GFS PDF URLs failed; the original paper at MIT was read instead. The original 2002 CAP URL failed; the accessible authors’ 2012 paper supplies the stated definitions. Redis/Elastic documentation navigation sometimes hid article bodies; the linked Elastic 8.19 page above was accessible. A Reddit page, the eventual-consistency model page and the Jeff Dean slide URL were not accessible; no new factual claim relies on them. The latency quiz now states hypothetical numbers. An OpenDSA quadtree page was read as background but no new quadtree claim/topic is included. No current pricing, quota or product-default catalog is maintained here.

## Verification

Technical self-check complete. [Verification](../../../TESTING.md#phase-35-system-design-foundations): 22,352 assertions / 700 fresh workloads, exact Python lesson code, actual SQLite crash/reopen and migration/paging cases, retained arithmetic, three invalid-register mutation checks, 1,245 server tests, 224 client tests, 11 Chrome journeys at four widths, lint/build/prerender/SEO and five-subject disposable ingestion/retrieval/replay pass. All 461 prior topics, 330 quiz answer positions, 660 prior chunks and 55 outside lesson sources/register rows remain; 363 new field/section checks bring the ledger to 1,802. Reading text decreases from 20,626 to 18,122 words despite six additions. Runtime model limits, browser teardown and pending human/live work are explicit in TESTING.md. No real Kafka, Redis, Raft, cloud deployment, physical power-loss test or paid semantic quality evaluation was run.

## Knowledge re-sync

After technical checks, regenerate the committed manifest and SEO copies. Verify all 660 prior chunk IDs remain and six added topics receive stable canonical IDs. Exercise actual ingestion against disposable MongoDB with synthetic embeddings: stale-case restore, missing-topic ingestion, keyword retrieval, corpus-version update and zero-embedding replay. This proves local synchronization mechanics, not semantic answer quality or a live release. At owner-approved publication after independent review: publish the matching notes batch, dry-run Knowledge ingestion, ingest all changed chunks with the deployed embedding model, verify corpus/cache version and retrieve updated cases. No live notes seed, live re-seed or paid provider call is authorized by draft validation.
