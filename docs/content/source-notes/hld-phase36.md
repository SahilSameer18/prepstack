# Phase 3.6 — System Design Case Studies

Research started before authoring; 23 December 2026, baseline 2492ce1193dc72b9e445baed4d5108bdb9a65d25.

## Scope and method

Owner approved all 12 cases for **0–4 YOE**: interview-depth research first, missing-topic audit, simple English, focused examples, technical checks, Knowledge re-sync and documentation. All 84 existing topics and 60 quiz answer positions remain; no extra module or case is needed to address the identified gaps. The foundations were verified in Phase 3.5; this batch applies their boundaries rather than repeating their full lessons.

Read existing notes → research interview expectations/follow-ups → read applicable primary passages → correct concepts and missing decision/recovery steps → run examples and changed-input scenarios → reconcile quizzes/diagrams → check simple English, stable IDs and browser rendering → refresh local Knowledge/SEO and disposable ingestion/retrieval → record actual results. Technical AI self-check is separate from independent human review and release.

## Interview-depth evidence

- [Amazon SDE II guidance](https://atoz.amazon/en-us/jobs/hiring-process/interview-prep/software-development-engineer-ii), system-design objectives: practical, accurate, efficient, reliable and scalable reasoning, with questions to validate a design. It does not make every SDE II role equivalent to a fixed YOE.
- [Microsoft technical interviewing](https://careers.microsoft.com/v2/global/en/hiring-tips/technical-interviewing.html), engineering lifecycle and role-dependent systems topics: clarify ambiguity, design, consider failure/security boundaries and test.
- [Anonymous report, stated Amazon 3 years](https://www.geeksforgeeks.org/interview-experiences/amazon-sde-2-experience-3-years-experience/): URL shortener trade-offs, failure/recovery, messenger and booking prompts motivate applied walkthroughs.
- [Anonymous report, stated Amazon 3+ years](https://www.geeksforgeeks.org/interview-experiences/amazon-interview-experience-sde-2-3-years/): ambiguous partner workflow and top-visited-site APIs motivate requirement clarification and complete candidates.
- [Anonymous Nykaa SDE2 account](https://www.geeksforgeeks.org/interview-experiences/nykaa-interview-experience-for-sde-2/): project architecture and shortener discussion are context, not verified frequency or a confirmed YOE mapping.

Candidate reports are unverified anecdotes. Their page update dates are not verified interview dates. No “most asked” percentages, guaranteed interview success or employer endorsement. Newcomers explain one normal flow, data rules and a failure. The 2–4 YOE extension defends concurrency, unknown outcomes, recovery, measurement and a changed requirement; it is not a demand to build global-scale company infrastructure.

## Primary sources actually read

Relevant passages were read, not every linked RFC/book/paper in full. Historical files are leads; this record supersedes their assertions only for the changed current versions. Original wording and teaching fixtures are not copied implementations. Arithmetic/simulated workloads and chosen designs are labelled separately from product contracts.

| ID | Reference | Read scope |
|---|---|---|
| HTTP | [Primary source](https://www.rfc-editor.org/rfc/rfc9110.html) | §§15.4.2–15.4.3 redirect meaning, Location and response boundaries |
| CACHE | [Primary source](https://www.rfc-editor.org/rfc/rfc9111.html) | §5.2.2 response caching policy; 302 alone is not no-store |
| REDIS | [Primary source](https://redis.io/docs/latest/commands/incr/) | Counter/rate-limiter patterns, atomic update and INCR/EXPIRE race; not an implemented production token bucket |
| STRIPE17 | [Primary source](https://stripe.com/blog/rate-limiters) | 2017 article: centralized bucket, Redis, fail-open and dark-launch practices; historical choices, not universal defaults |
| DYNAMO | [Primary source](https://www.allthingsdistributed.com/files/amazon-dynamo-sosp2007.pdf) | 2007 paper §§4.2–4.7: placement, version vectors, sloppy membership and repair; not DynamoDB |
| WS | [Primary source](https://www.rfc-editor.org/rfc/rfc6455.html) | HTTP/1.1 101 handshake and persistent bidirectional transport; no durable delivery/authorization inferred |
| OUTBOX | [Primary source](https://docs.aws.amazon.com/prescriptive-guidance/latest/cloud-design-patterns/transactional-outbox.html) | Local business write/outbox intent, committed publication, rollback and duplicate relay |
| APNS-ERR | [Primary source](https://developer.apple.com/documentation/usernotifications/handling-error-responses-from-apns.md) | Apple Markdown article, general status/reason handling; broadcast-specific rows are not treated as device-token rules |
| APNS-DEVICE | [Primary source](https://developer.apple.com/library/archive/documentation/NetworkingInternet/Conceptual/RemoteNotificationsPG/CommunicatingwithAPNs.html) | Archived device-token protocol table: 410 Unregistered, timestamp and later re-registration; cited as historical device-token contract, not broadcast API |
| APNS-SEND | [Primary source](https://developer.apple.com/documentation/usernotifications/sending-notification-requests-to-apns.md) | Apple Markdown article, expiration and collapse headers; no provider throughput guarantee |
| FCM | [Primary source](https://firebase.google.com/docs/cloud-messaging/customize-messages/setting-message-lifespan) | TTL/platform distinction, acceptance versus device delivery, collapse and expiry |
| MEMCACHE | [Primary source](https://www.usenix.org/system/files/conference/nsdi13/nsdi13-final170_update.pdf) | 2013 paper §3.2, refill leases versus stale sets and thundering herds; no claim this is Facebook’s current feed design |
| DROPBOX14 | [Primary source](https://dropbox.tech/infrastructure/streaming-file-synchronization) | 2014 namespace journal, blocklists, access checks and cursor/direct-block protocol |
| LBFS | [Primary source](https://pdos.csail.mit.edu/papers/lbfs:sosp01/lbfs.pdf) | 2001 paper §3.1, content-based boundaries, insertion realignment and bounded chunk sizes; not the old script’s exact algorithm |
| HLS | [Primary source](https://www.rfc-editor.org/rfc/rfc8216.html) | 2017 informational RFC, media/variant playlists, §4.3.5.1 independent segments and switching considerations; no 80% adaptation mandate |
| ROBOTS | [Primary source](https://www.rfc-editor.org/rfc/rfc9309.html) | 2022 RFC, group/path matching, 4xx/5xx outcomes, caching and redirect rules; robots is not authorization |
| URI | [Primary source](https://www.rfc-editor.org/rfc/rfc3986.html) | §§5–6 resolution and scheme/host case normalization; no generic query-sorting equivalence |
| EGRESS | [Primary source](https://cheatsheetseries.owasp.org/cheatsheets/Server_Side_Request_Forgery_Prevention_Cheat_Sheet.html) | Defensive destination/IP/DNS/redirect checks and network-layer controls; no arbitrary live-target crawler testing |
| PG-ISO | [Primary source](https://www.postgresql.org/docs/18/transaction-iso.html) | PostgreSQL 18 Read Committed waiting and updated-row condition recheck |
| PG-TIME | [Primary source](https://www.postgresql.org/docs/18/functions-datetime.html) | §9.9.5 transaction-start now versus changing clock_timestamp |
| PAY | [Primary source](https://docs.stripe.com/webhooks) | Unordered/duplicate events, asynchronous work and verification boundaries; no live payment calls |
| CM | [Primary source](https://cs.au.dk/~gerth/madalgo/old-madalgo.au.dk/img/SumSchoo2007_Lecture%20slides/Bibliography/p14_Cormode_JAl_05.pdf) | Original 2005 paper hosted at Aarhus, §4.1 point-query scope and stated randomized hash assumptions; not an empirical CRC guarantee |
| FLINK | [Primary source](https://nightlies.apache.org/flink/flink-docs-stable/docs/dev/datastream/operators/windows/) | Rendered v2.4.0: event-time window lifecycle, allowed lateness, cleanup and late firings as revised results |

## Coverage and depth map

| Case | Normal-path layer | 2–4 YOE follow-up layer | Authorities |
|---|---|---|
| hld-case-url-shortener | Public code ownership, alias/expiry and redirects | Concurrent creation, stale refill, lost reply and disablement freshness | HTTP, CACHE |
| hld-case-rate-limiter | Burst/sustained contract and one atomic bucket | Global reservations, restart, failure policy and membership | REDIS, STRIPE17 |
| hld-case-key-value-store | Key placement, acknowledgement and versions | Stand-ins, deletion retention, repair and ownership migration | DYNAMO |
| hld-case-chat | Accepted/delivered/read, durable ordered history | Atomic identity/order, replay gap, session generation and reconnect | WS, OUTBOX, PG-ISO |
| hld-case-notifications | Intent, channel consent, expiry and urgent isolation | Unknown provider outcome, stale token, dead letters and fallback duplication | OUTBOX, APNS-ERR, APNS-DEVICE, APNS-SEND, FCM |
| hld-case-news-feed | Chronological feed, measured push/pull costs | Idempotent outbox fan-out, access revocation, cursor and threshold transition | OUTBOX, MEMCACHE, PG-ISO |
| hld-case-file-storage | Bytes versus metadata, manifest commit and resume | Base-version conflicts, namespace cursor retention and pending-upload garbage collection | DROPBOX14, LBFS, PG-ISO |
| hld-case-video-streaming | Upload, declared playable set and HTTP segments | Stale generations, conditional publication, byte-hit accounting and below-minimum throughput | HLS, OUTBOX |
| hld-case-ride-sharing | Bounded nearby search and one authoritative assignment | Two-sided uniqueness, expired offer identity, stale positions and area ownership | PG-ISO, PG-TIME |
| hld-case-web-crawler | Permitted origin scheduling, URL identity and task states | Lease generation, conservative normalization, shared eligibility and egress checks | ROBOTS, URI, EGRESS |
| hld-case-ticket-booking | Conditional seat hold, short transaction and payment identity | Current-time deadline, hold ABA, multi-seat atomicity, unknown payment and compensation | PG-ISO, PG-TIME, PAY, OUTBOX |
| hld-case-top-k-counting | Exact counts before approximate ranking | Missing candidates, event identity, state/offset checkpoint and late corrections | CM, FLINK |

Every existing topic is retained. This topic-level route distinguishes what each part must establish; the case-specific layer above supplies the actual change/failure.

| Case / topic | Check or question |
|---|---|
| hld-case-url-shortener / Requirements and scope | What is in scope, what is excluded, and which promise must hold? |
| hld-case-url-shortener / Numbers | Which inputs are assumptions, which unit/resource is sized, and what changes at a larger/skewed load? |
| hld-case-url-shortener / API and data | What is the owned operation identity, data/version rule and response contract? |
| hld-case-url-shortener / The first design | Where does durable acceptance occur, and what happens if the next step fails? |
| hld-case-url-shortener / Making short codes | Defend the first hard choice under the case-specific changed requirement above. |
| hld-case-url-shortener / Fast redirects | Trace the second hard choice, including duplicate, stale or missing state. |
| hld-case-url-shortener / Failures and scaling | Run the connected recovery example; state what was tested and what remains a conceptual contract. |
| hld-case-rate-limiter / Requirements and scope | What is in scope, what is excluded, and which promise must hold? |
| hld-case-rate-limiter / Numbers | Which inputs are assumptions, which unit/resource is sized, and what changes at a larger/skewed load? |
| hld-case-rate-limiter / API and data | What is the owned operation identity, data/version rule and response contract? |
| hld-case-rate-limiter / The first design | Where does durable acceptance occur, and what happens if the next step fails? |
| hld-case-rate-limiter / Where it runs and which algorithm | Defend the first hard choice under the case-specific changed requirement above. |
| hld-case-rate-limiter / Counting across many servers | Trace the second hard choice, including duplicate, stale or missing state. |
| hld-case-rate-limiter / Failures and scaling | Run the connected recovery example; state what was tested and what remains a conceptual contract. |
| hld-case-key-value-store / Requirements and scope | What is in scope, what is excluded, and which promise must hold? |
| hld-case-key-value-store / Numbers | Which inputs are assumptions, which unit/resource is sized, and what changes at a larger/skewed load? |
| hld-case-key-value-store / API and data | What is the owned operation identity, data/version rule and response contract? |
| hld-case-key-value-store / The first design | Where does durable acceptance occur, and what happens if the next step fails? |
| hld-case-key-value-store / Spreading and copying the data | Defend the first hard choice under the case-specific changed requirement above. |
| hld-case-key-value-store / Staying correct after failures | Trace the second hard choice, including duplicate, stale or missing state. |
| hld-case-key-value-store / Failures and scaling | Run the connected recovery example; state what was tested and what remains a conceptual contract. |
| hld-case-chat / Requirements and scope | What is in scope, what is excluded, and which promise must hold? |
| hld-case-chat / Numbers | Which inputs are assumptions, which unit/resource is sized, and what changes at a larger/skewed load? |
| hld-case-chat / API and data | What is the owned operation identity, data/version rule and response contract? |
| hld-case-chat / The first design | Where does durable acceptance occur, and what happens if the next step fails? |
| hld-case-chat / Keeping millions of connections open | Defend the first hard choice under the case-specific changed requirement above. |
| hld-case-chat / Delivering messages in order, once, to everyone | Trace the second hard choice, including duplicate, stale or missing state. |
| hld-case-chat / Failures and scaling | Run the connected recovery example; state what was tested and what remains a conceptual contract. |
| hld-case-notifications / Requirements and scope | What is in scope, what is excluded, and which promise must hold? |
| hld-case-notifications / Numbers | Which inputs are assumptions, which unit/resource is sized, and what changes at a larger/skewed load? |
| hld-case-notifications / API and data | What is the owned operation identity, data/version rule and response contract? |
| hld-case-notifications / The first design | Where does durable acceptance occur, and what happens if the next step fails? |
| hld-case-notifications / Bursts and priorities | Defend the first hard choice under the case-specific changed requirement above. |
| hld-case-notifications / Not losing and not repeating | Trace the second hard choice, including duplicate, stale or missing state. |
| hld-case-notifications / Failures and scaling | Run the connected recovery example; state what was tested and what remains a conceptual contract. |
| hld-case-news-feed / Requirements and scope | What is in scope, what is excluded, and which promise must hold? |
| hld-case-news-feed / Numbers | Which inputs are assumptions, which unit/resource is sized, and what changes at a larger/skewed load? |
| hld-case-news-feed / API and data | What is the owned operation identity, data/version rule and response contract? |
| hld-case-news-feed / The first design | Where does durable acceptance occur, and what happens if the next step fails? |
| hld-case-news-feed / Fan-out on write, on read, or both | Defend the first hard choice under the case-specific changed requirement above. |
| hld-case-news-feed / Building and ranking one feed | Trace the second hard choice, including duplicate, stale or missing state. |
| hld-case-news-feed / Failures and scaling | Run the connected recovery example; state what was tested and what remains a conceptual contract. |
| hld-case-file-storage / Requirements and scope | What is in scope, what is excluded, and which promise must hold? |
| hld-case-file-storage / Numbers | Which inputs are assumptions, which unit/resource is sized, and what changes at a larger/skewed load? |
| hld-case-file-storage / API and data | What is the owned operation identity, data/version rule and response contract? |
| hld-case-file-storage / The first design | Where does durable acceptance occur, and what happens if the next step fails? |
| hld-case-file-storage / Splitting files into blocks | Defend the first hard choice under the case-specific changed requirement above. |
| hld-case-file-storage / Metadata and syncing devices | Trace the second hard choice, including duplicate, stale or missing state. |
| hld-case-file-storage / Failures and scaling | Run the connected recovery example; state what was tested and what remains a conceptual contract. |
| hld-case-video-streaming / Requirements and scope | What is in scope, what is excluded, and which promise must hold? |
| hld-case-video-streaming / Numbers | Which inputs are assumptions, which unit/resource is sized, and what changes at a larger/skewed load? |
| hld-case-video-streaming / API and data | What is the owned operation identity, data/version rule and response contract? |
| hld-case-video-streaming / The first design | Where does durable acceptance occur, and what happens if the next step fails? |
| hld-case-video-streaming / Preparing the video | Defend the first hard choice under the case-specific changed requirement above. |
| hld-case-video-streaming / Playing it smoothly | Trace the second hard choice, including duplicate, stale or missing state. |
| hld-case-video-streaming / Failures and scaling | Run the connected recovery example; state what was tested and what remains a conceptual contract. |
| hld-case-ride-sharing / Requirements and scope | What is in scope, what is excluded, and which promise must hold? |
| hld-case-ride-sharing / Numbers | Which inputs are assumptions, which unit/resource is sized, and what changes at a larger/skewed load? |
| hld-case-ride-sharing / API and data | What is the owned operation identity, data/version rule and response contract? |
| hld-case-ride-sharing / The first design | Where does durable acceptance occur, and what happens if the next step fails? |
| hld-case-ride-sharing / Finding nearby drivers | Defend the first hard choice under the case-specific changed requirement above. |
| hld-case-ride-sharing / Matching one driver to one rider | Trace the second hard choice, including duplicate, stale or missing state. |
| hld-case-ride-sharing / Failures and scaling | Run the connected recovery example; state what was tested and what remains a conceptual contract. |
| hld-case-web-crawler / Requirements and scope | What is in scope, what is excluded, and which promise must hold? |
| hld-case-web-crawler / Numbers | Which inputs are assumptions, which unit/resource is sized, and what changes at a larger/skewed load? |
| hld-case-web-crawler / API and data | What is the owned operation identity, data/version rule and response contract? |
| hld-case-web-crawler / The first design | Where does durable acceptance occur, and what happens if the next step fails? |
| hld-case-web-crawler / Choosing the next page politely | Defend the first hard choice under the case-specific changed requirement above. |
| hld-case-web-crawler / Not fetching the same thing twice | Trace the second hard choice, including duplicate, stale or missing state. |
| hld-case-web-crawler / Failures and scaling | Run the connected recovery example; state what was tested and what remains a conceptual contract. |
| hld-case-ticket-booking / Requirements and scope | What is in scope, what is excluded, and which promise must hold? |
| hld-case-ticket-booking / Numbers | Which inputs are assumptions, which unit/resource is sized, and what changes at a larger/skewed load? |
| hld-case-ticket-booking / API and data | What is the owned operation identity, data/version rule and response contract? |
| hld-case-ticket-booking / The first design | Where does durable acceptance occur, and what happens if the next step fails? |
| hld-case-ticket-booking / Never selling a seat twice | Defend the first hard choice under the case-specific changed requirement above. |
| hld-case-ticket-booking / Holds, waiting rooms and payment | Trace the second hard choice, including duplicate, stale or missing state. |
| hld-case-ticket-booking / Failures and scaling | Run the connected recovery example; state what was tested and what remains a conceptual contract. |
| hld-case-top-k-counting / Requirements and scope | What is in scope, what is excluded, and which promise must hold? |
| hld-case-top-k-counting / Numbers | Which inputs are assumptions, which unit/resource is sized, and what changes at a larger/skewed load? |
| hld-case-top-k-counting / API and data | What is the owned operation identity, data/version rule and response contract? |
| hld-case-top-k-counting / The first design | Where does durable acceptance occur, and what happens if the next step fails? |
| hld-case-top-k-counting / Counting without storing everything | Defend the first hard choice under the case-specific changed requirement above. |
| hld-case-top-k-counting / Windows and late events | Trace the second hard choice, including duplicate, stale or missing state. |
| hld-case-top-k-counting / Failures and scaling | Run the connected recovery example; state what was tested and what remains a conceptual contract. |

## Missing coverage and corrections

No new case/topic is required: the existing seven-topic structure has room for the missing decisions. Add reliable local-write/event handoff, operation identity, stale callback/ownership checks, privacy/authorization at read time, bounded recovery and truthful external outcomes to the relevant existing topics. Correct unsupported node-capacity claims, raw-memory/metadata arithmetic and byte-versus-request cache ratios.

Specific gaps: shortener stale refills and aliases; limiter quota recreation/fallback scope; KV deletion/stand-in boundaries; chat sequence/commit and registry generations; notification acceptance versus external presentation; feed delayed events after revocation; sync manifest/GC/cursor retention; video source/profile generation publication; ride offer identity/two-sided assignment; crawler query-order identity and destination safety; PostgreSQL transaction-time versus current-time expiry and paid-expired-hold compensation; Top-K candidate completeness/checkpoint alignment and window cleanup.

The chosen SQL fixture is PostgreSQL 18-specific. Other worked cases are finite teaching models, not deployments of Kafka, Redis, Flink, APNs or a payment provider. A model counterexample can disprove an overclaim; it is not a proof of a production distributed implementation. The retained content-boundary and sketch demos do not claim their toy functions inherit every original paper’s property.

## Access and scope limits

Apple HTML returned a JavaScript shell; official linked Markdown was read instead. The LBFS and count-min original papers were read through accessible university copies. Flink’s stable page identifies v2.4.0; no timeless current-default promise is made. The generic OWASP SSRF page is background; the prevention cheat sheet supplies defensive policy guidance. Old Dropbox 2016/2020, Mercator, H3, Netflix and TAO details not freshly checked are trimmed from revised explanations rather than presented as verified current company behaviour.

## Verification

Technical self-check complete, 23 December 2026. All 12 lessons / 84 topics and 60 quiz answer positions were reconciled against the baseline, including diagrams, interview questions and mistakes. Case reading text is 20,502 words versus 22,308 (notesStats.countWords; diagrams/IDs/links excluded). No new topic/section was justified. The register adds 396 current checks, 2,198 total, retaining all 1,802 earlier checks and history; 52 case topics have scoped execution evidence and 32 are conceptual.

The [assertion checker](../checks/hld-case-depth-check.py) and [output](../checks/hld-case-depth-check-output.txt) record **1,784 assertions / 800 fresh seeded workloads** plus exact PostgreSQL 18 SQL/concurrent-session checks. Retained arithmetic/simulations also ran. Governance, preservation and three invalid-register mutations pass. Full server: **1,247 tests / 235 suites**, no failures/skips; client: **224 tests / 18 files**, no failures. After final diagram/quiz wording corrections, a focused 100-test server rerun and three affected browser journeys pass; build/prerender/SEO were refreshed. Lint passes. Browser coverage: 12 distinct Chrome journeys / 48 lesson-width combinations (320/390/768/1366), 84 headings and 60 correct quiz choices, internally scrollable diagrams, no captured page errors or document/checked-paragraph overflow. Selected phone/desktop screenshots were visually inspected. SEO: 103 pages / 93 indexable / zero warnings. All 467 topics, 330 answer indices, 666 Knowledge IDs and 54 outside lessons are preserved.

Disposable ingestion/retrieval/replay verifies local Knowledge alignment; synthetic embeddings do not establish semantic answer quality. No paid calls, production seed, deployment or independent human review ran. Full commands, scope limits, fixture issues and release gates are in [TESTING.md](../../../TESTING.md#phase-36-system-design-case-studies). Next: Phase 3.7 cross-subject integration.

## Knowledge re-sync

Regenerate manifest and SEO copies for the verified local batch, preserving all 666 IDs. Cases and practice prompts live in topic examples because Q&A is not indexed by the present chunker. Disposable MongoDB/synthetic embeddings must restore a stale case, ingest a missing case topic, update corpus version, retrieve exact text and embed zero on replay; no paid call is needed. Independent review and explicit release approval still gate live notes publication and matching Knowledge ingestion. At that release: dry-run the deployed corpus, ingest every changed chunk using the deployed model, then verify corpus/cache version and updated-case retrieval. A local rebuild is not a live re-seed or an answer-quality benchmark.
