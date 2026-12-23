"""Reproduce the Networking cases on owned loopback HTTP fixtures and trace models.

Uses no external endpoint, application credentials, real payment or TLS changes.
The small fixture deliberately implements only the exact cases taught in the notes.
"""
import http.client
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer
import json
import platform
from threading import Lock, Thread

passed = 0


def check(label, actual, expected):
    global passed
    assert actual == expected, f"{label}: {actual!r} != {expected!r}"
    passed += 1
    print(f"PASS {label}: {actual!r}", flush=True)


class Handler(BaseHTTPRequestHandler):
    records = {}
    record_lock = Lock()

    def log_message(self, *args):
        pass

    def reply(self, status, body, **headers):
        self.send_response(status)
        self.send_header("Content-Length", str(len(body)))
        for name, value in headers.items():
            self.send_header(name.replace("_", "-"), value)
        self.end_headers()
        if body:
            self.wfile.write(body)

    def do_POST(self):
        if self.path not in ["/orders", "/orders/drop"]:
            self.reply(404, b"")
            return
        try:
            length = int(self.headers.get("Content-Length", "0"))
            if not 0 < length <= 1024:
                raise ValueError("bounded body required")
            self.connection.settimeout(2)
            raw = self.rfile.read(length)
            if len(raw) != length:
                raise ValueError("incomplete body")
            request = json.loads(raw)
            if not isinstance(request, dict) or set(request) != {"sku", "quantity"}:
                raise ValueError("unexpected fields")
            if not isinstance(request["sku"], str) or not request["sku"].strip():
                raise ValueError("invalid sku")
            if type(request["quantity"]) is not int or request["quantity"] <= 0:
                raise ValueError("invalid quantity")
            key = self.headers.get("Idempotency-Key", "")
            if not key or len(key) > 64:
                raise ValueError("operation key required")
        except (ValueError, TimeoutError):
            self.reply(422, b"invalid request")
            return
        canonical = json.dumps(request, sort_keys=True)
        with self.record_lock:
            previous = self.records.get(key)
            if previous and previous[0] != canonical:
                self.reply(409, b"key conflict")
                return
            if previous:
                result = previous[1]
            else:
                result = json.dumps({"order": len(self.records) + 1}).encode()
                self.records[key] = (canonical, result)
        if self.path == "/orders/drop":
            # Fault injection happens AFTER the result exists, without a sleep race.
            self.close_connection = True
            return
        self.reply(200 if previous else 201, result)

    def do_GET(self):
        user = self.headers.get("X-Demo-User", "")
        if self.path != "/profile" or user not in ["A", "B"]:
            self.reply(404, b"")
            return
        # Fake selected identities for cache tests, not an authentication mechanism.
        tag = f'"{user}-v1"'
        unchanged = self.headers.get("If-None-Match") == tag
        self.reply(304 if unchanged else 200, b"" if unchanged else f"profile-{user}".encode(),
                   ETag=tag, Cache_Control="private, no-cache")


def request(port, method, path, data=None, headers=None):
    connection = http.client.HTTPConnection("127.0.0.1", port, timeout=3)
    try:
        body = json.dumps(data).encode() if data is not None else None
        connection.request(method, path, body=body, headers=headers or {})
        response = connection.getresponse()
        return response.status, response.read(), dict(response.getheaders())
    finally:
        connection.close()


def retry_case(port):
    body = {"sku": "book", "quantity": 1}
    headers = {"Idempotency-Key": "purchase-A"}
    try:
        request(port, "POST", "/orders/drop", body, headers)
    except http.client.RemoteDisconnected:
        check("connection closed without a reply", True, True)
    else:
        raise AssertionError("Expected injected lost reply")
    check("operation was recorded before losing reply", len(Handler.records), 1)
    status, data, _ = request(port, "POST", "/orders", body, headers)
    check("same operation replays", (status, json.loads(data)), (200, {"order": 1}))
    changed = {**body, "quantity": 2}
    check("same key/different body conflicts", request(port, "POST", "/orders", changed, headers)[0], 409)
    check("conflict has no new record", len(Handler.records), 1)
    check("new key describes another operation", request(port, "POST", "/orders", body, {"Idempotency-Key": "purchase-B"})[0], 201)
    check("new key creates a second record", len(Handler.records), 2)
    check("invalid quantity rejected", request(port, "POST", "/orders", {**body, "quantity": True}, {"Idempotency-Key": "invalid"})[0], 422)
    check("invalid request has no effect", len(Handler.records), 2)


def cache_case(port):
    first = request(port, "GET", "/profile", headers={"X-Demo-User": "A"})
    same = request(port, "GET", "/profile", headers={"X-Demo-User": "A", "If-None-Match": '"A-v1"'})
    other = request(port, "GET", "/profile", headers={"X-Demo-User": "B", "If-None-Match": '"A-v1"'})
    check("first selected representation", first[:2], (200, b"profile-A"))
    check("matching representation validates without body", same[:2], (304, b""))
    check("another user's tag is not a match", other[:2], (200, b"profile-B"))
    for response, tag in [(first, '"A-v1"'), (same, '"A-v1"'), (other, '"B-v1"')]:
        check("validator belongs to selected representation", response[2]["ETag"], tag)
        check("private validation policy", response[2]["Cache-Control"], "private, no-cache")


def trace_case():
    # Fictional spans reproduce the lesson arithmetic, not measured network timings.
    forwarded, started, replied, committed = 40, 220, 240, 300
    check("queue wait", started - forwarded, 180)
    check("database work", committed - started, 80)
    check("upstream budget", replied - forwarded, 200)
    check("full upstream work", committed - forwarded, 260)
    check("write can complete after timeout response", committed > replied, True)
    check("retry multiplication", 3 ** 3, 27)
    for queue_ms in range(0, 201, 20):
        for work_ms in range(20, 101, 20):
            over_budget = queue_ms + work_ms > 200
            committed_at = forwarded + queue_ms + work_ms
            check("fresh trace deadline classification", committed_at > forwarded + 200, over_budget)


def main():
    print("Runtime:", platform.python_version(), platform.platform())
    Handler.records = {}
    server = ThreadingHTTPServer(("127.0.0.1", 0), Handler)
    thread = Thread(target=server.serve_forever, daemon=True)
    thread.start()
    try:
        retry_case(server.server_address[1])
        cache_case(server.server_address[1])
        trace_case()
        print(f"PASS: {passed} checks; loopback fixtures and 55 fresh trace models; no production/durable-store/full-cache claim.")
    finally:
        server.shutdown()
        server.server_close()
        thread.join(timeout=3)
        assert not thread.is_alive()


if __name__ == "__main__":
    main()
