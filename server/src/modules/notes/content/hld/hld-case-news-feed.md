---
id: hld-case-news-feed
title: "Case Study: News Feed"
lastChecked: 2026-11-13
next: hld-case-file-storage
roadmapSteps: backend:database-design, fullstack:deployment-scaling
---
<!-- Published 13 Nov 2026 WITHOUT an outside reader (none has agreed yet; see docs/content/SOURCES.md). lastChecked is the date the author checked this section against its sources, and AI reviewers read it (two for accuracy, one for plain words); no second person did. Written from docs/content/source-notes/hld-cases.md and hld-phase1.md. Numbers computed by docs/content/checks/hld-case-check.py. Phase 3.6 technical revision for 0–4 YOE: docs/content/source-notes/hld-phase36.md; independent review/publication pending. Claims: docs/content/SOURCES.md. -->

## Overview

A newest-first feed combines posts from followed accounts. Copying references when an author posts can reduce read work, while reading large authors on demand can reduce fan-out bursts. This case compares those choices under explicit assumptions. Derived feed lists are candidates: current deletion, follow and privacy rules still decide what a viewer is allowed to see. For learners with 0–4 years of experience, explain the normal path first, then use the worked case to defend failure and recovery choices. The workloads are teaching assumptions, not company benchmarks.

## Topic: Requirements and scope

**Definition:** We build a newest-first feed of followed accounts with follow/unfollow and deletion. Define freshness and privacy separately: delayed fan-out may delay new public posts, but must not justify showing content the viewer is no longer permitted to see. Ranking by learned score, ads and search are outside the case.

**Why:** Ask how many followers the biggest account can have and how fresh the feed must be. The answers pick the fan-out method (copying one thing to many places).

**Example:** (1) `POST /posts`. (2) Follow and unfollow. (3) `GET /feed` returns 20 posts. (4) Older posts through a cursor (a marker for where the last page ended). (5) A deleted post disappears from feeds.

**Failure:** Skipping "can one account have 50 million followers?" The interviewer then asks what happens when such an account posts.

## Topic: Numbers

**Definition:** Assumptions: 100 million daily users, 200 follows/user, 20 million posts/day and ten feed loads/user/day. For fan-out arithmetic also assume post-weighted average recipients are 200 per post; average follows/user alone does not imply that when popular accounts post at different rates. Keep at most 800 eight-byte IDs/user before overhead.

**Why:** The numbers show which side, writing or reading, is the heavy one.

**Example:** - Copying: 20,000,000 posts x 200 followers = 4,000,000,000 feed entries a day (a feed entry is one post id added to one follower's list). A day has 86,400 seconds: 4,000,000,000 / 86,400 = 46,296 writes a second.
- Reading: 100,000,000 users x 10 loads = 1,000,000,000 loads a day, which is 11,574 loads a second.
- Pure pull: each load merges 200 timelines (a timeline is the recent posts of one account), so 11,574 x 200 = 2,314,815 timeline reads a second.
- Lists: 800 x 8 bytes = 6,400 bytes a user; x 100,000,000 = 640 GB.

**Failure:** Changing follower count increases both push and pull work; it does not automatically make one cheaper. Account posting frequency, viewer activity, storage/network cost and latency targets determine the hybrid policy.

## Topic: API and data

**Definition:** `POST /posts {text}`; `POST /follow {user}`; `GET /feed?limit=20&cursor=...` returns posts and a `next_cursor`. Records: post (id, author, text, time), follow (follower, followed), and a feed list per user: post ids only, newest first, at most 800.

**Why:** Use an explicitly stable total order such as (server_created_at,post_id), with a unique tie-breaker. A distributed timestamp-containing ID alone is not proof of exact real-time order. Store bodies once and treat feed lists as derived candidates; permission/deletion checks still apply to cached bodies and references.

**Example:** `GET /feed?limit=2` returns posts 905 and 902 and `next_cursor=902`.

**Failure:** This storage cannot answer "the most liked posts of my friends" or a search. Those need other indexes.

## Topic: The first design

**Definition:** Commit a post and its fan-out outbox intent together. Workers process events at least once and add candidate IDs idempotently. Feed reads merge the stored list with selected author timelines, fetch bodies and enforce current visibility before returning a page.

**Why:** The queue lets the author get an answer at once; copying happens later.

**Example:** A worker can crash after adding a post ID to some followers. Retry the same event safely: unique (viewer,post) candidate identity prevents duplicate entries. Read filtering stops a delayed old fan-out event from exposing an already deleted or newly restricted post.

**Failure:** Fan-out, large authors and body loading are candidate bottlenecks. Keep the post as source of truth and monitor fan-out lag; a successful post commit must retain the work needed to recover a stopped relay.

## Topic: Fan-out on write, on read, or both

**Definition:** "On write" means at the moment someone posts; "on read" means at the moment someone opens the feed.
- On write (push): copy the post id into every follower's list.
- On read (pull): fetch recent posts of each followed account and merge them.
- Hybrid: copy for ordinary accounts. For a big account (a "celebrity", with more followers than a limit), do not copy; read its posts at feed time. The limit of 10,000 followers is an assumption.

**Why:** Push moves work toward posting; pull moves it toward feed reads. The original synthetic skew trace is separate from the uniform 200-recipient arithmetic: its threshold result is illustrative, not a Facebook production rule. Choose a hybrid from measured update/view rates and latency/cost. Moving an author across the threshold needs a transition that avoids gaps and deduplicates overlap.

**Example:** Hybrid cost, assuming a user follows 5 big accounts: one list read plus 5 account timelines is 6 reads a load, so 11,574 x 6 = 69,444 reads a second, against 2,314,815 for pure pull.

**Failure:** The limit is a setting you adjust. Lower means more reading at feed time; higher means more copying when a big account posts.

## Topic: Building and ranking one feed

**Definition:** At read time: take the user's id list, add recent posts of big accounts followed, merge by id, load the posts, drop deleted or hidden ones, cut a page, return a cursor. Ranking is by time, newest first.

**Why:** A cursor continues a specified immutable total order; it does not freeze a changing dataset. Compare tuple boundaries consistently across all sources and deduplicate post IDs. Recheck follow/block/privacy/deletion on every page, then continue scanning under a bounded policy if filtered candidates leave a short page. The 2013 Memcache paper’s refill lease rejects invalidated stale fills; ordinary delete-on-write does not acquire that guarantee automatically.

**Example:** User 7's list `[905, 902, 899]`; one big account has posts 903 and 900. Merged: 905, 903, 902, 900, 899. Page of 2 with `next_cursor=903`; the next page asks for ids below 903.

**Failure:** Lost lists can be rebuilt from durable posts and follow data, but mass rebuild can overload sources. Bound work and allow a clearly defined stale/partial response only where the product permits it. Revoked access is not an acceptable stale-data fallback.

## Topic: Failures and scaling

**Definition:** What fails: fan-out workers, a feed-store node, a cache node. The backlog (jobs waiting in the queue) matters most: it makes feeds late, not wrong.

**Why:** A committed post plus durable delivery intent can recover delayed fan-out. Backlog is not always harmless: old events must not recreate visible deleted/private content.

**Example:** When workers recover, replay idempotently, measure age and keep visibility checks at read time. A feed-store outage may require bounded reconstruction; admit less work instead of assuming all caches can fall back at once.

Worked case — an old fan-out event arrives after deletion and blocking. Assumptions: user V follows A; A posts P and its outbox intent commits. Before a delayed worker processes it, P is deleted or V loses access to A. The worker may still add P as a candidate, but current read authorization/deletion filtering must not return its body. Retrying the fan-out must not duplicate (V,P). For a separate live-page trace, merge IDs [905,902,899] and [903,900], deduplicate and return [905,903] with the declared continuation boundary. A newer ID inserted later belongs above that boundary, not on the next older page; a revoked/deleted candidate is filtered rather than exposed to fill the page. For 2–4 YOE: move an author from push to pull with overlap and explain how to prevent both a missing post and duplicate visibility.

Practice ladder — Compare write and read costs under the stated assumptions. Trace duplicate fan-out, deletion and permission loss. Then explain cursor ordering and a threshold migration.

**Failure:** At 10× scale, re-evaluate push/pull costs and hot authors rather than lowering a threshold mechanically. Protect source reads during rebuild and keep the cursor/filter contract explicit.

## Questions

### How does fan-out survive a worker crash?

The post and intent commit together; retrying the event uses unique viewer/post identity. Reads still validate current visibility.

### Can a cached feed ID prove the user may see the post?

No. It is a candidate; current access and deletion rules must be checked before returning content, including later pages.

### Does cursor pagination make a snapshot?

No. It continues the declared total order; new, deleted or visibility-changed posts need a stated live-feed policy.

## Mistakes

- "Always copy to followers." One 50-million-follower post is 2,500 seconds of work for one worker.
- "Always read at feed time." That is 2,314,815 reads a second in our numbers.
- "Use page numbers." New posts shift the pages; use a cursor.

## Quiz

### In our numbers, why is pure pull costly?

- [ ] Posts are large
- [x] Each of 11,574 loads a second merges 200 timelines
- [ ] Users follow nobody
- [ ] Ids are random

Explanation: 11,574 x 200 = 2,314,815 reads a second.

### Which accounts does the hybrid rule read at feed time?

- [ ] All new accounts
- [x] Accounts above the follower limit
- [ ] Accounts with no posts
- [ ] Deleted accounts

Explanation: The limit of 10,000 is an assumption.

### In our made-up test of 1,000,000 accounts, what share of copies is avoided by reading accounts above 10,000 followers?

- [ ] 0.06 percent
- [ ] 2.6 percent
- [x] 20.7 percent
- [ ] 40.4 percent

Explanation: Only 595 accounts, but a fifth of all copies.

### Why did Facebook's cache delete a value on a write, as described in 2013?

- [ ] Deletes are free
- [x] A delete is idempotent, so it can safely be repeated
- [ ] Caches cannot update
- [ ] Reads need it empty

Explanation: Memcache paper, page 386.

### 50 million followers, 20,000 writes a second per worker. How many workers finish in 10 s?

- [ ] 25
- [ ] 100
- [x] 250
- [ ] 2,500

Explanation: 50,000,000 / 10 s / 20,000 = 250.

## Diagram

```json
{"kind":"graph","caption":"The first design. An author posts (1) to the post service, which saves the post and queues an event (2). Fan-out workers take the event (3) and add the post id to each follower's feed list (4, dashed, in the background). A reader's request (5) goes to the feed service, which reads the list (6) and the posts (7).","groups":[{"id":"dc","label":"Data centre"}],"nodes":[{"id":"u","label":"Author","x":8,"y":18,"shape":"client"},{"id":"r","label":"Reader","x":8,"y":84,"shape":"client"},{"id":"ps","label":"Posts","x":34,"y":18,"group":"dc"},{"id":"q","label":"Queue","x":58,"y":18,"shape":"queue","group":"dc"},{"id":"w","label":"Workers","x":84,"y":18,"group":"dc"},{"id":"fs","label":"Feed service","x":34,"y":84,"group":"dc"},{"id":"fl","label":"Feed lists","x":84,"y":51,"shape":"cache","group":"dc"},{"id":"pd","label":"Post store","x":84,"y":84,"shape":"database","group":"dc"}],"edges":[{"from":"u","to":"ps","step":1},{"from":"ps","to":"q","step":2},{"from":"q","to":"w","step":3},{"from":"w","to":"fl","step":4,"dashed":true},{"from":"r","to":"fs","step":5},{"from":"fs","to":"fl","step":6},{"from":"fs","to":"pd","step":7}]}
```

## Diagram

```json
{"kind":"sequence","caption":"Fan-out after a post and its outbox intent commit together. Relay/worker retries can repeat; adding viewer/post candidates is idempotent and feed reads still check current access/deletion.","actors":[{"id":"p","label":"Post service"},{"id":"q","label":"Queue"},{"id":"w","label":"Worker"},{"id":"l","label":"Feed lists"}],"messages":[{"from":"p","to":"q","label":"Event: new post 905"},{"from":"q","to":"w","label":"Deliver event"},{"from":"w","to":"p","label":"Who follows author?"},{"from":"p","to":"w","label":"Follower list","dashed":true},{"from":"w","to":"l","label":"Add 905 to each list"}]}
```

## Diagram

```json
{"kind":"sequence","caption":"Read path. The reader asks for the feed (1). The feed service reads the user's id list and the list of big accounts followed (2, 3), then those accounts' recent posts (4, 5), merges them by id, loads the post bodies from the cache (6, 7) and returns a page with a cursor (8).","actors":[{"id":"r","label":"Reader"},{"id":"f","label":"Feed service"},{"id":"l","label":"Feed lists"},{"id":"c","label":"Post cache"}],"messages":[{"from":"r","to":"f","label":"GET /feed"},{"from":"f","to":"l","label":"Read my lists"},{"from":"l","to":"f","label":"905, 902, 899","dashed":true},{"from":"f","to":"l","label":"Big accounts' posts"},{"from":"l","to":"f","label":"903, 900","dashed":true},{"from":"f","to":"c","label":"Load bodies"},{"from":"c","to":"f","label":"Posts","dashed":true},{"from":"f","to":"r","label":"Page + cursor","dashed":true}]}
```

## Diagram

```json
{"kind":"graph","caption":"One big-account post under the hybrid rule. An ordinary author's post is copied to followers' lists (1). A big account's post is stored once in that account's own timeline (2) and is not copied. When a follower opens the feed, the feed service reads the follower's list (3) and the big account's timeline (4) and merges them.","nodes":[{"id":"o","label":"Ordinary author","x":8,"y":15,"shape":"client"},{"id":"c","label":"Big account","x":8,"y":85,"shape":"client"},{"id":"fl","label":"Follower's list","x":50,"y":15,"shape":"cache"},{"id":"ct","label":"Big-account timeline","x":50,"y":85,"shape":"database"},{"id":"fs","label":"Feed service","x":90,"y":50}],"edges":[{"from":"o","to":"fl","step":1},{"from":"c","to":"ct","step":2},{"from":"fs","to":"fl","step":3},{"from":"fs","to":"ct","step":4}]}
```

## Diagram

```json
{"kind":"layers","caption":"One feed page is built from the bottom up: post bodies, then the merged id list, then the page with a cursor.","layers":[{"label":"Page of 20 posts + next cursor"},{"label":"Merged ids, newest first"},{"label":"Ready-made list (800 ids) + big accounts' recent ids"},{"label":"Post bodies from cache, then post store"}]}
```
