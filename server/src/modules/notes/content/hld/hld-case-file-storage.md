---
id: hld-case-file-storage
title: "Case Study: File Storage and Sync"
lastChecked: 2026-11-13
next: hld-case-video-streaming
roadmapSteps: devops-cloud:cloud-aws-basics, backend:database-design
---

<!-- Published 13 Nov 2026 WITHOUT an outside reader (none has agreed yet; see docs/content/SOURCES.md). lastChecked is the date the author checked this section against its sources, and AI reviewers read it (two for accuracy, one for plain words); no second person did. Written from docs/content/source-notes/hld-cases.md and hld-phase1.md. Numbers computed by docs/content/checks/hld-case-check.py. Phase 3.6 technical revision for 0–4 YOE: docs/content/source-notes/hld-phase36.md; independent review/publication pending. Claims: docs/content/SOURCES.md. -->

## Overview

File synchronization combines durable bytes, versioned metadata and a retained change log. Devices may stop during uploads or edit the same old version while offline. This case starts with a manifest of permitted immutable blocks and a conditional commit, then examines resuming uploads, conflict copies, cursor recovery and safe cleanup. A content fingerprint is an identifier, not permission to read another user’s bytes. For learners with 0–4 years of experience, explain the normal path first, then use the worked case to defend failure and recovery choices. The workloads are teaching assumptions, not company benchmarks.

## Topic: Requirements and scope

**Definition:** We build: upload and download files from several devices, automatic sync of changes, and version history. We leave out sharing, real-time co-editing, and search inside files.

**Why:** Clarify first: how large are files, how many devices per user, and must a change reach other devices in seconds or minutes?

**Example:** Assumed requirements: an acknowledged version names verified durable blocks; devices sync changes after reconnect; a bounded edit need not upload unchanged blocks; conflicts do not silently erase another saved version. State version/deletion retention and what happens when a device’s cursor is too old.

**Failure:** If requirement 2 is skipped, a 1 GB video with one changed byte costs 1 GB of upload each time.

## Topic: Numbers

**Definition:** An estimate is a rough calculation done before building. Metadata is information about a file (name, version, block list), not the file itself. Every input below is an assumption, not a real company's figure.

**Why:** The numbers decide the block size and whether metadata fits one database.

**Example:** Assume binary block sizes: a 1 MiB file is one block, 100 MiB at 4 MiB/block is 25, and 1 GiB (1,024 MiB) is 256. One in-place byte change in a full block uploads 4/100=4% or 4/1,024≈0.39%, ignoring compression/overhead. Separately, 100 million users × 200 files × an assumed 500-byte metadata record is 10 TB decimal.

**Failure:** If a 500-byte record includes one 32-byte block ID, ten such IDs make 500−32+320=788 bytes under this model, not automatically 10× metadata. Use the actual block-list distribution and index/version overhead.

## Topic: API and data

**Definition:** Treat a file as a stable file ID, owner/namespace, version, path and ordered immutable block references. Start an upload session, upload verified blocks, then conditionally commit its manifest (the ordered reference list) against a base version. Fetch changes with a retained namespace cursor. A block fingerprint identifies content; it does not grant permission to read or reuse another user’s block.

**Why:** Splitting file content (blocks, in a block store) from file facts (metadata, in a database) lets each scale on its own. Dropbox described this split in 2014: files cut into 4 MB blocks, each hashed with SHA-256, and the metadata server stores blocklists, not file contents.

**Example:** `commit {path: "/a.doc", blocks: [h1, h2, h3]}`. The server answers `need: [h2, h3]` if it lacks those blocks, as the 2014 post described.

**Failure:** Authorize every block read/reuse/commit within the namespace and verify uploaded bytes using established libraries. Garbage collection needs safe reference/version accounting plus protection for in-progress uploads and retained versions; a transient zero reference count alone is insufficient.

## Topic: The first design

**Definition:** Parts (diagram 1): a client app, a stateless API server (it remembers nothing between requests, so any machine can answer any request), a metadata database and a block store. A request flows: the client cuts the file into blocks and hashes them; asks the API which blocks are missing; uploads those straight to the block store; commits the blocklist.

**Why:** Metadata and byte storage have different access paths. Direct upload can use a narrowly scoped, expiring authorization mechanism from established libraries/services; the server still validates completed objects before committing the manifest.

**Example:** Prepare an upload session, upload missing permitted blocks, verify completion, then atomically publish a new file version and its change-log entry if the base version is still current. Retrying the same commit identity returns its prior outcome instead of creating another change entry.

**Failure:** First bottleneck: one metadata database serving the change lists of all users. Fix: partition by user id (one group of users per machine).

## Topic: Splitting files into blocks

**Definition:** Fixed-size chunking cuts at byte offsets. Content-defined chunking chooses boundaries from nearby content so many later chunks can realign after an insertion. The LBFS 2001 paper describes a rolling-fingerprint approach with minimum/maximum chunk sizes; the old script is a distinct simplified teaching model, not that implementation.

**Why:** An insertion can change many fixed chunks, while content-based boundaries can reduce transferred changed chunks on suitable data. It is not a guarantee that every insertion changes exactly one chunk. CPU work, block count, compression and allowed chunk sizes matter.

**Example:** The retained synthetic file trace inserts one byte into 4 MiB of generated bytes. Fixed 64 KiB chunks produce 65 changed chunks; the specific content-boundary model produces one changed chunk among 50. These are measured local model outcomes, not universal ratios. Deduplicate only within an authorized scope and preserve complete manifests.

**Failure:** A short fingerprint is not ownership. Do not reveal whether another tenant holds a block, nor bypass byte/access verification simply because a matching ID exists. Zero or repetitive content and forced maximum cuts can behave differently from random input.

## Topic: Metadata and syncing devices

**Definition:** Keep a durable ordered change log per namespace, stable file IDs and a base-version check for commits. Devices apply changes and persist their cursor only after successful local application. Old cursors outside retained history require a full reconciliation path.

**Why:** A push is a hint to sync, not the only history. The Dropbox 2014 post describes namespace journals, cursors and block access checks; this case’s conflict-copy policy is our chosen contract, not a claim about every current Dropbox rule.

**Example:** Both devices start from version five of a document. A reconnects and conditionally commits version six. B is offline, edits base five, then reconnects. Its stale-base commit is rejected; our chosen policy retains its edit as a conflict copy rather than overwriting six. A repeated successful commit identity returns the same result, not another version. Folder moves also need cycle checks against current metadata; a stale offline path is not enough to authorize the move.

**Failure:** Record deletions as retained changes. A file version and its change entry must commit together; otherwise a device can miss a saved edit. Reordered/retried commits and garbage collection must not remove blocks still reachable by supported versions.

## Topic: Failures and scaling

**Definition:** Failures: an upload breaks halfway, a block server is lost, the metadata database fails over.

**Why:** The integrity and reference checks apply before acknowledging a new version. Object-store durability does not make a partially published manifest safe.

**Example:** A 100 MB upload (25 blocks) breaks after 10 blocks. The client reconnects, asks which of the 25 hashes the server holds, and uploads 15. The user sees the progress bar continue. Other devices see the file only after the final commit.

Worked case — a commit must not publish missing blocks or erase an offline edit. Assumptions: file F is at version five and an upload session owns blocks b1,b2,b3. After b1 is uploaded the connection stops; resume uploads only the missing verified blocks. A commit naming unavailable b3 is refused without changing F or its change-log cursor. After all blocks are verified, A conditionally commits against version five and publishes version six plus one change entry. B’s offline edit also names base five; it cannot overwrite six and becomes a retained conflict copy under this policy. A retry of A’s commit identity adds no second version/change event. Garbage collection protects both the pending session and retained versions; a zero committed reference during upload is insufficient to delete b2. For 2–4 YOE: add cursor-history expiry and a cross-tenant block reference; require reconciliation and an access denial respectively.

Practice ladder — Explain metadata versus bytes. Trace interrupted upload, conditional commit and conflict copy. Then decide when unused blocks are actually safe to collect.

**Failure:** Monitor failed commits, oldest unsynced age, incomplete uploads, referenced-object availability and retention/GC. Scale from measured metadata and object workloads; a user’s huge namespace can be hot even when total storage is spread out.

## Questions

### When is a file version visible?

After its permitted referenced blocks are verified and a conditional manifest plus change entry commit together. An upload session alone is not publication.

### What if two devices commit from the same base version?

One wins the conditional update. Under this contract, preserve the stale-base edit as a conflict copy rather than silently replacing the winner.

### When may unreferenced blocks be deleted?

Only after accounting for retained versions, committed references, in-progress uploads and the documented garbage-collection grace/recheck boundary.

## Mistakes

- Publishing a manifest before its permitted blocks and change entry are durable.
- Assuming fixed or content-defined chunks behave identically for every insertion or dataset.
- Letting a stale-base commit erase an acknowledged newer edit, or collecting pending-upload blocks as garbage.

## Quiz

### Assume a 1,024 MiB file, fixed 4 MiB full blocks, one in-place byte change and no compression. What share is re-uploaded?

- [ ] 4.00%
- [x] 0.39%
- [ ] 25%
- [ ] 100%

Explanation: One block of 4 MB out of 1024 MB is 0.39%.

### What does a rolling hash let us do?

- [ ] Encrypt blocks
- [x] Find cut points cheaply at every position in a file
- [ ] Delete duplicate files
- [ ] Order the change list

Explanation: It is updated with a little work per byte as the window moves, so every position can be checked.

### Why keep metadata separate from the block store?

- [ ] Blocks cannot be hashed
- [ ] Databases cannot hold numbers
- [x] Each part scales on its own and has different needs
- [ ] It avoids erasure coding

Explanation: Small queryable records and big durable data suit different stores.

### What is a cursor?

- [ ] A file lock
- [x] The last change number a device has seen
- [ ] A block hash
- [ ] A conflict copy

Explanation: The device asks for changes after it.

### Two offline devices edit one file. What does our design do?

- [ ] Drops the second edit
- [x] Keeps both, saving the later one as a conflict copy
- [ ] Locks the file forever
- [ ] Deletes the older version

Explanation: The second commit names an old version, so it cannot replace the newer one.

## Diagram

```json
{"kind":"graph","caption":"Main architecture (our own design). The client sends commit and change requests (1) to a stateless API server, which reads and writes file records in the metadata database (2). The client uploads blocks straight to the block store (3), as Dropbox described in 2014; the API server checks with the block store which blocks exist (4, dashed).","groups":[{"id":"dc","label":"Data centre"}],"nodes":[{"id":"c","label":"Client app","x":10,"y":50,"shape":"client"},{"id":"api","label":"API server","x":50,"y":20,"group":"dc"},{"id":"m","label":"Metadata DB","x":88,"y":20,"shape":"database","group":"dc"},{"id":"b","label":"Block store","x":50,"y":82,"shape":"database","group":"dc"}],"edges":[{"from":"c","to":"api","step":1},{"from":"api","to":"m","step":2},{"from":"c","to":"b","step":3},{"from":"api","to":"b","step":4,"dashed":true}]}
```

## Diagram

```json
{"kind":"sequence","caption":"Write path: the client commits the list of block hashes, the server names the missing blocks, the client uploads only those straight to the block store, then commits again and the server records a new version. The final commit verifies permitted complete blocks and conditionally publishes the manifest/version plus change entry together; duplicate commits reuse their recorded result.","actors":[{"id":"c","label":"Client"},{"id":"a","label":"API server"},{"id":"s","label":"Block store"}],"messages":[{"from":"c","to":"a","label":"Commit blocklist"},{"from":"a","to":"c","label":"Need blocks h2, h3","dashed":true},{"from":"c","to":"s","label":"Upload h2, h3"},{"from":"c","to":"a","label":"Commit again"},{"from":"a","to":"c","label":"New version saved","dashed":true}]}
```

## Diagram

```json
{"kind":"sequence","caption":"Read path: a device sends its cursor, receives the changed files, and downloads only the blocks it does not already have straight from the block store.","actors":[{"id":"d","label":"Device"},{"id":"a","label":"API server"},{"id":"s","label":"Block store"}],"messages":[{"from":"d","to":"a","label":"Changes since cursor 40?"},{"from":"a","to":"d","label":"Changes 41 to 45","dashed":true},{"from":"d","to":"s","label":"Get missing blocks"},{"from":"s","to":"d","label":"Blocks","dashed":true}]}
```

## Diagram

```json
{"kind":"flow","caption":"Conflict case: both devices start from version 5, the first commit becomes version 6, the second commit names version 5, so the server keeps it as a conflict copy.","steps":[{"label":"A and B at version 5"},{"label":"A commits: version 6"},{"label":"B commits on version 5"},{"label":"Server sees mismatch"},{"label":"B saved as conflict copy"}]}
```
