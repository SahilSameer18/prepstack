---
id: cn-ip-addressing
title: IP Addressing, NAT, DHCP and ARP
lastChecked: 2026-11-11
next: cn-subnetting
roadmapSteps: backend:os-networking-basics, frontend:internet-web-fundamentals
---

<!-- Phase 3.3 technical self-check, 22 December 2026. Interview-depth and primary-source record: docs/content/source-notes/cn-phase33.md. Current claims: docs/content/CONTENT_REGISTER.json. lastChecked is historical display metadata; independent human review and approved publication remain pending. -->

<!-- Applied-depth follow-up: worked cases and practice ladders; sources/checks in docs/content/source-notes/phase3-applied-depth.md. Independent review/publication remain pending. -->

## Overview

An IP address tells the network where a device sits, like a postal address. Interviews ask about IPv4 against IPv6, private against public addresses, how NAT lets many devices share one public address, how DHCP gives a new device its address, and how ARP finds the MAC address for an IP. These topics connect to each other, so a clear story helps: a laptop joins Wi-Fi, gets an address from DHCP, uses ARP to reach the router, and NAT changes its address for the internet.

After this section you can explain each step and give the right numbers: 32 and 128 bits, the three private ranges, and ports 67 and 68.

## Topic: IPv4 and IPv6

**Definition:** An IPv4 address has 32 bits (a bit is a single 0 or 1), written as four numbers from 0 to 255 (for example 192.168.1.10). That gives 4,294,967,296 addresses. An IPv6 address has 128 bits, written in hexadecimal groups (digits 0 to 9 and letters a to f). IPv6 has a fixed 40-byte base header, with optional extension headers after it, (the control information at the front of each packet) and no header checksum (a small number used to detect damage). Routers do not break IPv6 packets into fragments (smaller pieces). The sender must do that.

**Why:** IPv4 addresses were running out. IPv6 gives so many addresses (2 to the power 128) that every device can have its own.

**Example:** The two versions live together during the move. One way is tunnelling: an IPv6 packet is carried inside an IPv4 packet across the old parts of the network (a packet is one small unit of data sent over the network).

**Failure:** Saying IPv6 is "faster because it is newer". The fixed header and no checksum make router work simpler, but the main reason for IPv6 is the address space.

Follow-up question: Does having an IPv6 address mean an application is reachable?

Follow-up answer: No. Address scope, routes, firewalls, listener binding and application policy still matter. Dual-stack software must handle separate IPv4 and IPv6 results.

## Topic: Private, public and special addresses

**Definition:** Three ranges are reserved for private use and are not routed (not passed along) on the public internet: 10.0.0.0/8, 172.16.0.0/12 and 192.168.0.0/16. Other special ones: 127.0.0.0/8 is loopback (your own machine), 169.254.0.0/16 is IPv4 link-local (usable only on the local link; automatic fallback is an implementation choice), 255.255.255.255 is the limited broadcast (a message to every device on the local network), and 224.0.0.0/4 is multicast (a message to a chosen group). The /8, /12 and /16 after an address tell how many of its first bits are fixed; this is CIDR notation.

**Why:** Private ranges let every home and company reuse the same numbers inside, and only the public addresses must be unique on the internet.

**Example:** 172.16.0.0/12 means 172.16.0.0 to 172.31.255.255. So 172.20.5.9 is private, but 172.32.0.1 is outside the RFC 1918 private ranges. That alone does not prove it is assigned or reachable. The common mistake is to think all of 172.x is private.

**Failure:** If an interviewer asks "is 192.168.1.1 reachable from the internet?", it is not globally routed as a destination. An authorised VPN, proxy or address mapping can provide a path to a private service.

Follow-up question: Is every non-private address a usable public server?

Follow-up answer: No. Loopback, link-local, multicast and documentation ranges are special too. Even globally assigned unicast space may lack a route or an allowed listening service.

## Topic: NAT

**Definition:** NAT (network address translation) rewrites addresses between address spaces. The common many-to-one form below is NAPT, also called PAT: it translates ports as well as addresses. When a packet goes out, the NAT router (the router that does the translation) swaps the private (address, port) for its own public address and a new port (a port is a number that names a program on a machine), and writes the pair in a table. When the reply comes back to that public port, the router looks up the table and swaps back.

**Why:** It saves public addresses and keeps internal addresses from showing outside. This is not a security feature: NAT is not a firewall (a tool that blocks or allows traffic by rules).

**Example:** Assume host 10.0.0.1 port 3345 calls documentation server 198.51.100.10 port 80. The router (documentation public address 203.0.113.7) sends it as 203.0.113.7 port 5001 and stores "5001 ↔ 10.0.0.1:3345". The reply to 203.0.113.7:5001 is turned back into 10.0.0.1:3345.

**Failure:** An unsolicited inbound flow normally has no mapping to an internal destination. Static mappings, port forwarding and supported traversal mechanisms are exceptions. That is why hosting a server at home needs port forwarding (a router setting that sends outside connections on a chosen port to one inside device). NAT is also criticised because a router, which should only handle addresses, changes port numbers too.

Follow-up question: What happens when a translation mapping expires?

Follow-up answer: Later traffic may not reach the original internal endpoint until a suitable mapping exists. NAT mapping lifetime, firewall policy and application liveness are distinct concerns.

## Topic: DHCP

**Definition:** DHCP (Dynamic Host Configuration Protocol) gives a device its address automatically when it joins a network. It also hands out the subnet mask (which says which part of the address is the network), the default gateway (the router that leads to other networks) and the DNS server (the machine that turns names into addresses). The four steps are: the client broadcasts Discover, a server replies with Offer, the client sends Request for the offered address, and the server confirms with Acknowledge. The server listens on UDP port 67 and the client on port 68. UDP is a simple way of sending data without a set-up step.

**Why:** Typing addresses by hand does not scale, and DHCP lets addresses be reused when devices leave. An address is "leased" (lent) for a limited time, and the client asks to renew it.

**Example:** A phone joins Wi-Fi. It does not know any address, so Discover is a broadcast. If a DHCP server is on another subnet (a separate smaller network), a relay agent on the router passes the messages across.

**Failure:** If no DHCP server answers, some systems choose an IPv4 link-local address after checking for conflicts; others leave IPv4 unconfigured. Renewal can be unicast; rebinding seeks any available server. A client must stop using an expired leased address. IPv6 configuration is a separate flow.

Follow-up question: Must a renewal restart the complete broadcast exchange?

Follow-up answer: No. A client can renew with its existing server before rebinding more widely. It must respect the lease lifetime; fallback address behavior depends on the system.

## Topic: ARP and ICMP

**Definition:** ARP (Address Resolution Protocol) finds the MAC address (the hardware address of a network card) that goes with an IP address on the local network: the asker broadcasts "who has this IP?" and the owner replies directly (unicast). Answers are kept in a cache (a short-term memory). ICMP (Internet Control Message Protocol) carries error and test messages for IP. For IPv4, ping (a tool that tests echo reachability) uses ICMP echo request (type 8) and echo reply (type 0). IPv6 uses ICMPv6 with different type values. "Destination unreachable" is type 3 and "time exceeded" is type 11. ICMP has no ports.

**Why:** A frame needs a MAC address, but programs only know IP addresses. ICMP lets routers tell senders what went wrong.

**Example:** To send to 192.168.1.20 on the same subnet, a host uses ARP to get that machine's MAC. To send to an outside address it ARPs for the default gateway's MAC instead. Traceroute (a tool that shows the routers on the path) works by sending packets with small time-to-live values (see TTL below) and reading the "time exceeded" replies from each router.

**Failure:** ARP replies are accepted without any proof, so an attacker on the same network can send false replies (this is called ARP spoofing) and receive another device's traffic.

Follow-up question: Will failed ping prove the web server is down?

Follow-up answer: No. ICMP can be filtered or rate-limited while TCP/HTTPS works. Conversely, a ping reply proves neither a listening port nor correct application behavior.

## Topic: IPv4 header and fragmentation

**Definition:** The IPv4 header carries a version, header length, total length, an identification and fragment offset (for fragmentation, which means breaking a packet into pieces), time to live (TTL, a countdown that limits how many routers a packet may pass), the protocol number (6 is TCP, 17 is UDP), a header checksum, and the source and destination addresses. TTL goes down by one at each router. A forwarding router drops a packet when its TTL expires and normally returns ICMP time exceeded, subject to ICMP error rules and rate limits.

**Why:** TTL stops packets from looping forever. The protocol field tells the receiver which transport protocol gets the data.

**Example:** If a packet is larger than a link can carry (the MTU, maximum transmission unit), an IPv4 router may fragment it if the Don't Fragment flag is clear; otherwise it drops it and normally reports fragmentation needed. Only the final destination reassembles the fragments. IPv6 routers do not fragment.

**Failure:** Thinking IP is reliable. IP does not promise delivery, order or no duplicates. TCP (a protocol that adds reliable delivery) adds that on top.

Follow-up question: Can every oversized IPv4 packet be fragmented by a router?

Follow-up answer: No. With DF set it must not be fragmented there. A usable-size discovery strategy and appropriate feedback are needed; IPv6 routers never fragment on behalf of the sender.

## Topic: IPv6 neighbour discovery and address configuration

**Definition:** IPv6 uses ICMPv6 Neighbor Discovery instead of ARP. Neighbour Solicitation and Advertisement find a neighbour's link address and help check reachability. Router Advertisements tell hosts about routers and prefixes. SLAAC (stateless address autoconfiguration) lets a host form an address from advertised information; DHCPv6 can also be used.

**Why:** An IPv4-only explanation of ARP and DHCP leaves out how a dual-stack application reaches IPv6 peers. A host can have several IPv6 addresses with different scopes and lifetimes.

**Example:** The documentation address 2001:0db8:0:0:0:0:0:1 can be shortened to 2001:db8::1. A host can use a router advertisement to learn a suitable prefix, form an address and run Duplicate Address Detection (a check for another user of that address). A link-local address starts in fe80::/10; it is not a globally routed service address.

**Failure:** IPv6 has no broadcast, does not use ARP, and does not require DHCPv6 for every address. Do not derive every modern interface identifier from a MAC address; address-generation policy varies.

Follow-up question: Does SLAAC supply every network setting on its own?

Follow-up answer: No. Address formation, default-router discovery and DNS configuration are related but distinct. Router advertisements and configured DNS/DHCPv6 policy need to be considered together.

## Topic: MTU, MSS and path discovery

**Definition:** The IP MTU (maximum transmission unit) is the largest IP packet a link carries. Path MTU is the smallest link MTU along the path. TCP MSS (maximum segment size) concerns TCP payload, not the entire IP packet. PMTUD discovers a usable size from network feedback; packetization-layer discovery also uses probes and transport feedback.

**Why:** Small requests can work while larger transfers stall when packet sizes or required ICMP feedback are mishandled. Tunnels add headers and can reduce the usable inner packet size.

**Example:** Assume an IP MTU of 1,500 bytes, a 20-byte IPv4 header and a 20-byte TCP header with no options. Payload fits in 1,500 − 20 − 20 = 1,460 bytes. With a 40-byte IPv6 base header and no extensions, it is 1,440 bytes. Options, extensions and tunnels change the calculation.

Practice ladder — try before checking.
Prompt: A host sends to an IPv4 destination outside its subnet. Does it ARP for the remote server?
Check: Normally it selects a route and resolves the local next hop, often the gateway, on the local link. It does not broadcast ARP across the Internet for the remote server.
Change the requirement: IPv6 uses Neighbor Discovery instead of ARP. State address family, selected route and link before reusing the IPv4 explanation.

**Failure:** IPv6 routers report Packet Too Big rather than fragmenting. IPv4 with DF set needs suitable handling too. Do not fix every stall by disabling ICMP or guessing a constant MTU; measure on an authorised path. This batch checks the arithmetic, not physical packet loss.

Follow-up question: Why can a tunnel work for small messages and stall for larger ones?

Follow-up answer: Extra headers reduce the space for inner packets. A size mismatch or blocked feedback is one possible cause; check evidence rather than assuming every large-transfer failure is an MTU issue.

## Questions

### What is the difference between IPv4 and IPv6?

IPv4 has 32-bit addresses, about 4.3 billion in total. IPv6 has 128-bit addresses, so the supply is practically unlimited. IPv6 has a fixed base header, optional extension headers and no base-header checksum. Its routers do not fragment packets.

### How does NAT work?

In common NAPT/PAT, the router replaces the private source address and port with its own public address and a new port, and remembers the mapping in a table. When the reply returns, it uses the table to send it to the right private device.

### How does a device get an address through initial IPv4 DHCP?

By DHCP (the automatic address-giving service). It broadcasts Discover, a server offers an address, the client requests it, and the server acknowledges. The server also supplies the gateway, mask and DNS server (the router, the network-part marker and the name-lookup machine).

### What does ARP do?

It finds the MAC address for an IP address on the local network, using a broadcast request (sent to everyone) and a unicast reply (sent to one device).

### Is 172.32.0.1 a private address?

No. The private range is 172.16.0.0 to 172.31.255.255 (172.16.0.0/12). 172.32.0.1 is just outside it.

## Mistakes

- Saying ICMP uses a port number. ICMP (the protocol for error and test messages) has types and codes, not ports.
- Saying DHCP uses only port 67. The server uses 67 and the client uses 68.
- Thinking an IP address identifies a person or a machine forever. It identifies a network interface, it can change, and many devices can share one public address through NAT.

## Quiz

### Which range is NOT private?

- [ ] 10.20.30.40
- [ ] 192.168.5.5
- [ ] 172.16.9.9
- [x] 172.32.0.1

Explanation: The private range is 172.16.0.0 to 172.31.255.255. 172.32.0.1 is outside that range; this question only classifies RFC 1918 private space.

### How many bits are in an IPv6 address?

- [ ] 32
- [ ] 64
- [x] 128
- [ ] 256

Explanation: IPv6 addresses are 128 bits. IPv4 addresses are 32 bits.

### In the DHCP exchange, which message is broadcast first?

- [x] Discover
- [ ] Offer
- [ ] Request
- [ ] Acknowledge

Explanation: The client has no address and does not know the server, so it begins with a broadcast Discover.

### What does the NAT router store in its table?

- [ ] The MAC address of every website
- [x] The pairing of each private address and port with the public address and port it was given
- [ ] The DNS records of the network
- [ ] The password of each device

Explanation: The table (the NAT router's list of pairings) lets the router change returning packets back to the right private address and port.

### What does ARP find?

- [ ] The IP address for a domain name
- [x] The MAC address for an IP address on the local network
- [ ] The fastest route to a server
- [ ] The port of a program

Explanation: ARP turns an IP address into a MAC address on the same network. DNS (the name-lookup system) finds IP addresses for names.

## Diagram

```json
{ "kind": "flow", "caption": "NAT on the way out and the way back: the router swaps the private address and port for its public one, then reverses it for the reply.", "steps": [{ "label": "Host 10.0.0.1:3345 sends to 198.51.100.10:80" }, { "label": "NAT rewrites source to 203.0.113.7:5001 and stores the pair" }, { "label": "Server replies to 203.0.113.7:5001" }, { "label": "NAT looks up the pair and delivers to 10.0.0.1:3345" }] }
```

## Diagram

```json
{ "kind": "flow", "caption": "DHCP in four steps: Discover, Offer, Request, Acknowledge.", "steps": [{ "label": "Client broadcasts Discover" }, { "label": "Server sends Offer" }, { "label": "Client sends Request" }, { "label": "Server sends Acknowledge" }] }
```
