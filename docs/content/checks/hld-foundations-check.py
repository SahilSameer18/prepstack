#!/usr/bin/env python3
"""Run original Phase 3.5 examples and bounded design models. No external services.

These assertions check the stated teaching contracts, not production Raft/Kafka,
distributed transactions, physical power loss or measured cloud performance.
Run from any directory with Python 3; output is saved alongside this file.
"""
from collections import Counter, deque
from contextlib import redirect_stdout
from fractions import Fraction
from io import StringIO
from itertools import combinations, permutations
from pathlib import Path
import math
import random
import re
import sqlite3
import subprocess
import sys
import tempfile

ROOT = Path(__file__).resolve().parents[3]
NOTES = ROOT / "server/src/modules/notes/content/hld"
counts = Counter()


def check(group, condition, context=""):
    if not condition:
        raise AssertionError(f"{group}: {context}")
    counts[group] += 1


def calculations():
    check("estimates", round(100_000 * 20 / 86400, 2) == 23.15)
    check("estimates", round(100_000 * 20 / 86400 * 4, 2) == 92.59)
    check("estimates", round(100_000 * 2 / 86400, 2) == 2.31)
    check("estimates", round(100_000 * 2 / 86400 * 4, 2) == 9.26)
    check("estimates", 100_000 * 2 * 1000 * 30 * 3 == 18 * 10**9)
    check("estimates", 100_000_000 * 2 * 1000 * 365 * 5 == 365 * 10**12)
    check("estimates", 100 * Fraction(2, 10) == 20)
    check("estimates", Fraction(999, 1000)**2 == Fraction(998001, 1000000))
    for percentage, minutes in [(99.9, 43.2), (99.95, 21.6), (99.99, 4.32)]:
        actual = 43200 * (1 - percentage / 100)
        check("estimates", math.isclose(actual, minutes, abs_tol=1e-8))
    check("estimates", 1_000_000 * Fraction(1, 1000) == 1000)
    check("estimates", 1000 - 700 == 300)
    check("estimates", 10_000_000 / 100 == 100_000)
    check("estimates", Fraction(9, 10) * 1 + Fraction(1, 10) * 21 == 3)
    check("estimates", 2000 * Fraction(50, 1000) == 100)
    check("estimates", 10 + 15 + 170 + 5 == 200)
    check("estimates", 10**9 * (200 + 16) == 216 * 10**9)
    check("estimates", math.ceil(19000 / 5000) + 2 == 6)
    check("estimates", math.ceil(240 / 80) + 2 == 5)
    check("estimates", (5 - 2) * 80 >= 240 and (4 - 2) * 80 < 240)
    check("estimates", 70 - min(70, 50) == 20)
    for service, minutes in [(125, 240), (150, 120), (200, 60)]:
        check("estimates", 360000 / (service - 100) / 60 == minutes)
    check("estimates", 30 - 7 - 4 == 19)
    check("estimates", 4**3 == 64)
    check("estimates", 1000 - 100 - 300 - 200 == 400)
    check("estimates", 400 < 450)
    check("estimates", 1000 / (0.95 * 0.1 + 0.05 * 100) == 1000 / 5.095)
    check("estimates", round(1000 / 5.095, 2) == 196.27)
    check("estimates", round((1 - 0.99**100) * 100, 1) == 63.4)
    check("estimates", 5 <= 10 and 18 <= 30 and not 20 <= 10)
    check("estimates", 2**50 // 2**26 == 16_777_216)
    check("estimates", 16_777_216 * 64 == 2**30)
    check("estimates", Fraction(9, 6) == Fraction(3, 2))
    print(f"Worked arithmetic: {counts['estimates']} checks, explicit decimal/binary and time/request units.")


def quorums_and_fencing():
    for n in range(1, 9):
        nodes = set(range(n))
        for r in range(1, n + 1):
            for w in range(1, n + 1):
                pairs = ((set(a), set(b)) for a in combinations(nodes, r)
                         for b in combinations(nodes, w))
                observed = all(a & b for a, b in pairs)
                check("quorum combinations", observed == (r + w > n), (n, r, w))
        majority = n // 2 + 1
        for down in range(n + 1):
            check("majority arithmetic", (n - down >= majority) ==
                  (down <= (n - 1) // 2), (n, down))
    check("quorum counterexample", not ({"A", "D"} & {"B", "C"}))
    for sequence in permutations([31, 32, 33, 34, 35]):
        highest = -1
        for token in sequence:
            previous = highest
            if token >= highest:
                highest = token
            check("fenced writer sequences", highest == max(previous, token))
        check("fenced writer sequences", highest == 35)
    highest, value = 33, "old"
    for token, update in [(34, "new"), (33, "stale")]:
        if token >= highest:
            highest, value = token, update
    check("fencing boundaries", value == "new")
    # A less-than guard permits same-token updates; it is not a deduplication key.
    if 34 >= highest:
        value = "same-token-change"
    check("fencing boundaries", value == "same-token-change")
    owner, epoch, accepted = "A", 7, []
    accepted.append(("A", 7, "before"))
    copied = list(accepted)
    owner, epoch = "B", 8  # Specified atomic acceptance/routing boundary.
    for writer, version, payload in [("A", 7, "late"), ("B", 8, "after")]:
        if (writer, version) == (owner, epoch):
            accepted.append((writer, version, payload))
    check("ownership handover", copied == [("A", 7, "before")])
    check("ownership handover", [p for _, _, p in accepted] == ["before", "after"])
    print("Quorums: all R/W sizes for 1–8 fixed replicas; not a linearizability proof.")


def cache_and_capacity():
    # Enumerate fill positions around a write/invalidate sequence, holding an old
    # source result. A guarded hit must check the same minimum-version barrier.
    for fill_at in range(4):
        cache, minimum = None, 1
        events = ["commit-v2", "barrier-v2", "delete"]
        events.insert(fill_at, "fill-v1")
        for event in events:
            if event == "fill-v1" and 1 >= minimum:
                cache = 1
            elif event == "barrier-v2":
                minimum = 2
            elif event == "delete":
                cache = None
        check("cache interleavings", cache is None or cache >= minimum, events)
        if 2 >= minimum:
            cache = 2
        check("cache interleavings", cache == 2)
    cache = None
    cache = 1  # Unguarded delayed fill after database commit + cache invalidation.
    check("cache counterexample", cache == 1 and cache != 2)
    lru = deque()
    for key in ["A", "B", "A", "C"]:
        if key in lru:
            lru.remove(key)
        elif len(lru) == 2:
            lru.popleft()
        lru.append(key)
    check("cache trace", list(lru) == ["A", "C"])
    rng = random.Random(3501)
    for _ in range(300):
        rate, capacity, unavailable = rng.randint(1, 5000), rng.randint(1, 500), rng.randint(0, 4)
        required = math.ceil(rate / capacity) + unavailable
        check("fresh capacity workloads", (required - unavailable) * capacity >= rate)
        check("fresh capacity workloads", (required - unavailable - 1) * capacity < rate)
        limit, offered = rng.randint(0, 100), rng.randint(0, 200)
        admitted = min(limit, offered)
        check("fresh capacity workloads", admitted <= limit and admitted + (offered - admitted) == offered)
    print("Capacity: 300 seeded changed workloads; bounded intake and failure headroom.")


def database_cases():
    db = sqlite3.connect(":memory:")
    db.execute("CREATE TABLE customers(id INTEGER PRIMARY KEY, name TEXT NOT NULL)")
    db.execute("INSERT INTO customers VALUES (1, 'Ada')")
    db.execute("ALTER TABLE customers ADD COLUMN display_name TEXT")
    check("migration actual SQL", db.execute("SELECT COALESCE(display_name,name) FROM customers").fetchone()[0] == "Ada")
    # A compatible writer updates both. A later/repeated backfill must preserve it.
    with db:
        db.execute("UPDATE customers SET name=?, display_name=? WHERE id=1", ("Grace", "Grace"))
    for _ in range(2):
        with db:
            db.execute("UPDATE customers SET display_name=name WHERE display_name IS NULL")
        check("migration actual SQL", db.execute("SELECT name,display_name FROM customers").fetchone() == ("Grace", "Grace"))
    db.close()


def outbox_cases():
    raw = (NOTES / "hld-messaging-streaming.md").read_text(encoding="utf8")
    code = re.findall(r"```python\n(.*?)\n```", raw, re.S)
    check("exact lesson code", len(code) == 1)
    output = StringIO()
    with redirect_stdout(output):
        exec(compile(code[0], "lesson-outbox.py", "exec"), {})
    check("exact lesson code", output.getvalue().strip() == "deliveries: 2; effects: 1")
    # Fresh processes exit without cleanup before/after COMMIT. Reopen a real
    # temporary database to observe process-crash rollback and committed history.
    with tempfile.TemporaryDirectory(prefix="prepstack-hld-") as directory:
        source = Path(directory) / "source.db"
        sink = Path(directory) / "sink.db"
        db = sqlite3.connect(source)
        db.executescript("CREATE TABLE orders(id TEXT PRIMARY KEY); CREATE TABLE outbox(id TEXT PRIMARY KEY, order_id TEXT);")
        db.close()
        child = """import os,sqlite3,sys
db=sqlite3.connect(sys.argv[1]); db.execute('BEGIN')
db.execute('INSERT INTO orders VALUES (?)', ('o1',))
db.execute('INSERT INTO outbox VALUES (?,?)', ('e1','o1'))
if sys.argv[2]=='commit': db.commit()
os._exit(0)
"""
        for mode, expected in [("rollback", 0), ("commit", 1)]:
            result = subprocess.run([sys.executable, "-c", child, str(source), mode], capture_output=True, text=True)
            check("outbox process crash", result.returncode == 0, result.stderr)
            db = sqlite3.connect(source)
            check("outbox process crash", db.execute("SELECT count(*) FROM orders").fetchone()[0] == expected)
            check("outbox process crash", db.execute("SELECT count(*) FROM outbox").fetchone()[0] == expected)
            db.close()
        db = sqlite3.connect(sink)
        db.executescript("CREATE TABLE seen(id TEXT PRIMARY KEY); CREATE TABLE effects(order_id TEXT PRIMARY KEY);")
        db.close()
        consumer = """import os,sqlite3,sys
db=sqlite3.connect(sys.argv[1]); db.execute('BEGIN')
inserted=db.execute('INSERT OR IGNORE INTO seen VALUES (?)',('e1',)).rowcount
if sys.argv[2]=='after-id': os._exit(0)
if inserted: db.execute('INSERT INTO effects VALUES (?)',('o1',))
if sys.argv[2]=='after-effect': os._exit(0)
db.commit(); os._exit(0)
"""
        for mode, expected in [("after-id", 0), ("after-effect", 0), ("commit", 1), ("commit", 1)]:
            result = subprocess.run([sys.executable, "-c", consumer, str(sink), mode], capture_output=True, text=True)
            check("consumer process crash", result.returncode == 0, result.stderr)
            db = sqlite3.connect(sink)
            for table in ["seen", "effects"]:
                check("consumer process crash", db.execute(f"SELECT count(*) FROM {table}").fetchone()[0] == expected)
            db.close()
    print("Outbox: exact lesson runs; actual SQLite process exits before/after commit preserve the stated boundary.")


def pagination_and_limits():
    rows = [("A", 10, 9), ("A", 10, 8), ("A", 10, 7), ("A", 9, 6), ("B", 10, 99)]
    db = sqlite3.connect(":memory:")
    db.execute("CREATE TABLE orders(tenant TEXT, created_at INTEGER, id INTEGER PRIMARY KEY)")
    db.executemany("INSERT INTO orders VALUES (?,?,?)", rows)
    cursor, found = None, []
    while True:
        query = "SELECT created_at,id FROM orders WHERE tenant=?"
        parameters = ["A"]
        if cursor:
            query += " AND (created_at,id) < (?,?)"
            parameters.extend(cursor)
        page = db.execute(query + " ORDER BY created_at DESC,id DESC LIMIT 2", parameters).fetchall()
        if not page:
            break
        found.extend(page)
        cursor = page[-1]
    check("keyset actual SQL", found == [(10, 9), (10, 8), (10, 7), (9, 6)])
    db.execute("INSERT INTO orders VALUES ('A',11,10)")
    page2 = db.execute("SELECT id FROM orders WHERE tenant='A' AND (created_at,id)<(10,8) ORDER BY created_at DESC,id DESC").fetchall()
    check("keyset actual SQL", page2 == [(7,), (6,)])
    check("keyset actual SQL", db.execute("SELECT id FROM orders WHERE tenant='A' AND created_at<10").fetchall() == [(6,)])
    db.close()
    arrivals = [9 + i / 5 for i in range(5)] + [10 + i / 5 for i in range(5)]
    windows = Counter()
    history = deque()
    fixed = sliding = 0
    for time in arrivals:
        window = int(time // 10)
        if windows[window] < 5:
            windows[window] += 1
            fixed += 1
        while history and history[0] <= time - 10:
            history.popleft()
        if len(history) < 5:
            history.append(time)
            sliding += 1
    check("limiter boundary", (fixed, sliding) == (10, 5))
    rng = random.Random(3502)
    for _ in range(200):
        limit, width = rng.randint(1, 10), rng.randint(1, 20)
        times = sorted(rng.randint(0, 500) / 10 for _ in range(100))
        queue, accepted = deque(), []
        for time in times:
            while queue and queue[0] <= time - width:
                queue.popleft()
            admitted = len(queue) < limit
            oracle = len([t for t in accepted if time - width < t <= time]) < limit
            check("fresh limiter arrivals", admitted == oracle)
            if admitted:
                queue.append(time)
                accepted.append(time)
        check("fresh limiter workloads", len(accepted) <= len(times))
    # Independent full quotas versus a bounded split of one interval's budget.
    check("limiter scope", 100 + 100 == 200 and 50 + 50 == 100)
    print("Pagination: real SQL ties/tenant scope/insertion; limiter: 200 seeded arrival workloads.")


def storage_cases():
    documents = {1: "cold coffee", 2: "hot coffee shop", 3: "hot tea"}
    postings = {}
    for document, text in documents.items():
        for term in text.split():
            postings.setdefault(term, set()).add(document)
    check("storage candidates", postings["hot"] & postings["coffee"] == {2})
    query = (9.9, 5)
    neighbour = (10.1, 5)
    cell = lambda point: (math.floor(point[0] / 10), math.floor(point[1] / 10))
    check("spatial boundary", cell(query) != cell(neighbour))
    check("spatial boundary", math.dist(query, neighbour) < 0.3)
    rng = random.Random(3503)
    for _ in range(200):
        query = (rng.uniform(-30, 30), rng.uniform(-30, 30))
        radius = rng.uniform(0.1, 25)
        points = {i: (rng.uniform(-60, 60), rng.uniform(-60, 60)) for i in range(100)}
        minx, miny = cell((query[0] - radius, query[1] - radius))
        maxx, maxy = cell((query[0] + radius, query[1] + radius))
        candidates = {i: p for i, p in points.items() if minx <= cell(p)[0] <= maxx and miny <= cell(p)[1] <= maxy}
        actual = {i for i, p in candidates.items() if math.dist(query, p) <= radius}
        oracle = {i for i, p in points.items() if math.dist(query, p) <= radius}
        check("fresh spatial workloads", actual == oracle)
    generations = [(1, "v1"), (2, None)]
    newest = max(generations, key=lambda item: item[0])[1]
    check("tombstone boundary", newest is None)
    # Retaining only the old generation after dropping the tombstone resurrects it.
    check("tombstone boundary", generations[0][1] == "v1")
    print("Storage: AND-postings, tombstone counterexample and 200 planar-grid workloads; not a geohash engine.")


if __name__ == "__main__":
    calculations()
    quorums_and_fencing()
    cache_and_capacity()
    database_cases()
    outbox_cases()
    pagination_and_limits()
    storage_cases()
    for group, count in counts.items():
        print(f"  {group}: {count}")
    print(f"PASS: {sum(counts.values())} assertions; exact lesson + SQLite crash/reopen + 700 fresh seeded workloads.")
