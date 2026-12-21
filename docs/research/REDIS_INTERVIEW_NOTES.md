# Redis for interviews: basics, patterns and PrepStack's decisions

Started 18 Nov 2026. Kept up to date by the agent after every Redis phase (`direction/before/REDIS_PLAN.md`). The owner does the hands-on learning separately; this file is what to read and say before an SDE interview.

**How to use it.** Part 1 and 2 are general questions with short answers. Part 3 is the log of every decision made in PrepStack: what the situation was, what we chose, what we rejected and why. Part 4 holds the numbers we measured. Part 5 holds mistakes. Say only what is marked *built and measured* as "I built". Say *decided* or *planned* as "I designed" or "I planned".

**Honesty rule for interviews.** PrepStack has no real traffic and runs on a free single-instance host. Never claim users, scale or production results. Say: "I built it, tested it with two server instances, and measured it locally against a hosted free Redis-compatible service." That is true and still strong.

---

## Part 1. Basics (from the beginning)

**What is Redis?** An in-memory data store: data lives in RAM, so reads and writes take well under a millisecond. It is used next to a main database for things that must be fast and can be rebuilt: caches, counters, locks, queues, leaderboards. It is not a replacement for the main database, because memory is small and costly and data can be lost.

**Why is it fast?** Data is in memory; the data structures are simple and efficient; commands are executed by a single thread, so there are no locks between commands; and the protocol is light. (Since Redis 6, extra threads can read and write network data, but commands still run one at a time.)

**If it is single-threaded, how does it handle many clients?** It multiplexes connections with an event loop. Each command is tiny, so one thread serves many clients. The risk: one slow command (for example `KEYS *` on millions of keys) blocks everyone. Use `SCAN`, not `KEYS`.

**Why is every command atomic?** Because commands run one at a time. `INCR` on a counter cannot be interrupted. This is why Redis counters are exact under 100 parallel callers, where "read, add one, write" in application code would lose updates.

**Data types and what each is for.**
| Type | Use |
|---|---|
| String | A value or a counter (`GET`, `SET`, `INCR`) |
| Hash | An object with fields (a session, a user summary) |
| List | A simple queue or recent items (`LPUSH`, `RPOP`, `BRPOP`) |
| Set | Unique members, membership checks (`SADD`, `SISMEMBER`) |
| Sorted set | Members with a score: leaderboards, sliding-window rate limits (`ZADD`, `ZRANGE`) |
| Bitmap, HyperLogLog | Compact flags or counts (daily activity, approximate unique counts) |
| Stream | An append-only log with consumer groups (durable messaging) |

**Expiry (TTL).** `SET key value EX 10` makes a key disappear after 10 seconds. Redis removes expired keys in two ways: when you touch them (lazy), and by a background process that samples keys (active). So an expired key may briefly use memory but is never returned.

**Persistence: is my data safe?** Not by default. Two options:
- **RDB**: a snapshot of memory every so often. Fast to restart, but a crash loses the changes since the last snapshot.
- **AOF**: a log of every write. With the common setting (sync every second) you lose at most about a second. Larger and slower to restart.
You can use both. "Redis lost my data" almost always means no persistence, a snapshot gap, or eviction.

**Eviction: what happens when memory is full?** The `maxmemory-policy` decides. `noeviction` refuses new writes (errors). `allkeys-lru` removes the least recently used key of any kind. `volatile-lru` only removes keys that have a TTL. There are also LFU (least frequently used), random and `volatile-ttl` variants. **A cache wants an LRU/LFU policy; a queue must use `noeviction`**, or Redis may silently delete jobs.

**Transactions.** `MULTI` ... `EXEC` runs a batch without interleaving, but there is **no rollback**: if one command fails, the others still run. `WATCH` gives optimistic locking (abort if a watched key changed).

**Lua scripts.** `EVAL` runs a script on the server as one atomic step. Use it when several reads and writes must happen together (a sliding-window limiter, "release the lock only if it is mine"). Keep scripts short: while one runs, nothing else does.

**Pipelining.** Send many commands without waiting for each reply, to cut network round trips. It is about speed, not atomicity.

**Pub/Sub versus Streams.** Pub/Sub is fire-and-forget: a subscriber that is offline misses the message. Streams keep messages and let groups of consumers read them with acknowledgements, so they suit work that must not be lost.

**Replication, Sentinel, Cluster.** A replica copies a primary, **asynchronously**, so a failover can lose recently acknowledged writes. Sentinel watches the primary and promotes a replica. Cluster splits the keys over **16,384 hash slots** across several primaries to scale memory and writes. Multi-key commands only work when the keys are in the same slot (hash tags force that).

**Redis versus Memcached.** Memcached is a simple, multi-threaded cache of strings. Redis has data types, persistence, replication, Lua, and many uses beyond caching. Choose Memcached only for a very plain cache.

**Redis versus Valkey.** Valkey is a fork of Redis (from 2024, after Redis changed its license), backed by the Linux Foundation, and is protocol compatible for what PrepStack uses. Our hosted service is Valkey. Say so plainly, and name the compatibility check we ran (Part 3, D3).

---

## Part 2. Patterns (the questions interviewers actually ask)

**Cache-aside (lazy loading).** Read the cache; on a miss read the database, store the result with a TTL, return it. Write path: change the database, then delete (do not update) the cached copy. Deleting is safer than updating because two concurrent writers cannot leave a stale value behind as easily.
- *Write-through*: write to the cache and the database together. Always fresh, slower writes, caches data nobody reads.
- *Write-behind*: write to the cache and save to the database later. Fast, but you can lose data.

**The three cache failures.**
- **Stampede (thundering herd):** a popular key expires and hundreds of requests hit the database at once. Fixes: one request refills while others wait (a lock or "single flight"), refresh just before expiry, serve a stale value briefly.
- **Penetration:** requests for keys that do not exist skip the cache every time. Fixes: cache the "not found" result for a short time, validate input, use a Bloom filter.
- **Avalanche:** many keys expire at the same moment. Fix: add random jitter to TTLs.
- Related: a **hot key** (one key gets most of the traffic) and a **big key** (a huge value that blocks the server and clogs the network).

**Rate limiting algorithms.**
- *Fixed window* (`INCR` + `EXPIRE`): simple, but a burst across a window edge can allow almost double the limit.
- *Sliding window log* (a sorted set of timestamps): exact, uses more memory.
- *Sliding window counter*: two fixed windows weighted, approximate, cheap.
- *Token bucket*: allows controlled bursts. *Leaky bucket*: smooth output.
Do the check and the increment atomically (Lua), or two callers can both pass.

**Distributed lock.** `SET lock token NX PX 5000`: set only if absent, with an expiry so a crashed holder cannot block forever. Release only if the stored token is yours (Lua script), so you never delete someone else's lock after yours expired. Know the limits: if the holder is slow (a long pause) the lock can expire while it still works, so protect the real resource with a fencing token or make the work safe to repeat. The Redlock algorithm (several Redis nodes) is debated; the honest answer is "good for efficiency locks, not for strict correctness".

**Queues and background jobs.** Why: slow work (an AI call that takes 10 to 60 seconds) should not hold a web request. A producer puts a job on a queue and answers at once; a worker does it. Words to know: producer, worker, concurrency, retry with backoff, dead-letter list, **at-least-once delivery** (a job can run twice, so the work must be **idempotent**), delayed and repeating jobs, **backpressure** (stop accepting work when the queue is too long).
A list with `LPUSH`/`BRPOP` loses the job if the worker dies mid-job. A library such as BullMQ tracks active jobs, detects stalled ones and retries them. BullMQ needs `noeviction`, Redis 6.2 or newer (or Valkey), and persistence you set up.

**Counters and shared budgets.** An atomic counter with an expiry is the base of rate limits, daily quotas and usage caps.

**When Redis is down (always say this).** Decide per use: fail **open** (allow, because the main database still protects us) or fail **closed** (refuse). A cache falls through to the database. A queue cannot, so the request says "try again later". Never let a cache outage take the whole app down.

---

## Part 3. PrepStack decision log

Each entry: **situation, choice, alternatives and why not, status.** Status words: *decided* (agreed), *draft* (code written, not agreed or not committed), *built*, *measured*.

**D1. Redis is optional; the app must run without it.** (decided)
Situation: a new service that can fail. Choice: `REDIS_URL` is optional; when it is empty or Redis is unreachable, every caller falls back to memory or MongoDB. The server never waits for Redis at startup. Rejected: making Redis required (one more thing that can take the whole app down). Interview line: "graceful degradation with a decided fail mode per use."

**D2. MongoDB stays the source of truth; Redis holds only things that can be lost.** (decided)
Choice: counters, locks, caches, queues. Never accounts, sessions' truth, reports, progress. Why: Redis can lose data (no persistence, eviction, snapshot gaps). Also **no personal text in Redis** (no resume text, job descriptions, passwords, tokens, email addresses); a test will scan keys and values for it.

**D3. Host: Aiven for Valkey, free plan.** (decided; the host acceptance check is still to be run)
Situation: zero-money rule; Render's free plan has one instance, background workers are paid, and its free key-value store is 25 MB with no persistence. Choice: Aiven Valkey free (about 1 GB, no card, `noeviction` by default). Rejected: Upstash (command quota, and BullMQ polls constantly), Redis Cloud free (30 MB, no persistence), Render Key Value (25 MB, no persistence). Known risks: not meant for production, may power off when idle, snapshots rather than AOF so a crash can lose up to about ten minutes of jobs. Acceptable because AI generation jobs last seconds and a lost job shows "try again". Measured 18 Nov 2026: the free service runs Valkey 9.1.3; PING, expiry, `SET NX PX`, 50 parallel `INCR` (exact) and a Lua script all work; the `CONFIG` command is blocked by the host (a managed service), so the eviction policy is read through `INFO memory`; snapshots are on and AOF is off (`aof_enabled 0`), as the plan expected. Still open: eviction policy, job survival after a restart, idle command cost. Gate: before it serves the queue we run the acceptance check (version, `noeviction`, connections, job survival after a restart, idle command cost).

**D4. Practise against the hosted service directly, with isolated keys.** (decided by the owner on 18 Nov)
Situation: the owner chose to skip a local Redis for the app work and to do hands-on learning on another laptop. Risk: one free service shared by development and the live site, and no way to stop the server to test an outage. Mitigation: every key is prefixed with the environment (`prepstack:development:` by default), no `FLUSHALL` or key sweeps, tests use a fake Redis, and outage behaviour is tested by pointing at a closed port. Say it honestly: "I traded isolation for simplicity and reduced the risk with prefixes and a fake."

**D5. Client library: ioredis 5.** (built 18 Nov 2026, Phase 3)
Why: BullMQ is built on ioredis, so one client for everything. Version 5, not 6, to match what BullMQ expects (check at the queue phase). Connection settings: short connect timeout, fail fast instead of queueing commands while disconnected (`enableOfflineQueue: false`), background retry every few seconds at most. Never log the address (it holds a password); log an error code only.

**D5b. How the connection is built (Phase 3, built).** One module hands out the client only while it is connected; otherwise it hands out null and every caller falls back. The server never waits for Redis at startup (it connects in the background and prints one line: disabled, connected, or unavailable with an error code). A command that cannot be sent fails at once instead of queueing, so a Redis outage cannot pile up memory or hang requests. The background retry runs every few seconds at most and the warning is printed once, not on every retry. The address and password are never logged. Why: Redis is an optimisation here, not a dependency; "graceful degradation" is only real if it is tested, so it is: the real `server.js` is started with Redis off, with a closed port and with a host name that does not exist, and must still serve requests.

**D5c. Tests without a real Redis.** A small fake Redis (strings, expiry on its own clock, `SET NX`, counters) lets every later step be tested with no network; the app tests also delete `REDIS_URL` so a developer's real address can never leak into a test. Tests that need real behaviour (queues, a killed worker) are opt-in and use a unique key prefix per run. Mutation checks: logging the address, repeating the warning on every retry, and handing out a client while Redis is down were each introduced on purpose and each made a test fail.

**D6. Order of building: cache first.** (decided)
Cache-aside for sheets, notes and the plan preview first, then rate limits and locks, then session cache and AI budget, and the queue last. Why: the cache is the safest step (fall through to the database), the most commonly asked, and shows a clean before-and-after number.

**D7. My plan: cache the public preview, not the saved plan.** (decided)
The preview depends only on its inputs (no user data) and runs the generator, sometimes twice (the finish-date line). The saved plan, Today and dashboard change with every tick; a stale Today screen is a visible bug and their database reads are small. The plan catalogs are already in server memory. Interview line: "cache what is expensive, shared and rarely changing; not what is personal and changes every click."

**D8. The Role Analyzer: first inside the request; queued later only after a privacy change.** (changed on 18 Nov 2026: the owner decided it goes into the queue too; see D17)
The privacy policy promises the resume is never stored. A queued job would hold resume text in Redis until it finishes. Project ideas have no such text, so they go first.

**D9. Fail modes per use.** (decided)
Per-address limits (login, sign-up, reset email): fail open, because the per-account lock in MongoDB still protects passwords. Per-user AI limits: open, because the daily caps live in MongoDB. "Being generated" lock: open (worst case, a double click runs twice). AI budget and breaker: open (the providers answer 429 themselves; this changes to closed if paid keys are ever used). Session cache and content cache: fall through to MongoDB. Job queue: open since 18 Nov 2026 (see D16): run the work inside the request.

**D10. Session-check cache: at most 30 seconds, deleted before answering on every revoke.** (decided, not built)
Why: every logged-in request does a database lookup to check the session. Cache it briefly. Logout, logout-everywhere, password change, reset and account deletion delete the entry **before** replying, so revoking stays immediate. Without a measurement showing the lookups are a problem, this step does not start.

**D11. Queue settings to start from (BullMQ).** (decided, not built)
A global limiter sized to the AI providers' requests per minute; concurrency 1 or 2 (the host has 0.1 CPU); a job id built from the user so a double click makes one job; 2 attempts with exponential backoff and jitter; **remove finished and failed jobs after an age and a count** (BullMQ keeps them by default and would fill a small Redis); close the worker on shutdown so an active job finishes first.

**D12. What we are not doing.** (decided)
Redis as the main database, storing login tokens, real-time features, full-text search, and a leaderboard (only if ever added). Failed-login absorption and "planned feature" counters only when measured or needed.

**D13. Memory budget: 298 MB, `noeviction`.** (decided, measured 18 Nov 2026)
The free Aiven service reports a memory limit of 298 MB (5 MB used at the start) and `noeviction`. A full Redis then refuses new writes, and one runaway cache would block the queue. So: every cache key has a TTL (with jitter), the plan-preview cache has a cap on its number of keys, and finished jobs are removed after an age and a count. Interview line: "with a queue on the same instance I could not use an evicting policy, so I bounded the cache instead."

**D14. Job status by polling.** (decided 18 Nov 2026)
The page asks for the job state every few seconds. Rejected: server-sent events (a long-lived connection on a small free host that sleeps). Polling also survives the server restarting.

**D15. Queue tests: opt-in against the real service.** (decided 18 Nov 2026)
BullMQ cannot run on a fake Redis, so its tests run only when a test address is set, use a unique key prefix per run, and delete only their own keys. Everything else uses the fake. Say honestly that these are integration tests against a hosted service.

**D16. When Redis is down, generate inside the request.** (decided 18 Nov 2026)
Changes the queue row of D9 (the older plan said "try again later"). The in-request path stays in the code behind a feature switch, so the feature keeps working and there is no new outage.

**D17. The Role Analyzer goes into the queue, with encryption and a policy change.** (decided 18 Nov 2026; privacy work not done)
The privacy policy says the resume is never stored. A queued job would hold the cleaned resume text (email, phone and links already removed). Plan: encrypt the payload in the app (AES-256-GCM, key from the environment) so the host's snapshots and backups hold only ciphertext; delete the job on success and on final failure; a short TTL as a safety net; log nothing from the text; change the Privacy Policy and README first (cleaned text held for a few minutes, encrypted, in a third-party Redis service, deleted when the job ends); keep consent and the MongoDB daily limit; fall back to the in-request path when Redis is down. A test queues a fixture resume and checks that no readable text is in any key or value. Project ideas go first.

**D18. Cache-aside through one helper (phase 4, built).** What is cached: the sheet list, one sheet, the notes list, one notes subject, the sheet definitions the dashboard needs, and the My plan preview. Read the cache; on a miss take a short lock, run the loader (MongoDB or the generator), store with an expiry, release the lock. Rules in the helper: every key has a TTL of 10 minutes with plus or minus 10 percent jitter (avalanche); one request refills a missing key while the others wait up to 1.5 s for it (stampede); a loader that finds nothing returns null and the "not found" is cached for 30 s (penetration); a value above 512 KB (64 KB for previews) is not cached; each cache has a write budget per minute (120, previews 200), counted with an atomic `INCR`, because the host has 298 MB and `noeviction` and a full Redis would block the queue; only plain lowercase words become keys (a slug from the URL cannot inject or flood). Every Redis failure falls through to the loader, and an error from the loader itself reaches the caller unchanged and is never cached. Alternatives rejected: write-through (the content changes only when a seed runs), caching the whole HTTP response (the dashboard mixes shared and personal data).

**D19. Invalidation across environments.** The hard part of caching. Two bounds: (1) the seed scripts delete the content keys when they finish, and (2) every entry expires by itself within about 10 minutes. Why the seeds clear every environment prefix: a seed usually runs on a developer machine against the live database, where the key prefix is `prepstack:development:`, not the live server's `prepstack:production:`. Clearing only the local prefix would leave the live cache stale. The seed deletes `prepstack:*:cache:content:*` and nothing else (previews and counters are untouched). Alternative: version numbers inside keys (no deletes, but every read needs the version).

**D20. HTTP cache headers.** The four public reads send `Cache-Control: public, max-age=300, stale-while-revalidate=600` on success only (not on a 404 or an error). Browsers reuse the answer for 5 minutes and may show an older copy for 10 more while refreshing. Trade-off: after a reseed, a visitor can see old content for up to about 15 minutes. Chosen because the content changes rarely and these pages are now public and crawled.

**D21. The My plan preview cache.** Key = hash of the validated input plus the release version (so a new deploy never serves an older generator's answer). Safe because the preview has no user data and is a pure function of its input. Invalid input throws before anything is stored. The saved plan, Today and the dashboard progress are deliberately not cached: they change with every tick and a stale Today screen is a visible bug.

**D22. An honest limit: caching does not always reduce latency.** The measurement script counts database reads and generator runs, which cache hits remove. Latency only improves when Redis is closer or faster than the thing it replaces. Here the Redis service is about 35 ms away, and a local in-memory database answers in under a millisecond, so a cached read can be slower than a local database read. The saving is load on the database and the CPU spent generating plans. At one server instance an in-process cache would be faster still; Redis earns its place when several instances must share one cache.

**D23. Rate limits in Redis: my own store, two algorithms (phase 5, built).** `express-rate-limit` accepts a store with three methods (`increment`, `decrement`, `resetKey`); its options "count only failed requests" or "count only successful requests" work by calling `decrement` after the response, so the store must support giving a hit back. I wrote the store instead of adding the `rate-limit-redis` package: it is about 100 lines, needs no extra dependency, and lets me show both algorithms and the failure behaviour. Each limiter keeps exactly its old rule; tests assert which requests count.

**D24. Fixed window as one Lua script.** `INCR` the key, read `PTTL`, and set `PEXPIRE` only when the key is new or has no expiry. Why Lua: `INCR` then `EXPIRE` as two commands can die in between and leave a key that never expires (a client blocked for ever), and two callers must never both read "4 of 5" and pass. Known flaw: at the edge of two windows a client can send nearly double the limit in a short time.

**D25. Sliding window log for login only.** A sorted set holds one entry per request (score = time). One script removes entries older than the window, adds this request, counts, and reports the oldest (which gives the reset time). Exact, no edge burst, but memory grows with the limit (10 entries per address for login, trivial). It is used where a burst matters (password guessing), not everywhere. The script receives the app server's clock as input; with several servers a skewed clock shifts the window slightly (the alternative is `TIME` inside the script).

**D26. When Redis fails: count in memory, never block.** Each store has an in-memory fallback (the library's own `MemoryStore`), used when Redis is off, a command fails or times out (`commandTimeout` 2 s, so a silent connection cannot stall requests). The cost: while Redis is down each server counts separately, so a limit can be exceeded by the number of servers. Better than allowing everything or refusing everything. `RATE_LIMIT_MEMORY_ONLY` is the manual way back, per limiter.

**D27b. The decision that followed the measurement (owner, 18 Nov 2026).** Plan ticks and problem note saves count in memory by default; the other 12 limiters stay in Redis. A limiter has a "default store" and an environment list (`RATE_LIMIT_REDIS`) opts it in, `RATE_LIMIT_MEMORY_ONLY` still wins over everything. Reasoning: those two are chatty (autosave while typing, ticks), low risk (they only stop a stuck script), and on a single server a memory count is fully correct; the 12 that remain protect accounts, the AI quota, the public preview and plan creation, where a restart or a second server must not reset the count. Interview line: "I measured it, then chose per limiter instead of one rule for all."

**D27a. Measured cost of the Redis limiter.** A cheap request went from 4.6 to 40.9 ms (median) when its limiter moved to Redis: +36.3 ms, which is the round trip to the Redis service, not Redis work. Having Redis connected but unused costs nothing (4.4 vs 4.6 ms). Lesson: a shared counter is correct but not free; on a single instance it buys little for chatty low-risk endpoints, so the question is which limiters need to be shared (the ones that protect accounts and the AI quota) and which only guard against a stuck script.

**D27. Security-sensitive limiters first, then the rest.** Login, sign-up, Google linking, password-change checks, forgot and reset password, and refresh (7 of 14) moved first because they protect accounts; the AI, analyzer, My plan and note limiters followed on the owner's word the same day, so all 14 now use Redis, with a test that fails if any limiter is left on the default in-memory store. The trade-off I name: every limited request now pays one Redis round trip (about 35 ms to the free service), even a cheap plan tick; the answer is the per-limiter switch back to memory and, at scale, a Redis closer to the server. Interview line: "I moved the security-sensitive limiters first and kept a per-limiter switch back to memory, because a bug in a rate limiter either locks users out or stops limiting attackers."

**D28. The two "being generated now" locks.** The old in-memory sets became Redis locks: `SET key token NX PX ttl` (set only if absent, with an expiry, one atomic command), released by a Lua script that deletes the key only if it still holds my token. Why the token: if my work outlives the lock, someone else may hold it by then, and a plain `DEL` would free their lock. Lifetimes: 90 s for ideas (55 s budget, browser waits 90 s), 150 s for reports. Limit I accept: a request slower than its lock can overlap with the next one (no fencing token); the cost of that is one extra AI call, not corrupted data. Without Redis the lock lives in this process's memory, as before.

**D29. The junk-technology counter and the shared breaker.** The "not a real technology" counter (5 per user per hour) became a sliding-window event count in Redis (same shape as the login limiter). The circuit breaker keeps its local state and also publishes "open until T" as a key with that expiry; each cascade reads the marks before choosing providers, so one server noticing Gemini failing protects the others. Publishing never makes a request wait; a Redis failure just leaves each server on its own state.

**D30. Testing real Lua without a real Redis.** `ioredis-mock` (dev dependency, has a Lua engine) runs the actual scripts in the normal tests; the opt-in live test runs them on the real service. Mutation checks showed two of my first tests were too weak (a sliding window that never forgets and a fixed window every hit extends both still passed), so they were strengthened: "a test that cannot fail proves nothing".

**D31. Measure first: what "scalable" meant here.** Target chosen by the owner: scale-ready at zero cost, first target about 500 users a day. A load test of the real server found the limit at once: past about 10 simultaneous users throughput fell to about 24 requests a second and the median to 1.8 to 3.5 seconds, with the server process using one core fully and the database almost idle. Lesson for interviews: do not guess the bottleneck; the CPU profile showed it (building Mongoose documents, and date arithmetic inside the plan generator).

**D32. Cheap CPU fixes before architecture.** Plain objects (`lean`) instead of Mongoose documents for read-only reads (sheet list 58 to 5 ms of CPU), memoizing two pure date functions called millions of times (preview 49 to 20 ms), a plain-object read of the saved plan (59 to 18 ms). Interview line: "the first 4x came from removing waste, not from adding servers".

**D33. A cache in front of the cache.** Level 1 is the process's own memory (60 s, 300 entries, 48 MB, shared load for identical simultaneous requests); level 2 is Redis. Why: a Redis read costs about 36 ms from a laptop, memory costs nothing, and it works with Redis off. Trade-offs I name: one server can show old content for up to a minute after a reseed (the seed clears Redis, not other servers' memory), the returned object is shared so callers must not change it, and with several servers each holds its own copy.

**D34. Using more cores: cluster mode.** One Node process uses one core. `cluster.js` forks one copy per core. The copies share nothing in memory, which is why Redis had to come first: rate limits, locks and caches must be shared, so cluster mode refuses to start without `REDIS_URL`. Measured: four copies 401 requests a second against 122 for one (3.3 times, not 4, because the load generator and database also use CPU). Also: restart a crashed copy with a back-off, stop everything on SIGTERM.

**D35. What this does not prove.** One run each on a 12-core laptop, an in-memory database on the same machine, and the free Render instance has about 0.1 of a CPU. The numbers rank bottlenecks; they are not the capacity of the live site. Next in line: the plan generator is still CPU on the main thread (worker thread), the per-request session lookup (R3), AI inside the request (queue).

**D36. A shared budget for a shared quota (R2).** The free AI tiers allow a fixed number of calls a minute and a day for the whole app. Reserve a call before making it, in one atomic Lua script that checks both counters and then increments both (two callers can never both take the last call; tested with 50 at once against a limit of 5). A spent provider is skipped without a call. Fail-open choices I name: no numbers configured means no limit, and if every provider is spent they are all tried anyway, because a wrong number must not turn into "AI is down". Redis down: count in process memory, which is exact for one server. The day rolls over at midnight Los Angeles time because that is when Google resets its quotas; keys have expiries.

**D37. Caching a security decision (R3).** The auth middleware asked MongoDB on every request whether a login session was still active. Caching that is only safe if every way of ending a session clears it. My answer: a per-user version number in Redis, raised on all eight paths (logout, logout-all, revoking one session, password change, password reset, replayed refresh token, account deletion, study-calendar change); a cached answer is valid only if it carries the current version; the answer is filled by a Lua script that refuses if the version moved while MongoDB was being read (so a revoke during the read wins); an entry never outlives the session. Stored: time zone, day start, session end. Never a token or email.

**D38. What this cache costs and does not prove.** Two layers: 5 seconds in the process, up to 30 in Redis. Costs I name: with several servers another copy can answer from its memory for up to 5 seconds after a revoke, and if Redis is down exactly during a revoke the Redis entry lives up to 30 seconds. Honest performance note: a Redis read is about 36 ms from a laptop, no faster than MongoDB, so the saving comes from the in-process layer; it was not measured on the live site, and there is an off switch.

---

## Part 4. Numbers to collect (fill in as each phase is measured)

| Phase | What was measured | Before | After | How (tool, inputs, two instances?) |
|---|---|---|---|---|
| Caching (18 Nov 2026), baseline without Redis | 400 mixed public requests (sheet list, one sheet, notes list, one subject, preview), 10 at a time | 320 DB reads, 80 generator runs, median 79 ms | pending: run `npm run measure:cache` | `scripts/measure-cache.js`, in-memory MongoDB, no Redis |
| Rate limits, latency cost (18 Nov 2026), baseline | One cheap request (a problem note save through the problem-note limiter), 300 requests, in-process app and in-memory MongoDB | 4.4 ms median, 6.1 ms p95 (Redis off); 4.6 / 7.0 (Redis on, limiters in memory) | 40.9 ms median, 47.0 p95 with the limiters in Redis: **+36.3 ms median, +40.0 p95 per request**, measured 18 Nov 2026 from the developer laptop to the free Aiven service | `scripts/measure-limits.js`, three modes alternating over 3 rounds |
| Rate limit store (18 Nov 2026) | 50 callers at once, two store objects on one Redis: counts 1 to 50, none twice (on ioredis-mock) and on the real Aiven service: fixed and sliding, 50 callers at once across two store objects, counts 1 to 50 exact, one hit given back, key has an expiry (18 Nov 2026, 4 of 4 live tests pass) | n/a | exact on both | `rate-limit-store.test.js` |
| Phase 3 live check (18 Nov 2026) | Opt-in live test against the real service: connects, expiry, SET NX and 50 parallel INCR exact, 2 of 2 passed in about 0.7 s | n/a | pass | `npm run test:redis-live` |
| Host check (18 Nov 2026) | Round-trip time to the host (median of 20 pings) | n/a | 35.0 ms | `npm run redis:check`, from the developer machine to the free Aiven service; this is network distance, not Redis speed |
| Caching | Database reads per 1,000 sheet requests | | | |
| Caching | Plan preview time, repeated input | | | |
| Rate limits | Counter exactness with two server copies | | | |
| Session cache | Database lookups per minute | | | |
| Queue | 50 simultaneous project-idea requests: errors, time to first answer | | | |

## Part 5. Mistakes and lessons

- Phase 4: caching: my first test for "a slug that is not a plain word is never cached" assumed `Blind-75` would be a 404; the database matched it ignoring case. The test was wrong, not the code: it now asserts the real behaviour (200, uncached).
- Phase 5: rate limits: two of my first store tests passed even with the key rule broken (a sliding window that never forgot, a fixed window every hit extended). Mutation checks exposed it; the tests now age entries out while the key stays alive and check the countdown across two hits.

## Part 6. Quick practice questions (answer aloud, then check Parts 1 to 3)

1. Why is Redis fast although single-threaded?
2. What is the difference between RDB and AOF? Which loses less?
3. A cache key expires and 500 requests hit the database. Name the problem and two fixes.
4. How do you rate limit 5 requests per minute per user across two servers? What breaks with a fixed window?
5. Write the lock and release steps. Why must release check a token?
6. A BullMQ worker dies mid-job. What happens? Why must jobs be idempotent?
7. Why is `noeviction` required for a queue but wrong for a cache?
8. Redis goes down. What does each use in PrepStack do, and why?
9. Why did you not cache the saved study plan?
10. Why is the resume never queued?
