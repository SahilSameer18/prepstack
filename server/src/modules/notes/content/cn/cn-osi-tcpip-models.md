---
id: cn-osi-tcpip-models
title: OSI and TCP/IP Models
lastChecked: 2026-11-11
next: cn-ip-addressing
roadmapSteps: backend:os-networking-basics, frontend:internet-web-fundamentals
---

<!-- Phase 3.3 technical self-check, 22 December 2026. Interview-depth and primary-source record: docs/content/source-notes/cn-phase33.md. Current claims: docs/content/CONTENT_REGISTER.json. lastChecked is historical display metadata; independent human review and approved publication remain pending. -->

<!-- Applied-depth follow-up: worked cases and practice ladders; sources/checks in docs/content/source-notes/phase3-applied-depth.md. Independent review/publication remain pending. -->

## Overview

The OSI model splits network work into seven layers, and the TCP/IP model that the internet actually uses splits it into four. A useful practice question is "name the seven layers", followed by "at which layer does a router work?" or "what is a packet and what is a frame?". A layer model matters because each layer does one job and only talks to the layer above and below it.

After this section you can list both models in order, say what each layer does, place common protocols and devices on the right layer, and explain encapsulation with the correct names for the data at each step.

## Topic: Why layers

**Definition:** A layered model divides the job of sending data into steps. Each layer has one task, uses the services of the layer below, and offers a service to the layer above. The same layer on two machines (its peer) follows the same protocol (the same set of rules).

**Why:** You can change one layer without touching the others. Wi-Fi can replace Ethernet (wired local networking) below, and your browser does not need to change.

**Example:** A web browser (top layer) only asks "send this request to that server". It does not care if the data travels over cable or wireless.

**Failure:** Treating the layers as a strict rule of real software. The internet's own model is the four-layer TCP/IP one; the seven-layer OSI model is mostly a teaching and reference tool.

Follow-up question: Why can a request fail above a working IP path?

Follow-up answer: A working lower layer does not certify higher ones. A listener may be absent, TLS validation may fail or the application may refuse the request.

## Topic: The seven OSI layers

**Definition:** The OSI model (Open Systems Interconnection) is a seven-layer reference model. From the bottom: 1 Physical (raw bits, the 0s and 1s, on cable, light or radio), 2 Data link (frames, which are small packaged pieces of data, between neighbouring devices, with MAC addresses, the hardware address of a network card, and error checking), 3 Network (packets between networks, with IP addresses and routing, which means choosing a path), 4 Transport (end-to-end delivery between programs, with ports, which are numbers that name a program on a machine: TCP and UDP), 5 Session (starting, keeping and ending a conversation), 6 Presentation (data format, compression, encryption), 7 Application (what the user's program uses: HTTP for web pages, DNS for looking up names, SMTP for sending email).

**Why:** Knowing the layer tells you which tool and which kind of fault to look at. A dead cable is layer 1. A wrong IP is layer 3. A closed port is layer 4.

**Example:** A switch (a box that passes data between the devices plugged into it) reads the MAC address in a frame, so it works at layer 2. A router (a device that passes traffic between networks) reads the IP address in a packet, so it works at layer 3. A hub (a simple box that copies incoming signals to all its ports) just repeats bits, so it works at layer 1. A common memory trick for layers 7 down to 1: "All People Seem To Need Data Processing".

**Failure:** Session and presentation are rarely separate layers in real internet software. Browsers and libraries do that work inside the application. Do not invent separate "session protocols" for the internet in an interview.

Follow-up question: Where does TLS fit?

Follow-up answer: In a reference discussion it provides presentation-like security services; in an HTTPS-over-TCP implementation it sits above TCP and below HTTP. The stack matters more than forcing every library into one box.

## Topic: The four TCP/IP layers

**Definition:** Link (the local network: Ethernet, Wi-Fi), Internet (IP, ICMP: addressing and routing; ICMP is the protocol for error and test messages such as ping), Transport (TCP, UDP), Application (HTTP, DNS, SMTP and the rest). The TCP/IP application layer covers OSI layers 5, 6 and 7 together.

**Why:** This is the stack that real computers implement. Operating systems provide the transport and internet layers; applications sit on top.

**Example:** Your browser (application) hands data to TCP (transport), which hands it to IP (internet), which hands it to the Wi-Fi card (link).

**Failure:** Saying "the network layer converts a logical address into a physical address". That job belongs to ARP (Address Resolution Protocol, which finds the MAC address for an IP address). The network layer's job is routing: choosing the path for a packet across networks.

Follow-up question: Is a five-layer textbook model necessarily wrong?

Follow-up answer: No. Some teaching models split the link functions into data-link and physical layers. Name the convention and explain the same actual protocols.

## Topic: Encapsulation

**Definition:** Encapsulation means wrapping data in layers. As data moves down the layers, each layer adds its own header (extra control information at the front) around the data it received, and the link layer also adds a trailer (extra information at the end). On the receiving side each layer removes its header on the way up. The data unit has a name at each level: application data, then a TCP segment (or UDP datagram), then an IP packet, then a link-layer frame, then bits on the wire.

**Why:** The headers carry the information each layer needs: ports for the transport layer, IP addresses for the network layer, MAC addresses for the link layer.

**Example:** A request goes browser → HTTP message → TCP segment (adds ports) → IP packet (adds source and destination IP) → Ethernet frame (adds source and destination MAC). On a routed Ethernet path, a router removes the incoming link frame and builds a new one for the next link. IPv4 TTL decreases and its header checksum changes; NAT, options or fragmentation can change other fields. IPv6 uses Hop Limit. Not every kind of link uses Ethernet MAC addresses.

**Failure:** Saying the MAC address stays the same all the way to the server. Ethernet MAC addresses identify the next hop on a local link; a router builds a new link header when forwarding. The IP addresses stay the same end to end (unless NAT (network address translation) rewrites them).

Follow-up question: Must every IPv4 field remain unchanged at a router?

Follow-up answer: No. TTL and the header checksum change; fragmentation, options or translation can change more. Frame boundaries and headers are local to each link.

## Topic: Where devices and protocols sit

**Definition:** Hub: layer 1. Switch and bridge: layer 2. Router: layer 3. Load balancers (which spread requests over several servers) and firewalls (which block or allow traffic by rules) can work at layer 4 or layer 7, depending on the type. ARP sits between layers 2 and 3. TCP and UDP are layer 4. HTTP, DNS, SMTP and FTP (file transfer) are layer 7.

**Why:** Interviewers use "at which layer does X work" as a quick test of whether you understand what X reads in a packet.

**Example:** A layer 4 load balancer chooses a server using IP address and port. A layer 7 load balancer can read the URL or a cookie (a small piece of data a website stores in your browser) to choose.

Practice ladder — try before checking.
Prompt: An HTTPS request fails hostname validation after TCP connects. Which boundary has succeeded?
Check: TCP connection setup succeeded; that does not prove the TLS peer identity or HTTP operation succeeded. Use layers to narrow the failure rather than call the network entirely up or down.
Change the requirement: A proxy may terminate one connection and open another. Identify each leg before assuming one observed success describes the entire path.

**Failure:** Calling ARP "layer 3" or "layer 2" without explanation. It is usually described as sitting between them: it uses IP addresses to find MAC addresses.

Follow-up question: Can the same device switch and route?

Follow-up answer: Yes. A multilayer switch can forward within a VLAN using MAC addresses and route between networks using IP. Identify the operation being discussed.

## Questions

### Name the seven OSI layers in order.

From the top: Application, Presentation, Session, Transport, Network, Data link, Physical. From the bottom: Physical, Data link, Network, Transport, Session, Presentation, Application.

### What is the difference between OSI and TCP/IP?

OSI is a seven-layer reference model made as an international standard. TCP/IP has four layers. It is what the internet really uses. TCP/IP merges OSI's session, presentation and application layers into one application layer, and its link layer covers OSI's physical and data link layers.

### What is encapsulation?

Each layer wraps the data from the layer above with its own header on the sending side, and the receiving side removes the headers one layer at a time. The unit is called a segment at TCP, a packet at IP and a frame at the link layer.

### Which address changes at each router, MAC or IP?

On a routed Ethernet path, each router builds a new frame with link-local MAC addresses. A layer-2 switch does not replace them simply by forwarding a frame. The IP addresses stay the same from source to destination unless NAT changes them.

## Mistakes

- Saying a router works at layer 2 or a switch at layer 3. A plain switch uses MAC addresses (layer 2). A router uses IP addresses (layer 3). A multilayer switch can also route; classify the operation, not only the product name.
- Believing the TCP/IP model is just the OSI model with fewer layers. It was designed first for the real internet protocols (the rules the internet uses), and the layers do not map one to one.
- Using "packet", "frame" and "segment" as the same word. Each belongs to a different layer.

## Quiz

### At which OSI layer does a switch normally work?

- [ ] Layer 1, physical
- [x] Layer 2, data link
- [ ] Layer 3, network
- [ ] Layer 4, transport

Explanation: A switch (a box that connects devices on one network) learns MAC addresses and forwards frames, which is layer 2 work. A hub is layer 1 and a router is layer 3.

### On a routed Ethernet path, which addresses are rewritten in the outgoing link header?

- [ ] The destination IP address
- [ ] The source IP address
- [x] The MAC addresses on the link
- [ ] The destination port

Explanation: MAC addresses identify devices on one link, so the frame is rebuilt at each hop. The IP addresses normally remain end to end unless translation or another explicit mechanism changes them.

### How many layers does the TCP/IP model have?

- [ ] Three
- [x] Four
- [ ] Five
- [ ] Seven

Explanation: The TCP/IP model has link, internet, transport and application layers. Seven is the OSI model.

### What is the name for the data unit at the TCP level?

- [ ] Frame
- [ ] Packet
- [x] Segment
- [ ] Bit

Explanation: TCP data is a segment, IP data is a packet, and link-layer data is a frame.

### Which job belongs to the network layer?

- [ ] Turning an IP address into a MAC address
- [x] Choosing the path of a packet across networks
- [ ] Encrypting the web page
- [ ] Turning bits into radio signals

Explanation: Routing is the network layer's job. Finding a MAC address for an IP address is ARP, and radio signals are the physical layer.

## Diagram

```json
{ "kind": "layers", "caption": "The seven OSI layers from top to bottom. The TCP/IP model joins the top three into one application layer and the bottom two into one link layer.", "layers": [{ "label": "7 Application (HTTP, DNS, SMTP)" }, { "label": "6 Presentation (format, encryption)" }, { "label": "5 Session (open, keep, close)" }, { "label": "4 Transport (TCP, UDP, ports)" }, { "label": "3 Network (IP, routing)" }, { "label": "2 Data link (MAC, frames)" }, { "label": "1 Physical (bits)" }] }
```

## Diagram

```json
{ "kind": "flow", "caption": "Encapsulation on the sending side: each layer adds its own header.", "steps": [{ "label": "Application data" }, { "label": "TCP segment (adds ports)" }, { "label": "IP packet (adds IP addresses)" }, { "label": "Frame (adds MAC addresses)" }, { "label": "Bits on the wire" }] }
```
