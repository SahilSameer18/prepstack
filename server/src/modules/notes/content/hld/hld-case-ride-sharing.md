---
id: hld-case-ride-sharing
title: "Case Study: Ride Sharing"
lastChecked: 2026-11-13
next: hld-case-web-crawler
roadmapSteps: backend:deployment-cloud, dsa:graphs-traversal
---

<!-- Published 13 Nov 2026 WITHOUT an outside reader (none has agreed yet; see docs/content/SOURCES.md). lastChecked is the date the author checked this section against its sources, and AI reviewers read it (two for accuracy, one for plain words); no second person did. Written from docs/content/source-notes/hld-cases.md and hld-phase1.md. Numbers computed by docs/content/checks/hld-case-check.py. Phase 3.6 technical revision for 0–4 YOE: docs/content/source-notes/hld-phase36.md; independent review/publication pending. Claims: docs/content/SOURCES.md. -->

## Overview

Ride matching separates finding nearby candidates from assigning one driver to one ride. Positions are frequent and may be stale or reordered; assignments need a durable single-winner boundary. This case uses an explicitly planar grid example, then traces two riders, expiring offers and delayed callbacks. A fast spatial lookup alone cannot prove a driver is still available or the global nearest. For learners with 0–4 years of experience, explain the normal path first, then use the worked case to defend failure and recovery choices. The workloads are teaching assumptions, not company benchmarks.

## Topic: Requirements and scope

**Definition:** We build: drivers send their location; a rider requests a ride and is matched to a nearby driver who accepts. We leave out pricing, route planning, arrival-time estimates, payments and ratings.

**Why:** Clarify first: how many drivers online, how fresh must positions be, and what happens when nobody is nearby?

**Example:** Requirements: (1) the location of a driver is updated every few seconds; (2) a rider's request finds the nearest available drivers fast; (3) one driver gets one ride at a time; (4) a request is not lost if a driver does not answer.

**Failure:** If requirement 3 is skipped, two riders may be promised the same driver. The follow-up: "what if the driver's phone goes offline after the offer?"

## Topic: Numbers

**Definition:** An estimate is a rough calculation done before building. Every input is an assumption, not a real company's figure.

**Why:** Separate the high-rate position index from durable reservation decisions when useful. The request rate alone does not prove that every database is too slow or that memory is mandatory.

**Example:** Assumption: 1,000,000 drivers online, one update every 4 seconds, 100 bytes each.
- Updates: 1,000,000 / 4 = 250,000 a second; x 100 bytes = 25 MB a second.
- Latest positions only: 1,000,000 x 100 bytes = 100 MB.
- Keeping every update: 25 MB x 86,400 s = 2,160,000 MB = 2.16 TB a day.
- Assumption: 100,000 ride requests a minute in the busiest hour: 100,000 / 60 = 1,667 a second.

**Failure:** If drivers update every second, updates quadruple to 1,000,000 a second; the index may then need to be shared out over several machines, one area each (our estimate, not measured).

## Topic: API and data

**Definition:** Location updates carry authenticated driver, coordinate, observed/received time and monotonic update version under a defined session policy. A durable ride/offer records rider, driver, state, offer ID, expiry and version. Only the latest position may live in a rebuildable index; business assignments live at a transactional boundary.

**Why:** The latest position changes constantly and is only useful now, so it goes in memory. Rides and driver status must survive a crash, so they go in a database that supports a conditional update (change this only if it still looks like that).

**Example:** `driver {id: 7, status: "available"}` in the database; `7 -> (12.97, 77.59)` in the index.

**Failure:** Reject stale position versions, invalid coordinates and unauthorized driver updates. Filter stale/unavailable candidates before offering; an index hit is not proof a driver is still free.

## Topic: The first design

**Definition:** Parts (diagram 1): a location service with an in-memory grid index (positions only), a matching service, a rides database (rides and driver status) and a queue that carries location history to storage, which is optional and used for analysis.

**Why:** Position discovery and durable assignment have different correctness needs. An optional analytics stream is another boundary and must not be presented as guaranteed history unless it has a reliable handoff.

**Example:** Write path: 1 the driver app sends a position; 2 the location service moves the driver in the index; 3 the same update goes to the queue; 4 a consumer stores history. Read path (diagram 2): 1 the rider requests a ride; 2 matching asks the index for drivers near the pickup; 3 it offers the ride to one of them (see Matching).

**Failure:** Benchmark the position index, hot areas, database and downstream work. Rebuilding the index depends on reconnecting drivers and fresh updates, not a guarantee that every driver returns within four seconds.

## Topic: Finding nearby drivers

**Definition:** The decision: divide the city into square cells and keep, for each cell, the drivers inside it. To find drivers, look in the rider's cell and the eight cells around it, a 3 by 3 block. Cells can be named by a geohash (a string that names a cell; places with a long shared prefix are close, but close places can have different prefixes; see System Design: Storage and Indexes).

**Why:** For a planar grid of one-kilometre square cells, a point within one kilometre lies in the same or an adjacent cell, but a candidate farther away is not automatically the nearest. Longitude/latitude grids, geohash and H3 have different geometry; this square proof does not transfer unchanged.

**Example:** The block gives the true nearest driver only when that driver is within about 1 km. Simulation: a 20 km by 20 km city, 1 km cells, 1,000 rider requests, drivers spread evenly (assumption).
- Dense, 10,000 drivers: the grid checked 211.0 drivers a request against 10,000 for checking everyone, found a driver in 1,000 of 1,000 requests, and matched the true nearest in 1,000 of 1,000.
- Thin, 100 drivers: the block held any driver in only 910 of 1,000 requests, and matched the true nearest in 877 of those 910.

Real cities are uneven, so test your own data.

**Failure:** Define a finite search radius and include every cell intersecting it, then apply the chosen exact distance filter and availability/freshness rules. For an exact nearest search, stop only with a valid lower bound for every unsearched region. Otherwise label the result “nearby candidate”, not guaranteed nearest. Query neighbouring owners at area boundaries.

## Topic: Matching one driver to one rider

**Definition:** The decision: offer the ride to one driver at a time, nearest first, and make the claim atomic. A claim is one step that changes a driver from `available` to `reserved for ride r`, but only if the driver is still available at that moment. This is called compare-and-set. It is atomic: no other request can slip in between the check and the change. Whoever succeeds first gets the driver; the other request moves on.

**Why:** The durable acceptance boundary must protect both one active assignment per driver and one per ride. In a single-database baseline, update the driver, ride and current offer in one short transaction with consistent lock order. A conditional update is simpler here than introducing a separate distributed lock.

**Example:** R1 and R2 compete for driver 7; only one conditional transaction may reserve that driver. Offers carry a unique ID, version and an assumed 15-second deadline. Accept, decline, timeout and release all compare that same still-current identity/state; an expired old offer cannot release or accept a newer reservation.

**Failure:** A late accept or cleanup task must not affect a new offer. Treat timeout as an explicit business decision under one clock policy, and persist transitions before reporting them. Network silence alone does not prove the driver never accepted on their device.

## Topic: Failures and scaling

**Definition:** Failures: the index machine loses its memory, a matching server crashes mid-offer, a driver goes offline.

**Why:** The index holds only positions, so losing it is cheap to repair. Reservations are in the database and survive.

**Example:** After index loss, show bounded unavailability or fewer verified candidates until fresh authenticated updates rebuild it. Durable offers and assignments remain the source of truth. Recovery workers retry only identity-checked transitions.

Worked case — an old offer timeout cannot release a new ride. Assumptions: driver D is reserved by ride R1/offer O1/version one. O1 times out under a guarded transaction; a later offer O2/version two reserves D for R2. A delayed timeout or accept for O1 compares offer identity/state/version and changes nothing. O2 alone can accept its current unexpired reservation, updating ride and driver together. Check both uniqueness directions: D has at most one active ride, and R2 has at most one assigned driver. Position update version ten cannot replace version eleven, and candidates older than the freshness cutoff are excluded. A driver just across an area/cell boundary must still be searched within the declared radius. For 2–4 YOE: crash after reservation but before sending the offer; durable state/intent must allow recovery without inventing a second assignment.

Practice ladder — Separate approximate discovery from authoritative assignment. Trace two riders, a late old offer and reordered locations. Then cross an area boundary and justify the search stopping rule.

**Failure:** Partition by area only with a boundary-query and moving-driver ownership policy. Monitor stale candidate rate, matching latency, offer conflicts and overdue transitions.

## Questions

### How do you find nearby drivers fast?

Keep drivers in grid cells in memory. Look at the rider's cell and its eight neighbours; if nobody is found, widen the ring.

### Why does the 3 by 3 block give the right answer?

Only if the nearest driver is within 1 km; otherwise widen the ring. With 10,000 drivers it matched the full check 1,000 of 1,000 times. With 100 drivers in the same city it found any driver in 910 of 1,000 requests and the true nearest in 877 of them.

### How do you stop two riders getting one driver?

An atomic claim: change the driver from available to reserved only if still available. One request wins.

### What if the driver does not answer?

The offer times out and goes to the next driver.

## Mistakes

- Treating a cell lookup or stale position as an available driver.
- Protecting only the driver and allowing one ride to gain two assignments.
- Letting an old timeout/decline release a newer offer.

## Quiz

### How many updates a second: 1,000,000 drivers, one update every 4 seconds?

- [ ] 25,000
- [x] 250,000
- [ ] 1,000,000
- [ ] 4,000,000

Explanation: 1,000,000 divided by 4.

### In our dense simulation (10,000 drivers), how many drivers did the grid check per request?

- [ ] 10,000
- [ ] 1,000
- [x] About 211
- [ ] 9

Explanation: The 3 by 3 block of 1 km cells held about 211 drivers on average.

### Why include the eight neighbouring cells?

- [ ] To use more memory
- [x] A close driver may be just across a cell border
- [ ] To count drivers
- [ ] To avoid the queue

Explanation: Distance, not cell, decides who is near.

### What makes a claim atomic?

- [ ] A long timeout
- [ ] Two reads
- [x] Changing status only if it is still available, in one step
- [ ] A bigger grid

Explanation: Only one of overlapping requests can succeed.

### What happens when a driver is offline after an offer?

- [ ] The ride is lost
- [ ] The rider waits forever
- [x] The offer times out and goes to another driver
- [ ] The driver is removed

Explanation: A timeout treats silence as a decline.

## Diagram

```json
{"kind":"graph","caption":"Main architecture (our own design). The driver app sends positions (1) to the location service, which updates the in-memory grid index (2) and puts history on a queue (3). The rider's request reaches matching (4), which asks the index for nearby drivers (5) and claims the driver and saves the ride in the rides database (6).","groups":[{"id":"dc","label":"Data centre"}],"nodes":[{"id":"d","label":"Driver app","x":12,"y":18,"shape":"client"},{"id":"l","label":"Location service","x":45,"y":18,"group":"dc"},{"id":"i","label":"Grid index","x":82,"y":18,"shape":"cache","group":"dc"},{"id":"q","label":"History queue","x":45,"y":51,"shape":"queue","group":"dc"},{"id":"r","label":"Rider app","x":12,"y":84,"shape":"client"},{"id":"m","label":"Matching","x":45,"y":84,"group":"dc"},{"id":"db","label":"Rides DB","x":82,"y":84,"shape":"database","group":"dc"}],"edges":[{"from":"d","to":"l","step":1},{"from":"l","to":"i","step":2},{"from":"l","to":"q","step":3,"dashed":true},{"from":"r","to":"m","step":4},{"from":"m","to":"i","step":5},{"from":"m","to":"db","step":6}]}
```

## Diagram

```json
{"kind":"sequence","caption":"Matching, after the rider's request has reached matching. It asks the index for drivers near the pickup (1, 2), claims driver 7 in the rides database only if still available (3) and offers the ride to that one driver (4). If the driver declines (5), it releases 7 and claims the next, 9 (6). One offer at a time.","actors":[{"id":"m","label":"Matching"},{"id":"i","label":"Grid index"},{"id":"db","label":"Rides DB"},{"id":"d","label":"Driver"}],"messages":[{"from":"m","to":"i","label":"Drivers near pickup?"},{"from":"i","to":"m","label":"Drivers 7, 9, 12","dashed":true},{"from":"m","to":"db","label":"Claim 7 if available"},{"from":"m","to":"d","label":"Offer (15 s)"},{"from":"d","to":"m","label":"Decline","dashed":true},{"from":"m","to":"db","label":"Release 7, claim 9"}]}
```

## Diagram

```json
{"kind":"graph","caption":"The 3 by 3 search. The rider is in the middle cell. The lines go from the middle cell to the four side cells and the four corner cells: nine cells in all are read, so any driver within one cell width of the rider is included. Drivers outside the block are not read.","nodes":[{"id":"a","label":"NW","x":20,"y":15},{"id":"b","label":"N","x":50,"y":15},{"id":"c","label":"NE","x":80,"y":15},{"id":"d","label":"W","x":20,"y":50},{"id":"e","label":"Rider cell","x":50,"y":50,"shape":"client"},{"id":"f","label":"E","x":80,"y":50},{"id":"g","label":"SW","x":20,"y":85},{"id":"h","label":"S","x":50,"y":85},{"id":"i","label":"SE","x":80,"y":85}],"edges":[{"from":"e","to":"a"},{"from":"e","to":"b"},{"from":"e","to":"c"},{"from":"e","to":"d"},{"from":"e","to":"f"},{"from":"e","to":"g"},{"from":"e","to":"h"},{"from":"e","to":"i"}]}
```

## Diagram

```json
{"kind":"flow","caption":"Assumed index rebuild after loss. Only fresh returning location sessions repopulate it; four seconds is a reporting interval, not a universal recovery guarantee. Durable offer/ride transitions still require identity/version checks.","steps":[{"label":"Index machine restarts"},{"label":"Index is empty"},{"label":"Drivers send updates"},{"label":"Index refilled"}]}
```
