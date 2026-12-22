# Computer Networks Phase 3.3 research (22 December 2026)

Status: initial research was recorded before Phase 3.3 content authoring. The initial brief and its open sourcing tasks below are historical; the authoring ledger and execution record at the end describe their resolution. Scope: the 10 existing CN notes, all 61 existing topics, placements and experienced software interviews. This is an authoring brief, not independently reviewed published teaching content. Read inputs: `cn-batch-a.md`, `cn-batch-b.md` and the topic material in `server/src/modules/notes/content/cn/*.md`. No application, registration or test files changed by this research task.

Method: official hiring guidance establishes broad expectations; candidate reports provide examples only; protocol behavior comes from primary specifications. Depth choices below are editorial recommendations, not measured interview frequencies. All external links below were accessed on 22 December 2026. Pages were inspected through browser text extraction; only the named sections support the recorded claims. Previously recorded claims are not silently promoted to newly verified facts.

## Hiring evidence and limits

- [Amazon software development interview topics](https://atoz.amazon/en-us/jobs/hiring-process/interview-prep/software-development-topics), “Technical topics” and the section for at least two years of experience: advises applying fundamentals to problems rather than memorizing details, includes Internet topics, and points experienced candidates toward additional preparation. It supplies neither a CN frequency ranking nor a mandatory networking syllabus. Recommendation: every core topic needs a short explanation and an applied follow-up.
- Placement anecdote: [Cisco campus advisory-services candidate account](https://www.geeksforgeeks.org/interview-experiences/cisco-interview-experience-set-16-campus-advisory-services/), Round 1, page updated 23 July 2025: reports routing, DNS versus ARP, subnet calculations and TCP versus UDP. The account is self-reported and role-specific; its update date is not proof of interview date. Recommendation: retain worked address calculations and verbal packet traces.
- Experienced anecdote: [Cisco candidate account, 2+ years](https://www.geeksforgeeks.org/interview-experiences/cisco-interview-experience-2-years/), Rounds 1 and 3, page updated 11 July 2025: reports TCP client/server design, kernel packet flow, NAT and IPv4/IPv6 fragmentation, with deeper questions tied to prior work. This networking-domain account does not establish requirements for every backend role. Recommendation: provide a troubleshooting or design branch beside every placement explanation; keep kernel internals optional.

These two candidate accounts are equally weighted examples, not a representative sample. No claim that a subject is “most asked” is supported by this research.

## Primary technical source ledger

Labels in the map below refer to this ledger. Recommendations in map cells are proposed learning goals; they are not quotations from the sources.

| Label | Accessed reference and sections | Finding or authoring use |
| --- | --- | --- |
| LAY | [RFC 1122](https://www.rfc-editor.org/rfc/rfc1122.html), introduction and §1.1.3 | Internet communication layers; distinguish model from implementation. |
| DEV | [Cisco: How Does a Switch Work?](https://www.cisco.com/site/us/en/learn/topics/small-business/network-switch-how.html), Introduction and switch/router/hub comparison | Switches connect devices on a network; use the comparison for basic device roles rather than absolute claims that every product has only one layer. |
| CIDR | [RFC 4632](https://www.rfc-editor.org/rfc/rfc4632.html), §§3–4 | Prefix notation and route aggregation; aggregation follows address allocation and topology. |
| P31 | [RFC 3021](https://www.rfc-editor.org/rfc/rfc3021.html), §2.1 | Both addresses in a /31 point-to-point subnet are host addresses. The ordinary subtract-two rule has exceptions. |
| V6 | [RFC 8200](https://www.rfc-editor.org/rfc/rfc8200.html), §§3–5 | IPv6 header and fragmentation/packet-size behavior. |
| ND | [RFC 4861](https://www.rfc-editor.org/rfc/rfc4861.html), introduction and §§3–4 | IPv6 Neighbor Discovery addresses neighbor and router discovery; do not extend ARP to IPv6. |
| SLAAC | [RFC 4862](https://www.rfc-editor.org/rfc/rfc4862.html), abstract and §5 | IPv6 stateless address configuration and address checks. |
| DHCP | [RFC 2131](https://www.rfc-editor.org/rfc/rfc2131.html), §§3.1, 4.4 | Initial allocation and lease lifecycle; avoid saying every DHCP message is broadcast. |
| ARP | [RFC 826](https://www.rfc-editor.org/rfc/rfc826.html), abstract, packet reception and packet generation | Local protocol-address to Ethernet-address resolution; explain next-hop resolution separately from remote destination identity. |
| TCP | [RFC 9293](https://www.rfc-editor.org/rfc/rfc9293.html), §§2.2, 3.3, 3.5–3.8 | Reliable ordered byte stream, sequence space, establishment and independent close directions. Section 3.6.1 explicitly permits half-close. TCP receipt is not evidence of completed application processing. |
| CC | [RFC 5681](https://www.rfc-editor.org/rfc/rfc5681.html), §§2–3 | Distinct congestion and receive windows; label worked Reno examples. Initial window and recovery details are algorithm-specific. |
| RTO | [RFC 6298](https://www.rfc-editor.org/rfc/rfc6298.html), §§2–3 | Timer includes clock granularity: SRTT + max(G, 4×RTTVAR); calculated values below one second SHOULD be rounded up. RTT sampling after retransmission has ambiguity. |
| DNS | [RFC 1034](https://www.rfc-editor.org/rfc/rfc1034.html), §§4.3.1–4.3.2 | Recursive service differs from referrals; authoritative data, aliases and cache paths must be distinguished. |
| DNST | [RFC 7766](https://www.rfc-editor.org/rfc/rfc7766.html), §5 | General-purpose DNS implementations MUST support UDP and TCP. TCP may be chosen first; it is not only an emergency retry mechanism. |
| NEG | [RFC 2308](https://www.rfc-editor.org/rfc/rfc2308.html), abstract and §§2–5 | Negative results can be cached; distinguish name error from missing record type. |
| EDNS | [RFC 6891](https://www.rfc-editor.org/rfc/rfc6891.html), abstract and §6.2.3 | EDNS supports advertising UDP payload size; 512 bytes is not a universal modern DNS maximum. |
| HTTP | [RFC 9110](https://www.rfc-editor.org/rfc/rfc9110.html), §§9.2, 13, 15 | Safety concerns requested semantics; idempotence concerns intended server effect, not identical responses. Use actual status definitions and conditional request rules. |
| CACHE | [RFC 9111](https://www.rfc-editor.org/rfc/rfc9111.html), §§3–5.2 | Unqualified no-cache requires validation before reuse; no-store forbids storage; private permits a private cache but forbids shared storage. Application caches do not automatically obey HTTP headers. |
| TLS | [RFC 9846](https://www.rfc-editor.org/rfc/rfc9846.html), abstract, §§1.2–2 | July 2026 TLS 1.3 specification explicitly obsoletes RFC 8446. Handshake negotiates parameters, authenticates and establishes keys; subsequent traffic uses those keys. All handshake messages after ServerHello are encrypted. Scope here is protocol function and secure use only. |
| H3 | [RFC 9114](https://www.rfc-editor.org/rfc/rfc9114.html), §§1–4.1.1 | HTTP/3 uses QUIC; retry behavior depends on whether processing happened and request semantics. |
| QUIC | [RFC 9000](https://www.rfc-editor.org/rfc/rfc9000.html), abstract and §2 | QUIC supplies flow-controlled streams and path migration over UDP. Avoid saying UDP itself acquires reliability. |
| WS2 | [RFC 8441](https://www.rfc-editor.org/rfc/rfc8441.html), abstract and §§4–5 | WebSocket over HTTP/2 uses an extended CONNECT mechanism. Scope the familiar Upgrade/101 account to HTTP/1.1. |
| COOKIE | [MDN: Using HTTP cookies](https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/Cookies), cookie creation and security/lifetime sections | Browser implementation guidance for cookie transport, lifetime and attributes; session storage is an application decision. |
| CORS | [MDN: CORS](https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/CORS), functional overview, preflight and credentialed requests | Browser cross-origin response access, preflight and credentials deserve a small applied follow-up; CORS is not server authentication. |
| BROWSER | [MDN: How browsers work](https://developer.mozilla.org/en-US/docs/Web/Performance/Guides/How_browsers_work), Navigation, Parsing and Render | DNS caching, connection setup and rendering provide the walk-through structure, not an invariant cache-search order. |
| LB | [nginx HTTP load balancing](https://nginx.org/en/docs/http/load_balancing.html), methods, session persistence and health checks | Round robin, least connections and IP hash; affinity has an unavailable-server exception. Distinguish passive failure detection from active probing. |
| ALB | [AWS: What is an Application Load Balancer?](https://docs.aws.amazon.com/elasticloadbalancing/latest/application/introduction.html), overview and components | Target groups, health checks and listener rules give a concrete product example; product behavior should not be universalized. |

## Existing-topic depth map (61 of 61)

P = placement answer: explain plainly, work one small example and answer “why.” E = experienced answer: reason about a production choice or failure, state assumptions and identify useful evidence. Both columns are required, including for introductory material. File names below omit `cn-` and `.md`. Source references marked A/B are inherited from the existing batch records and require the author to preserve or strengthen their claim citations; they are not newly verified here.

| # | File / exact existing topic | P: required explanation or exercise | E: required follow-up | Source route |
| --- | --- | --- | --- | --- |
| 1 | basics / Node, link and protocol | Identify endpoints, links and agreed message rules. | Trace where a connection failure could occur. | LAY |
| 2 | basics / Topologies | Compare star, mesh and bus with a failed link. | Distinguish physical layout from logical forwarding. | A; DEV |
| 3 | basics / Types of networks by size | LAN versus WAN with examples; avoid fixed distance limits. | Explain latency and administrative boundaries. | A; DEV |
| 4 | basics / Intranet, extranet and VPN | Contrast access scope with tunnelling. | State trust and encryption assumptions for a chosen VPN. | A; source expansion needed |
| 5 | basics / Unicast, broadcast, multicast and anycast | Identify one-to-one, one-to-all, group and routed instance selection. | Explain why a routing-selected instance need not be geographically closest. | A; V6; anycast-specific source needed |
| 6 | osi-tcpip-models / Why layers | Explain replacing one implementation beneath an interface. | Locate a failure without treating layers as rigid product boxes. | LAY |
| 7 | osi-tcpip-models / The seven OSI layers | Explain each layer with one example. | Discuss where session/presentation work occurs in a real application. | A; LAY |
| 8 | osi-tcpip-models / The four TCP/IP layers | Map an actual HTTP exchange. | Explain model variants and combined responsibilities. | LAY |
| 9 | osi-tcpip-models / Encapsulation | Trace bytes, segment/datagram, packet and frame. | State which headers change across a routed hop. | LAY; ARP |
| 10 | osi-tcpip-models / Where devices and protocols sit | Compare switch, router, TCP and HTTP roles. | Explain multilayer devices and TLS placement conventions. | DEV; LAY |
| 11 | ip-addressing / IPv4 and IPv6 | Address widths, notation and packet differences. | Discuss dual-stack and configuration differences. | V6; ND; SLAAC |
| 12 | ip-addressing / Private, public and special addresses | Classify private, loopback and link-local examples. | Separate global uniqueness, routability and reachability. | A; V6 |
| 13 | ip-addressing / NAT | Trace address-and-port mapping in both directions. | Diagnose mapping expiry and inbound reachability limits. | A |
| 14 | ip-addressing / DHCP | Trace initial allocation and supplied configuration. | Discuss renewal, rebinding, relay and lease failure. | DHCP |
| 15 | ip-addressing / ARP and ICMP | Separate local neighbor lookup from network control messages. | Resolve gateway MAC for an off-subnet destination; compare NDP. | ARP; ND; A |
| 16 | ip-addressing / IPv4 header and fragmentation | Explain TTL, length and fragmentation fields. | Compare MTU, MSS and IPv6 source-only fragmentation. | A; V6; TCP |
| 17 | subnetting / What a prefix means | Convert prefix length into address count. | Explain /0 default and /32 host route. | CIDR |
| 18 | subnetting / Mask, network, broadcast and host count | Work /26 and show bit boundaries. | Explain /31 point-to-point exception and IPv6 differences. | CIDR; P31; V6 |
| 19 | subnetting / Finding the subnet of an address | Compute network, broadcast and usable range. | Use a route table to distinguish destination subnet and next hop. | CIDR |
| 20 | subnetting / Splitting a network | Split /24 into four aligned /26s. | Allocate unequal requirements without overlap or wasted alignment. | CIDR |
| 21 | subnetting / Route aggregation | Combine aligned contiguous prefixes. | Evaluate a more-specific route and aggregation limits. | CIDR |
| 22 | subnetting / Why subnet at all | Explain address planning and traffic boundaries. | Explain why address subdivision alone does not install isolation rules. | CIDR; DEV |
| 23 | transport-layer / Ports and sockets | Trace client/server addresses, ports and four-tuple. | Explain listening versus accepted sockets and connection reuse. | TCP; A |
| 24 | transport-layer / TCP against UDP | Contrast byte stream and datagrams without absolute speed claims. | Pick transport from latency, ordering and application reliability needs. | TCP; QUIC; A |
| 25 | transport-layer / Three-way handshake | Trace sequence/ACK numbers and SYN sequence use. | Reason about lost setup messages and confirmation of both directions. | TCP |
| 26 | transport-layer / Closing a connection | FIN/ACK, independent directions and TIME-WAIT purpose. | Contrast half-close, reset, CLOSE-WAIT and simultaneous close. | TCP |
| 27 | transport-layer / Reliability, timeout and fast retransmit | Work cumulative ACK and duplicate-ACK examples. | Distinguish transport receipt, processing, timer estimates and timeout ambiguity. | TCP; RTO; CC |
| 28 | transport-layer / Flow control and congestion control | Compare receive window and congestion window with numbers. | Explain in-flight limits and label Reno as one model. | CC |
| 29 | http-https-tls / Request, response and statelessness | Trace method, target, headers and response. | Explain persistent connections versus application sessions. | HTTP; COOKIE |
| 30 | http-https-tls / Methods: safe and idempotent | Classify requested effects; repeated DELETE may have another status. | Decide whether a timed-out operation can be retried. | HTTP |
| 31 | http-https-tls / Status codes | Explain representative success, redirect, client and gateway errors. | Distinguish 401/403, 502/504 and conditional 304 behavior. | HTTP |
| 32 | http-https-tls / Cookies and sessions | Trace Set-Cookie then Cookie. | Choose attributes and explain cross-origin credentials. | COOKIE; CORS |
| 33 | http-https-tls / Caching | Compare freshness, revalidation and no-store. | Choose private/shared policy and cache keys for varied responses. | CACHE |
| 34 | http-https-tls / HTTPS and TLS | Explain authentication, integrity and confidentiality with handshake stages. | Explain certificate validation and termination/re-encryption boundaries. | TLS; HTTP |
| 35 | http-https-tls / HTTP/1.1, HTTP/2 and HTTP/3 | Compare connection reuse, multiplexing and QUIC. | Explain transport-level blocking and remaining application dependencies. | H3; QUIC; B |
| 36 | http-https-tls / WebSocket | Explain a persistent bidirectional message channel. | Scope Upgrade/101 to HTTP/1.1; compare extended CONNECT. | WS2; B |
| 37 | dns-email / What DNS is | Separate names, addresses, resolvers and authoritative data. | Explain delegation and failure ownership. | DNS |
| 38 | dns-email / How a lookup works | Trace cache miss through hierarchy and referrals. | Explain aliases, warm caches and stub versus recursive resolver. | DNS |
| 39 | dns-email / Record types | Select A, AAAA, CNAME, MX, NS, PTR and TXT by purpose. | Explain why an alias can trigger further lookup. | DNS; B |
| 40 | dns-email / Caching and TTL | Explain cached answers and expiry. | Diagnose negative caching and why a change is not instantly visible. | DNS; NEG |
| 41 | dns-email / DNS transport | Explain UDP and TCP support without a universal 512-byte cap. | Discuss truncation, TCP reuse and EDNS payload advertisement. | DNST; EDNS |
| 42 | dns-email / Email: SMTP, POP3 and IMAP | Trace submission, relay and mailbox access. | Separate authenticated submission from relay and sync choices. | B |
| 43 | dns-email / FTP and SSH | Separate FTP control/data and SSH remote access. | Explain why SSH file transfer is not ordinary FTP wrapped by a name change. | B; additional file-transfer reference needed |
| 44 | devices-routing-security / Hub, switch and router | Trace known, unknown and broadcast destinations. | Explain MAC learning, VLAN boundaries and routed hops. | DEV; ARP; B |
| 45 | devices-routing-security / Router against gateway | Explain next-hop default gateway and broader gateway terminology. | Distinguish packet routing from an application protocol gateway. | LAY; DEV; B |
| 46 | devices-routing-security / Routing protocols | Compare RIP, OSPF and BGP at purpose/metric level. | Explain intra-domain versus inter-domain policy, not command memorization. | B |
| 47 | devices-routing-security / Firewalls | Explain packet rules and connection tracking. | Distinguish reachability policy, identity and application authorization. | B; defensive official source needed |
| 48 | devices-routing-security / Proxies | Contrast forward and reverse proxy with a request trace. | Explain TLS boundary and client-address forwarding trust. | LB; ALB; B |
| 49 | devices-routing-security / Common attacks | Retain defensive recognition vocabulary only. | Discuss prevention configuration, monitoring and availability boundaries. | B; do not expand attack mechanics |
| 50 | key-flows / Step 1: the browser checks its caches | Distinguish HTTP cache, DNS cache and existing connection. | Trace cold versus warm visits without asserting one universal cache order. | CACHE; BROWSER |
| 51 | key-flows / Step 2: DNS lookup | Trace resolved address or referral. | Diagnose cached negative answers versus connection failure. | DNS; NEG |
| 52 | key-flows / Step 3: TCP connection (HTTP/1.1 and HTTP/2) | Include route/next-hop resolution before transport. | Explain reused connections and HTTP/3 alternate path. | TCP; ARP; H3 |
| 53 | key-flows / Step 4: TLS handshake for HTTPS | Trace functional handshake and certificate check. | Explain reuse/resumption assumptions without fixed total RTT promises. | TLS |
| 54 | key-flows / Step 5: HTTP request and response | Trace headers, body and status. | Explain redirects, validation and ambiguous timeout outcomes. | HTTP; CACHE |
| 55 | key-flows / Step 6: rendering | Explain parsing, further asset requests and painting. | Separate network wait from main-thread/rendering delay. | BROWSER |
| 56 | system-design-concepts / Load balancer | Compare round robin, least connections and hash. | Distinguish health checks, load skew and failure detection delay. | LB; ALB |
| 57 | system-design-concepts / Layer 4 and layer 7 balancing | Compare transport connection and HTTP-aware routing. | Discuss TLS passthrough versus termination and per-request decisions. | ALB; B |
| 58 | system-design-concepts / Reverse proxy | Trace client-to-proxy and proxy-to-backend legs. | State backend TLS and identity assumptions; avoid speed absolutes. | ALB; LB |
| 59 | system-design-concepts / CDN | Explain cache hit/miss and origin. | Discuss invalidation, dynamic routing and topology-dependent placement. | CACHE; B; CDN-specific source needed |
| 60 | system-design-concepts / Caching layers | Identify browser, edge, proxy and application storage. | Specify policy ownership and personalized-content boundaries. | CACHE |
| 61 | system-design-concepts / Putting it together | Trace one request and locate each responsibility. | Diagnose the failing stage with evidence and justify which layers are needed. | DNS; ALB; BROWSER |

## Justified additions and integration

Prefer extending the existing ten notes over adding sections to navigation. These are seven proposed learning units, not a demand for seven new files.

1. **Latency, bandwidth and throughput** in basics: placement learners should compare transfer time and round-trip delay; experienced learners should identify which stage dominates a slow page. The BROWSER reference makes latency a concrete part of loading behavior. Add a separately sourced worked bandwidth calculation before publishing numeric throughput claims.
2. **IPv6 configuration and neighbor discovery** in IP addressing: placement learners should know that IPv6 does not simply reuse ARP; experienced learners should explain router advertisements and address configuration. ND and SLAAC close a visible IPv4-only gap.
3. **TCP byte-stream framing and socket lifecycle** in transport: placement learners should explain why two writes do not define two received messages; experienced learners should discuss framing, partial reads/writes and half-close. TCP supplies the stream/close foundation; source the language/runtime socket API before teaching exact return-value rules.
4. **MTU, MSS and path MTU** beside fragmentation: placement learners should distinguish packet capacity from TCP data size; experienced learners should compare oversized-packet handling. V6 §5 and TCP §§3.7.1–3.7.2 are the starting points; add a direct PMTUD reference for detailed troubleshooting.
5. **DNS negative caching and EDNS** within existing caching/transport topics: placement learners distinguish missing names from transient lookup failure; experienced learners explain cached misses and payload-size choices. NEG and EDNS justify both additions without duplicating the DNS walkthrough.
6. **Cross-origin browser requests** within HTTP cookies/sessions: placement learners should identify origin and preflight; experienced learners should explain credentialed requests and cookie attributes. CORS and COOKIE justify a compact applied example, avoiding a separate browser-security course.
7. **Network diagnosis, deadlines and retry decisions** in key flows: placement learners should choose a stage to investigate when a URL fails; experienced learners should separate lookup, connect, TLS and response timing and consider whether retry duplicates work. HTTP §9.2.2 and H3 §4.1.1 justify the retry question. Exact tool flags, backoff algorithms and runtime timeout semantics need their own official sources before teaching them.

## Corrections and sourcing gates for authoring

- Preserve the verified 2026 TLS update: RFC 9846's abstract explicitly says it obsoletes 8446. The old batch B admission that 9846 had not been opened is resolved by this read. Do not claim the protocol version changed: it is still TLS 1.3.
- Remove unsupported interview-frequency superlatives. Candidate reports support examples only.
- Do not teach subtract-two as universal; include the /31 case (P31), and explain /32 as a host prefix (CIDR).
- Replace “DNS is only UDP except for zone transfers” and universal 512-byte statements with DNST/EDNS behavior. Existing “original design UDP only” material needs correction against RFC 1035 before republication; this source was not newly re-read in this pass.
- Keep Reno arithmetic explicitly scoped (CC). Correct the RTO formula and SHOULD-versus-MUST wording against RTO rather than describing the minimum as an unconditional property of every real system.
- Explain transport delivery versus application completion and TCP message boundaries. A successful byte delivery or an ACK does not prove a business operation finished.
- Explain HTTP method semantics and conditional requests from HTTP, with cache storage/reuse from CACHE. Do not imply identical status codes are required for idempotence.
- Explain HTTP/1.1 WebSocket Upgrade separately from HTTP/2 extended CONNECT (WS2). Do not call HTTP/2 multiplexing a cure for TCP ordering.
- Qualify topology, VPN encryption, anycast locality, IP-hash persistence and layer-performance absolutes. LB explicitly has an unavailable-server exception. Dedicated VPN/anycast sources remain needed before strengthening those claims.
- Avoid copying the existing statement that every application cache follows Cache-Control/ETag. Those are HTTP rules; application cache behavior requires application policy.
- The generic Cisco computer-network URL returned an access error; it is not evidence. The successfully accessed switch comparison supports device basics, but does not independently verify every legacy topology or all geographic network classifications.
- Retain inherited references for email, FTP, routing and defense vocabulary until individually checked during authoring. Do not mark these newly verified merely because related RFCs were read.

## Evidence and reuse notes

All findings are paraphrases; no source passages or figures were copied. RFC pages show IETF/Internet Society notices; consult each RFC's legal notice for reuse of actual text or code. MDN is used as browser documentation, not as a hiring-frequency source. Cisco, AWS, nginx and Amazon documentation is cited for facts and not reproduced. Candidate accounts are attributed reports, not employer policy or a promise about future questions. Research scope excludes cryptanalysis and attack development.

## Authoring ledger and resolved sourcing tasks

The runtime clock confirmed 22 December 2026; the initial research helper's mistaken date has been corrected. The current ledger below supplements the pre-authoring brief. Relevant passages were consulted during authoring; identifiers here are the ones used by the current field/section checks in CONTENT_REGISTER.json. The initial A/B/inherited routes above are not the final claim-check status.

The author retained all ten sections and all 61 topics, adding nine topics within the supported section limits (70 total). The seven integrated recommendations above split into nine teaching topics: IPv6 and MTU are separate in IP addressing; EDNS stays inside DNS transport; CORS stays inside HTTP cookies/sessions; /31, /32 and VLSM gain a subnet topic; VLAN scope gains a device topic. No new navigation section was justified. Every topic has an original follow-up question and answer; no employer question text was copied.

Resolved source gaps include VPN separation versus encryption (VPN), routing-selected anycast (ANYCAST), topology models (TOPOLOGY), VLAN and firewall scope (VLAN/FIREWALL), Python 3.14 socket/verification behavior (SOCKET/SSL), partial reads and empty datagrams (RECV), MTU/MSS (PMTU/PLPMTU/TCP), bounded retries (RETRY), classic DNS transport (DNSWIRE/DNST), CNAME/MX details (DNSCLARIFY), controlled stale answers (STALEDNS), and email/file/routing references. RFC 9846 was actually read and remains correctly identified as the July 2026 replacement for 8446; the protocol is still TLS 1.3.

The NIST publication landing page was accessible but its PDF was unavailable through the web tool; it is not a verified technical source here. The Cisco firewall reference was used instead. The initial generic Cisco URL and first RFC 959 URL attempt failed; the available topology/switch references and RFC 0959 redirect supplied the relevant passages. Unrelated fetched RFC pages are not used as evidence. All new explanations are restated in PrepStack's own words. No copied figures, protocol implementation or attack demonstration is added.

| ID | Primary reference | Read scope / qualification |
| --- | --- | --- |
| LAY | [Reference](https://www.rfc-editor.org/rfc/rfc1122.html) | 1.1.3 Internet protocol layers; RFC 1122; named passages read 22 December 2026 |
| CIDR | [Reference](https://www.rfc-editor.org/rfc/rfc4632.html) | 3–4 prefixes, allocation and aggregation; RFC 4632; named passages read 22 December 2026 |
| P31 | [Reference](https://www.rfc-editor.org/rfc/rfc3021.html) | 2.1 point-to-point host-address interpretation; RFC 3021; named passages read 22 December 2026 |
| V4 | [Reference](https://www.rfc-editor.org/rfc/rfc1812.html) | 4.2.2.5–4.2.2.9 header checksum, fragmentation, TTL; 5.2 forwarding; RFC 1812; named passages read 22 December 2026 |
| PRIVATE | [Reference](https://www.rfc-editor.org/rfc/rfc1918.html) | 3 private ranges and routing scope; RFC 1918; named passages read 22 December 2026 |
| NAT | [Reference](https://www.rfc-editor.org/rfc/rfc2663.html) | 2–4 terminology, sessions, basic NAT and NAPT; RFC 2663; named passages read 22 December 2026 |
| LINKLOCAL | [Reference](https://www.rfc-editor.org/rfc/rfc3927.html) | 1–2 scope, configuration and forwarding limits; RFC 3927; named passages read 22 December 2026 |
| V6 | [Reference](https://www.rfc-editor.org/rfc/rfc8200.html) | 3–5 base header, extension headers, source fragmentation and packet size; RFC 8200; named passages read 22 December 2026 |
| ND | [Reference](https://www.rfc-editor.org/rfc/rfc4861.html) | 2–4 neighbours, routers and discovery; RFC 4861; named passages read 22 December 2026 |
| SLAAC | [Reference](https://www.rfc-editor.org/rfc/rfc4862.html) | 4–5 address formation, lifetimes and duplicate detection; RFC 4862; named passages read 22 December 2026 |
| DHCP | [Reference](https://www.rfc-editor.org/rfc/rfc2131.html) | 3.1 and 4.4 client allocation, renewal and rebinding; RFC 2131; named passages read 22 December 2026 |
| ARP | [Reference](https://www.rfc-editor.org/rfc/rfc826.html) | Packet generation and reception; Ethernet address resolution; RFC 826; named passages read 22 December 2026 |
| V6ADDR | [Reference](https://www.rfc-editor.org/rfc/rfc4291.html) | 2.2 and 2.5.6 notation and link-local scope; RFC 4291; named passages read 22 December 2026 |
| DNSCLARIFY | [Reference](https://www.rfc-editor.org/rfc/rfc2181.html) | 10 aliases, CNAME coexistence and canonical MX targets; RFC 2181; named passages read 22 December 2026 |
| STALEDNS | [Reference](https://www.rfc-editor.org/rfc/rfc8767.html) | 4–7 explicitly controlled serve-stale behavior; RFC 8767; named passages read 22 December 2026 |
| H2 | [Reference](https://www.rfc-editor.org/rfc/rfc9113.html) | 1 and 4 streams, multiplexing and header compression; RFC 9113; named passages read 22 December 2026 |
| FTPS | [Reference](https://www.rfc-editor.org/rfc/rfc4217.html) | 2–4 FTP secured using TLS; RFC 4217; named passages read 22 December 2026 |
| SSHARCH | [Reference](https://www.rfc-editor.org/rfc/rfc4251.html) | 4 server authentication and protocol architecture; RFC 4251; named passages read 22 December 2026 |
| TCP | [Reference](https://www.rfc-editor.org/rfc/rfc9293.html) | 2.2 and 3.3–3.9 byte stream, sequence space, connections, segmentation and close; RFC 9293; named passages read 22 December 2026 |
| UDP | [Reference](https://www.rfc-editor.org/rfc/rfc8085.html) | 3.1–3.3 congestion, message size and reliability responsibilities; RFC 8085; named passages read 22 December 2026 |
| CC | [Reference](https://www.rfc-editor.org/rfc/rfc5681.html) | 2–3 receive/congestion windows and classical Reno recovery; RFC 5681; named passages read 22 December 2026 |
| RTO | [Reference](https://www.rfc-editor.org/rfc/rfc6298.html) | 2–3 timer equation, recommended floor and sample ambiguity; RFC 6298; named passages read 22 December 2026 |
| PMTU | [Reference](https://www.rfc-editor.org/rfc/rfc1191.html) | 2–3 IPv4 DF feedback and path-size discovery; RFC 1191; named passages read 22 December 2026 |
| PLPMTU | [Reference](https://www.rfc-editor.org/rfc/rfc8899.html) | 3–4 MTU terminology and datagram packetization-layer discovery; RFC 8899; named passages read 22 December 2026 |
| PERF | [Reference](https://www.rfc-editor.org/rfc/rfc6349.html) | 2–3 RTT, bottleneck and bandwidth-delay product; RFC 6349; named passages read 22 December 2026 |
| DNS | [Reference](https://www.rfc-editor.org/rfc/rfc1034.html) | 3.1, 3.6 and 4.3 name hierarchy, aliases, recursive/referral algorithm; RFC 1034; named passages read 22 December 2026 |
| DNSWIRE | [Reference](https://www.rfc-editor.org/rfc/rfc1035.html) | 2.3.4, 3.2–3.3 and 4.2 encoding, records, UDP and TCP; RFC 1035; named passages read 22 December 2026 |
| DNST | [Reference](https://www.rfc-editor.org/rfc/rfc7766.html) | 4–6 required TCP support, TC retry, reuse and framing; RFC 7766; named passages read 22 December 2026 |
| EDNS | [Reference](https://www.rfc-editor.org/rfc/rfc6891.html) | 1 and 6.2.3 extended UDP payload advertisement; RFC 6891; named passages read 22 December 2026 |
| NEG | [Reference](https://www.rfc-editor.org/rfc/rfc2308.html) | 2–5 NXDOMAIN/NODATA and SOA-derived negative cache lifetime; RFC 2308; named passages read 22 December 2026 |
| HTTP | [Reference](https://www.rfc-editor.org/rfc/rfc9110.html) | 9.2–9.3 methods; 13 preconditions; 15 statuses; RFC 9110; named passages read 22 December 2026 |
| H1 | [Reference](https://www.rfc-editor.org/rfc/rfc9112.html) | 6–7 message boundaries; 9.3 persistence and pipelining; RFC 9112; named passages read 22 December 2026 |
| CACHE | [Reference](https://www.rfc-editor.org/rfc/rfc9111.html) | 3–5 cache eligibility, validation, Vary and Cache-Control; RFC 9111; named passages read 22 December 2026 |
| PATCH | [Reference](https://www.rfc-editor.org/rfc/rfc5789.html) | 2 partial changes and idempotence; RFC 5789; named passages read 22 December 2026 |
| RATE | [Reference](https://www.rfc-editor.org/rfc/rfc6585.html) | 4 status 429; RFC 6585; named passages read 22 December 2026 |
| TLS | [Reference](https://www.rfc-editor.org/rfc/rfc9846.html) | 1–2 TLS 1.3 purpose, current specification and normal handshake; secure use only; RFC 9846; named passages read 22 December 2026 |
| H3 | [Reference](https://www.rfc-editor.org/rfc/rfc9114.html) | 1–4 QUIC mapping and stream behavior; RFC 9114; named passages read 22 December 2026 |
| QUIC | [Reference](https://www.rfc-editor.org/rfc/rfc9000.html) | 1–2 reliable streams over UDP and shared transport; RFC 9000; named passages read 22 December 2026 |
| WS | [Reference](https://www.rfc-editor.org/rfc/rfc6455.html) | 1 and 4 HTTP/1.1 handshake and two-way messages; RFC 6455; named passages read 22 December 2026 |
| WS2 | [Reference](https://www.rfc-editor.org/rfc/rfc8441.html) | 4–5 HTTP/2 extended CONNECT; RFC 8441; named passages read 22 December 2026 |
| SMTP | [Reference](https://www.rfc-editor.org/rfc/rfc5321.html) | 2 and 5 mail delivery, relay and MX processing; RFC 5321; named passages read 22 December 2026 |
| SUBMIT | [Reference](https://www.rfc-editor.org/rfc/rfc6409.html) | 3.1 and 4.3 submission and authentication; RFC 6409; named passages read 22 December 2026 |
| POP | [Reference](https://www.rfc-editor.org/rfc/rfc1939.html) | 3, 5 and 6 retrieval, DELE and UPDATE; RFC 1939; named passages read 22 December 2026 |
| IMAP | [Reference](https://www.rfc-editor.org/rfc/rfc9051.html) | 1–2 mailbox, messages and transport; RFC 9051; named passages read 22 December 2026 |
| MAILTLS | [Reference](https://www.rfc-editor.org/rfc/rfc8314.html) | 3 implicit-TLS POP/IMAP/submission ports and verified protection; RFC 8314; named passages read 22 December 2026 |
| FTP | [Reference](https://www.rfc-editor.org/rfc/rfc959.html) | 2.3 and 3.2 control versus data connection; RFC 959; named passages read 22 December 2026 |
| SSH | [Reference](https://www.rfc-editor.org/rfc/rfc4253.html) | 1 and 4 secure transport and connection use; RFC 4253; named passages read 22 December 2026 |
| RIP | [Reference](https://www.rfc-editor.org/rfc/rfc2453.html) | 3.2, 3.4 and 3.8 hop metric, timeout and updates; RFC 2453; named passages read 22 December 2026 |
| OSPF | [Reference](https://www.rfc-editor.org/rfc/rfc2328.html) | 1–3 link-state topology and area-scoped databases; RFC 2328; named passages read 22 December 2026 |
| BGP | [Reference](https://www.rfc-editor.org/rfc/rfc4271.html) | 1, 3 and 9 reachability, TCP and policy; RFC 4271; named passages read 22 December 2026 |
| VPN | [Reference](https://www.rfc-editor.org/rfc/rfc4026.html) | 3 provider VPN scope; virtual connectivity does not itself promise encryption; RFC 4026; named passages read 22 December 2026 |
| ANYCAST | [Reference](https://www.rfc-editor.org/rfc/rfc4786.html) | 2–4 routing-selected service locations and stateful-flow considerations; RFC 4786; named passages read 22 December 2026 |
| SYNDEF | [Reference](https://www.rfc-editor.org/rfc/rfc4987.html) | 1–2 and 3 mitigation overview; conceptual defense only; RFC 4987; named passages read 22 December 2026 |
| COOKIE | [Reference](https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/Cookies) | Creation, lifetime, Secure/HttpOnly/SameSite and browser localhost qualifications; Primary reference passages accessed 22 December 2026; version-specific behavior scoped in the lesson |
| CORS | [Reference](https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/CORS) | Functional overview, preflight and credentialed response access; Primary reference passages accessed 22 December 2026; version-specific behavior scoped in the lesson |
| BROWSER | [Reference](https://developer.mozilla.org/en-US/docs/Web/Performance/Guides/How_browsers_work) | Navigation, parsing and render stages; illustrative browser flow; Primary reference passages accessed 22 December 2026; version-specific behavior scoped in the lesson |
| DEVICE | [Reference](https://www.cisco.com/site/us/en/learn/topics/small-business/network-switch-how.html) | Device role comparison; switch versus router/hub; Primary reference passages accessed 22 December 2026; version-specific behavior scoped in the lesson |
| TOPOLOGY | [Reference](https://www.ibm.com/think/topics/network-topology) | Physical/logical topology; star, bus, ring, mesh, tree and hybrid; Primary reference passages accessed 22 December 2026; version-specific behavior scoped in the lesson |
| VLAN | [Reference](https://www.cisco.com/c/en/us/td/docs/switches/lan/catalyst9300/software/release/17-12/configuration_guide/vlan/b_1712_vlan_9300_cg/configuring_vlans.html) | VLANs, broadcast scope, routing between groups; IOS XE 17.12 guide; Primary reference passages accessed 22 December 2026; version-specific behavior scoped in the lesson |
| PORTS | [Reference](https://www.iana.org/assignments/service-names-port-numbers/) | System/user/dynamic ranges and named service assignments; registry last updated 18 December 2026; Primary reference passages accessed 22 December 2026; version-specific behavior scoped in the lesson |
| SOCKET | [Reference](https://docs.python.org/3.14/library/socket.html) | Socket endpoints, accept, recv, sendall, timeouts and shutdown; Python 3.14; Primary reference passages accessed 22 December 2026; version-specific behavior scoped in the lesson |
| SSL | [Reference](https://docs.python.org/3.14/library/ssl.html) | Default verification contexts, hostname validation and TLS version selection; Python 3.14; Primary reference passages accessed 22 December 2026; version-specific behavior scoped in the lesson |
| LINUXTCP | [Reference](https://man7.org/linux/man-pages/man7/tcp.7.html) | Linux byte stream, socket API and keepalive options; not every kernel default; Primary reference passages accessed 22 December 2026; version-specific behavior scoped in the lesson |
| RECV | [Reference](https://man7.org/linux/man-pages/man2/recv.2.html) | Short reads, stream EOF, empty datagrams and errors; Primary reference passages accessed 22 December 2026; version-specific behavior scoped in the lesson |
| RETRY | [Reference](https://aws.amazon.com/builders-library/timeouts-retries-and-backoff-with-jitter/) | Timeout scope, bounded retries, side effects, overload and jitter; engineering guidance; Primary reference passages accessed 22 December 2026; version-specific behavior scoped in the lesson |
| LB | [Reference](https://nginx.org/en/docs/http/load_balancing.html) | Methods, affinity and passive versus active checking; nginx product-specific; Primary reference passages accessed 22 December 2026; version-specific behavior scoped in the lesson |
| ALB | [Reference](https://docs.aws.amazon.com/elasticloadbalancing/latest/application/target-group-health-checks.html) | Health state transitions and explicitly documented all-unhealthy fail-open; Primary reference passages accessed 22 December 2026; version-specific behavior scoped in the lesson |
| CDN | [Reference](https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/HowCloudFrontWorks.html) | Edge cache hits, origin misses and dynamic forwarding; CloudFront example; Primary reference passages accessed 22 December 2026; version-specific behavior scoped in the lesson |
| SFTP | [Reference](https://www.openssh.org/manual.html) | OpenSSH manual index: SFTP file transfer over SSH; no remote session executed; Primary reference passages accessed 22 December 2026; version-specific behavior scoped in the lesson |
| FIREWALL | [Reference](https://www.cisco.com/site/us/en/learn/topics/security/what-is-a-firewall.html) | Types and mechanics: packet rules, stateful inspection and application-aware controls; Primary reference passages accessed 22 December 2026; version-specific behavior scoped in the lesson |

## Current topic and follow-up coverage

P/E learning goals in the initial 61-row map remain applicable. The nine added topics teach a plain explanation and worked example first, then an implementation/design failure case. This table binds current canonical IDs and original follow-ups to the versioned primary routes. Full field text and hashes are in the register; these 330 checks group fields and section objects, rather than pretending to be 330 separate atomic facts.

| Assigned topic ID | Original follow-up | Primary IDs |
| --- | --- | --- |
| cn-basics/node-link-and-protocol | Can correct bytes still be rejected? | LAY, DEVICE, TOPOLOGY, VPN, ANYCAST, PERF, DHCP |
| cn-basics/topologies | Does a star drawing prove the service is redundant? | LAY, DEVICE, TOPOLOGY, VPN, ANYCAST, PERF, DHCP |
| cn-basics/types-of-networks-by-size | Can a WAN link be faster than a LAN link? | LAY, DEVICE, TOPOLOGY, VPN, ANYCAST, PERF, DHCP |
| cn-basics/intranet-extranet-and-vpn | Does joining the VPN grant access to every service? | LAY, DEVICE, TOPOLOGY, VPN, ANYCAST, PERF, DHCP |
| cn-basics/unicast-broadcast-multicast-and-anycast | Does anycast guarantee the geographically closest server? | LAY, DEVICE, TOPOLOGY, VPN, ANYCAST, PERF, DHCP |
| cn-basics/latency-bandwidth-and-throughput | Will doubling bandwidth halve a small API request's latency? | PERF, TCP, BROWSER |
| cn-osi-tcpip-models/why-layers | Why can a request fail above a working IP path? | LAY, DEVICE, V4, ARP, TCP, V6 |
| cn-osi-tcpip-models/the-seven-osi-layers | Where does TLS fit? | LAY, DEVICE, V4, ARP, TCP, V6 |
| cn-osi-tcpip-models/the-four-tcp-ip-layers | Is a five-layer textbook model necessarily wrong? | LAY, DEVICE, V4, ARP, TCP, V6 |
| cn-osi-tcpip-models/encapsulation | Must every IPv4 field remain unchanged at a router? | LAY, DEVICE, V4, ARP, TCP, V6 |
| cn-osi-tcpip-models/where-devices-and-protocols-sit | Can the same device switch and route? | LAY, DEVICE, V4, ARP, TCP, V6 |
| cn-ip-addressing/ipv4-and-ipv6 | Does having an IPv6 address mean an application is reachable? | V4, V6, V6ADDR, PRIVATE, LINKLOCAL, NAT, DHCP, ARP, ND, SLAAC, TCP, PMTU, PLPMTU |
| cn-ip-addressing/private-public-and-special-addresses | Is every non-private address a usable public server? | V4, V6, V6ADDR, PRIVATE, LINKLOCAL, NAT, DHCP, ARP, ND, SLAAC, TCP, PMTU, PLPMTU |
| cn-ip-addressing/nat | What happens when a translation mapping expires? | V4, V6, V6ADDR, PRIVATE, LINKLOCAL, NAT, DHCP, ARP, ND, SLAAC, TCP, PMTU, PLPMTU |
| cn-ip-addressing/dhcp | Must a renewal restart the complete broadcast exchange? | V4, V6, V6ADDR, PRIVATE, LINKLOCAL, NAT, DHCP, ARP, ND, SLAAC, TCP, PMTU, PLPMTU |
| cn-ip-addressing/arp-and-icmp | Will failed ping prove the web server is down? | V4, V6, V6ADDR, PRIVATE, LINKLOCAL, NAT, DHCP, ARP, ND, SLAAC, TCP, PMTU, PLPMTU |
| cn-ip-addressing/ipv4-header-and-fragmentation | Can every oversized IPv4 packet be fragmented by a router? | V4, V6, V6ADDR, PRIVATE, LINKLOCAL, NAT, DHCP, ARP, ND, SLAAC, TCP, PMTU, PLPMTU |
| cn-ip-addressing/ipv6-neighbour-discovery-and-address-configuration | Does SLAAC supply every network setting on its own? | ND, SLAAC, V6, V6ADDR |
| cn-ip-addressing/mtu-mss-and-path-discovery | Why can a tunnel work for small messages and stall for larger ones? | TCP, V6, PMTU, PLPMTU |
| cn-subnetting/what-a-prefix-means | Why does a /32 beat a /0 route? | CIDR, P31, PRIVATE, VLAN |
| cn-subnetting/mask-network-broadcast-and-host-count | When is subtracting two wrong? | CIDR, P31, PRIVATE, VLAN |
| cn-subnetting/finding-the-subnet-of-an-address | Does sharing a prefix guarantee communication? | CIDR, P31, PRIVATE, VLAN |
| cn-subnetting/splitting-a-network | Can the next subnet start at any free-looking address? | CIDR, P31, PRIVATE, VLAN |
| cn-subnetting/route-aggregation | Can any neighbouring blocks be summarized exactly? | CIDR, P31, PRIVATE, VLAN |
| cn-subnetting/why-subnet-at-all | Will two IP prefixes on one switch provide isolation? | CIDR, P31, PRIVATE, VLAN |
| cn-subnetting/vlsm-point-to-point-links-and-host-routes | Can 192.0.2.32/26 be the next independent /26 after 192.0.2.0/26? | CIDR, P31 |
| cn-transport-layer/ports-and-sockets | Why can many clients share server port 443? | TCP, PORTS, UDP, CC, RTO, SOCKET, RECV, LINUXTCP, RETRY |
| cn-transport-layer/tcp-against-udp | Does a successful TCP send prove the user action completed? | TCP, PORTS, UDP, CC, RTO, SOCKET, RECV, LINUXTCP, RETRY |
| cn-transport-layer/three-way-handshake | Why acknowledge the server sequence number too? | TCP, PORTS, UDP, CC, RTO, SOCKET, RECV, LINUXTCP, RETRY |
| cn-transport-layer/closing-a-connection | Can one side keep receiving after it stops sending? | TCP, PORTS, UDP, CC, RTO, SOCKET, RECV, LINUXTCP, RETRY |
| cn-transport-layer/reliability-timeout-and-fast-retransmit | Does a timeout tell which component failed? | TCP, PORTS, UDP, CC, RTO, SOCKET, RECV, LINUXTCP, RETRY |
| cn-transport-layer/flow-control-and-congestion-control | If cwnd is ten segments, can ten more be sent? | TCP, PORTS, UDP, CC, RTO, SOCKET, RECV, LINUXTCP, RETRY |
| cn-transport-layer/tcp-message-framing-and-socket-lifecycle | Why check the length before reading the message body? | TCP, SOCKET, RECV |
| cn-transport-layer/deadlines-retries-and-keepalive | Can the retry use a new idempotency key? | RETRY, HTTP, LINUXTCP, SOCKET |
| cn-http-https-tls/request-response-and-statelessness | Does connection reuse make HTTP sessions automatic? | HTTP, H1, H2, CACHE, PATCH, RATE, COOKIE, CORS, TLS, H3, QUIC, WS, WS2, SSL |
| cn-http-https-tls/methods-safe-and-idempotent | Can repeated DELETE return 204 then 404 and remain idempotent? | HTTP, H1, H2, CACHE, PATCH, RATE, COOKIE, CORS, TLS, H3, QUIC, WS, WS2, SSL |
| cn-http-https-tls/status-codes | Should a caller retry every 5xx response? | HTTP, H1, H2, CACHE, PATCH, RATE, COOKIE, CORS, TLS, H3, QUIC, WS, WS2, SSL |
| cn-http-https-tls/cookies-and-sessions | Is cross-origin the same as cross-site? | HTTP, H1, H2, CACHE, PATCH, RATE, COOKIE, CORS, TLS, H3, QUIC, WS, WS2, SSL |
| cn-http-https-tls/caching | Can a logged-in response be shared just because it has an ETag? | HTTP, H1, H2, CACHE, PATCH, RATE, COOKIE, CORS, TLS, H3, QUIC, WS, WS2, SSL |
| cn-http-https-tls/https-and-tls | Does a valid certificate prove the website content is honest? | HTTP, H1, H2, CACHE, PATCH, RATE, COOKIE, CORS, TLS, H3, QUIC, WS, WS2, SSL |
| cn-http-https-tls/http-1-1-http-2-and-http-3 | Can an HTTP/3 loss still slow several requests? | HTTP, H1, H2, CACHE, PATCH, RATE, COOKIE, CORS, TLS, H3, QUIC, WS, WS2, SSL |
| cn-http-https-tls/websocket | When is server-sent events or polling reasonable instead? | HTTP, H1, H2, CACHE, PATCH, RATE, COOKIE, CORS, TLS, H3, QUIC, WS, WS2, SSL |
| cn-dns-email/what-dns-is | Is a domain identical to one zone? | DNS, DNSWIRE, DNSCLARIFY, STALEDNS, DNST, EDNS, NEG, SMTP, SUBMIT, POP, IMAP, MAILTLS, FTP, FTPS, SSH, SSHARCH, SFTP |
| cn-dns-email/how-a-lookup-works | Does every lookup visit root, TLD and authority? | DNS, DNSWIRE, DNSCLARIFY, STALEDNS, DNST, EDNS, NEG, SMTP, SUBMIT, POP, IMAP, MAILTLS, FTP, FTPS, SSH, SSHARCH, SFTP |
| cn-dns-email/record-types | Does a reverse PTR prove control of the forward name? | DNS, DNSWIRE, DNSCLARIFY, STALEDNS, DNST, EDNS, NEG, SMTP, SUBMIT, POP, IMAP, MAILTLS, FTP, FTPS, SSH, SSHARCH, SFTP |
| cn-dns-email/caching-and-ttl | Does changing the authoritative TTL rewrite existing caches? | DNS, DNSWIRE, DNSCLARIFY, STALEDNS, DNST, EDNS, NEG, SMTP, SUBMIT, POP, IMAP, MAILTLS, FTP, FTPS, SSH, SSHARCH, SFTP |
| cn-dns-email/dns-transport | Does a UDP answer above 512 bytes violate DNS? | DNS, DNSWIRE, DNSCLARIFY, STALEDNS, DNST, EDNS, NEG, SMTP, SUBMIT, POP, IMAP, MAILTLS, FTP, FTPS, SSH, SSHARCH, SFTP |
| cn-dns-email/email-smtp-pop3-and-imap | Does accepting SMTP mean the user read the message? | DNS, DNSWIRE, DNSCLARIFY, STALEDNS, DNST, EDNS, NEG, SMTP, SUBMIT, POP, IMAP, MAILTLS, FTP, FTPS, SSH, SSHARCH, SFTP |
| cn-dns-email/ftp-and-ssh | Are SFTP and FTPS interchangeable names? | DNS, DNSWIRE, DNSCLARIFY, STALEDNS, DNST, EDNS, NEG, SMTP, SUBMIT, POP, IMAP, MAILTLS, FTP, FTPS, SSH, SSHARCH, SFTP |
| cn-dns-email/negative-dns-caching-and-lookup-failures | Why can a newly created record still appear absent? | NEG, DNS |
| cn-devices-routing-security/hub-switch-and-router | What does an unknown destination MAC make a switch do? | DEVICE, VLAN, RIP, OSPF, BGP, ARP, TLS, SYNDEF, FIREWALL |
| cn-devices-routing-security/router-against-gateway | Must an off-link packet change its destination IP to the gateway? | DEVICE, VLAN, RIP, OSPF, BGP, ARP, TLS, SYNDEF, FIREWALL |
| cn-devices-routing-security/routing-protocols | Does the shortest AS path always win in BGP? | DEVICE, VLAN, RIP, OSPF, BGP, ARP, TLS, SYNDEF, FIREWALL |
| cn-devices-routing-security/firewalls | Is allowing TCP/443 enough to validate an API user? | DEVICE, VLAN, RIP, OSPF, BGP, ARP, TLS, SYNDEF, FIREWALL |
| cn-devices-routing-security/proxies | Is the proxy-to-origin hop automatically encrypted? | DEVICE, VLAN, RIP, OSPF, BGP, ARP, TLS, SYNDEF, FIREWALL |
| cn-devices-routing-security/common-attacks | Can HTTPS guarantee availability during resource overload? | DEVICE, VLAN, RIP, OSPF, BGP, ARP, TLS, SYNDEF, FIREWALL |
| cn-devices-routing-security/vlans-and-broadcast-boundaries | Will an IP subnet mask change an Ethernet frame's VLAN? | VLAN, DEVICE |
| cn-key-flows/step-1-the-browser-checks-its-caches | Can a cache hit still require a network request? | BROWSER, DNS, TCP, ARP, ND, TLS, HTTP, CACHE, H3, SSL, RETRY |
| cn-key-flows/step-2-dns-lookup | Why might IPv6 failure not break a dual-stack page? | BROWSER, DNS, TCP, ARP, ND, TLS, HTTP, CACHE, H3, SSL, RETRY |
| cn-key-flows/step-3-tcp-connection-http-1-1-and-http-2 | Can neighbour discovery happen before DNS packets leave? | BROWSER, DNS, TCP, ARP, ND, TLS, HTTP, CACHE, H3, SSL, RETRY |
| cn-key-flows/step-4-tls-handshake-for-https | Should disabling certificate checks repair a connection? | BROWSER, DNS, TCP, ARP, ND, TLS, HTTP, CACHE, H3, SSL, RETRY |
| cn-key-flows/step-5-http-request-and-response | Is every redirect another complete cold setup? | BROWSER, DNS, TCP, ARP, ND, TLS, HTTP, CACHE, H3, SSL, RETRY |
| cn-key-flows/step-6-rendering | Does receiving the HTML mean the user can interact? | BROWSER, DNS, TCP, ARP, ND, TLS, HTTP, CACHE, H3, SSL, RETRY |
| cn-key-flows/diagnosing-a-slow-or-failed-request | What does a fast 403 response tell you? | BROWSER, HTTP, SSL, RETRY |
| cn-system-design-concepts/load-balancer | Will every unhealthy target always be excluded? | LB, ALB, CDN, ANYCAST, CACHE, HTTP, TLS |
| cn-system-design-concepts/layer-4-and-layer-7-balancing | Does session affinity preserve in-memory sessions on failure? | LB, ALB, CDN, ANYCAST, CACHE, HTTP, TLS |
| cn-system-design-concepts/reverse-proxy | What changes at a TLS-terminating proxy? | LB, ALB, CDN, ANYCAST, CACHE, HTTP, TLS |
| cn-system-design-concepts/cdn | Can a CDN handle more than static files? | LB, ALB, CDN, ANYCAST, CACHE, HTTP, TLS |
| cn-system-design-concepts/caching-layers | Will Cache-Control automatically expire an application cache? | LB, ALB, CDN, ANYCAST, CACHE, HTTP, TLS |
| cn-system-design-concepts/putting-it-together | What if the edge misses or the origin fails? | LB, ALB, CDN, ANYCAST, CACHE, HTTP, TLS |

## Executed examples and limits

`wsl -d PrepStackOSCheck --exec python3 /mnt/c/Users/sahilsameer/Desktop/prepstack/docs/content/checks/cn-check.py` passed 1,340 assertions: 300 seeded IPv4 cases (seed 330022), retained subnet/mesh/sequence/RTO/congestion/MTU/delay arithmetic, and owned loopback fixtures. Runtime: Python 3.14.11 on Alpine 3.25.1/musl under WSL 2 kernel 6.6.87.2-microsoft-standard-WSL2, with OpenSSL 3.5.10. [Checker](../checks/cn-check.py) and [saved output](../checks/cn-check-output.txt).

The IPv4 oracle is Python ipaddress, compared with integer block arithmetic, including /0, /31 and /32. The socket fixtures check byte streams, independent close directions, message truncation, timeout versus EOF, UDP message boundaries and an empty datagram. The HTTP fixture tests persistent GET and matching/nonmatching ETag responses. Its policy is explicit fixture code, not a browser cache implementation or full HTTP conformance test. The DNS fixture tests one encoded A query/answer over UDP and two-byte-length-prefixed TCP; it does not implement a recursive resolver, EDNS negotiation or negative caching. Negative TTL is checked arithmetic.

The exact fenced Python lesson runs as a separate process and prints hello. The HTTPS fixture uses established Python/OpenSSL libraries, verifies a disposable localhost certificate, exchanges TLS 1.3 data, and rejects a wrong hostname and untrusted issuer. Test certificates/keys exist only in automatically cleaned guest temporary storage. OpenSSL was added only to the retained isolated VM; there is no new application package or production certificate. An initial fixture queried getpeername after peer shutdown and another assumed HTTPConnection supported a context manager; both were corrected before the passing run. No production behavior was changed to accommodate the fixtures.

No public service probes, external mail/SSH session, packet capture, WAN/CDN measurement, router/VLAN reconfiguration, physical MTU failure, HTTP/2/3 implementation test, full DNS resolver, cryptanalysis or attack execution ran. Standalone sample headers/protocol messages and architecture traces are illustrative data, not unexecuted shell commands or claimed deployment results. These finite tests cannot prove every network outcome. Independent human review remains pending.

## Integration and preservation results

All 61 original CN topics, 50 quiz answer positions, 442 prior assigned topic records and 639 prior Knowledge IDs remain. All 54 non-CN source snapshots are unchanged. Strict governance passes with 451 topics and 1,075 field/section checks; fourteen invalid register variants are rejected. Full server 1,241 tests/235 suites, final relevant run 133/24, client 224/18, lint, build, 101 prerendered pages and SEO (91 indexable, no warnings) pass. All ten CN Chrome journeys pass at four widths, including all 70 headings and 50 correct quiz choices. The initial fixture omitted CN and was corrected before the complete passing browser run. Phone/desktop transport screenshots were inspected. See [verification and limitations](../../../TESTING.md#phase-33-computer-networks).

## Knowledge re-sync after the CN batch

The local v2 manifest has 648 chunks and retains all 639 previous IDs. Generated SEO copies are refreshed. Disposable DBMS/OS/CN regressions use synthetic embeddings to verify dry-run, stale/missing text replacement, exact corpus version/count, keyword retrieval and zero-embedding replay. This verifies ingestion, not semantic model quality. No paid call or live seed ran.

From server/, local artifact commands are:

```powershell
npm run build:knowledge-manifest
npm run build:seo-content
```

After required independent review and explicit release approval, use the backed-up approved notes version and the release database:

```powershell
npm run seed:notes
npm run seed:knowledge -- --dry-run
npm run seed:knowledge
```

Inspect dry-run counts before provider ingestion, complete the full incremental run, then verify stored model/chunk counts, corpus/cache invalidation and representative CN retrieval/Ask citations against the approved notes. Do not announce live sync before notes and vectors agree. These are release instructions, not commands executed by this draft batch.

For local example reruns, the retained PrepStackOSCheck distribution needs Python 3 and the OpenSSL command; no root privilege is required by the checker itself. It is stored under ignored .tmp/phase32/runtime/alpine. Stop only this test distribution with `wsl --terminate PrepStackOSCheck`; no unregister/delete was performed.
