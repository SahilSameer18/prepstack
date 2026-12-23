---
id: hld-storage-indexes
title: Storage, Search and Special Indexes
lastChecked: 2026-11-13
next: hld-case-url-shortener
roadmapSteps: backend:database-design, devops-cloud:cloud-aws-basics, dsa:heaps-tries
---

<!-- Published 13 Nov 2026 WITHOUT an outside reader (none has agreed yet; see docs/content/SOURCES.md). lastChecked is the date the author checked this section against its sources, and AI reviewers read it (two for accuracy, one for plain words); no second person did. Written from docs/content/source-notes/hld-drafts.md and hld-phase1.md. Historical numbers: docs/content/checks/hld-check.py. Phase 3.5 technical revision: docs/content/source-notes/hld-phase35.md; current examples: docs/content/checks/hld-foundations-check.py. Independent human review and publication remain pending. Claims: docs/content/SOURCES.md. -->

## Overview

Storage choices affect how applications read, update and recover data. This section compares objects, files and blocks, then connects a large-file design to replication, erasure coding and log-structured storage. It also introduces Bloom filters, text indexes and location indexes as ways to narrow a search. For 0–4 YOE, focus on the access path, what a positive or negative result means and the work still needed afterward. Historical papers illustrate decisions; their sizes and defaults are not mandatory settings for a new service.

## Topic: Object, block and file storage

**Definition:** Object storage accesses objects by keys and metadata; file storage presents files/directories; block storage exposes addressable blocks used by a filesystem or database. Network access, sharing and consistency depend on the product.

**Why:** Photos and backups fit object-style access. A database needs supported persistence and filesystem/block semantics; a shared directory has different coordination needs.

**Example:** Keep a photo’s object key and owner in a metadata database, and its bytes in object storage. An upload workflow must handle a stored object with missing metadata or an unfinished upload.

Follow-up — How handle an orphan upload? Track upload state and clean unreferenced objects under a safe age/ownership policy; do not delete an in-progress user upload blindly.

Worked case — a search structure narrows candidates but does not decide the business result. For text, assume the three documents above and AND semantics: only document 2 contains both hot and coffee. That does not establish a phrase query’s result without positions. For a local Cartesian teaching grid, a query at (9.9,5) and a point at (10.1,5) are 0.2 units apart but fall in different width-10 cells. A radius of 0.3 must inspect the neighbouring cell and apply the distance test; same-cell-only lookup misses the point. Check a farther candidate and reject it even when its cell was included. This grid is a finite analogy, not a Redis GEO or spherical geohash implementation. For the LSM case, merge old k=v1 with a newer tombstone: k remains absent until a safe cleanup boundary. Follow-up: explain why an index hit or Bloom positive still needs authoritative data and permission checks.

**Failure:** Block storage is not universally local-only, and object storage is not a normal shared writable file. Check the chosen service contract instead of assuming semantics from the category.

## Topic: How a big file system stores a file (GFS)

**Definition:** The 2003 GFS paper separates metadata coordination from file bytes. A client asks the metadata server for chunk locations, then transfers data directly with chunkservers. Large chunks reduce metadata and lookup frequency for its stated workload.

**Why:** Keeping file data off the metadata request path reduces that coordinator’s data-transfer load. Metadata availability and hot chunks remain separate concerns.

**Example:** Using explicit binary assumptions: 1 PiB / 64 MiB = 16,777,216 chunks. At at most 64 bytes of per-chunk metadata, that part uses at most 1 GiB. The paper labels the chunk size “64 MB”; this calculation states its binary interpretation and excludes other metadata.

Follow-up — Why not route every read through the coordinator? It would add data traffic to that component; direct chunk access keeps the metadata and byte paths separate.

**Failure:** This historical design is not a universal current filesystem recipe. Small hot files and metadata/coordinator recovery need their own handling.

## Topic: Replication against erasure coding

**Definition:** Replication stores full copies. Erasure coding stores data pieces plus parity that permits reconstruction under the chosen code’s loss assumptions. Space savings trade against coding/reconstruction work and placement constraints.

**Why:** Repairs consume CPU, disk and network. Failure domains matter: pieces on the same rack can disappear together.

**Example:** In an ideal 6-data + 3-parity code with any six valid pieces sufficient, nine pieces store six pieces of user data: 9/6 = 1.5×, or 50% extra. Three full copies use 3×, or 200% extra. At most three missing pieces are recoverable under the stated code model.

Follow-up — Can the system survive losing a rack? Count which pieces that rack contains and verify the actual coding/placement policy, not just the parity count.

**Failure:** Equal space overhead does not imply equal reliability or latency. Detect corruption and place pieces across the intended independent failure domains.

## Topic: LSM tree: memtable and SSTable

**Definition:** An LSM-style store buffers updates in memory, records recovery information in a write-ahead/commit log according to its durability policy, flushes sorted immutable files and compacts them over time. Bigtable uses memtables and SSTables.

**Why:** Batching sorted writes can help write-heavy workloads, while reads may inspect several generations. Compaction trades background work for fewer/cleaner files.

**Example:** Assume an old file has k=v1 and a newer file has a deletion marker for k. A read must honour the newer deletion, not return v1. Compaction must retain the marker until older values cannot reappear under the store’s recovery/replica rules.

Follow-up — Why can deleting a tombstone too early resurrect data? An older file, replica or restore may still supply a value that the deleted marker was meant to suppress.

**Failure:** An append acknowledgement is not automatically a disk flush. Logs, checksums and recovery settings matter. Compaction causes write amplification and can compete with foreground requests.

## Topic: Bloom filters

**Definition:** A Bloom filter is an approximate membership structure: set several indexed bits per inserted key. For a correctly maintained intact insert-only filter covering the queried data, a negative means the key is absent; a positive means it may be present.

**Why:** A negative can avoid an unnecessary file lookup. A positive still requires checking the real data.

**Example:** Insert coffee by setting all its selected bits. If one required bit for tea is zero, tea was not inserted into that filter. If all are one, another key may have set them; fetch the actual record before claiming tea exists.

Follow-up — What happens as it fills? False positives increase; choose memory and rebuild policy for the expected population, then measure actual lookup savings.

**Failure:** The guarantee assumes correct construction and matching data/filter versions. Naively clearing bits on deletion can hide another inserted key; corruption or stale filters invalidate the promise.

## Topic: Inverted index for text search

**Definition:** An inverted index maps analysed terms to matching documents, often with positions and other metadata. Query analysis and Boolean/phrase rules decide how matches are combined.

**Why:** It avoids scanning every document for common text searches. Index refresh/update rules determine when changes become searchable.

**Example:** Assume simple lowercase space-separated terms: document 1 “cold coffee”, 2 “hot coffee shop”, 3 “hot tea”. For an AND query, hot → {2,3} and coffee → {1,2}; their intersection is {2}. Phrase matching additionally needs order/position information.

Follow-up — What if an item is deleted from the source? Deliver and verify the index deletion, and recheck authorization/current existence where the product requires it.

**Failure:** Not every multi-word query means AND or a phrase. A search index is not automatically transactionally fresh with its source database; Elasticsearch distinguishes refresh from durable commit.

## Topic: Geospatial indexes: geohash

**Definition:** A geohash maps a coordinate to a grid-cell code with a shared-prefix hierarchy. Nearby coordinates can still fall across a cell boundary. A spatial query uses candidate cells and then checks the required distance/geometry.

**Why:** A grid narrows the candidate set. Cell precision trades candidate count against the number of cells needed for a region.

**Example:** A point just west of a cell boundary can be closer to a point just east of it than to another point in its own cell. Search every cell intersecting the required area, then apply the exact chosen distance filter. At large radii, a fixed nine-cell shortcut need not be enough.

Follow-up — How validate a location query? Compare returned IDs with an independent exact-filter oracle on boundary cases, using the same stated coordinate and distance model.

Practice ladder — Choose object/file/block access, then explain a Bloom positive. Trace the boundary query and tombstone. For a 2–4 YOE follow-up, replay a deletion into a stale search projection.

**Failure:** Longitude distances change with latitude, and the date line/poles need care. A geohash prefix is not an exact circular radius test; distance formulas also have stated accuracy.

## Questions

### How handle an orphan upload?

Track upload state and clean unreferenced objects under a safe age/ownership policy; do not delete an in-progress user upload blindly.

### Why not route every read through the coordinator?

It would add data traffic to that component; direct chunk access keeps the metadata and byte paths separate.

### Can the system survive losing a rack?

Count which pieces that rack contains and verify the actual coding/placement policy, not just the parity count.

### Why can deleting a tombstone too early resurrect data?

An older file, replica or restore may still supply a value that the deleted marker was meant to suppress.

## Mistakes

- Naming a component without explaining the request path, data rule and trade-off it supports.
- Treating an example, product setting or simplified model as a universal correctness or performance guarantee.
- Ignoring retries, stale state or the recovery boundary when a dependency or release fails.

## Quiz

### An intact insert-only Bloom filter covers the queried data. What does a negative mean?

- [ ] The key may still be present
- [x] The key is definitely not present
- [ ] The key was deleted
- [ ] The filter is full

Explanation: Under the stated construction/version assumptions, an inserted key would have set all required bits. A positive still needs a real lookup.

### How much extra space does Reed-Solomon 6+3 need compared with the data itself (3 copies need 200 percent extra)?

- [ ] 25 percent
- [x] 50 percent
- [ ] 100 percent
- [ ] 200 percent

Explanation: 3 parity pieces for 6 data pieces is 3/6 = 50 percent.

### Assume 1 PiB of files, 64 MiB chunks and at most 64 bytes metadata per chunk. What is the per-chunk metadata upper bound?

- [ ] About 1 MiB
- [ ] About 16 MiB
- [x] About 1 GiB
- [ ] About 18 TiB

Explanation: 2^50 / 2^26 = 2^24 chunks; times 2^6 bytes gives 2^30 bytes = 1 GiB, excluding all other metadata.

### In the stated LSM-style recovery model, what records updates before relying on a volatile memtable?

- [ ] An SSTable
- [x] A commit log
- [ ] A Bloom filter
- [ ] A metadata directory

Explanation: The commit log supports recovery under the selected persistence/flush policy; appending in memory alone is not a power-loss guarantee.

### Assume simple term analysis and AND semantics. For documents 1 “cold coffee”, 2 “hot coffee shop”, 3 “hot tea”, which matches hot AND coffee?

- [ ] 1 and 3
- [x] 2
- [ ] 1, 2 and 3
- [ ] 3

Explanation: "hot" is in [2, 3], "coffee" in [1, 2]; only 2 is in both.

## Diagram

```json
{
  "kind": "graph",
  "caption": "GFS-style read path (our own drawing). The client asks the metadata server (coordinator) which chunk holds the byte range and where its copies are (1), the server answers (2), and the client reads the data directly from one chunkserver (3). The metadata server does not carry file data. The dashed lines between chunkservers show which servers keep copies of the chunk, not read traffic.",
  "nodes": [
    {
      "id": "c",
      "label": "Client",
      "x": 10,
      "y": 50,
      "shape": "client"
    },
    {
      "id": "m",
      "label": "Metadata server",
      "x": 50,
      "y": 14
    },
    {
      "id": "s1",
      "label": "Chunkserver 1",
      "x": 85,
      "y": 25
    },
    {
      "id": "s2",
      "label": "Chunkserver 2",
      "x": 85,
      "y": 55
    },
    {
      "id": "s3",
      "label": "Chunkserver 3",
      "x": 85,
      "y": 85
    }
  ],
  "edges": [
    {
      "from": "c",
      "to": "m",
      "step": 1,
      "label": "where is it?"
    },
    {
      "from": "m",
      "to": "c",
      "step": 2,
      "dashed": true
    },
    {
      "from": "c",
      "to": "s2",
      "step": 3,
      "label": "read bytes"
    },
    {
      "from": "s2",
      "to": "s1",
      "dashed": true
    },
    {
      "from": "s2",
      "to": "s3",
      "dashed": true
    }
  ]
}
```

## Diagram

```json
{
  "kind": "flow",
  "caption": "LSM write path as in Bigtable: the write arrives (1), is appended to the commit log (2) and put in the memtable in memory (3); when the memtable is full it is written out as an immutable SSTable (4), and background compactions merge SSTables (5).",
  "steps": [
    {
      "label": "Write arrives"
    },
    {
      "label": "Append to commit log"
    },
    {
      "label": "Insert in memtable"
    },
    {
      "label": "Full: write SSTable"
    },
    {
      "label": "Compaction merges SSTables"
    }
  ]
}
```
