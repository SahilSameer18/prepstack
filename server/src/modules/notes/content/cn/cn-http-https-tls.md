---
id: cn-http-https-tls
title: HTTP, HTTPS and TLS
lastChecked: 2026-11-11
next: cn-dns-email
roadmapSteps: backend:os-networking-basics, frontend:internet-web-fundamentals
---

<!-- Phase 3.3 technical self-check, 22 December 2026. Interview-depth and primary-source record: docs/content/source-notes/cn-phase33.md. Current claims: docs/content/CONTENT_REGISTER.json. lastChecked is historical display metadata; independent human review and approved publication remain pending. -->

<!-- Applied-depth follow-up: worked cases and practice ladders; sources/checks in docs/content/source-notes/phase3-applied-depth.md. Independent review/publication remain pending. -->

## Overview

HTTP (HyperText Transfer Protocol) is the language browsers and servers speak. Practical preparation includes GET against POST, which status code means what, why HTTP is called stateless, how cookies and caching work, what HTTPS adds, and how HTTP/2 and HTTP/3 differ from HTTP/1.1. These are practical questions: you will meet them in every API you build.

After this section you can pick the right method and status code, explain statelessness and cookies, describe cache headers, explain what TLS gives you, and say in one line what changed in each HTTP version.

## Topic: Request, response and statelessness

**Definition:** A client (the browser or app) sends a request (method, path, headers, optional body) and the server sends a response (status code, headers, optional body). Headers are extra labelled details sent with a message. HTTP is stateless in its request semantics: a request is not defined by an implicit conversation. Applications can still store sessions and other state. HTTP/1.1 and HTTP/2 commonly use TCP, with TLS for HTTPS. HTTP/3 uses QUIC over UDP and integrates TLS security.

**Why:** Stateless servers are simple to scale (to add more machines as traffic grows): any server can answer any request.

**Example:** Login keeps working because the browser sends a cookie (or a token) with every request, and the server uses it to find the session.

**Failure:** Saying "HTTP keeps a session". It does not; sessions are built on top with cookies or tokens.

Follow-up question: Does connection reuse make HTTP sessions automatic?

Follow-up answer: No. Transport reuse and application identity are separate. A cookie can identify a server-side session across several transport connections.

## Topic: Methods: safe and idempotent

**Definition:** A method is the action word of a request, such as GET or POST. Safe means the requested effect is read-only; incidental logging can still change server state. GET, HEAD, OPTIONS and TRACE are defined as safe, though servers commonly disable TRACE. Idempotent means repeating the request has the same intended server effect as doing it once; responses can differ. PUT, DELETE and safe methods are idempotent. POST and PATCH have no general idempotence guarantee. An application can give a specific operation a repeat-safe contract.

**Why:** After a connection fails before a response is received, an idempotent request can be repeated without intentionally repeating its business effect. Do not blindly retry POST. A client needs a known repeat-safe operation contract or evidence that the first request was not applied; a proxy must not automatically retry non-idempotent requests. Idempotence does not promise that retrying will succeed.

**Example:** Two DELETE requests can leave user 5 deleted while returning different status codes. Two create-order POST requests can create two orders without a deduplication contract. With an enforced, caller-scoped operation key, the same request can return its saved result instead. This is an application guarantee, not something the POST method supplies. See System Design: APIs, Gateways and Rate Limiting for key ownership, changed parameters and expiry.

**Failure:** Using GET for an action that changes data. A browser, a crawler (a program that scans pages automatically) or a prefetch (loading a page early in the background) may repeat a GET.

Follow-up question: Can repeated DELETE return 204 then 404 and remain idempotent?

Follow-up answer: Yes. The intended resource state stays deleted. Idempotence concerns the effect, not identical response bytes or status codes.

## Topic: Status codes

**Definition:** The first digit gives the group: 1xx informational, 2xx success, 3xx redirection (go to another address), 4xx client error (the caller made a mistake), 5xx server error (the server failed). Key ones: 200 OK, 201 Created (a new resource was made, usually with a Location header that gives its address), 204 No Content, 301 Moved Permanently, 302 Found (temporary), 304 Not Modified, 307 and 308 (redirects that keep the same method), 400 Bad Request, 401 Unauthorized (no valid credentials), 403 Forbidden (understood, refused), 404 Not Found, 429 Too Many Requests, 500 Internal Server Error, 502 Bad Gateway, 503 Service Unavailable, 504 Gateway Timeout.

**Why:** The code tells the client what to do next: retry, log in, fix the request, or give up.

**Example:** A reverse proxy (a server that sits in front of other servers and passes requests to them) returns 502 when the server behind it gives a bad answer and 504 when it does not answer in time. A 401 means "who are you?", 403 means the server refuses, and can occur even when no identity is established. Repeating the same credentials is not a fix for insufficient permission.

**Failure:** Returning 200 with an error message inside the body. Clients and monitoring tools rely on the code.

Follow-up question: Should a caller retry every 5xx response?

Follow-up answer: No. Check operation semantics, retry guidance and the remaining deadline. A timed-out write may already have happened; retries can also worsen overload.

## Topic: Cookies and sessions

**Definition:** A cookie is a small piece of data the browser stores for a site. A server sets a cookie with a Set-Cookie header; the browser sends it back in the Cookie header. Secure restricts cookie transport to secure connections, with browser-specific localhost exceptions; use HTTPS in production. HttpOnly means JavaScript cannot read it, which limits damage from cross-site scripting (an attack where a bad script runs inside a good page). SameSite (Strict, Lax or None) controls whether it is sent on cross-site requests (requests that start from a different website); None needs Secure. A cookie with no expiry is a session cookie, which the browser normally drops when it closes (some browsers restore it).

**Why:** It is how a stateless protocol remembers a user.

**Example:** `Set-Cookie: sid=abc123; Secure; HttpOnly; SameSite=Lax`.

**Failure:** HttpOnly prevents script access to the cookie value, but injected script may still make requests as the user. SameSite and CSRF protections address a different risk. For browser scripts, an origin is scheme, host and port; a different origin needs suitable CORS response headers for access. A preflight OPTIONS request can check permission for a non-safelisted request. Credentialed CORS needs an explicit allowed origin rather than *, plus the credentials settings. CORS does not authenticate callers or stop a non-browser client.

Follow-up question: Is cross-origin the same as cross-site?

Follow-up answer: No. Origin uses scheme, host and port; SameSite uses site rules. Subdomains or different ports can need CORS even when their cookie site relationship differs.

## Topic: Caching

**Definition:** A cache is a stored copy of a response that is reused later. Cache-Control: max-age=N says the response is fresh (can be reused without asking) for N seconds. no-cache means a copy may be stored but must be checked with the server first. no-store means do not store it. The check uses a validator (a tag that tells whether the copy is still current): the server sends an ETag (a version label for the content), the client sends it back in If-None-Match, and a matching conditional GET or HEAD can receive 304 Not Modified with no body. For state-changing methods, a failing If-None-Match precondition instead gives 412. Vary tells a cache which request headers affect the selected representation. Last-Modified with If-Modified-Since can also validate GET/HEAD, with timestamp precision limits. private permits browser storage but forbids shared storage; no-store is appropriate when this response must not be stored.

**Why:** Fewer bytes over the network and faster pages.

**Example:** A content-versioned logo file can get a long max-age; the HTML page uses no-cache with an ETag so it is always checked, but usually costs only a tiny 304.

Worked case — validate the selected representation, not just the URL.
Assume two authenticated users receive different private profile representations at the same URL. The original test fixture uses fake user identities only; that header is not an authentication design.

User A GET /profile -> 200, ETag "A-v1", body profile-A
User A GET /profile, If-None-Match "A-v1" -> 304, no body
User B GET /profile, If-None-Match "A-v1" -> 200, ETag "B-v1", body profile-B

Each fixture response has Cache-Control: private, no-cache. A private cache may retain it but must validate before reuse. A shared cache must not store a private response. The server compares the validator with the currently selected user's representation, so B's request must not receive A's cached body or a false 304.
Check: the second response has no representation body; the third returns B's data. An application cache keyed only by URL can still leak data if it ignores identity and policy; HTTP directives do not automatically govern arbitrary application dictionaries. Vary describes relevant request-header variation but is not authorization.
Experienced follow-up: change the data version or requested language and explain validator/cache-key changes. Decide whether this response should be stored at all; no-store is a different policy. The fixture tests exact single-tag cases, not a complete HTTP cache or every conditional-request rule.

**Failure:** Thinking no-cache means "never store". That is no-store.

Follow-up question: Can a logged-in response be shared just because it has an ETag?

Follow-up answer: No. A validator does not authorize shared storage. Respect private/no-store, authentication-related rules and the complete cache key, including relevant Vary fields.

## Topic: HTTPS and TLS

**Definition:** HTTPS is HTTP carried over TLS (Transport Layer Security, the standard that secures a connection). TLS gives encryption (nobody on the path can read the data), integrity (changes are noticed) and authentication (the server proves its identity with a certificate, a digital ID issued by a trusted authority). The handshake (the opening exchange before real data flows) agrees on a TLS version and a cipher suite (the chosen set of encryption methods) and creates a shared secret key. A typical fresh TLS 1.3 handshake over an established transport needs about one round trip, excluding DNS/TCP and exceptional extra exchanges, and encrypts the handshake after the server's first reply. TLS 1.0 and 1.1 should not be used any more. TLS 1.3 is specified in RFC 8446; the RFC site marks that document as replaced by a newer one, RFC 9846. HTTPS uses port 443; plain HTTP uses port 80.

**Why:** It protects HTTP contents across the TLS connection from on-path reading or changes, provided endpoint identity checks succeed. If a proxy terminates TLS, the backend connection needs its own protection policy.

**Example:** The browser sends ClientHello (its opening message), the server answers with its key share (its part of the secret-key exchange) and certificate, the client validates trust, hostname and lifetime, then sends Finished. The server also sends its own Finished; not every connection uses certificate-based authentication. After that, HTTP flows inside the encrypted channel.

**Failure:** Saying HTTPS hides which site you visit from everyone. The IP address (the server's network address) is still visible to the network, and the server name may be visible too.

Follow-up question: Does a valid certificate prove the website content is honest?

Follow-up answer: No. It authenticates the checked endpoint identity under the trust policy and secures that connection. It does not certify application correctness or protect data after a terminating endpoint reads it.

## Topic: HTTP/1.1, HTTP/2 and HTTP/3

**Definition:** HTTP/2 puts many request and response streams (separate conversations) on one TCP connection and compresses headers, so pages load with fewer connections. But one lost TCP packet stalls every stream, because TCP does not know about streams (TCP head-of-line blocking: one stuck item holds up everything behind it). HTTP/3 runs over QUIC, a newer transport that runs on UDP (a lighter transport without TCP's built-in ordering or guaranteed delivery) and gives each stream its own loss handling and includes TLS 1.3. If UDP is blocked, clients fall back to (switch to) a TCP-based version.

**Why:** Pages need many files; opening many connections is slow and costly.

**Example:** Assume a page needs 80 small files. HTTP/2 can multiplex them over one connection; browsers commonly use several HTTP/1.1 connections. This is an example, not a fixed browser connection limit.

HTTP/1.1 permits pipelining, but responses remain ordered; browsers generally avoid it and use several connections. HTTP/2 multiplexes streams. HTTP/3 removes TCP-level blocking between independent QUIC streams, but congestion control and application dependencies can still affect several streams.

**Failure:** Saying HTTP/2 solves all head-of-line blocking. It fixes it at the HTTP level but not at the TCP level; HTTP/3 avoids this particular cross-stream TCP ordering delay, not every source of delay.

Follow-up question: Can an HTTP/3 loss still slow several requests?

Follow-up answer: Yes. Streams avoid TCP cross-stream ordered delivery, but share congestion-controlled path capacity and can have HTTP or application dependencies.

## Topic: WebSocket

**Definition:** With HTTP/1.1, a WebSocket starts as an HTTP GET with an Upgrade: websocket header (a request to switch protocols). The server answers 101 Switching Protocols, and the same connection becomes a two-way message channel. ws:// uses port 80 and wss:// (over TLS) uses port 443.

**Why:** Chat, live scores and trading screens need the server to push data without being asked.

**Example:** A chat app opens a WebSocket and both sides can send messages. HTTP/2 can bootstrap WebSocket using extended CONNECT instead of Upgrade/101. Reconnection, authentication, message size limits and slow-consumer handling remain application work.

Practice ladder — try before checking.
Prompt: A browser stores a no-cache response. Is that necessarily a violation?
Check: No. It can store it but must validate before reuse under the stated directive. no-store is different; explain validators and which cache is involved.
Change the requirement: A matching ETag does not authorize sharing a personalized response. Check privacy directives, authentication-related rules and the complete cache key.

**Failure:** Using polling (asking the server again and again) every second when a WebSocket would be lighter. The opposite also fails: using WebSocket for a plain page load.

Follow-up question: When is server-sent events or polling reasonable instead?

Follow-up answer: Choose by direction, update rate, infrastructure and recovery needs. One-way server events or infrequent updates need not require a full two-way WebSocket; all choices need a reconnect policy.

## Questions

### What is the difference between GET and POST?

GET requests a representation, is safe and idempotent by its intended effect, and commonly uses query parameters in the URL. It does not promise identical content every time; GET bodies have no generally defined meaning. POST asks the target to process content and can also have URL parameters. POST has no general idempotence guarantee, although an API can add a deduplication contract.

### What is the difference between 401 and 403?

401 means the request has no valid credentials, so log in. 403 means it understood but refuses the request; that does not prove the caller is authenticated.

### Why is HTTP called stateless and how do we keep a login?

HTTP defines independent request semantics; applications can keep state. A cookie or token supplies context such as the user identity on each request.

### What does HTTPS add to HTTP?

TLS: encryption, integrity and server authentication through a certificate.

### How is HTTP/3 different from HTTP/2?

HTTP/2 runs on TCP, so one lost packet can stall all streams. HTTP/3 runs on QUIC over UDP, which handles loss per stream and includes TLS 1.3.

## Mistakes

- Treating POST as automatically repeat-safe, or saying no POST operation can ever be made repeat-safe. HTTP method semantics and an application's deduplication contract are separate.
- Saying HTTPS makes a site safe. It protects the connection, not the site's own bugs.
- Using 404 for everything or 200 for errors.

## Quiz

### Which method has no general idempotence guarantee?

- [ ] GET
- [ ] PUT
- [ ] DELETE
- [x] POST

Explanation: POST has no general idempotence guarantee. GET, PUT and DELETE have idempotent intended effects; their status codes or response content can change between requests.

### A reverse proxy waited for the backend and got no answer in time. Which code is expected?

- [ ] 400
- [ ] 404
- [ ] 502
- [x] 504

Explanation: 504 Gateway Timeout means the upstream (the server behind the proxy) did not answer in time. 502 means it gave an invalid answer.

### For a conditional GET, what does a server return when If-None-Match matches the current ETag?

- [ ] 200 with the full body
- [ ] 204 with a new ETag
- [x] 304 with no body
- [ ] 404

Explanation: 304 Not Modified tells the client to use its stored copy and sends no body.

### What does the HttpOnly cookie flag do?

- [ ] Sends the cookie only over HTTPS
- [x] Stops JavaScript from reading the cookie
- [ ] Stops the cookie from expiring
- [ ] Sends the cookie only to other sites

Explanation: HttpOnly hides the cookie from scripts, which limits damage from script injection. Secure is the flag for HTTPS only.

### Which protocol does HTTP/3 run on?

- [ ] TCP
- [x] QUIC over UDP
- [ ] ICMP
- [ ] ARP

Explanation: HTTP/3 uses QUIC, which is built on UDP.

## Diagram

```json
{ "kind": "flow", "caption": "A TLS 1.3 connection in outline: hello, server key and certificate, client Finished, then encrypted HTTP.", "steps": [{ "label": "Client: ClientHello with key share" }, { "label": "Server: ServerHello, certificate, encrypted parameters" }, { "label": "Client: checks certificate, sends Finished" }, { "label": "HTTP flows inside the encrypted channel" }] }
```
