---
id: cn-key-flows
title: What Happens When You Type a URL
lastChecked: 2026-11-11
next: cn-system-design-concepts
roadmapSteps: backend:os-networking-basics, frontend:internet-web-fundamentals
---

<!-- Phase 3.3 technical self-check, 22 December 2026. Interview-depth and primary-source record: docs/content/source-notes/cn-phase33.md. Current claims: docs/content/CONTENT_REGISTER.json. lastChecked is historical display metadata; independent human review and approved publication remain pending. -->

<!-- Applied-depth follow-up: worked cases and practice ladders; sources/checks in docs/content/source-notes/phase3-applied-depth.md. Independent review/publication remain pending. -->

## Overview

"What happens when you type google.com in the browser and press Enter?" is a useful way to connect the networking layers. It is a test of whether you can connect everything: DNS (turning names into addresses), TCP (reliable delivery), TLS (encryption), HTTP, caching and rendering (drawing the page). A good answer is a short story in order, with one sentence per step and the right protocol names.

After this section you can tell that story in about two minutes, go deeper on any step if the interviewer asks, and say where each step can fail or be skipped.

## Topic: Step 1: the browser checks its caches

**Definition:** Navigation starts with the URL and browser policy. A usable HTTP cache entry or service worker may satisfy it; existing connections can avoid setup. Name lookup may use browser, operating-system or resolver caches, depending on configuration. This lesson follows an explicitly assumed cold HTTPS-over-TCP path, not one fixed browser algorithm.

**Why:** The fastest request is the one never sent.

**Example:** Assume a response with max-age=3600 has a current age of 600 seconds, the request allows cache reuse and no extra directive prevents it. It can be served without revalidation. Reload, no-cache and service-worker behavior can change that choice.

**Failure:** Starting the story with DNS and forgetting caches. Interviewers often ask "what if it is cached?".

Follow-up question: Can a cache hit still require a network request?

Follow-up answer: Yes. A stored response may need validation. A service worker, reload policy or request directive can also alter reuse; stored does not mean fresh or eligible.

## Topic: Step 2: DNS lookup

**Definition:** If the IP address is unknown, the operating system asks a DNS resolver (a helper server that looks names up for you), normally over UDP (a light, fast way to send small messages) port 53 (a port is a numbered door a program listens on). The resolver answers from its cache, or it walks (asks in turn) the root, top-level domain and authoritative servers, then returns the IP address.

**Why:** Connections need an IP address (a number), not a name.

**Example:** `www.example.com` becomes an IP address, for example 203.0.113.10 (a made-up address reserved for examples).

**Failure:** If the needed lookup fails and no usable address or connection exists, connection setup cannot proceed. A browser may try another address family or resolver path; a failed AAAA lookup need not defeat a working A answer.

Follow-up question: Why might IPv6 failure not break a dual-stack page?

Follow-up answer: The client can have IPv4 results as well and race or fall back between eligible addresses. The exact strategy depends on the client and configuration.

## Topic: Step 3: TCP connection (HTTP/1.1 and HTTP/2)

**Definition:** The browser opens a TCP connection to the server's port (80 for HTTP, 443 for HTTPS) with the three-way handshake (three opening messages): SYN, SYN-ACK, ACK. To send the packets (small chunks of data), the host consults its routes and neighbour cache. For IPv4 over Ethernet it uses ARP if the chosen next hop's MAC is unknown: the destination for an on-link peer, or a gateway for an off-link peer. IPv6 uses Neighbor Discovery instead. The packets are then routed hop by hop (passed from one router to the next).

**Why:** TCP provides ordered bytes while the connection works and reports failures it detects. It does not prove the application processed the request.

**Example:** One round trip (one message out and one back) for the handshake, before any HTTP is sent.

**Failure:** A server that is down or a firewall (a filter that blocks traffic by rules) that drops the SYN makes the browser wait and then time out.

Follow-up question: Can neighbour discovery happen before DNS packets leave?

Follow-up answer: Yes. Reaching an off-link resolver may already require finding the local gateway. The teaching story separates roles; it does not prescribe every packet ordering.

## Topic: Step 4: TLS handshake for HTTPS

**Definition:** For https:// the browser and server run a TLS handshake (the opening exchange that sets up encryption): they agree on a version and keys (secret codes used to lock and unlock data), and the browser checks the server's certificate (a digital ID that proves who the server is). HTTP contents then travel inside that TLS connection. IP metadata and some setup information remain observable; a terminating proxy sees the HTTP it handles.

**Why:** It protects the page and any form data from being read or changed on the path.

**Example:** Trust, hostname or validity failure prevents a normally verified HTTPS connection. The user-facing error depends on browser policy; bypassing verification is not the repair.

**Failure:** Skipping this step in the story when the URL (the web address) is https.

Follow-up question: Should disabling certificate checks repair a connection?

Follow-up answer: No. Fix identity, trust, time or certificate configuration. Turning verification off removes the endpoint assurance the HTTPS connection needs.

## Topic: Step 5: HTTP request and response

**Definition:** The browser sends an HTTP request such as `GET / HTTP/1.1` with headers (extra labelled details: host, cookies, accept). The server code runs and sends a response with a status code (a number that says how it went), headers and a body (the content), often HTML. The browser may keep the connection open for the next requests.

**Why:** This is the actual work: the page content.

**Example:** `200 OK` with HTML; or `301` redirecting (sending the browser to another address) from http to https, which restarts the story at the new address.

**Failure:** Forgetting redirects. A single typed URL often causes two or three requests.

Follow-up question: Is every redirect another complete cold setup?

Follow-up answer: No. The new target may reuse eligible connections or cached resolution. A changed origin or security context can require new setup; follow policy and redirect limits.

## Topic: Step 6: rendering

**Definition:** The browser reads the HTML (the page's text and structure), finds more files (CSS for looks, JavaScript for behaviour, images, fonts) and fetches each one, often over the same connection with HTTP/2. If the response allows caching, the browser stores it. Then it builds the page and draws it.

**Why:** One URL means many requests. This is why caching, compression and CDNs (content delivery networks: servers spread around the world that keep copies close to users) matter.

**Example:** Assume the HTML refers to 60 uncached external resources and each needs one request. That means 60 additional fetches, plus the HTML request. Inline files, cache hits, redirects and conditional requests change the count.

**Failure:** Saying the browser draws the page only after everything arrives. It draws as it goes.

Follow-up question: Does receiving the HTML mean the user can interact?

Follow-up answer: No. Scripts, styles, fonts and layout work can delay useful interaction. Separate network response timing from browser rendering and script execution.

## Topic: Diagnosing a slow or failed request

**Definition:** Troubleshooting separates name resolution, route and neighbour selection, connection setup, TLS validation, HTTP response and rendering. Collect evidence for the failing stage before changing settings.

**Why:** An application can fail while the network is reachable. A successful ping is not a successful HTTPS request, and an absent ping reply can simply reflect filtering.

**Example:** Assume DNS returns an address, TCP connects and verified TLS completes, but the proxy returns 504. Investigate upstream response time and proxy deadlines rather than changing DNS. If TCP connects but certificate hostname validation fails, inspect the URL and certificate configuration. If the response is quick but the screen is slow, inspect browser rendering and script work.

Worked case — explain a timeout from one correlated trace.
Assume these fictional elapsed timestamps in milliseconds, all for request R. They are observations supplied for the exercise, not a public-network measurement:

0 request begins
8 DNS completes
20 TCP connects
40 TLS completes; proxy forwards upstream
220 upstream finishes its queue wait and begins database work
240 proxy returns 504 after its 200 ms upstream budget
300 upstream database commit completes

Try first: identify the dominant delay and what the client actually knows. DNS, TCP and TLS completed before the upstream wait. Queue time is 220 - 40 = 180 ms; database work is 300 - 220 = 80 ms; upstream total is 260 ms, exceeding its 200 ms budget. The client received an HTTP response at 240 ms, but the write later committed. A 504 is not proof of a database rollback.
Next evidence: correlate the same request ID through proxy, queue and database traces. Check pool saturation, lock waits and whether cancellation reached the actual work. A longer proxy timeout might hide overload while increasing queued work; DNS changes do not address the shown dominant stage.
Experienced follow-up: choose a bounded mitigation and a measurement that would validate it. Explain admission/backpressure, the complete-operation deadline and safe reconciliation before retry. Do not sum overlapping parent/child spans or treat this single trace as a traffic-wide percentile.

Practice ladder — try before checking.
Prompt: A browser receives HTTP 504 quickly after TCP and TLS succeed. Would you start by replacing DNS?
Check: No. Check the responsible gateway and upstream timing using a request ID. A timeout response identifies a failing stage, not its complete root cause.
Change the requirement: If the upstream later commits work, retrying can duplicate effects. Correlate business state as well as network timing before deciding recovery.

**Failure:** Use browser timing details and owned server logs, and distinguish refused connections, timeouts, resets and HTTP errors. Tests in this batch create only local fixtures; their results do not measure an ISP, CDN or public service.

Follow-up question: What does a fast 403 response tell you?

Follow-up answer: The request reached an HTTP component that refused it. It is not proof of a broken route or an established user identity; inspect the responsible authorization or proxy policy.

## Questions

### What happens when you type google.com in your browser?

For an assumed cold HTTPS-over-TCP navigation: parse the URL and apply policy, check reusable content and connections, resolve an address, select a route and neighbour, open TCP, verify TLS, exchange HTTP, then fetch dependencies and render progressively. HTTP/3, caches and reused connections can skip or change steps.

### Where is ARP used in this story?

On IPv4 over Ethernet, the host resolves the selected next hop only if its neighbour cache lacks it. That is the gateway for an off-link destination, or the peer for an on-link destination. DNS traffic may already need this step. IPv6 uses Neighbor Discovery.

### What can make this process slow?

A slow DNS lookup, many round trips for TCP and TLS, a slow server, large uncompressed files, many separate requests, or no caching.

### How would HTTP/3 change the story?

There is no TCP handshake. The browser uses QUIC (a newer transport) over UDP, and its own handshake carries TLS 1.3, so one handshake replaces both steps 3 and 4.

## Mistakes

- Skipping DNS or saying DNS happens after the TCP connection. DNS comes first because TCP needs an IP address.
- Forgetting HTTPS adds a TLS handshake.
- Not mentioning caches at several levels (browser, OS meaning operating system, DNS resolver, CDN).

## Quiz

### For a cold HTTPS-over-TCP navigation with an unknown host address, which listed step must happen before TCP setup?

- [ ] The TCP handshake
- [x] A DNS lookup
- [ ] The HTTP request
- [ ] Rendering

Explanation: TCP needs an IP address, so the name must be resolved (turned into an address) first.

### On IPv4 over Ethernet, which protocol resolves an unknown gateway MAC address?

- [ ] DNS
- [ ] DHCP
- [x] ARP
- [ ] ICMP

Explanation: ARP (Address Resolution Protocol) maps an IP address to a MAC address on the local network.

### For an https:// URL, when does the TLS handshake happen?

- [ ] Before DNS
- [ ] After the HTTP response
- [x] After the TCP handshake (HTTP over TCP) and before the HTTP request
- [ ] Only after the page has loaded

Explanation: TLS runs on top of the TCP connection, and HTTP is sent inside the encrypted channel.

### What does a 301 response cause the browser to do?

- [ ] Show an error
- [x] Request the new address given in the response
- [ ] Close the connection forever
- [ ] Ignore the page

Explanation: A 301 says the page moved permanently, so the browser requests the new address, which repeats the story.

### Why does one page load make many requests?

- [ ] TCP splits every message into many requests
- [x] The HTML refers to more files such as CSS, JavaScript and images
- [ ] DNS sends a request for every word
- [ ] Browsers repeat each request three times

Explanation: External referenced files can cause more fetches. Cached, inline, unused or deferred resources need not each produce an immediate network request.

## Diagram

```json
{ "kind": "flow", "caption": "Simplified cold HTTPS-over-TCP path; cache hits, reused connections, neighbour discovery and HTTP/3 can change these steps.", "steps": [{ "label": "Check browser and OS caches" }, { "label": "DNS lookup gives the IP" }, { "label": "TCP three-way handshake" }, { "label": "TLS handshake (https)" }, { "label": "HTTP request and response" }, { "label": "Fetch extra files and render" }] }
```
