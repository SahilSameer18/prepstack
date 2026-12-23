---
id: hld-case-video-streaming
title: "Case Study: Video Streaming"
lastChecked: 2026-11-13
next: hld-case-ride-sharing
roadmapSteps: devops-cloud:cloud-aws-basics, fullstack:deployment-scaling
---

<!-- Published 13 Nov 2026 WITHOUT an outside reader (none has agreed yet; see docs/content/SOURCES.md). lastChecked is the date the author checked this section against its sources, and AI reviewers read it (two for accuracy, one for plain words); no second person did. Written from docs/content/source-notes/hld-cases.md and hld-phase1.md. Numbers computed by docs/content/checks/hld-case-check.py. Phase 3.6 technical revision for 0–4 YOE: docs/content/source-notes/hld-phase36.md; independent review/publication pending. Claims: docs/content/SOURCES.md. -->

## Overview

A video service stores an original, prepares playable versions and delivers segments through a chosen cache path. Upload acceptance, processing readiness and smooth playback are different promises. This case explains a declared rendition set, versioned worker outputs, conditional manifest publication and client adaptation. It also distinguishes requests saved at the edge from actual delivery bytes saved at the origin. For learners with 0–4 years of experience, explain the normal path first, then use the worked case to defend failure and recovery choices. The workloads are teaching assumptions, not company benchmarks.

## Topic: Requirements and scope

**Definition:** We build: upload a video, watch it on phone and computer, start fast, keep playing when speed changes. We leave out recommendations, comments, copy protection, live streaming and billing.

**Why:** Each left-out part is its own design. Clarify first: how long are videos, how many viewers at once, and is live video needed?

**Example:** Assumed requirements: store an acknowledged original under a stated durability target, process it into a declared supported rendition set, expose ready/failed status, and measure startup/rebuffering. “No video is lost” needs a failure/restore model; live streaming remains outside scope.

**Failure:** If requirement 3 is skipped, a viewer on a slow connection sees a stalled picture while the fast one wastes bandwidth. The follow-up: "what if processing fails halfway?"

## Topic: Numbers

**Definition:** An estimate is a rough calculation done before building. A bit rate is how many bits (tiny units of data) one second of video uses; Mbit/s is a million bits a second and Tbit/s a million million. 240p, 720p and 1080p are picture heights in lines: the higher, the sharper. A rendition is one version of the video at one quality. Every input is an assumption, not a real company's figure.

**Why:** Stored renditions, processing work and delivery bytes drive sizing. A CDN is one useful delivery choice; the arithmetic alone is not a benchmark proving every origin architecture impossible.

**Example:** Assumption: six renditions with these bit rates: 240p 0.4 Mbit/s, 360p 0.8, 480p 1.5, 720p 3.0, 1080p 6.0, 4K 15.0.
- 240p for one hour: 0.4 x 3,600 = 1,440 Mbit; divided by 8 (8 bits make 1 byte) = 180 MB. The other rates work the same way: 360, 675, 1,350, 2,700 and 6,750 MB.
- All six: 12,015 MB, about 12.0 GB per hour of video.
- Assumption: 100,000 hours uploaded a day: 100,000 x 12.015 GB = 1,202 TB a day; x 365 = 439 PB a year.
- Assumption: 10 million viewers at 3 Mbit/s at once: 10,000,000 x 3 = 30,000,000 Mbit/s = 30 Tbit/s.

**Failure:** With ten times more uploads, storage becomes about 4,385 PB a year (10 x 438.5); dropping the 4K rendition for rarely watched videos then matters (a cost choice, see below).

## Topic: API and data

**Definition:** Calls: `POST /videos` starts an upload and returns an upload id; `PUT` sends the file (in parts); `GET /videos/{id}/playlist` returns the playlist. Records: a video record (id, owner, status such as processing or ready, duration) and per-rendition segment lists. The files themselves sit in object storage (see System Design: Storage and Indexes).

**Why:** Immutable video objects and small queryable status records have different needs. This is an economic/access-pattern choice, not a claim that a database cannot store large bytes.

**Example:** `video {id: 42, status: "ready", renditions: [240p, ..., 4K]}`.

**Failure:** Authorize upload, status and playback. Keep private media URLs/manifests within the access/expiry policy, and separate unfinished uploads from playable versions.

## Topic: The first design

**Definition:** Parts (diagram 1): upload service, original-file storage, a job queue, conversion workers, segment storage, origin servers, a CDN, and the player. The origin holds the real segments; the CDN keeps copies close to viewers.

**Why:** Conversion is slow, so it runs in the background through a queue, not during the upload request.

**Example:** Commit processing intent with the stored-upload state. Workers create outputs under a processing generation. A coordinator validates the complete declared manifest and atomically publishes the ready generation; clients only receive that published manifest. CDN misses fetch the same immutable objects from the origin.

**Failure:** First bottleneck: the origin, if viewers reached it directly (see Numbers).

## Topic: Preparing the video

**Definition:** Prepare aligned, independently decodable switching points for the chosen formats. Four-second segments are this case’s assumption, not an HLS requirement. Encoding can use source context, initialization data and coordinated keyframes; arbitrary byte cuts are not automatically independent jobs. One hour at exactly four seconds gives 900 segments/rendition, or 5,400 for six renditions.

**Why:** Bounded jobs and reusable outputs reduce retry cost, but whole-file encoding is not universally wrong. Choose job boundaries with the codec/packager. Publish only a validated complete declared rendition set, or explicitly advertise a smaller ready set.

**Example:** Name a job by (video,source_version,profile_version,segment). Duplicate workers may run despite visibility timeouts. Write immutable attempt outputs and publish the accepted output/generation conditionally; verify result metadata. A fixed filename alone does not prevent a late worker overwriting a newer generation.

**Failure:** A permanently failed required segment blocks that declared set. Stop bounded retries, report failed/partial readiness honestly and retain the original for a deliberate retry; do not publish broken playlists.

## Topic: Playing it smoothly

**Definition:** HLS describes media playlists listing media segments and a top-level variant playlist. We call the latter a multivariant playlist; RFC 8216 uses the historical term. The player can choose variants and retrieve ordinary HTTP objects. Its exact adaptation rule is not prescribed by this example.

**Why:** HTTP object delivery permits caching at shared edges when allowed by the access policy. Startup and smooth playback depend on buffer, latency, decode support and throughput, not only average network speed.

**Example:** Our assumed rule: pick the highest rendition at or below 80 percent of the measured speed. At 8.0 Mbit/s: 8.0 x 0.8 = 6.4, so 1080p (6.0). The speeds 8.0, 6.5, 3.0, 1.2, 0.6, 2.0, 5.0, 9.0 Mbit/s choose 1080p, 720p, 480p, 360p, 240p, 480p, 720p, 1080p.

Start-up, on an assumed 5 Mbit/s connection: the first 4-second piece of 240p is 0.4 x 4 = 1.6 Mbit and downloads in 1.6 / 5 = 0.32 s. A 1080p first piece is 6.0 x 4 = 24 Mbit and takes 4.8 s. So starting low shows the first picture sooner.

**Failure:** Origin bandwidth uses a byte-hit ratio, not automatically a request-hit ratio. Under a 30 Tbit/s delivery assumption and 95% of bytes served at the edge, about 1.5 Tbit/s of bytes still come from origin, before overhead. Below the lowest sustainable variant, buffering may be unavoidable. Bound retries and protect the origin on cache misses.

## Topic: Failures and scaling

**Definition:** Failures: a worker dies, an origin node fails, a CDN node is lost.

**Why:** Node loss can cause retries, rebuffering or failure; a short pause is not guaranteed. Measure startup delay, rebuffering and playback errors from the player.

**Example:** On a segment failure, retry within the playback deadline, try a permitted equivalent route/rendition and use buffer where available. A missing generation must not cause fallback to an unrelated or unvalidated file.

Worked case — a late worker must not publish an obsolete rendition. Assumptions: generation g1 starts conversion; a new source/profile starts g2. Both can produce a segment numbered one. Outputs are generation-scoped, and publication compares the current processing generation. When g1 finishes late, its publish is rejected; it cannot overwrite or mark g2 ready. In a small two-rendition/two-segment fixture, three of four verified required outputs are insufficient for the declared complete set; the fourth allows one atomic ready publication. A missing or failed output leaves processing/failed state, not a broken ready playlist. For 2–4 YOE: when measured throughput falls below every supported variant, explain buffering/retry/error choices honestly. With 95% byte hits from an assumed 30 Tbit/s, origin still serves about 1.5 Tbit/s; a 95% request hit ratio alone does not establish that saving.

Practice ladder — Draw upload, processing and playback separately. Trace duplicate workers and generation change. Then check incomplete manifests, below-minimum throughput and origin load.

**Failure:** Cold content or a CDN failure can cause an origin surge. Coalesce requests, bound origin work and pre-position only where justified. CDN invalidation/access expiry must match the private/deleted-media policy.

## Questions

### Why cut video into segments?

Segments are small files, so workers convert them in parallel, a failure costs little, and the player can switch quality at every segment, because all renditions are cut at the same moments.

### What does the player do on a slow connection?

It measures speed and requests the next segment at a lower rendition, so playback continues at lower quality.

### Why does the hit ratio matter?

It is the share of requests the CDN answers itself. At 99 percent only 1 percent of 30 Tbit/s (0.30) reaches the origin; at 90 percent, 10 percent (3.00).

### How do you retry a failed conversion?

Jobs are idempotent and retried with growing waits, and then go to a dead-letter queue.

## Mistakes

- Treating every arbitrary source cut as independently encodable/decodable.
- Calling a fixed output filename sufficient protection against concurrent or stale workers.
- Using request hit ratio as byte savings, or promising no stall below the lowest rendition’s required rate.

## Quiz

### One hour, 4-second segments, one rendition: how many segments?

- [ ] 360
- [ ] 450
- [x] 900
- [ ] 3,600

Explanation: 3,600 seconds divided by 4 is 900.

### The measured connection speed is 3.0 Mbit/s. The player picks the highest rendition whose bit rate is at most 80 percent of that speed. Which one?

- [ ] 720p
- [x] 480p
- [ ] 1080p
- [ ] 360p

Explanation: 80 percent of 3.0 is 2.4; the highest rendition at or below 2.4 is 480p (1.5).

### What does an HLS media playlist identify?

- [ ] The video bytes
- [x] An ordered list of segments
- [ ] The viewer's speed
- [ ] The CDN cache

Explanation: It lists media segments in order, plus applicable metadata/tags; the player retrieves the referenced media. It is not the video bytes themselves.

### Assume 10 million viewers at 3 Mbit/s and 95% of delivery BYTES served at the CDN. What origin bandwidth remains before overhead?

- [ ] 0.30 Tbit/s
- [ ] 3.00 Tbit/s
- [x] 1.50 Tbit/s
- [ ] 30 Tbit/s

Explanation: 5 percent of 30 Tbit/s.

### Which rule protects concurrent segment retries in our versioned processing design?

- [ ] Workers never fail
- [x] Verified versioned output is conditionally published for the current generation
- [ ] The queue deletes every duplicate before processing
- [ ] The CDN hides unfinished outputs

Explanation: Generation-scoped verified output and conditional publication prevent stale workers replacing newer results. A fixed filename alone is insufficient.

## Diagram

```json
{"kind":"graph","caption":"Main architecture (our own design). The upload service stores the original file (1) and queues a job (2). Workers take the job (3), read the original (4, dashed), convert segments and write them to segment storage (5). The origin reads segments from storage (6, dashed). Viewers get playlists and segments from the CDN (8), which asks the origin on a miss (7).","groups":[{"id":"dc","label":"Data centre"}],"nodes":[{"id":"u","label":"Upload service","x":14,"y":14,"group":"dc"},{"id":"q","label":"Job queue","x":50,"y":14,"shape":"queue","group":"dc"},{"id":"w","label":"Workers","x":86,"y":14,"group":"dc"},{"id":"of","label":"Original files","x":14,"y":50,"shape":"database","group":"dc"},{"id":"o","label":"Origin","x":50,"y":50,"group":"dc"},{"id":"s","label":"Segment storage","x":86,"y":50,"shape":"database","group":"dc"},{"id":"p","label":"Player","x":14,"y":86,"shape":"client"},{"id":"cdn","label":"CDN","x":50,"y":86,"shape":"cache"}],"edges":[{"from":"u","to":"of","step":1},{"from":"u","to":"q","step":2},{"from":"q","to":"w","step":3},{"from":"of","to":"w","step":4,"dashed":true},{"from":"w","to":"s","step":5},{"from":"s","to":"o","step":6,"dashed":true},{"from":"cdn","to":"o","step":7},{"from":"p","to":"cdn","step":8}]}
```

## Diagram

```json
{"kind":"sequence","caption":"Write path: the upload service queues segment jobs (1), a worker takes one (2) and writes the converted segment to storage (3). When every segment of every rendition exists, the worker reports (4) and the upload service sets the status to ready. Outputs and publication are generation-scoped. Visibility timeouts do not prevent duplicate workers; readiness requires the complete declared validated set, not only a fixed output name.","actors":[{"id":"a","label":"Upload service"},{"id":"q","label":"Job queue"},{"id":"w","label":"Worker"},{"id":"s","label":"Segment storage"}],"messages":[{"from":"a","to":"q","label":"Add segment jobs"},{"from":"w","to":"q","label":"Take a job"},{"from":"w","to":"s","label":"Write segment"},{"from":"w","to":"a","label":"All done: set ready","dashed":true}]}
```

## Diagram

```json
{"kind":"sequence","caption":"Read path: the player gets the playlist from the CDN, then requests each segment; on a miss the CDN asks the origin and keeps a copy.","actors":[{"id":"p","label":"Player"},{"id":"c","label":"CDN"},{"id":"o","label":"Origin"}],"messages":[{"from":"p","to":"c","label":"Get playlist"},{"from":"c","to":"p","label":"Playlist","dashed":true},{"from":"p","to":"c","label":"Get segment 7, 720p"},{"from":"c","to":"o","label":"Miss: ask origin"},{"from":"o","to":"c","label":"Segment","dashed":true},{"from":"c","to":"p","label":"Segment","dashed":true}]}
```

## Diagram

```json
{"kind":"flow","caption":"Adaptive bit rate in our assumed rule: measure the speed, take 80 percent of it, pick the highest rendition at or below that, request the next segment, and repeat.","steps":[{"label":"Measure speed"},{"label":"Take 80 percent"},{"label":"Pick rendition"},{"label":"Fetch next segment"}]}
```
