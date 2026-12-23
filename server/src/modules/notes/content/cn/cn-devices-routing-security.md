---
id: cn-devices-routing-security
title: Devices, Routing and Network Security
lastChecked: 2026-11-11
next: cn-key-flows
roadmapSteps: backend:os-networking-basics, frontend:internet-web-fundamentals
---

<!-- Phase 3.3 technical self-check, 22 December 2026. Interview-depth and primary-source record: docs/content/source-notes/cn-phase33.md. Current claims: docs/content/CONTENT_REGISTER.json. lastChecked is historical display metadata; independent human review and approved publication remain pending. -->

<!-- Applied-depth follow-up: worked cases and practice ladders; sources/checks in docs/content/source-notes/phase3-applied-depth.md. Independent review/publication remain pending. -->

## Overview

Networks are built from a few devices: hubs, switches, routers, firewalls, proxies. Interviewers ask what each one does, at which layer, and how they differ. They also ask how routers (devices that send data between networks) learn routes (RIP, OSPF, BGP at a simple level) and about common attacks such as SYN flood, ARP spoofing and denial of service.

After this section you can compare a hub, switch and router with the right layer and domain words, say what a firewall and a proxy do, explain distance-vector against link-state routing, and describe the common attacks with one defence each.

## Topic: Hub, switch and router

**Definition:** A hub (layer 1, the plain wire level) repeats every bit it receives to all other ports (the physical connectors cables plug into). All its ports share one collision domain (an area where two devices sending at the same moment spoil each other's signal), and it is half duplex (a device can send or receive, but not both at once). A switch (layer 2) learns which MAC address (the hardware address of a network card; software can change it) sits behind which port and forwards a known unicast frame (the unit of data at layer 2) to the learned port. Unknown unicasts and broadcasts can be flooded within the VLAN, subject to forwarding rules. Full-duplex switched Ethernet links do not have normal collisions. In the simple legacy model each port separates collision domains; ports in one VLAN share a broadcast domain (the area that receives a message sent to everyone). A router (layer 3) connects different networks and chooses the next hop (the next device on the way) from the destination IP address using its routing table (its list of which way to send traffic for each network). Ordinary routed interfaces separate layer-2 broadcast domains; a product can also have bridged ports or VLAN subinterfaces.

**Why:** A hub wastes bandwidth and causes collisions. A switch removes that. A router is needed to move between networks.

**Example:** A switch sees a frame from MAC A on port 1, records "A is on port 1", and floods (sends out of every other port) a frame for an unknown MAC to all other ports until it learns it. A bridge (an older device that links two parts of a network) does the same thing between two segments; a switch is a multiport bridge.

**Failure:** Saying a switch separates broadcast domains. It does not; a router (or a VLAN, a virtual split of one switch into separate networks) does.

Follow-up question: What does an unknown destination MAC make a switch do?

Follow-up answer: It can flood the frame within the VLAN, excluding the input port and respecting forwarding rules. Known unicast forwarding is not a rule that all traffic goes to exactly one port.

## Topic: Router against gateway

**Definition:** A gateway is a node (any device on the network) that connects networks. In most interviews it means the default gateway: the router address a host (any computer on the network) sends traffic to when the destination is on another network. Some books use "gateway" for a device that connects networks using different protocols.

**Why:** A host only knows its own subnet (its own small local network). For everything else it sends the packet to the gateway.

**Example:** A laptop with 192.168.1.10/24 (the /24 says how much of the address names the local network) sends to 8.8.8.8 by sending the frame to the MAC address of its gateway, for example 192.168.1.1.

**Failure:** Some notes say "a router joins similar networks and a gateway joins dissimilar ones". That is loose. In an interview, say "default gateway" and explain that it is the router a host uses to leave its subnet.

Follow-up question: Must an off-link packet change its destination IP to the gateway?

Follow-up answer: No. The link destination identifies the next hop; the IP destination remains the final peer unless an explicit translation or tunnel changes the packet.

## Topic: Routing protocols

**Definition:** Static routes are typed by hand. Dynamic routing protocols let routers share what they know. RIP is a distance-vector protocol (routers only tell neighbours how far away each network is): the metric (the score used to compare routes) is the hop count (the number of routers crossed), 15 is the maximum and 16 means unreachable. Each router sends its table to neighbours every 30 seconds, and a route times out after 180 seconds. OSPF is a link-state protocol (every router shares the state of its own links so all can draw the same map) used inside one autonomous system (a large network run under one routing policy, such as an ISP). Routers flood link-state information within its defined scope, so routers in the same area can build a shared area topology and each compute a shortest-path tree from itself. Different areas need not hold an identical complete map. Large networks are split into areas. BGP joins the autonomous systems (large networks under one routing policy, such as an ISP, the internet provider) of the internet: it passes reachability (which networks can be reached) together with the list of systems crossed, and runs over TCP port 179 (a port is a numbered door a program listens on).

**Why:** On the real internet the best path changes when links fail, and humans cannot update tables by hand.

**Example:** Inside a company, OSPF finds the best path between buildings. Between your ISP and another ISP, BGP decides which neighbour to use.

**Failure:** Saying BGP picks the shortest path by speed. BGP follows policy (business rules) as well as path length.

Follow-up question: Does the shortest AS path always win in BGP?

Follow-up answer: No. Routing policy and other attributes affect selection. Inside OSPF, topology information is scoped by area, so not every router holds the same global map.

## Topic: Firewalls

**Definition:** A firewall watches traffic between a trusted and an untrusted network and allows or blocks it by rules. A packet filter (a check on each packet by itself) decides by IP addresses, protocol and ports. A stateful firewall also remembers each conversation (its state), so it can allow replies to connections you started. An application-layer firewall understands protocols such as HTTP or DNS.

**Why:** It reduces what an attacker can reach.

**Example:** A rule that allows inbound traffic only on port 443 and drops the rest.

**Failure:** Believing a firewall stops everything. Allowing a port does not by itself prevent application bugs or every harmful request; application-aware controls have their own limits.

Follow-up question: Is allowing TCP/443 enough to validate an API user?

Follow-up answer: No. A permitted network flow still needs verified TLS where required and application authentication/authorization. Stateful tracking is not user identity.

## Topic: Proxies

**Definition:** A proxy is a middleman server. A forward proxy acts for clients: it fetches pages for them, can cache (keep copies), filter and hide client addresses. A reverse proxy sits in front of servers: it looks like the server to clients and passes requests to backends (the servers behind it), doing load balancing (spreading requests across servers), caching, compression and TLS termination (ending the encryption at the proxy).

**Why:** A reverse proxy centralises selected policies. Origins still need explicit network restrictions and authentication; hiding an address alone does not secure them.

**Example:** Nginx in front of three Node servers. The risks: it holds the TLS keys and, if it is only one machine, it is a single point of failure (one part whose breakdown stops everything).

**Failure:** Mixing the two. Forward proxy: on the client side. Reverse proxy: on the server side.

Follow-up question: Is the proxy-to-origin hop automatically encrypted?

Follow-up answer: No. TLS termination ends one protected connection. Configure and verify the next protected connection when needed, and accept forwarded identity headers only from trusted proxies.

## Topic: Common attacks

**Definition:** Denial of service (DoS) makes a service unavailable, usually by flooding it; distributed DoS (DDoS) does this from many machines. A SYN flood sends many TCP SYNs (the first message that opens a TCP connection) and never finishes the handshake (the three-step opening of a connection), so half-open connections fill the server's queue; SYN cookies (a trick that avoids storing state for unfinished connections) are a defence. ARP spoofing sends forged ARP replies (ARP is how a machine learns the MAC address that goes with an IP address) so the attacker's MAC is tied to another machine's IP; static ARP entries (fixed, hand-set entries) and detection tools help. A man-in-the-middle attack relays and can change traffic between two parties; TLS (the protocol that encrypts and authenticates a connection) with certificate checks protects against it.

**Why:** Know the trust boundary and the defensive control: admission limits for resource pressure, validated network bindings where supported, and verified TLS for protected HTTP connections. This lesson describes defense, not attack execution.

**Example:** An attacker on café Wi-Fi poisons the ARP cache (fills it with false entries) so your traffic goes through their laptop first. HTTPS stops them reading the content.

**Failure:** Saying a VPN (a private encrypted tunnel over the internet) or HTTPS stops DDoS. They do not.

Follow-up question: Can HTTPS guarantee availability during resource overload?

Follow-up answer: No. Protecting a connection and handling capacity are different jobs. Use appropriate admission controls, limits and upstream protection, and test only systems you own or are authorized to exercise.

## Topic: VLANs and broadcast boundaries

**Definition:** A VLAN (virtual local area network) groups switch ports into a separate layer-2 broadcast domain. An access port normally carries one data VLAN for an endpoint. A trunk can carry several VLANs, commonly using IEEE 802.1Q tags. Routing is needed for ordinary IP communication between VLANs.

**Why:** One physical switch can serve several logical networks. VLAN boundaries and IP subnet numbers are related design choices, but they are not the same mechanism.

**Example:** Assume students use VLAN 10 and staff use VLAN 20. A student broadcast stays inside VLAN 10. A router or a routing switch can connect the two; an access-control rule must then decide whether student traffic may reach staff services.

Practice ladder — try before checking.
Prompt: Two devices have different IP subnets. Does that alone enforce a security boundary?
Check: No. Routes and filtering policy determine permitted traffic; subnet labels alone do not install firewall rules. VLANs create link-layer boundaries with their own routing/policy needs.
Change the requirement: For a reachable service, a fast HTTP refusal can be an authorization result rather than a routing failure. Identify the component generating the response.

**Failure:** A VLAN tag is not encryption. Creating VLANs alone does not prove a secure policy, and a trunk or access-port mismatch can break reachability. Product-specific native-VLAN and tagging behavior needs the actual switch configuration.

Follow-up question: Will an IP subnet mask change an Ethernet frame's VLAN?

Follow-up answer: No. Port and tagging configuration determine VLAN membership. An address mask determines IP on-link decisions; routing and access rules are separate again.

## Questions

### What is the difference between a hub, a switch and a router?

A hub repeats bits to every port. A switch forwards frames to the right port using MAC addresses. A router forwards packets between networks using IP addresses.

### What is a collision domain and a broadcast domain?

A shared half-duplex Ethernet segment can have collisions. Full-duplex switched links avoid normal collisions. A broadcast domain contains layer-2 broadcasts; VLANs split it on a switch, and routed boundaries separate domains.

### What is the difference between distance-vector and link-state routing?

Distance-vector (RIP) shares a table of distances with neighbours only. Link-state OSPF shares topology within an area, and each router computes paths from that area map. Different areas need not hold an identical global map.

### What is a firewall?

A system that allows or blocks traffic between networks by rules, using addresses, ports, connection state (whether a packet belongs to a conversation already started) or application data.

### What is a SYN flood?

Sending many SYN packets (the first step of opening a TCP connection) and never completing the handshake, so the server runs out of room for half-open connections.

## Mistakes

- Saying a switch works at layer 3 or a router at layer 2.
- Saying RIP's limit is 16 hops. The limit is 15; 16 means unreachable.
- Saying a firewall is the same as antivirus.

## Quiz

### Which device normally separates broadcast domains at its routed interfaces?

- [ ] Hub
- [ ] Switch
- [x] Router
- [ ] Repeater

Explanation: A router does not ordinarily bridge layer-2 broadcasts between routed interfaces; configured relays are a separate mechanism. A hub and a basic switch keep one broadcast domain.

### What does a switch learn and store?

- [ ] IP address to domain name
- [x] MAC address to port
- [ ] Domain name to IP
- [ ] Port number to program

Explanation: A switch's table maps the source MAC of each frame to the port it arrived on.

### In RIP, what hop count means unreachable?

- [ ] 15
- [x] 16
- [ ] 30
- [ ] 255

Explanation: RIP allows up to 15 hops, and 16 stands for infinity (unreachable).

### Which protocol joins autonomous systems on the internet?

- [ ] RIP
- [ ] OSPF
- [x] BGP
- [ ] ARP

Explanation: BGP carries reachability (which networks can be reached) between autonomous systems. RIP and OSPF are used inside one.

### What does a reverse proxy do?

- [ ] Hides clients from websites
- [x] Sits in front of servers and passes requests to them
- [ ] Translates MAC addresses
- [ ] Assigns IP addresses

Explanation: A reverse proxy looks like the server to clients and can balance load (spread requests across servers), cache and end TLS (decrypt at the proxy).

## Diagram

```json
{ "kind": "layers", "caption": "Where common devices work in the OSI layers: the higher the layer, the more of the packet the device reads.", "layers": [{ "label": "Layer 7 - HTTP proxy, application firewall, L7 load balancer" }, { "label": "Layer 4 - L4 load balancer, stateful firewall (ports)" }, { "label": "Layer 3 - Router (IP addresses)" }, { "label": "Layer 2 - Switch, bridge (MAC addresses)" }, { "label": "Layer 1 - Hub (bits)" }] }
```
