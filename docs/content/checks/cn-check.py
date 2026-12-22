"""Executable Networking examples: finite arithmetic models and loopback fixtures.

Run with Python 3 in the isolated Linux environment. OpenSSL creates a disposable
localhost certificate; no external server, application database or paid API is used.
These checks are examples, not RFC conformance or network-performance certification.
"""

import concurrent.futures
from contextlib import closing
import http.client
import http.server
import ipaddress
import math
import pathlib
import platform
import random
import re
import socket
import ssl
import struct
import subprocess
import tempfile
import threading


ROOT = pathlib.Path(__file__).resolve().parents[3]
COUNT = 0


def check(condition, label):
    global COUNT
    if not condition:
        raise AssertionError(label)
    COUNT += 1


def equal(actual, expected, label):
    check(actual == expected, f"{label}: {actual!r} != {expected!r}")


def models():
    """Compare bit arithmetic with Python's independently implemented IP library."""
    rng = random.Random(330022)
    for _ in range(300):
        address = rng.randrange(2**32)
        prefix = rng.randrange(33)
        network = ipaddress.ip_network((address, prefix), strict=False)
        size = 2 ** (32 - prefix)
        start = address // size * size
        equal(int(network.network_address), start, "network mask")
        equal(int(network.broadcast_address), start + size - 1, "block end")
        equal(network.num_addresses, size, "block size")
        # /31 is point-to-point; /32 describes one address, not a normal LAN.
        hosts = size - 2 if prefix <= 30 else size
        if prefix >= 24:
            equal(len(list(network.hosts())), hosts, "usable addresses")
        routes = [ipaddress.ip_network((address, p), strict=False) for p in {0, prefix, 32}]
        winner = max((route for route in routes if ipaddress.ip_address(address) in route), key=lambda route: route.prefixlen)
        equal(winner.prefixlen, 32, "longest matching route")
    network = ipaddress.ip_interface("192.168.10.77/26").network
    equal(str(network), "192.168.10.64/26", "lesson subnet")
    equal(str(network.broadcast_address), "192.168.10.127", "lesson broadcast")
    equal(str(network.netmask), "255.255.255.192", "lesson mask")
    equal([str(n) for n in ipaddress.ip_network("192.168.1.0/24").subnets(new_prefix=26)],
          [f"192.168.1.{n}/26" for n in (0, 64, 128, 192)], "four equal subnets")
    equal(len(list(ipaddress.ip_network("200.23.16.0/20").subnets(new_prefix=23))), 8, "aggregation")
    for prefix, hosts in [(24, 254), (25, 126), (26, 62), (27, 30), (28, 14), (30, 2), (31, 2), (32, 1)]:
        equal(len(list(ipaddress.ip_network(f"192.0.2.0/{prefix}").hosts())), hosts, "host-count cases")
    for value, expected in [("172.20.5.9", True), ("172.32.0.1", False), ("192.168.1.1", True)]:
        equal(any(ipaddress.ip_address(value) in ipaddress.ip_network(block) for block in
                  ["10.0.0.0/8", "172.16.0.0/12", "192.168.0.0/16"]), expected, "RFC1918 ranges")
    equal(str(ipaddress.ip_address("2001:0db8:0:0:0:0:0:1")), "2001:db8::1", "IPv6 compression")
    equal([n * (n - 1) // 2 for n in (5, 10)], [10, 45], "full mesh")
    equal(65535 - 49152 + 1, 16384, "IANA dynamic range")
    equal([1000 + 1, 5000 + 1, 1001 + 300, 1301 + 1], [1001, 5001, 1301, 1302], "TCP sequence example")
    equal((2**32 - 2 + 4) % 2**32, 2, "32-bit sequence wrap")
    equal(100 + 4 * 10, 140, "raw RTO milliseconds")
    equal(max(1000, 100 + max(1, 4 * 10)), 1000, "RFC6298 recommended floor")
    equal([1, 2, 4, 8] + list(range(9, 14)), [1, 2, 4, 8, 9, 10, 11, 12, 13], "idealized slow start")
    equal(max(12 // 2, 2), 6, "Reno ssthresh with full flight")
    equal(1500 - 20 - 20, 1460, "IPv4 TCP payload without options")
    equal(1500 - 40 - 20, 1440, "IPv6 TCP payload without extensions")
    equal(1_000_000 * .1 / 8, 12500, "bandwidth-delay product bytes")
    equal(1000 * 8 / 1_000_000, .008, "serialization seconds")
    equal(2_000_000 / 200_000_000, .01, "propagation seconds")
    equal(math.ceil(2_000_000 / 1_000_000 * 8), 16, "2MB at 1Mbps seconds")
    equal(min(900, 300), 300, "negative DNS TTL")
    equal(max(0, 300 - 100), 200, "remaining negative TTL")
    print("PASS: 300 seeded IPv4 cases and retained arithmetic examples (seed 330022).")


def recv_exact(stream, length):
    result = bytearray()
    while len(result) < length:
        piece = stream.recv(length - len(result))
        if not piece:
            raise EOFError("peer closed before the message was complete")
        result.extend(piece)
    return bytes(result)


def sockets():
    # Bound loopback listeners and thread futures make fixture errors visible.
    with socket.socket() as listener:
        listener.bind(("127.0.0.1", 0))
        listener.listen()
        listener.settimeout(3)
        with concurrent.futures.ThreadPoolExecutor(max_workers=1) as pool:
            def serve():
                with listener.accept()[0] as peer:
                    peer.settimeout(3)
                    equal(recv_exact(peer, 6), b"onetwo", "TCP coalesced byte stream")
                    equal(peer.recv(1), b"", "half-close EOF")
                    peer.sendall(b"reply")
            pending = pool.submit(serve)
            with socket.create_connection(listener.getsockname(), timeout=3) as client:
                check(client.getsockname() != client.getpeername(), "distinct endpoint pairs")
                client.sendall(b"one")
                client.sendall(b"two")
                client.shutdown(socket.SHUT_WR)
                equal(recv_exact(client, 5), b"reply", "receive still works after write shutdown")
            pending.result(timeout=4)
    with socket.socket(socket.AF_INET, socket.SOCK_DGRAM) as server, socket.socket(socket.AF_INET, socket.SOCK_DGRAM) as client:
        server.bind(("127.0.0.1", 0))
        server.settimeout(2)
        client.sendto(b"one", server.getsockname())
        client.sendto(b"two", server.getsockname())
        equal(server.recvfrom(8)[0], b"one", "first UDP datagram")
        equal(server.recvfrom(8)[0], b"two", "second UDP datagram")
        client.sendto(b"", server.getsockname())
        equal(server.recvfrom(8)[0], b"", "zero-length UDP message is not stream EOF")
    left, right = socket.socketpair()
    with left, right:
        right.settimeout(.05)
        try:
            right.recv(1)
            raise AssertionError("idle read unexpectedly completed")
        except TimeoutError:
            check(True, "read timeout is distinct from EOF")
        left.sendall(b"xx")
        left.shutdown(socket.SHUT_WR)
        try:
            recv_exact(right, 3)
            raise AssertionError("incomplete message unexpectedly completed")
        except EOFError:
            check(True, "truncated application message")


class LessonHTTP(http.server.BaseHTTPRequestHandler):
    protocol_version = "HTTP/1.1"

    def do_GET(self):
        # Explicit fixture policy, not a general-purpose HTTP cache.
        matching = self.headers.get("If-None-Match") == '"v1"'
        self.send_response(304 if matching else 200)
        self.send_header("ETag", '"v1"')
        self.send_header("Cache-Control", "no-cache")
        self.send_header("Vary", "Accept-Encoding")
        if not matching:
            self.send_header("Content-Length", "5")
        self.end_headers()
        if not matching:
            self.wfile.write(b"hello")

    def log_message(self, *args):
        pass


def http_checks():
    with http.server.ThreadingHTTPServer(("127.0.0.1", 0), LessonHTTP) as server:
        thread = threading.Thread(target=server.serve_forever, daemon=True)
        thread.start()
        try:
            with closing(http.client.HTTPConnection(*server.server_address, timeout=3)) as client:
                client.request("GET", "/")
                response = client.getresponse()
                equal(response.status, 200, "fresh GET")
                equal(response.read(), b"hello", "GET body")
                equal(response.getheader("ETag"), '"v1"', "opaque validator")
                equal(response.getheader("Cache-Control"), "no-cache", "cache directive")
                equal(response.getheader("Vary"), "Accept-Encoding", "representation key")
                client.request("GET", "/", headers={"If-None-Match": '"v1"'})
                response = client.getresponse()
                equal(response.status, 304, "matching conditional GET")
                equal(response.read(), b"", "304 has no content")
                client.request("GET", "/", headers={"If-None-Match": '"v0"'})
                response = client.getresponse()
                equal(response.status, 200, "stale validator gets content")
                equal(response.read(), b"hello", "updated content")
        finally:
            server.shutdown()
            thread.join(timeout=3)
    print("PASS: loopback TCP/UDP and persistent HTTP conditional-GET fixtures.")


def dns_checks():
    # A single uncompressed fixture record; this is not a production DNS parser.
    question = b"\x07example\x04test\x00" + struct.pack("!HH", 1, 1)
    query = struct.pack("!6H", 1234, 0x0100, 1, 0, 0, 0) + question
    answer = (struct.pack("!6H", 1234, 0x8180, 1, 1, 0, 0) + question + b"\xc0\x0c" +
              struct.pack("!HHIH", 1, 1, 60, 4) + socket.inet_aton("192.0.2.10"))
    with socket.socket(socket.AF_INET, socket.SOCK_DGRAM) as server, socket.socket(socket.AF_INET, socket.SOCK_DGRAM) as client:
        server.bind(("127.0.0.1", 0))
        server.settimeout(2)
        client.settimeout(2)
        client.sendto(query, server.getsockname())
        received, remote = server.recvfrom(512)
        equal(received, query, "DNS UDP question bytes")
        server.sendto(answer, remote)
        received = client.recv(512)
        equal(struct.unpack("!H", received[:2])[0], 1234, "DNS response ID")
        equal(socket.inet_ntoa(received[-4:]), "192.0.2.10", "DNS A fixture")
        equal(struct.unpack("!I", received[-10:-6])[0], 60, "DNS positive TTL")
    # DNS over TCP prefixes each message with a two-byte length; recv may split it.
    with socket.socket() as listener:
        listener.bind(("127.0.0.1", 0))
        listener.listen()
        listener.settimeout(3)
        with concurrent.futures.ThreadPoolExecutor(max_workers=1) as pool:
            def serve():
                with listener.accept()[0] as peer:
                    peer.settimeout(3)
                    size = struct.unpack("!H", recv_exact(peer, 2))[0]
                    equal(recv_exact(peer, size), query, "DNS TCP length-prefixed question")
                    peer.sendall(struct.pack("!H", len(answer)) + answer)
            pending = pool.submit(serve)
            with socket.create_connection(listener.getsockname(), timeout=3) as client:
                client.sendall(struct.pack("!H", len(query)) + query)
                size = struct.unpack("!H", recv_exact(client, 2))[0]
                equal(recv_exact(client, size), answer, "DNS TCP reply")
            pending.result(timeout=4)
    print("PASS: local DNS UDP and length-prefixed TCP wire examples; no public DNS calls.")


def tls_checks(directory):
    cert, key = directory / "localhost.pem", directory / "localhost.key"
    command = ["openssl", "req", "-x509", "-newkey", "rsa:2048", "-noenc", "-days", "1",
               "-subj", "/CN=localhost", "-addext", "subjectAltName=DNS:localhost",
               "-keyout", str(key), "-out", str(cert)]
    subprocess.run(command, check=True, capture_output=True, timeout=20)
    context = ssl.SSLContext(ssl.PROTOCOL_TLS_SERVER)
    context.minimum_version = ssl.TLSVersion.TLSv1_3
    context.load_cert_chain(cert, key)
    with socket.socket() as listener:
        listener.bind(("127.0.0.1", 0))
        listener.listen()
        listener.settimeout(3)
        with concurrent.futures.ThreadPoolExecutor(max_workers=1) as pool:
            def serve():
                for _ in range(3):
                    with listener.accept()[0] as peer:
                        peer.settimeout(3)
                        try:
                            with context.wrap_socket(peer, server_side=True) as secure:
                                equal(secure.recv(8), b"hello", "verified TLS input")
                                secure.sendall(b"reply")
                        except ssl.SSLError:
                            # The two clients below intentionally reject this certificate.
                            pass
            pending = pool.submit(serve)
            trusted = ssl.create_default_context(cafile=str(cert))
            with socket.create_connection(listener.getsockname(), timeout=3) as raw:
                with trusted.wrap_socket(raw, server_hostname="localhost") as secure:
                    equal(secure.version(), "TLSv1.3", "negotiated TLS version")
                    secure.sendall(b"hello")
                    equal(secure.recv(8), b"reply", "verified TLS reply")
            for client_context, hostname, label in [(trusted, "wrong.test", "hostname mismatch"),
                                                   (ssl.create_default_context(), "localhost", "untrusted issuer")]:
                try:
                    with socket.create_connection(listener.getsockname(), timeout=3) as raw:
                        with client_context.wrap_socket(raw, server_hostname=hostname):
                            raise AssertionError("certificate validation unexpectedly succeeded")
                except ssl.SSLCertVerificationError:
                    check(True, label)
            pending.result(timeout=5)
    print("PASS: established TLS library verifies local trust/hostname and exchanges TLS 1.3 data.")


def lesson_example(directory):
    source = (ROOT / "server/src/modules/notes/content/cn/cn-transport-layer.md").read_text()
    examples = re.findall(r"```python\n(.*?)```", source, re.S)
    equal(len(examples), 1, "one complete runnable TCP lesson example")
    program = directory / "lesson.py"
    program.write_text(examples[0])
    result = subprocess.run(["python3", str(program)], check=True, capture_output=True, text=True, timeout=5)
    equal(result.stdout.strip(), "hello", "exact lesson output")


if __name__ == "__main__":
    print(f"Runtime: Python {platform.python_version()}, {platform.platform()}, {ssl.OPENSSL_VERSION}")
    print("Scope: fictional inputs, finite models, owned loopback listeners on OS-assigned ports.")
    models()
    sockets()
    http_checks()
    dns_checks()
    with tempfile.TemporaryDirectory(prefix="prepstack-cn-") as temporary:
        directory = pathlib.Path(temporary)
        tls_checks(directory)
        lesson_example(directory)
    print(f"PASS: {COUNT} assertions; exit 0.")
    print("Limits: no WAN benchmark, packet capture, public DNS, mail delivery, router reconfiguration,")
    print("HTTP/2/3 stack, full DNS resolver, physical MTU loss or production seed was tested.")
