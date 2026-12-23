---
id: cn-dns-email
title: DNS, Email and File Transfer
lastChecked: 2026-11-11
next: cn-devices-routing-security
roadmapSteps: backend:os-networking-basics, frontend:internet-web-fundamentals
---

<!-- Phase 3.3 technical self-check, 22 December 2026. Interview-depth and primary-source record: docs/content/source-notes/cn-phase33.md. Current claims: docs/content/CONTENT_REGISTER.json. lastChecked is historical display metadata; independent human review and approved publication remain pending. -->

<!-- Applied-depth follow-up: worked cases and practice ladders; sources/checks in docs/content/source-notes/phase3-applied-depth.md. Independent review/publication remain pending. -->

## Overview

Computers find each other by number, but people use names. DNS (Domain Name System) is the system that turns a name like example.com into an IP address (the number a computer is found by), and applications rely on its records and caches to reach services. Email protocols (SMTP, POP3, IMAP) and file transfer (FTP, SSH) come right after it. They are the classic application protocols (the rules programs use to talk), and interviewers use them to check ports and the difference between sending and reading mail.

After this section you can walk through a DNS lookup, name the common record types, explain caching and TTL, and say which email protocol sends mail and which one reads it.

## Topic: What DNS is

**Definition:** DNS is a distributed (spread over many machines), hierarchical (layered like a tree) naming system. The names form a tree. A name is written as labels (the parts between dots) from the leaf up to the root (the top of the tree, where every name ends), such as www.example.com. Each DNS label can be up to 63 octets (8-bit bytes), and the full encoded name up to 255 octets including label-length fields and the root terminator. Displayed text and internationalized names need separate encoding rules. The data is split into zones (parts of the tree that one party manages), and a name server is the authority for the zones it holds.

**Why:** Nobody remembers IP addresses, and the address of a site can change without the name changing.

**Example:** The name www.example.com is read from the right: the root, then com, then example, then www. Name servers hold the records, and resolvers (helper servers that look names up on behalf of programs) ask them for programs.

**Failure:** Thinking DNS is one big server. It is spread over a huge number of servers, and a failure of one does not stop it.

Follow-up question: Is a domain identical to one zone?

Follow-up answer: No. A zone can delegate a child subtree to another authority. The namespace is a hierarchy; administration divides it into zones.

## Topic: How a lookup works

**Definition:** Your program asks a resolver (usually your ISP's or a public one; the ISP is your internet provider). If the resolver has the answer cached (stored from an earlier lookup), it replies at once. If not, it asks a root server (one of the top-level servers of the DNS tree). The root server points to the servers for the top-level domain (.com, the last part of the name). Those point to the authoritative server for example.com (the server that holds the official answer), which gives the final answer. The resolver caches it and replies. When a server does the chasing for you, the query is recursive. When it only answers "ask this other server", it is iterative.

**Why:** No server needs to know everything, and the tree spreads the load.

**Example:** For www.example.com: browser cache, then the operating system cache, then the resolver, then root → .com → example.com's server. Each step may be skipped if a cache has the answer.

**Failure:** Saying the root server knows the IP of every site. It only knows where the top-level domain servers are.

Follow-up question: Does every lookup visit root, TLD and authority?

Follow-up answer: No. Cached answers or delegations can skip steps, and a resolver can forward to another resolver. The cold iterative trace illustrates roles, not an invariant packet count.

## Topic: Record types

**Definition:** A record is one entry in DNS. A (type 1): name to IPv4 address (the older, shorter kind of IP address). NS (2): which servers are authoritative for a zone. CNAME (5): this name is an alias (another name for the same thing) for another name. PTR (12): address back to name (reverse lookup). MX (15, mail exchange): the mail servers for a domain, each with a preference number (the lowest number is tried first). TXT (16): free text, used for things like domain checks. (AAAA, for IPv6, the newer and longer kind of IP address, is the same idea as A.)

**Why:** One name can serve the website, the mail and other services, each by its own record.

**Example:** A CNAME www → example.com means a lookup of www is restarted at example.com. MX records: `10 mail1.example.com` is tried before `20 mail2.example.com`.

**Failure:** An ordinary CNAME owner cannot also hold other ordinary data records; DNSSEC-related metadata has specified exceptions. MX should name a canonical host with address records such as A or AAAA, not an alias. A zone apex needs SOA and NS records, so an ordinary CNAME there conflicts with those records.

Follow-up question: Does a reverse PTR prove control of the forward name?

Follow-up answer: No. Reverse and forward zones are separate data. A PTR is a naming record, not caller authentication or proof that the matching A/AAAA exists.

## Topic: Caching and TTL

**Definition:** Every record carries a TTL (time to live): the number of seconds it may be cached. 0 means do not cache. An ordinary cache must refresh before reusing an expired answer; explicitly configured serve-stale behavior has additional rules.

**Why:** Caching removes most lookups. A previously cached answer can remain until its remaining TTL expires. There is no single global propagation clock; negative answers, authoritative updates and implementation policy matter too.

**Example:** Assume an old record has a 3,600-second TTL. Lowering the authoritative TTL now cannot shorten copies already cached for that hour; allow the old TTL to age out before the planned move.

**Failure:** Expecting a DNS change to be instant everywhere. Old answers live in caches until their TTL ends.

Follow-up question: Does changing the authoritative TTL rewrite existing caches?

Follow-up answer: No. Earlier answers carry their earlier remaining lifetimes. Plan the transition before the change and consider cached negative answers too.

## Topic: DNS transport

**Definition:** Classic DNS supports UDP and TCP on port 53; general-purpose implementations must support both. The original non-EDNS UDP message limit is 512 bytes. EDNS lets a requester advertise a larger supported UDP payload. A truncated response can lead to a TCP retry, and TCP can be used without trying UDP first. TCP carries a two-byte message length before each DNS message.

**Why:** A small UDP exchange can avoid TCP setup, but answers, extensions, path MTU and connection reuse influence the choice. UDP does not imply that all answers fit one historical size limit.

**Example:** If an answer is too large, the server marks it truncated (cut short) and the client repeats the query over TCP.

**Failure:** The original specification described both transports. Do not block TCP/53 because DNS is assumed to be UDP-only. DNS over HTTPS and DNS over TLS are separate encrypted transport choices; they do not change the meaning of A, AAAA or MX records.

Follow-up question: Does a UDP answer above 512 bytes violate DNS?

Follow-up answer: Not necessarily. EDNS can advertise a larger UDP payload; fragmentation and path limits still matter. TCP support remains required for general-purpose implementations.

## Topic: Email: SMTP, POP3 and IMAP

**Definition:** SMTP (Simple Mail Transfer Protocol) sends mail. Servers hand mail to each other over SMTP on port 25 (relay, meaning passing mail onward); a user's mail program can submit on port 587 with appropriate TLS and authentication. Implicit-TLS submission also uses 465, and implicit-TLS POP uses 995. POP3 (Post Office Protocol, port 110) lets a client fetch mail from the server, retrieving mail; deletion requires a client command and successful update, so it can leave copies on the server. IMAP (Internet Message Access Protocol; port 143 with negotiated protection where supported, or 993 with TLS from the start) keeps the mail and folders on the server so many devices see the same mailbox.

**Why:** Sending and reading are different jobs and use different protocols.

**Example:** You send from your phone by submission to the server (587). That server uses the MX record (the mail-server entry in DNS) of the recipient's domain to find the next server and relays it over SMTP (25). The recipient reads it with IMAP.

**Failure:** Saying POP3 or IMAP sends mail. They only read it; SMTP sends.

Follow-up question: Does accepting SMTP mean the user read the message?

Follow-up answer: No. Submission, relay, delivery and reading are separate stages. Configure authenticated TLS submission and verify the server; do not use old port lists as security settings.

## Topic: FTP and SSH

**Definition:** FTP (File Transfer Protocol) moves files using two connections: a control connection (port 21) for commands and a separate data connection (port 20 in active mode; passive mode uses another port) for the files. SSH (Secure Shell, port 22) gives secure remote login (using another computer from a distance) and can carry other traffic over an encrypted channel.

**Why:** Plain FTP does not protect credentials or contents. SSH secures remote administration and can carry file-transfer protocols. FTPS (FTP with TLS) and SFTP (file transfer over SSH) are different protocols, not two names for the same service.

**Example:** On an authorised configured server, SSH can open a remote shell and SFTP can transfer files over SSH. This batch does not make external SSH connections or send mail. Verify the server identity rather than blindly accepting an unknown key.

**Failure:** Saying FTP uses port 27 (a printed mistake in some notes). The control port is 21.

Follow-up question: Are SFTP and FTPS interchangeable names?

Follow-up answer: No. SFTP is file transfer over SSH; FTPS adds TLS to FTP. Their connection and deployment requirements differ.

## Topic: Negative DNS caching and lookup failures

**Definition:** NXDOMAIN means the queried name does not exist. NODATA is a successful DNS response with no answer of the requested type, not proof that the name is absent. A negative answer can be cached using the authoritative zone's SOA record (start of authority). Its negative TTL is the smaller of the SOA record TTL and SOA MINIMUM.

**Why:** Creating a record does not immediately remove cached negative answers. A timeout or SERVFAIL is also a different diagnosis from a confirmed nonexistent name.

**Example:** Assume the SOA TTL is 900 seconds and MINIMUM is 300. The negative cache lifetime starts at min(900, 300) = 300 seconds. After 100 seconds, 200 remain. An AAAA lookup with NODATA can coexist with a valid A record for the same name.

Practice ladder — try before checking.
Prompt: A newly created name still returns NXDOMAIN to one client. What might explain it?
Check: A negative answer can remain cached until its applicable lifetime expires. Compare the actual question, resolver, authoritative answer and cached negative response.
Change the requirement: A missing record type is not always a nonexistent name. Also, an A response alone does not describe every address family or prove the application connected to it.

**Failure:** Check the question name, requested type, response code, authority data and cache age before changing records. Do not turn every lookup error into "the site does not exist". The arithmetic here models one negative record; it is not a full recursive resolver.

Follow-up question: Why can a newly created record still appear absent?

Follow-up answer: A recursive resolver may still hold an unexpired negative answer. Check its remaining lifetime and question type before treating the authoritative update as failed.

## Questions

### What happens when you type a domain name? Explain DNS resolution.

In a simplified cold lookup, a recursive resolver follows root, top-level-domain and authoritative referrals to an answer. Browser, OS and resolver caches or forwarding can skip work. Aliases can add lookups; negative answers and timeouts need different handling.

### What is the difference between recursive and iterative queries?

In a recursive query the server finds the final answer for the client. In an iterative query the server returns the best answer it has, often a referral (a pointer) to another server, and the client continues.

### What is a CNAME record and how is it different from an A record?

An A record maps a name to an IP address. A CNAME maps a name to another name, so the lookup restarts at the target name.

### SMTP vs POP3 vs IMAP?

SMTP sends mail between servers and from users to servers. POP3 retrieves mail and can leave it on the server or request deletion. IMAP keeps the mail on the server and syncs (keeps the same) it across devices.

## Mistakes

- Saying DNS uses only UDP or only TCP. It uses both.
- Saying the DNS change is instant. TTL caches delay it.
- Mixing the ports: SMTP 25, DNS 53, POP3 110, IMAP 143.

## Quiz

### Which record type gives the mail servers of a domain?

- [ ] A
- [ ] CNAME
- [x] MX
- [ ] PTR

Explanation: MX records (mail exchange records) name the mail servers, each with a preference number. The lowest number is tried first.

### Which port does DNS use for ordinary queries?

- [ ] 25
- [x] 53
- [ ] 80
- [ ] 443

Explanation: DNS queries go to port 53 (the numbered door DNS listens on), normally over UDP.

### What does TTL mean in a DNS record?

- [ ] The size of the record
- [x] How many seconds the record may be cached
- [ ] The number of servers that hold the record
- [ ] The number of hops to the server

Explanation: TTL (time to live) limits cache time. A TTL of 0 means the record must not be cached.

### Which protocol keeps mail on the server so several devices see the same mailbox?

- [ ] SMTP
- [ ] POP3
- [x] IMAP
- [ ] FTP

Explanation: IMAP leaves messages and folders on the server. POP3 can retrieve messages and optionally delete them, and SMTP only sends.

### Which record is an alias for another name?

- [ ] NS
- [x] CNAME
- [ ] TXT
- [ ] MX

Explanation: A CNAME (canonical name) record says the name is an alias for another name, and the lookup restarts there.

## Diagram

```json
{ "kind": "flow", "caption": "A DNS lookup when nothing is cached: resolver asks root, then the top-level domain server, then the authoritative server.", "steps": [{ "label": "Browser asks the resolver" }, { "label": "Resolver asks a root server" }, { "label": "Root points to the .com servers" }, { "label": ".com points to example.com's server" }, { "label": "Authoritative server returns the IP; resolver caches it" }] }
```
