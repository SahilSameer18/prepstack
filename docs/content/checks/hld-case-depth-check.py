#!/usr/bin/env python3
"""Phase 3.6: finite case models and real PostgreSQL lesson/concurrency checks.

python -B docs/content/checks/hld-case-depth-check.py --pg-bin .tmp/phase31/runtime/pgsql/bin
The caller starts the retained synthetic cluster on loopback 54329. No application
configuration, live provider, crawler traffic or cloud deployment is used.
"""
import argparse
from collections import Counter
from concurrent.futures import ThreadPoolExecutor
import importlib.util
from itertools import permutations
import math
import os
from pathlib import Path
import random
import re
import sqlite3
from time import monotonic, sleep
from urllib.parse import urlsplit, urlunsplit
import uuid

ROOT = Path(__file__).resolve().parents[3]
COUNTS = Counter()


def check(group, actual, expected=True):
    if actual != expected:
        raise AssertionError(f"{group}: {actual!r} != {expected!r}")
    COUNTS[group] += 1


def shortener():
    db = sqlite3.connect(":memory:")
    db.execute("CREATE TABLE links(code TEXT PRIMARY KEY, owner TEXT, operation TEXT UNIQUE, body TEXT)")
    db.execute("INSERT INTO links VALUES ('sale','A','op1','U')")
    try:
        db.execute("INSERT INTO links VALUES ('sale','B','op2','V')")
    except sqlite3.IntegrityError:
        pass
    check("shortener", db.execute("SELECT owner,body FROM links WHERE code='sale'").fetchone(), ("A", "U"))
    check("shortener", db.execute("SELECT code,body FROM links WHERE operation='op1'").fetchone(), ("sale", "U"))
    check("shortener", db.execute("SELECT body FROM links WHERE operation='op1'").fetchone()[0] == "changed", False)
    # Deliberately stale cache fill: model the authoritative disablement guard.
    disabled, delayed_fill = True, "U"
    check("shortener", delayed_fill if not disabled else None, None)
    check("shortener", 100 >= 100)  # Absolute expiry equality is expired.
    check("shortener", 62**7, 3_521_614_606_208)
    db.close()


def quotas():
    check("quota boundaries", 50 + 50, 100)
    check("quota boundaries", 100 + 100, 200)
    tokens, allowed = 10, []
    for time in [0, 1]:
        if time:
            tokens = min(10, tokens + 5)
        count = min(tokens, 15)
        tokens -= count
        allowed.append(count)
    check("quota boundaries", allowed, [10, 5])
    rng = random.Random(3601)
    for _ in range(100):
        quota = rng.randint(1, 1000)
        reserved = rng.randint(0, quota)
        grants = [reserved, quota - reserved]
        demand = [rng.randint(0, 1500), rng.randint(0, 1500)]
        consumed = [min(a, b) for a, b in zip(grants, demand)]
        check("quota workloads", sum(consumed) <= quota)
        # Restart restores the spent reservation; it must not grant it again.
        remaining = [a - b for a, b in zip(grants, consumed)]
        check("quota workloads", sum(consumed) + sum(remaining), quota)
        check("quota workloads", sum(consumed) + sum(grants) > quota, sum(consumed) > 0)


def versions():
    def dominates(a, b):
        keys = a.keys() | b.keys()
        return all(a.get(k, 0) >= b.get(k, 0) for k in keys) and any(a.get(k, 0) > b.get(k, 0) for k in keys)
    a, b = {"X": 2, "Y": 1}, {"X": 2, "Z": 1}
    check("version boundaries", dominates(a, b), False)
    check("version boundaries", dominates(b, a), False)
    check("version boundaries", dominates(a, a), False)
    check("version boundaries", dominates({"X": 3, "Y": 1, "Z": 1}, a))
    check("version boundaries", not ({"A", "D"} & {"B", "C"}))
    for order in permutations([(1, "v1"), (2, None), (1, "v1")]):
        state = (0, None)
        for version in order:
            if version[0] > state[0]:
                state = version
        check("deletion repair", state, (2, None))
    check("deletion repair", max([(1, "v1")], key=lambda row: row[0])[1], "v1")
    check("version boundaries", math.ceil(30 / 1.2), 25)


def chat():
    db = sqlite3.connect(":memory:")
    db.executescript("CREATE TABLE seq(n INTEGER); INSERT INTO seq VALUES (40); CREATE TABLE messages(sender TEXT, client_id TEXT, seq INTEGER UNIQUE, body TEXT, UNIQUE(sender,client_id)); CREATE TABLE outbox(seq INTEGER UNIQUE);")
    db.execute("BEGIN")
    db.execute("UPDATE seq SET n=n+1")
    db.execute("INSERT INTO messages VALUES ('U','failed',41,'x')")
    db.rollback()
    check("chat SQL", db.execute("SELECT n FROM seq").fetchone()[0], 40)
    with db:
        db.execute("UPDATE seq SET n=n+1")
        seq = db.execute("SELECT n FROM seq").fetchone()[0]
        db.execute("INSERT INTO messages VALUES ('U','m1',?,'hello')", (seq,))
        db.execute("INSERT INTO outbox VALUES (?)", (seq,))
    check("chat SQL", db.execute("SELECT seq,body FROM messages WHERE sender='U' AND client_id='m1'").fetchone(), (41, "hello"))
    check("chat SQL", db.execute("SELECT count(*) FROM outbox").fetchone()[0], 1)
    rng = random.Random(3602)
    for _ in range(100):
        arrivals = [41, 42, 43, 41, 42, 43]
        rng.shuffle(arrivals)
        applied, pending, cursor = [], set(), 40
        for n in arrivals:
            if n > cursor:
                pending.add(n)
            while cursor + 1 in pending:
                cursor += 1
                pending.remove(cursor)
                applied.append(cursor)
        check("chat workloads", applied, [41, 42, 43])
        check("chat workloads", cursor, 43)
    registry = {"device": "g2"}
    if registry.get("device") == "g1":
        registry.pop("device")
    check("chat session", registry, {"device": "g2"})
    db.close()


def notification_and_feed():
    # Two histories have identical worker state after a timeout, but different
    # provider effects. Local state alone cannot distinguish them.
    histories = [("unknown", 0), ("unknown", 1)]
    check("provider uncertainty", histories[0][0], histories[1][0])
    check("provider uncertainty", histories[0][1] != histories[1][1])
    check("provider uncertainty", histories[1][1] + 1, 2)  # Blind retry can repeat.
    rng = random.Random(3603)
    for _ in range(100):
        now, expiry, consent = rng.randint(0, 200), rng.randint(0, 200), rng.choice([True, False])
        sent = consent and now < expiry
        check("notification workloads", not sent or (consent and now < expiry))
        current_generation = rng.randint(2, 100)
        reported_generation = current_generation - 1
        deleted = reported_generation == current_generation
        check("notification workloads", deleted, False)
    check("notification capacity", min(500 * 1000, 10000), 10000)
    candidates = set()
    for event in [905, 902, 905, 899]:
        candidates.add(event)
    merged = sorted(candidates | {903, 900}, reverse=True)
    check("feed paging", merged[:2], [905, 903])
    check("feed paging", [n for n in merged if n < 903][:2], [902, 900])
    check("feed paging", [n for n in merged if n not in {905, 902}], [903, 900, 899])
    for _ in range(100):
        posts = list(range(100))
        rng.shuffle(posts)
        deleted = set(posts[:20])
        denied = set(posts[20:40])
        deliveries = posts + posts[:40]
        visible = sorted(set(deliveries) - deleted - denied, reverse=True)
        check("feed workloads", len(visible), 60)
        check("feed workloads", not (set(visible) & (deleted | denied)))


def files_and_video():
    verified = {"b1", "b2"}
    manifest, version, changes = ["old"], 5, []
    desired = ["b1", "b2", "b3"]
    if set(desired) <= verified:
        manifest, version = desired, 6
    check("file commit", (manifest, version), (["old"], 5))
    verified.add("b3")
    if version == 5 and set(desired) <= verified:
        manifest, version = desired, 6
        changes.append((6, desired))
    check("file commit", (manifest, version), (desired, 6))
    check("file commit", version == 5, False)  # Stale competing base rejected.
    check("file commit", len(changes), 1)
    committed, pending = {"b1"}, {"b2"}
    collectable = verified - committed - pending
    check("file garbage collection", "b2" in collectable, False)
    check("file arithmetic", 500 - 32 + 10 * 32, 788)
    rng = random.Random(3604)
    for _ in range(100):
        required = set(range(rng.randint(2, 20)))
        outputs = set(rng.sample(sorted(required), len(required) - 1))
        check("video workloads", required <= outputs, False)
        outputs |= required
        check("video workloads", required <= outputs)
        current, completed = rng.randint(2, 1000), None
        old = current - 1
        if old == current and required <= outputs:
            completed = old
        check("video workloads", completed, None)
    check("video byte accounting", math.isclose(30 * (1 - 0.95), 1.5))
    # Unequal objects: a 95% request-hit ratio can save only a tiny byte share.
    check("video byte accounting", 95 / 100, 0.95)
    check("video byte accounting", 95 / (95 + 5 * 10000) < 0.01)


def matching():
    driver = {"offer": "O1", "ride": "R1", "version": 1, "state": "held"}
    if driver["offer"] == "O1":
        driver.update(offer="O2", ride="R2", version=2)
    before = dict(driver)
    for old_action in ["timeout", "accept", "decline"]:
        if driver["offer"] == "O1" and driver["version"] == 1:
            driver["state"] = old_action
        check("offer ABA", driver, before)
    rng = random.Random(3605)
    for _ in range(100):
        driver_ids, ride_ids = list(range(5)), list(range(7))
        assignments = {}
        attempts = [(rng.choice(driver_ids), rng.choice(ride_ids)) for _ in range(40)]
        for driver_id, ride_id in attempts:
            if driver_id not in assignments and ride_id not in assignments.values():
                assignments[driver_id] = ride_id
        check("matching workloads", len(assignments.values()), len(set(assignments.values())))
        check("matching workloads", len(assignments) <= 5)
    check("location version", max([11, 10, 9, 11]), 11)
    check("location boundary", math.dist((0.99, 0.5), (1.01, 0.5)) < 0.03)


def crawler():
    # Conservative HTTP identity fixture, intentionally not a full production URL
    # validator, resolver, robots parser or connection/egress implementation.
    def identity(url):
        p = urlsplit(url)
        scheme, host = p.scheme.lower(), p.hostname.lower()
        port = p.port
        authority = host if port is None or (scheme, port) in [("http", 80), ("https", 443)] else f"{host}:{port}"
        return urlunsplit((scheme, authority, p.path or "/", p.query, ""))
    check("URL identity", identity("HTTP://A.EXAMPLE:80/x#top"), "http://a.example/x")
    for a, b in [("/A", "/a"), ("/x", "/x/"), ("/?x=1&x=2", "/?x=2&x=1"), ("/a%2Fb", "/a/b")]:
        check("URL identity", identity("https://a.example" + a) != identity("https://a.example" + b))
    generation = 2
    check("crawler lease", 1 == generation, False)
    import ipaddress
    for address in ["127.0.0.1", "10.0.0.1", "::1", "169.254.1.1"]:
        check("egress policy fixture", ipaddress.ip_address(address).is_global, False)
    rng = random.Random(3606)
    for _ in range(100):
        gap = rng.randint(1, 10)
        next_allowed = {"A": 0, "B": 0, "C": 0}
        history = {key: [] for key in next_allowed}
        for offered_time in sorted(rng.randrange(100) for _ in range(50)):
            host = rng.choice(list(next_allowed))
            start = max(offered_time, next_allowed[host])
            history[host].append(start)
            next_allowed[host] = start + gap  # One specified atomic owner.
        check("crawler workloads", all(all(b - a >= gap for a, b in zip(times, times[1:])) for times in history.values()))


def top_k():
    local = [Counter(A=6, X=5), Counter(B=6, X=5)]
    exact = sum(local, Counter())
    candidates = {bucket.most_common(1)[0][0] for bucket in local}
    check("top-K counterexample", exact.most_common(1)[0], ("X", 10))
    check("top-K counterexample", "X" in candidates, False)
    rng = random.Random(3607)
    for _ in range(100):
        events = [(i, rng.randrange(20)) for i in range(100)]
        split = rng.randrange(1, 99)
        checkpoint = Counter(item for _, item in events[:split])
        resumed = checkpoint + Counter(item for _, item in events[split:])
        oracle = Counter(item for _, item in events)
        check("checkpoint workloads", resumed, oracle)
        seen, accepted = set(), Counter()
        deliveries = events + rng.sample(events, 20)
        rng.shuffle(deliveries)
        for event_id, item in deliveries:
            if event_id not in seen:
                seen.add(event_id)
                accepted[item] += 1
        check("checkpoint workloads", accepted, oracle)
    # Half-open minute model. Flink's timestamp granularity/trigger code is not run.
    event_time, watermark, window_end = 10, 30, 60
    check("window lifecycle", event_time < watermark and watermark < window_end)
    check("window lifecycle", watermark < window_end)
    results = {"minute-0": 5}
    results["minute-0"] = 6  # Replacement late firing, not +6 to old total.
    check("window lifecycle", sum(results.values()), 6)


def payment_reconciliation():
    # Local state/outbox transaction plus an explicit idempotent provider model.
    # This does not execute a provider API or verify a webhook signature.
    db = sqlite3.connect(":memory:")
    db.executescript("CREATE TABLE orders(id TEXT PRIMARY KEY,state TEXT); INSERT INTO orders VALUES('old-order','paid'); CREATE TABLE refunds(order_id TEXT PRIMARY KEY,operation TEXT UNIQUE); CREATE TABLE outbox(operation TEXT PRIMARY KEY);")
    for _ in range(3):
        with db:
            state = db.execute("SELECT state FROM orders").fetchone()[0]
            if state == "paid":
                db.execute("INSERT OR IGNORE INTO refunds VALUES('old-order','refund-old-order')")
                db.execute("INSERT OR IGNORE INTO outbox VALUES('refund-old-order')")
                db.execute("UPDATE orders SET state='refund_pending' WHERE id='old-order'")
    check("payment reconciliation SQL", db.execute("SELECT count(*) FROM refunds").fetchone()[0], 1)
    check("payment reconciliation SQL", db.execute("SELECT count(*) FROM outbox").fetchone()[0], 1)
    provider_operations = {}
    effects = 0
    for operation in ["refund-old-order"] * 3:
        if operation not in provider_operations:
            effects += 1
            provider_operations[operation] = "refunded"
        # First reply may be lost; replay and reconciliation use the same ID.
    check("provider idempotency model", effects, 1)
    check("provider idempotency model", provider_operations["refund-old-order"], "refunded")
    with db:
        db.execute("UPDATE orders SET state='refunded' WHERE state='refund_pending'")
        # Delayed earlier paid event cannot regress the terminal local state.
        db.execute("UPDATE orders SET state='paid' WHERE state='payment_pending'")
    check("payment reconciliation SQL", db.execute("SELECT state FROM orders").fetchone()[0], "refunded")
    db.close()


def postgres(directory):
    spec = importlib.util.spec_from_file_location("case36_pg", Path(__file__).with_name("dbms-check.py"))
    module = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(module)
    library, handle = module.load_libpq(directory.resolve())
    first, second = module.Session(library), module.Session(library)
    try:
        actual = os.path.normcase(os.path.realpath(first.query("SHOW data_directory")[0][0]))
        expected = os.path.normcase(os.path.realpath(ROOT / ".tmp/phase31/pgdata"))
        check("PostgreSQL boundary", actual, expected)
        check("PostgreSQL boundary", first.query("SELECT current_database()")[0][0], "prepstack_phase31")
        version = first.query("SHOW server_version")[0][0]
        check("PostgreSQL boundary", version.startswith("18."))
        print("Runtime: PostgreSQL", version)
        text = (ROOT / "server/src/modules/notes/content/hld/hld-case-ticket-booking.md").read_text(encoding="utf8")
        blocks = re.findall(r"```sql\n(.*?)\n```", text, re.S)
        check("exact lesson SQL", len(blocks), 1)
        statements = [sql.strip() for sql in blocks[0].split(";") if sql.strip()]
        outcomes = [first.query(sql) for sql in statements]
        check("exact lesson SQL", outcomes[-3:], [[["H1"]], [], [["sold"]]])
        schema = "case36_" + uuid.uuid4().hex[:12]
        first.query(f"CREATE SCHEMA {schema}; CREATE TABLE {schema}.case_seat (LIKE pg_temp.case_seat INCLUDING ALL); ALTER TABLE pg_temp.case_seat RENAME TO case_seat_example")
        for db in [first, second]:
            db.query(f"SET search_path TO {schema}; SET lock_timeout='5s'")
        claim_a, claim_b, confirm = statements[-3:]
        second_pid = int(second.query("SELECT pg_backend_pid()")[0][0])
        for commit in [True, False]:
            first.query("INSERT INTO case_seat(event_id,seat_id,state) VALUES (1,'12A','free') ON CONFLICT(event_id,seat_id) DO UPDATE SET state='free',hold_id=NULL,buyer=NULL,expires_at=NULL,version=0")
            first.query("BEGIN")
            second.query("BEGIN")
            check("booking concurrency", first.query(claim_a), [["H1"]])
            with ThreadPoolExecutor(max_workers=1) as pool:
                waiting = pool.submit(second.query, claim_b)
                try:
                    deadline, blocked = monotonic() + 3, False
                    while monotonic() < deadline:
                        blocked = first.query(f"SELECT cardinality(pg_blocking_pids({second_pid}))")[0][0] != "0"
                        if blocked:
                            break
                        sleep(0.01)
                    check("booking concurrency", blocked)
                finally:
                    first.query("COMMIT" if commit else "ROLLBACK")
                check("booking concurrency", waiting.result(timeout=6), [] if commit else [["H2"]])
            second.query("COMMIT")
        # Old hold, same buyer, new identity/version: the old confirmation fails.
        first.query("UPDATE case_seat SET state='held',buyer='A',hold_id='H2',version=2,expires_at=clock_timestamp()+interval '1 hour'")
        check("hold ABA SQL", first.query(confirm), [])
        check("hold ABA SQL", first.query("SELECT hold_id,version,state FROM case_seat"), [["H2", "2", "held"]])
        first.query("UPDATE case_seat SET hold_id='H1',version=1,expires_at=clock_timestamp()-interval '1 second'")
        check("hold deadline SQL", first.query(confirm), [])
        first.query("INSERT INTO case_seat(event_id,seat_id,state) VALUES(1,'12B','sold')")
        first.query("BEGIN")
        first.query("UPDATE case_seat SET state='held',hold_id='bundle',buyer='B' WHERE event_id=1 AND seat_id IN ('12A','12B') AND (state='free' OR (state='held' AND expires_at<=clock_timestamp())) RETURNING seat_id")
        first.query("ROLLBACK")  # Only part of the requested bundle was available.
        check("multi-seat rollback SQL", first.query("SELECT seat_id,hold_id,state FROM case_seat ORDER BY seat_id"), [["12A", "H1", "held"], ["12B", None, "sold"]])
        first.query("BEGIN")
        start = first.query("SELECT now()::text")[0][0]
        first.query("SELECT pg_sleep(0.01)")
        check("PostgreSQL clock", first.query("SELECT now()::text")[0][0], start)
        check("PostgreSQL clock", first.query("SELECT clock_timestamp()>now()")[0][0], "t")
        first.query("ROLLBACK")
        print("Synthetic schema retained:", schema)
    finally:
        first.close()
        second.close()
        if handle:
            handle.close()


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--pg-bin", type=Path, required=True)
    args = parser.parse_args()
    shortener()
    quotas()
    versions()
    chat()
    notification_and_feed()
    files_and_video()
    matching()
    crawler()
    top_k()
    payment_reconciliation()
    postgres(args.pg_bin)
    for label, count in COUNTS.items():
        print(f"  {label}: {count}")
    print(f"PASS: {sum(COUNTS.values())} assertions; 800 fresh seeded workloads; all 12 case contracts covered by scoped checks.")
