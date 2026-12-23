---
id: cn-transport-layer
title: Transport Layer: TCP and UDP
lastChecked: 2026-11-11
next: cn-http-https-tls
roadmapSteps: backend:os-networking-basics, frontend:internet-web-fundamentals
---

<!-- Phase 3.3 technical self-check, 22 December 2026. Interview-depth and primary-source record: docs/content/source-notes/cn-phase33.md. Current claims: docs/content/CONTENT_REGISTER.json. lastChecked is historical display metadata; independent human review and approved publication remain pending. -->

<!-- Applied-depth follow-up: worked cases and practice ladders; sources/checks in docs/content/source-notes/phase3-applied-depth.md. Independent review/publication remain pending. -->

## Overview

The transport layer carries data between two programs, not just two machines. It uses ports to tell programs apart, and it offers two main choices: TCP, which is reliable and ordered, and UDP, which carries individual messages without built-in delivery or ordering guarantees. Useful practice includes TCP against UDP, the three-way handshake, how a connection closes, and how TCP slows down when the network is crowded.

After this section you can compare TCP and UDP, trace the handshake with real sequence numbers, explain flow control against congestion control, and give the common port numbers.

## Topic: Ports and sockets

**Definition:** A TCP or UDP port is a 16-bit number used with an address and transport protocol to direct traffic. A socket is an operating-system communication endpoint; it is not always connected or Internet-based. Ports 0 to 1023 are system (well-known) ports, 1024 to 49151 are registered (user) ports, and 49152 to 65535 are the IANA dynamic/private range. An operating system can choose a different configured ephemeral range for clients; assigned service ports are conventions, not proof of the traffic inside. Common ports: FTP 21 (file transfer), SSH 22 (secure remote login), Telnet 23 (old remote login), SMTP 25 (sending email), DNS 53 (looking up names), DHCP 67 and 68 (handing out addresses), HTTP 80 (web pages), POP3 110 and IMAP 143 (reading email), HTTPS 443 (secure web pages).

**Why:** One machine runs many network programs at once. The port tells the operating system (the main software of the computer) which program gets the data.

**Example:** A browser connects from a dynamic port such as 50000 to the server's port 443. A TCP connection (TCP is explained in the next topic) is named by four values together: source address, source port, destination address and destination port. The dynamic range has 16,384 ports (49152 to 65535).

**Failure:** Saying "one port can only serve one client". A server port serves thousands of clients, because each connection has a different four-value name.

Follow-up question: Why can many clients share server port 443?

Follow-up answer: Accepted TCP connections have different local/remote address-port tuples in the same protocol context. The listening socket remains available to accept more peers.

## Topic: TCP against UDP

**Definition:** TCP (Transmission Control Protocol) sets up a connection first, then gives a reliable, in-order stream of bytes. It retransmits (sends again) lost data, controls flow and congestion (these two are explained below), and works both ways at once (full duplex). UDP (User Datagram Protocol) has no connection. Its header (the control information at the front) is only four fields of 16 bits (source port, destination port, length, checksum), which is 8 bytes. A checksum is a small number used to detect damaged data. It does not retransmit, reorder (put pieces back in order) or guarantee delivery.

**Why:** Choose according to delivery, ordering, congestion control and delay needs. Files and mail often use TCP; real-time media often uses UDP with application-level handling. HTTP/3 uses reliable QUIC streams over UDP, so a web page does not imply TCP. UDP applications still need responsible congestion control. DNS queries (requests to turn a name into an address) normally use UDP too.

**Example:** A DNS query is one small UDP message and one answer. If it is lost, the program just asks again. A file download over UDP would arrive with holes unless the program added its own checks.

**Failure:** Saying "UDP is unreliable so nobody uses it". It is used a lot, and HTTP/3 (the third version of HTTP) even builds its own reliability on top of UDP (through QUIC, a newer protocol built on UDP).

Follow-up question: Does a successful TCP send prove the user action completed?

Follow-up answer: No. It proves local acceptance of bytes. Transport receipt and application processing need separate evidence; an application-level acknowledgement can define its own completion point.

## Topic: Three-way handshake

**Definition:** The handshake is the short exchange of messages that sets up a connection. TCP opens a connection with three segments (a segment is one TCP message). 1) Client sends SYN (a "synchronise" message) with its starting sequence number x (a number that counts bytes, so data can be put in order). 2) Server answers SYN-ACK (a SYN together with an ACK, which is a confirmation) with its own starting number y and acknowledgement x + 1. 3) Client sends ACK with acknowledgement y + 1. This third segment may already carry data.

**Why:** Both sides agree on starting sequence numbers and confirm each can send and receive.

**Example:** Client starts at 1000, server at 5000. SYN seq=1000. SYN-ACK seq=5000 ack=1001. ACK seq=1001 ack=5001. Now the client sends 300 bytes starting at seq=1001. The server replies ack=1301. A SYN and a FIN (the "finish" message that closes a connection) each use up one sequence number. A plain ACK uses none.

**Failure:** A lost setup message can cause retransmission or a failed connection; the handshake is not proof that later application work will succeed. SYN-cookie defenses are implementation features, not a replacement for overload controls.

Follow-up question: Why acknowledge the server sequence number too?

Follow-up answer: Both directions need sequence synchronization and evidence that setup messages arrived. The third segment acknowledges the server direction; it is not simply redundant ceremony.

## Topic: Closing a connection

**Definition:** Each side closes its own direction with a FIN, and the other side acknowledges it. That makes four segments (or three if the second side's FIN is sent together with its ACK). The endpoint that actively closes normally enters TIME-WAIT after acknowledging the peer's FIN; simultaneous close can put both endpoints there. It waits for 2 × MSL. MSL is the maximum segment lifetime, the longest time a segment is assumed to survive in the network. The RFC value (RFC stands for request for comments, a numbered internet specification document) for MSL is 2 minutes, so the wait is 4 minutes. Real systems often use a shorter time.

**Why:** TIME-WAIT allows the final ACK to be sent again if the peer repeats its FIN and old duplicate segments from this connection die out before the same four-value name is reused.

**Example:** The client sends FIN seq=1301 (after the 300 bytes), the server acks 1302, the server sends its own FIN, and the client sends the final ACK and waits.

**Failure:** Thinking TIME-WAIT is a bug. It is on purpose.

Follow-up question: Can one side keep receiving after it stops sending?

Follow-up answer: Yes. TCP directions close independently. A write shutdown can send FIN while allowing reads. An RST is an abort, and unread-data handling needs care.

## Topic: Reliability, timeout and fast retransmit

**Definition:** The receiver sends a cumulative acknowledgement: the number of the next byte it expects. The sender times out when no ACK arrives. RFC 6298 calculates RTO = SRTT + max(G, 4 × RTTVAR): smoothed round-trip time plus variation, with clock granularity G. An assumed SRTT of 100 ms, variation of 10 ms and G of 1 ms gives a raw 140 ms. The RFC recommends rounding a computed value below one second up to one second; actual stacks can differ. Retransmitted samples need care because the matching transmission may be ambiguous. If the sender receives three duplicate ACKs (the same acknowledgement number three more times) for the same number, it resends that segment at once without waiting. This is called fast retransmit.

**Why:** Waiting for the timer is slow. Three duplicate ACKs is a strong hint that one segment was lost while later ones arrived.

**Example:** Assume an ACK for the byte where segment 2 will start has already arrived. Segment 2 is lost, while 3, 4 and 5 arrive and each triggers the same ACK. These three duplicates can trigger classical fast retransmit. ACKs count bytes, not these explanatory segment labels. SACK (selective acknowledgement) can also describe received ranges beyond a gap.

**Failure:** Saying TCP acknowledges every segment individually. The ACK is cumulative: "everything before this byte arrived".

Follow-up question: Does a timeout tell which component failed?

Follow-up answer: No. Data, its ACK or a later application response may be delayed or lost. Retransmission and an overall application deadline solve different problems.

## Topic: Flow control and congestion control

**Definition:** Flow control protects the receiver: it advertises a window (tells the sender how many bytes it can still accept). Congestion control protects the network from overload: the sender keeps its own window, cwnd (the congestion window), and changes it. This follows the usual textbook (Reno) model. Slow start begins at a small window (the textbook value is 1 MSS, the maximum segment size, the biggest piece of data in one segment; real systems start at 1, 2, 4 or 10) and doubles each round trip until it reaches ssthresh (the slow-start threshold, the size at which growth becomes slower). Then congestion avoidance adds 1 MSS per round trip. After classical Reno fast recovery finishes, its window is roughly halved; during recovery the temporary window includes duplicate-ACK accounting. On a timeout cwnd drops back to 1 MSS and ssthresh becomes half the old window.

**Why:** Without congestion control, every sender would push as hard as possible and the network would collapse.

**Example:** With ssthresh 8, the cwnd per round trip is 1, 2, 4, 8, 9, 10, 11, 12, 13. If a loss shows at cwnd 12: three duplicate ACKs give 6; a timeout gives cwnd 1 and ssthresh 6.

**Failure:** Mixing the two. Flow control answers "how fast can the receiver take it?". Congestion control answers "how fast can the network take it?". The sender limits outstanding data using the smaller window and subtracts data already in flight when deciding how much more to send. Real algorithms, pacing and implementation details differ from the per-RTT toy trace. (The real rule in RFC 5681 is a little more exact: the new ssthresh is the larger of half the unacknowledged data and 2 × MSS. Halving is the simple textbook version.)

Follow-up question: If cwnd is ten segments, can ten more be sent?

Follow-up answer: Not necessarily. Account for bytes already in flight and the receive window. The per-round-trip Reno example assumes a simplified fully used window; it is not every kernel algorithm.

## Topic: TCP message framing and socket lifecycle

**Definition:** TCP preserves byte order, not application message boundaries. A server binds and listens on a socket, then accept creates a connected socket for one peer while the listener remains available. A client connects. A read may return fewer bytes than requested; a successful send means local acceptance, not completed business work.

**Why:** One send does not equal one receive. Applications need framing: a length, a delimiter with escaping, or another unambiguous format. Limit message sizes and distinguish clean end-of-stream from an incomplete message.

**Example:** Run this Python 3 example locally. It opens only loopback, lets the OS choose a free port, reads a fixed-size length field and then reads the announced bytes. It prints hello. The small fixed send fits in socket buffers; a real service needs concurrent reading and writing and an overall deadline.

```python
import socket

def read_exact(peer, count):
    data = bytearray()
    while len(data) < count:
        piece = peer.recv(count - len(data))
        if not piece:
            raise EOFError("incomplete message")
        data.extend(piece)
    return bytes(data)

with socket.socket() as listener:
    listener.bind(("127.0.0.1", 0))
    listener.listen()
    listener.settimeout(2)
    with socket.create_connection(listener.getsockname(), timeout=2) as client:
        with listener.accept()[0] as peer:
            peer.settimeout(2)
            client.sendall((5).to_bytes(4, "big") + b"hello")
            length = int.from_bytes(read_exact(peer, 4), "big")
            if length > 1024:  # Bound untrusted lengths before reading a body.
                raise ValueError("message too large")
            print(read_exact(peer, length).decode("utf-8"))
```

**Failure:** For TCP, recv returning no bytes means the peer closed its sending direction after any earlier bytes were read. UDP can deliver an empty datagram instead. FIN is an orderly directional close; RST aborts a connection. CLOSE-WAIT means the peer closed and the local application still needs to close its side.

Follow-up question: Why check the length before reading the message body?

Follow-up answer: The sender controls the length. Reject an unreasonable size before allocating or waiting for it, and impose an overall deadline as well as individual socket waits.

## Topic: Deadlines, retries and keepalive

**Definition:** A timeout limits one wait. An overall deadline limits the complete operation, including retries. TCP retransmission retries transport data; an application retry repeats an operation. TCP keepalive checks idle connection reachability when enabled; HTTP persistent connections reuse a connection, which is a different idea.

**Why:** A network timeout does not prove the server did nothing. Retrying an order creation can duplicate an order unless the application defines and stores a deduplication rule.

**Example:** Assume a client has two seconds for a complete lookup and request. DNS, connection setup and response reading must share that budget; giving each retry another two seconds can exceed it. For a supported create-order API, reuse the same idempotency key and request body on a retry, with bounded attempts and backoff with jitter (a randomized wait). This is a design example, not a timing guarantee.

Worked case — the order exists, but its reply disappears.
Assume this API's chosen contract: a stable operation key identifies one create-order request; reusing it with the same body returns the same result, while a different body conflicts. The server records the result before replying. These are application choices, not automatic POST or TCP guarantees.
Trace: POST /orders with key purchase-A and body {"sku":"book","quantity":1} commits order 1; the connection closes before its response arrives. The client has an unknown outcome. It retries the same key/body and receives order 1. With a new key, it describes a new operation and may create another order. With the original key but a different quantity, this API returns 409 rather than silently reusing a mismatched result.
Check: one recorded operation for the first key, identical result on replay, conflict without mutation for changed input. The loopback checker reproduces an actual lost reply after the fixture records its result; it does not use a timing race to decide whether the write occurred.
Experienced follow-up: the in-memory fixture loses its records on restart. A real service needs atomic durable result storage, key ownership/scope, a request-comparison policy, retention and in-progress behavior. Share one overall retry budget; three layers each making three attempts can cause 3 x 3 x 3 = 27 downstream attempts. Retrying validation failures or changing the key is not recovery of the original operation.

Practice ladder — try before checking.
Prompt: A TCP send succeeds and the client later times out. Can it safely claim the order failed?
Check: No. Local send acceptance and transport acknowledgements are not a durable business receipt. The server may have committed before the reply was lost.
Change the requirement: A safe retry needs the application operation contract, an overall deadline and duplicate handling. Giving each layer unlimited fresh retries can multiply work.

**Failure:** Do not retry permanent validation errors, retry at every service layer or treat a TCP ACK as an order receipt. A socket read timeout may restart on each read; a slowly arriving message can therefore outlive the intended overall deadline. A load balancer retry needs the same semantic care.

Follow-up question: Can the retry use a new idempotency key?

Follow-up answer: For a deduplicated retry of the same operation, it must follow the API's contract, usually reusing the original key and body. A new key may intentionally describe a new operation.

## Questions

### What is the difference between TCP and UDP?

TCP is connection-oriented (it sets up a connection first), reliable and ordered, and it controls flow and congestion. UDP has no connection and no guarantees, and its header is only 8 bytes. TCP is a common fit for complete ordered transfers. UDP suits message-oriented protocols with their own delivery policy; QUIC adds reliable streams over UDP. Neither is always faster.

### Explain the three-way handshake.

The client sends SYN with its sequence number. The server replies SYN-ACK with its own number and acknowledges the client's number plus one. The client then sends ACK for the server's number plus one. After that, data can flow in both directions.

### What is the difference between flow control and congestion control?

Flow control stops a fast sender from overloading a slow receiver, using the receiver's advertised window. Congestion control stops senders from overloading the network, using the sender's congestion window.

### Why does TCP use TIME-WAIT?

To allow the final ACK to be repeated when needed and to let old duplicate segments expire before the connection tuple is reused. It is not proof that an ACK arrived.

### How can UDP be reliable?

It cannot by itself. An application (the program using the network) can add its own acknowledgements, numbering and retransmission on top, as QUIC does.

## Mistakes

- Saying TCP is "always better" than UDP. They solve different problems.
- Saying all three handshake segments carry data. They are control segments, and data may ride on the third.
- Saying the sequence number counts segments. It counts bytes.

## Quiz

### How many header fields does UDP have?

- [ ] Two
- [x] Four
- [ ] Six
- [ ] Ten

Explanation: UDP has source port, destination port, length and checksum, each 16 bits, 8 bytes in all.

### The client starts at sequence 1000. What ack value does the SYN-ACK carry?

- [ ] 1000
- [x] 1001
- [ ] 1002
- [ ] 5001

Explanation: The SYN uses one sequence number, so the server acknowledges 1000 + 1 = 1001.

### After the client sends 300 bytes starting at sequence 1001, what ack does the server send?

- [ ] 1300
- [x] 1301
- [ ] 1302
- [ ] 300

Explanation: The ack (acknowledgement) is the next byte expected: 1001 + 300 = 1301.

### Which event makes TCP cut its congestion window to 1 MSS in the textbook model?

- [ ] Three duplicate ACKs
- [x] A retransmission timeout
- [ ] A successful handshake
- [ ] The receiver advertising a larger window

Explanation: A timeout is treated as heavy congestion, so cwnd falls to 1 MSS and ssthresh becomes half the old window. Classical Reno fast recovery ends at roughly half the prior flight size; its temporary recovery window has extra bookkeeping.

### Which port does DNS normally use?

- [ ] 25
- [x] 53
- [ ] 80
- [ ] 110

Explanation: DNS uses port 53. Port 25 is SMTP, 80 is HTTP and 110 is POP3.

## Diagram

```json
{ "kind": "flow", "caption": "The TCP three-way handshake with sample sequence numbers: client starts at 1000, server at 5000.", "steps": [{ "label": "Client: SYN seq=1000" }, { "label": "Server: SYN-ACK seq=5000 ack=1001" }, { "label": "Client: ACK seq=1001 ack=5001" }, { "label": "Data flows both ways" }] }
```
