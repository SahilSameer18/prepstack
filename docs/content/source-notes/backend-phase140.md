# Backend Phase 14.0 — curriculum research notes

**Historical initial research checkpoint — 29 December 2026 (UTC); superseded by the current checkpoint below for status.** Research only: no application code, curriculum approval, lesson execution, learner study or publication. Read the existing eight-pillar/32-topic Phase 14 outline in `direction/whole/MODULE_IMPLEMENTATION_PLANS.md`; that plan was not changed. No Sriniously transcript was supplied to this research task, and no video/transcript review is claimed.


**Current implementation follow-up — 30 December 2026:** combined 14.2/14.3 is implemented locally: twenty new canonical lesson records and B12 v1.1.0, preserving all 34 topic identities. See [actual scoped evidence and section/source bindings](../checks/backend-phase142143-output.json). The 14.1 owner-reported database confirmation remains historical; this batch independently ran isolated PostgreSQL fixtures. Human/learner review, publication and 14.7 Knowledge integration remain separate.

**Current checkpoint — 30 December 2026:** all six source-review batches are consolidated into the existing Phase 14 plan: **31/31 supplied transcripts, 401 chapters, eight pillars and 34 proposed topic families**. The [chapter-to-teaching appendix](#consolidated-chapter-to-teaching-map--30-december-2026) gives every chapter a home/disposition while the six detailed records retain all subtopics, examples, corrections, source/access limits, diagram opportunities and unexecuted checks. The approved UI/teaching foundation is preserved. The owner subsequently authorised [14.1 implementation](backend-phase141.md): one original idempotency lesson and the approved reading UI are implemented with scoped checks. Synthetic Node execution is checked; PostgreSQL verification is now owner-confirmed correct; no agent rerun or logs are claimed. Source review, technical execution, independent human review, learner/device validation and publication/ingestion remain separate. Earlier dated checkpoints retain historical counts.

## Finding and recommendation

**Recommendation:** keep the current technical breadth and invest in the engineering work between the headings: understanding an existing service, clarifying a change, testing the risky boundary, diagnosing evidence, shipping a compatible change and explaining recovery. Most proposed additions fit inside the existing 32 topics. Another catalogue of infrastructure products would dilute the audience's immediate needs.

This is a curriculum judgment informed by the sources below, not a measured hiring-market finding. The evidence set comprises **18 selected opened sources**: five employer expectation/programme pages, seven engineering/security/testing guides and postmortems, five first-person practitioner accounts, and one additional architectural opinion. Categories overlap in substance; the ledger assigns each source once. The five first-person accounts are S12–S16. They include one explicitly India-based early-career report, two historical Staff-plus/Principal interviews, a debugging teacher/practitioner and an incident participant. These are not five learner interviews or five independent surveys.

## What the external evidence actually supports

**Employer facts, limited to these employers:** Monzo's current framework describes an early engineer delivering defined tasks with support, writing tested code/documentation and releasing safely with experienced colleagues. GitLab's intermediate framework includes quality/security/performance, small/moderate delivery, review and seeking help. Bolt's junior description includes understanding the existing codebase, shared libraries, basic user-flow tests and communication. These are stronger grounds for a service-change exercise than for requiring distributed architecture at entry level. [Monzo S01](https://monzo.com/documents/engineering-progression-framework-v4-1.pdf), [GitLab S02](https://handbook.gitlab.com/handbook/engineering/careers/matrix/development/dev/backend/intermediate/), [Bolt S03](https://bolt.eu/en/careers/teams/engineering/journey/).

**NZ facts, narrower than a national standard:** Xero's early-career page describes structured technical and communication learning; its senior developer-productivity vacancy spans problem definition through production operation and collaboration. The latter is a specialist senior role, so its Terraform/vendor tooling is not a junior-backend requirement. [Xero programme S04](https://careers.xero.com/early-careers/), [Xero role S05](https://careers.xero.com/jobs/2fef1851-1d04-4796-b7c0-d434d8646542/senior-engineer-developer-productivity/).

**Real failure facts:** Cloudflare reports that functional WAF tests passed while runaway CPU usage was untested; GitLab's database incident exposed unreliable/unconfigured recovery mechanisms. These support testing properties and rehearsing recovery rather than treating a green pipeline or an existing backup as sufficient evidence. [Cloudflare S07](https://blog.cloudflare.com/details-of-the-cloudflare-outage-on-july-2-2019/), [GitLab incident S08](https://about.gitlab.com/blog/gitlab-dot-com-database-incident/).

**Guidance, not universal laws:** AWS explains how retries can amplify load and why timeout/retry choices need bounds. OWASP requires object-level authorization checks where client-supplied IDs access records; login alone is insufficient. Google SRE separates unit, integration and production tests; Ham Vocke gives database/contract-testing examples. GOV.UK recommends post-deployment smoke tests exercising essential dependencies. These reinforce topics already present rather than establish missing pillars. [AWS S06](https://aws.amazon.com/builders-library/timeouts-retries-and-backoff-with-jitter/), [OWASP S09](https://owasp.org/API-Security/editions/2023/en/0xa1-broken-object-level-authorization/), [Google S10](https://sre.google/sre-book/testing-reliability/), [Vocke S11](https://martinfowler.com/articles/practical-test-pyramid.html), [GOV.UK S17](https://www.gov.uk/service-manual/technology/deploying-software-regularly).

## Gaps in the current outline, without adding topics

The existing plan already explicitly covers retries, authorization, migrations, cache failures, concurrency, job delivery, secrets, risk-based tests, observability and rollback. Calling those wholly missing would misread it. The following are **recommendations for explicit treatment or assessment**, not approved syllabus changes.

| Priority / gap | Existing home | Small, reviewable addition and evidence | Reason/source |
|---|---|---|---|
| Essential: understand and change an existing service | 1, 4, 11, 30, 32 | Provide a small service map, a bug report and a changed requirement. Learner locates the path, states unknowns, proposes the smallest change and writes a review description with tests and compatibility risk. | GitLab/Bolt emphasize codebase context and bounded delivery (S02/S03); India report illustrates stack/codebase ramp-up trouble (S14). |
| Essential: explicit debugging method | 5, 15, 16, 31 | State expected versus observed behavior; reproduce; collect relevant evidence; rank two hypotheses; choose an experiment that separates them; fix and rerun the reproducer. Include misleading evidence and an honest “not enough data” outcome. | Evans reports the difficulty of teaching reproduction and describes hypothesis/experiment loops (S12). This adds method to the existing tools/signals heading. |
| Essential: recovery from data mistakes | 18, 29, 32 | Restore a disposable local snapshot; check expected records, constraints and application reads; record what data would remain missing. Distinguish code rollback, database compatibility and data restoration. | GitLab's incident is a concrete recovery counterexample (S08). Use owned disposable fixtures, never production data or destructive live commands. |
| Essential: test adequacy and false confidence | 9, 14, 20, 30 | Given green tests, identify an omitted property. Add a cross-account negative test, a two-request race schedule, an oversized-input check or a resource-limit check according to the task's risk. | Cloudflare missed CPU behavior (S07); OWASP object access (S09); varied test boundaries (S10/S11). No fixed coverage percentage establishes adequacy. |
| Essential: clarify business correctness before mechanisms | 4, 7, 12, 17, 23 | Write a small invariant and acceptance examples before selecting queues, cache or storage. Ask what the user sees while a job/payment outcome is uncertain. Explain one acceptable simpler design. | Current outline's idempotency case is already a good anchor; user/domain context appears in S03/S15. |
| Useful: resource and cost reasoning | 5, 14, 15, 19, 28, 31 | Estimate maximum concurrent work, pool demand across instances, queue growth and retained payload/log volume with stated assumptions. Measure one local bottleneck. Discuss when an extra service buys enough value. | Retry/load amplification (S06), CPU exhaustion (S07), measured configuration diagnosis (S16). These sources do not establish cloud prices or universal limits. |
| Useful: incident communication and help-seeking | 31, 32 and task self-review | Write a short incident update: customer effect, known/unknown facts, action, owner and next update. Produce a timeline and one preventive change; ask for help with a useful reproducer rather than hide uncertainty. | Razorpay describes coordination/customer-communication problems (S13); GitLab expectations (S02); Principal experience values race reproduction and documentation (S16). |
| Useful: dependency/environment failures | 1, 13, 29, 30, 32 | Diagnose wrong endpoint/config, database unreachable, exhausted pool or changed dependency contract. Distinguish startup validation, liveness/readiness and a real smoke-test path. | S06/S11/S17. Pin runnable stack versions when authored; no need for a Kubernetes course. |

Keep detailed database internals in DBMS/SQL, broad architecture in HLD and language/runtime mechanics in the learner's chosen stack. File upload safety can remain a concrete instance of topics 9/22 rather than becoming a new module. Privacy/retention belongs in applicable data/logging tasks; this research does not establish jurisdiction-specific legal requirements.

## Simple-first progression and audience

**Owner-confirmed audience: 0–4 YOE.** Service-led learning is accepted direction. Use a beginner core with optional deeper tasks within that audience. The employer sources use scope, support and demonstrated behavior; this sample cannot map years to universal seniority.

Use one evolving small order/job/notification service. Start with one request, one meaningful business rule, one durable store and an observable failure. Add a dependency, retry, worker or live connection only when a changed requirement creates a reason. Fowler's monolith-first argument is tentative, anecdotal architectural opinion, not proof that monoliths always win. It is compatible with this teaching choice. [S18](https://martinfowler.com/bliki/MonolithFirst.html).

Suggested depth within the same path:

1. **Foundation:** trace a request, validate a boundary, enforce ownership, explain one invariant, reproduce a failure, test a rule and release locally with help.
2. **Independent service work:** handle real-store integration, concurrent mutation, bounded dependency failure, safe migration and a diagnostic task with incomplete evidence.
3. **Optional stretch for stronger early-career learners:** defend recovery under uncertain external effects, old/new compatibility, overload and job replay. Evaluate a simpler alternative and state remaining guarantees.

These are proposed learning milestones, not certification levels or promises of interview/job readiness. Do not make multi-region consensus, broker internals, platform-team tooling or Staff-level organizational strategy compulsory. The experienced voices below inform habits; their job scope is not the syllabus target.

## Five first-person accounts: observations versus implications

| Source | Sourced account/opinion | Curriculum recommendation, separately inferred |
|---|---|---|
| S12 Julia Evans, 23 June 2019 | Describes debugging with a newer programmer, uncertainty over teaching reproduction, and an experiment loop. Some suggestions originate in replies and are attributed by her. | Provide real observations and a reproducible task rather than a definition-only debugging lesson. |
| S13 Vikrant Saini, 20 September 2022 | Describes participating as head of a tier-2 team during Razorpay's 12 August 2021 incident; siloed work and confusing updates complicated response and customer communication. | Include concise operational updates and ownership during a small incident exercise; do not require recreating its command-center organization. |
| S14 pseudonymous India-based backend engineer, exact date unknown | Self-reports three years with Java, a new TypeScript backend role, difficulty learning the codebase, and AI output that added debugging work. Context explicitly says India. | Include code-reading and explaining unfamiliar changes. Generated code still needs understanding and verification. One self-report cannot measure AI productivity, Indian hiring or normal onboarding duration. |
| S15 Michelle Bu, recorded April 2020 | Identifies herself as Stripe Payments Products Tech Lead on the IC ladder in a Staff-plus interview; describes domain/user context and different deep/broad Staff-plus work. The page does not give an exact Staff numerical level. | Ask whom an API serves and what existing domain assumptions mean. Do not present current title, exact level or Staff breadth as verified. |
| S16 Aaron Suggs, 21 January 2021 | Identifies himself at that time as Principal Engineer at Glossier; values curiosity about colleagues' constraints, reproducing tricky races and documenting poorly understood processes. | Reward clear diagnosis and documented decisions in learner self-review, not only new features. Current employment/title is not inferred from this historical account. |

No new interviews were conducted. Neither vote counts nor forum agreement are treated as frequency estimates. These observations suggest tasks to test with learners; they do not prove learning effectiveness.

## Selected source ledger

All 18 URLs below were opened through the web tool on **2026-12-29** and relevant material inspected. Public access means the returned article/page/PDF text was available without payment/login; it does not mean every linked asset or every book chapter was reviewed. Regions describe the source/employer context, not market representativeness. Unknown dates are deliberately not reconstructed from search-engine relative dates.

| ID / exact URL | Date/version; access | Provenance / region / seniority | What it can support; limit |
|---|---|---|---|
| S01 [Monzo engineering framework](https://monzo.com/documents/engineering-progression-framework-v4-1.pdf) | v4.1, marked Live, updated 15 September 2025; public PDF opened | Employer framework; UK/Europe; early through senior IC levels | Defined-task support, tested work and safe releases at Engineer I. Company progression guidance, not a global hiring rubric or YOE conversion. |
| S02 [GitLab intermediate backend framework](https://handbook.gitlab.com/handbook/engineering/careers/matrix/development/dev/backend/intermediate/) | Publication date unknown; live public handbook opened | Employer framework; distributed/international; intermediate | Review, clear communication, bounded delivery, quality/security/performance and help-seeking. One employer's expectations; framework can change. |
| S03 [Bolt engineering journey](https://bolt.eu/en/careers/teams/engineering/journey/) | Date unknown; public page opened | Employer career guidance; European employer; junior section inspected | Codebase context, shared libraries, user-flow testing and collaboration. Promotional/aspirational description, not observed assessment outcomes. |
| S04 [Xero early careers](https://careers.xero.com/early-careers/) | Date unknown; public page opened | Employer programme; includes NZ; graduate/intern | Mentored technical and communication learning. Page currently says programme returns in 2028; not evidence of an open graduate vacancy now. |
| S05 [Xero senior developer productivity](https://careers.xero.com/jobs/2fef1851-1d04-4796-b7c0-d434d8646542/senior-engineer-developer-productivity/) | Date unknown; public vacancy opened, R0018413 | Employer role; NZ/Australia; senior specialist | Problem definition through production, collaboration and trade-offs. Time-sensitive vacancy; specialist tooling is not a universal backend prerequisite. |
| S06 [AWS timeouts/retries/backoff](https://aws.amazon.com/builders-library/timeouts-retries-and-backoff-with-jitter/) | 5 December 2019 shown at redirect; public text opened | First-party operational guidance; AWS/global services; experienced practitioners | Timeouts, load amplification and bounded retry policy. Redirects to AWS Builder Center; vendor experience, not a protocol standard or all-provider guarantee. |
| S07 [Cloudflare July 2019 outage](https://blog.cloudflare.com/details-of-the-cloudflare-outage-on-july-2-2019/) | 12 July 2019; public post opened | First-party postmortem; global service; operations | Functional tests missed runaway CPU behavior. Specific historical incident, not evidence all WAF/test systems behave identically. |
| S08 [GitLab database incident](https://about.gitlab.com/blog/gitlab-dot-com-database-incident/) | 1 February 2017 incident report; public text opened | First-party incident account; international service; operations | Recovery mechanisms must actually work. Historical report includes evolving incident notes; no claim of current GitLab practices. |
| S09 [OWASP BOLA](https://owasp.org/API-Security/editions/2023/en/0xa1-broken-object-level-authorization/) | API Security Top 10, 2023; public text opened | Security project guidance; international; all API authors | Object authorization and negative tests. Risk guidance, not legal compliance or a complete security verification programme. Redirects to api-security.owasp.org. |
| S10 [Google SRE testing reliability](https://sre.google/sre-book/testing-reliability/) | SRE book chapter 17; page publication date unknown; official HTML opened | First-party engineering guide; Google/global; SRE | Test boundaries and production validation. Read relevant online chapter sections only; no downloaded book and no mandate to copy Google's scale. |
| S11 [Ham Vocke: Practical Test Pyramid](https://martinfowler.com/articles/practical-test-pyramid.html) | 26 February 2018; public article opened | Original practitioner guide; author described as Thoughtworks Germany developer/consultant; no Staff title claimed | Database integration, contracts and pipeline testing. Java example is an illustration, not required language or universal test proportions. |
| S12 [Julia Evans: debugging](https://jvns.ca/blog/2019/06/23/a-few-debugging-resources/) | 23 June 2019; public article opened | First-person practitioner/teacher; location not established from article; no seniority title claimed | Reproduction and hypothesis testing. Includes attributed community suggestions; not a controlled teaching study. |
| S13 [Razorpay command center](https://engineering.razorpay.com/how-an-incident-transformed-razorpay-building-our-command-center-ef56adb67f8e) | 20 September 2022; public Medium publication text opened | First-person participant on company engineering publication; India; self-described tier-2 team head/Technology Leader | Incident coordination/customer communication. No Staff/Principal title verified; organizational self-report, not independently audited causality. |
| S14 [Backend stack-switch difficulty](https://www.reddit.com/r/ExperiencedDevs/comments/1lyuhk0/being_called_out_as_slow_first_time_in_my_career/) | Exact publication date unknown; public post/comments opened | Pseudonymous first-person discussion; explicitly India; self-reported three prior years, new role called senior | Codebase/stack learning difficulties. Identity, employment, management account and AI claims unverified; no population inference. |
| S15 [Michelle Bu interview](https://staffeng.com/stories/michelle-bu/) | Recorded April 2020; public interview opened | First-person published interview; Stripe context, participant location not established; Staff-plus/IC context, exact level unspecified | Domain/user understanding and different senior scopes. Historical self-description, not current-title verification; no fresh interview conducted. |
| S16 [Aaron Suggs interview](https://ktheory.com/staff-engineer-interview/) | 21 January 2021; public author repost opened | First-person interview on participant's own site; US company context; explicitly Principal at Glossier then | Curiosity, operational practices, race reproduction and documentation. Original appeared on StaffEng; historical role only, anecdotal advice. |
| S17 [GOV.UK deploying regularly](https://www.gov.uk/service-manual/technology/deploying-software-regularly) | Published 4 August 2016, updated 23 October 2024; public guide opened | Government service engineering guidance; UK/Europe; delivery teams | Artifacts, environments, smoke tests and rollback preparation. Not a universal zero-downtime guarantee. |
| S18 [Martin Fowler: Monolith First](https://martinfowler.com/bliki/MonolithFirst.html) | 3 June 2015; public article opened | Original architectural opinion; international practice context; no Staff/Principal title claimed | Cost/complexity of early service decomposition. Author explicitly calls evidence sparse and advice tentative; not statistical proof. |

## Access, evidence and next-step limits

One additional Reddit production-mistake thread (`https://www.reddit.com/r/ExperiencedDevs/comments/17retl9/`) appeared in search but direct opening failed; it is **excluded from the selected evidence and counts**. An older Monzo v2 PDF was opened during discovery, then superseded here by the opened v4.1. A short Evans 2014 post was also opened during discovery but is not selected. Search-only results, job aggregators, speculative hiring posts and third-party book PDFs are not evidence for these recommendations; no books or media were downloaded.

This is purposive, cost-bounded research, not a global survey. UK and a continental European employer are represented; NZ has one employer, including a senior specialist role. India has an incident participant and an explicitly India-based anonymous practitioner, **not a verified representative early-career hiring rubric**. Broader India employer comparisons and learner validation remain open. There is no evidence here for a salary claim, placement probability, universally required tech stack or the claim that 32 lessons create a job-ready engineer.

Before authoring, map the supplied transcripts against these exact 32 topics and retain an access/provenance record. Treat creator claims as claims until verified against exact primary specifications/versioned product docs. Run the selected reference examples, record failures as well as successes, independently review content and try a small learner pilot before asserting outcomes. This note proposes no mandatory paid service, extra course, live provider action or hosted code runner.

## Owner-supplied playlist inventory and coverage mapping

The owner supplied the exact [Backend from first principles playlist](https://www.youtube.com/playlist?list=PLui3EUkuMTPgZcV0QhQrOcwMPcBCcd_Q1), by **Sriniously**, and its displayed inventory. Playlist ID: `PLui3EUkuMTPgZcV0QhQrOcwMPcBCcd_Q1`. The latest supplied snapshot shows **31 videos / 2,042,496 playlist views**; these are owner-provided, time-sensitive metadata, not learning-quality evidence. The supplied description is: “A set of videos where we explore backend systems from the most fundamental concepts.”

**Access check:** the playlist URL was opened with the web tool, but its returned text contained only YouTube footer/navigation rather than video entries. Therefore titles, durations, views and relative upload ages below remain explicitly **owner-supplied**; individual video URLs/IDs and current YouTube counts were not independently verified. No video was watched and no transcript was read from this metadata check.

The [creator homepage](https://www.sriniously.com/) describes a “30-part” series. The inventory has **31 actual entries** because source labels **21.1 and 21.2** are separate videos. Preserve both source numbering and sequential entry number when matching transcripts. Titles are retained for identification; marketing claims are not adopted. Relative ages are stored as supplied, not converted into invented publication dates. Individual video URLs will be recorded with each provided transcript.

**Intake state:** 31 titles registered; **31 transcripts received / 31 source reviews complete / 0 source reviews pending**. This is separate from the primary-source curriculum research above. All 31 entries are saved separately. Batch 1 source review is recorded below; [Batch 2 detailed review](backend-phase140-batch2.md) covers entries 6–10; [Batch 3](backend-phase140-batch3.md) covers entries 11–15; [Batch 4](backend-phase140-batch4.md) covers entries 16–20; [Batch 5](backend-phase140-batch5.md) covers 21–25; [Batch 6](backend-phase140-batch6.md) covers 26–31. All 401 supplied chapter labels are mapped; this is not a final lesson count. Executable examples, independent review and learner validation remain pending. As material arrives, record the provided file/URL, review status, concepts, verified/corrected claims, prerequisites/overlap, gaps, target lesson and proposed practical checks. The owner requested separate Markdown source records in `backend-transcripts/`; these are not automatically committed, published or embedded.

| Entry | Source label | Supplied duration | Supplied title | Current baseline / proposed home | Supplied views | Supplied age | Transcript review |
|---|---|---|---|---|---|---|---|
| 1 | 1 | 31:24 | Roadmap for backend from first principles | Overview and source map; not another roadmap product | 1.2m | 2 yr ago | [Source-reviewed in Batch 1; execution pending](backend-transcripts/01-roadmap-for-backend-from-first-principles.md) |
| 2 | 2 | 3:53 | Walk the path of a true backend engineer | Overview: engineering habits and expectations | 219k | 2 yr ago | [Source-reviewed in Batch 1; execution pending](backend-transcripts/02-walk-the-path-of-a-true-backend-engineer.md) |
| 3 | 3 | 19:01 | What is a Backend, how do they work and why do we need them? | Topic 1 beginner prelude and request flow | 288k | 2 yr ago | [Source-reviewed in Batch 1; execution pending](backend-transcripts/03-what-is-a-backend.md) |
| 4 | 4 | 10:11 | Benefits of learning backend engineering from first principles | Optional overview motivation; no separate compulsory chapter | 148k | 2 yr ago | [Source-reviewed in Batch 1; execution pending](backend-transcripts/04-benefits-of-learning-backend-from-first-principles.md) |
| 5 | 5 | 1:18:13 | Understanding HTTP for backend engineers, where it all starts | Topics 1/7; link Networking for protocol foundations | 389k | 2 yr ago | [Source-reviewed in Batch 1; execution pending](backend-transcripts/05-understanding-http-for-backend-engineers.md) |
| 6 | 6 | 24:04 | What is Routing in Backend? How Requests Find Their Way Home | Topics 1/3: routing and request context | 141k | 2 yr ago | [Source-reviewed in Batch 2; execution pending](backend-transcripts/06-routing-in-backend.md) |
| 7 | 7 | 21:48 | Serialization and Deserialization for backend engineers | Topic 2 | 107k | 2 yr ago | [Source-reviewed in Batch 2; execution pending](backend-transcripts/07-serialization-and-deserialization.md) |
| 8 | 8 | 1:35:57 | Authentication and authorization for backend engineers | Topics 20–22 | 223k | 2 yr ago | [Source-reviewed in Batch 2; execution pending](backend-transcripts/08-authentication-and-authorization.md) |
| 9 | 9 | 42:48 | Validations and transformations for backend engineers | Topic 9 | 79k | 1 yr ago | [Source-reviewed in Batch 2; execution pending](backend-transcripts/09-validations-and-transformations.md) |
| 10 | 10 | 59:57 | What are controllers, services, repositories, middlewares and request context? | Topics 3/4 | 90k | 1 yr ago | [Source-reviewed in Batch 2; execution pending](backend-transcripts/10-controllers-services-repositories-middlewares-request-context.md) |
| 11 | 11 | 2:03:34 | Complete REST API Design | Topics 7/8/10/11; verify claims against primary standards | 159k | 1 yr ago | [Source-reviewed in Batch 3; execution pending](backend-transcripts/11-complete-rest-api-design.md) |
| 12 | 12 | 2:45:25 | Mastering Databases with Postgres | Topics 15–18; reuse SQL/DBMS prerequisites instead of another database course | 152k | 1 yr ago | [Source-reviewed in Batch 3; execution pending](backend-transcripts/12-mastering-databases-with-postgres.md) |
| 13 | 13 | 1:04:23 | Caching, the secret behind it all | Topic 19 | 71k | 1 yr ago | [Source-reviewed in Batch 3; execution pending](backend-transcripts/13-caching.md) |
| 14 | 14 | 55:47 | Task queues and background jobs | Topics 23–25 | 54k | 1 yr ago | [Source-reviewed in Batch 3; execution pending](backend-transcripts/14-task-queues-and-background-jobs.md) |
| 15 | 15 | 32:08 | Full text search using Elasticsearch for blazingly fast search | Proposed explicit search outcome; no universal speed or required-engine claim | 34k | 1 yr ago | [Source-reviewed in Batch 3; execution pending](backend-transcripts/15-full-text-search.md) |
| 16 | 16 | 1:09:25 | Error Handling and Building Fault Tolerant Systems | Topics 8/12/13/14 | 34k | 1 yr ago | [Source-reviewed in Batch 4; execution pending](backend-transcripts/16-error-handling-and-fault-tolerance.md) |
| 17 | 17 | 36:14 | Production-grade Configuration Management | Topic 29 | 25k | 1 yr ago | [Source-reviewed in Batch 4; execution pending](backend-transcripts/17-configuration-management.md) |
| 18 | 18 | 39:51 | Logging, Monitoring and Observability | Topic 31 | 29k | 1 yr ago | [Source-reviewed in Batch 4; execution pending](backend-transcripts/18-logging-monitoring-and-observability.md) |
| 19 | 19 | 35:56 | Graceful Shutdown | Topics 6/24 | 23k | 1 yr ago | [Source-reviewed in Batch 4; execution pending](backend-transcripts/19-graceful-shutdown.md) |
| 20 | 20 | 2:50:03 | Backend Security: Everything You Need to Know | Topics 20–22; title does not establish completeness | 56k | 1 yr ago | [Source-reviewed in Batch 4; execution pending](backend-transcripts/20-backend-security.md) |
| 21 | 21.1 | 1:47:31 | Backend Scaling and Performance Engineering: Part-1 | Topics 5/14–16/28/31; HLD reference for broader architecture | 43k | 1 yr ago | [Source-reviewed in Batch 5; execution pending](backend-transcripts/21-scaling-and-performance-part-1.md) |
| 22 | 21.2 | 2:18:11 | Backend Scaling and Performance Engineering: Part-2 | Topics 14–19/28/31/32; final curriculum reconciliation | 31k | 1 yr ago | [Source-reviewed in Batch 5; execution pending](backend-transcripts/22-scaling-and-performance-part-2.md) |
| 23 | 22 | 1:28:06 | Concurrency & Parallelism: IO Bound vs CPU Bound | Topics 5/14/17/25; OS/LLD prerequisites | 49k | 11 mo ago | [Source-reviewed in Batch 5; execution pending](backend-transcripts/23-concurrency-and-parallelism.md) |
| 24 | 23 | 1:29:29 | Object Storage - Everything You Need to Know: Part -1 | Proposed explicit file/object-storage outcome | 45k | 4 mo ago | [Source-reviewed in Batch 5; execution pending](backend-transcripts/24-object-storage-part-1.md) |
| 25 | 24 | 49:37 | Object Storage - Everything You Need to Know: Part -2 | Same storage outcome with deeper failure/lifecycle cases | 26k | 4 mo ago | [Source-reviewed in Batch 5; execution pending](backend-transcripts/25-object-storage-part-2.md) |
| 26 | 25 | 51:54 | Real-Time Backends | Topics 27/28 | 48k | 4 mo ago | [Source-reviewed in Batch 6; execution pending](backend-transcripts/26-real-time-backends.md) |
| 27 | 26 | 1:24:32 | Testing for Backend Engineers: mocks, TDD and coverage | Topic 30; testing also accompanies every authored batch | 26k | 3 mo ago | [Source-reviewed in Batch 6; execution pending](backend-transcripts/27-testing-for-backend-engineers.md) |
| 28 | 27 | 1:33:18 | The Twelve-Factor App | Topics 6/29/32; engineering guidance with scope/context | 25k | 3 mo ago | [Source-reviewed in Batch 6; execution pending](backend-transcripts/28-twelve-factor-app.md) |
| 29 | 28 | 43:55 | OpenAPI: The universal contract between clients and servers | Topic 11 | 26k | 3 mo ago | [Source-reviewed in Batch 6; execution pending](backend-transcripts/29-openapi.md) |
| 30 | 29 | 56:07 | Webhooks: how the server calls you | Topic 26 | 21k | 3 mo ago | [Source-reviewed in Batch 6; execution pending](backend-transcripts/30-webhooks.md) |
| 31 | 30 | 1:48:26 | DevOps for backend engineers | Topics 29–32; safe shipping, no mandatory platform-engineering course | 86k | 3 mo ago | [Source-reviewed in Batch 6; execution pending](backend-transcripts/31-devops-for-backend-engineers.md) |

The inventory exposes **search** and **file/object storage** as proposed explicit capabilities rather than small incidental examples. The existing 32-topic baseline mentions validation/files and trust boundaries but does not give these outcomes a coherent home. The consolidated proposal groups these two outcomes within the data pillar: **34 topic families**, with gap/overlap reconciliation documented below and owner acceptance pending; all transcripts are now source-reviewed. No lesson or fixed final count is approved by a title alone. Other missing practical work can strengthen existing topics rather than create a new pillar. The owner explicitly retained **0–4 YOE**.

## Additional coordinator source checks

The following ten additional pages were opened on 29 December 2026. They supplement the 18-source ledger above; they do not imply verification of every future transcript/topic. The coordinator also reopened S02, S04, S06 and S12 without counting them as new sources.

| ID / source | Use and limit |
|---|---|
| P01 [Sriniously creator homepage](https://www.sriniously.com/) | Creator's own description of the series and scope. No claim of video/transcript access. |
| P02 [StaffEng: what Staff engineers do](https://staffeng.com/guides/what-do-staff-engineers-actually-do/) | Original role discussion and attributed practitioner accounts support business context/mentoring. Organizational scope is not a 0–4 YOE prerequisite or endorsement. |
| P03 [AWS safe idempotent APIs](https://aws.amazon.com/builders-library/making-retries-safe-with-idempotent-APIs/) | Side effects, request identity and changed intent support the existing corrected example. Vendor experience, not a universal replay/retention contract. |
| P04 [Google SRE postmortem culture](https://sre.google/workbook/postmortem-culture/) | Incident learning and the published empty-filter/retry case can inspire an original small failure exercise. Do not recreate destructive infrastructure operations. |
| P05 [Google code-review guidance](https://google.github.io/eng-practices/review/reviewer/looking-for.html) | Correctness, understandable design, edge cases and avoiding unnecessary generalization support small-change/review tasks. Guidance, not a hiring certification. |
| P06 [Google SRE canarying](https://sre.google/workbook/canarying-releases/) | Reproducible artifacts and evaluated rollout/rollback reasoning. Local rehearsal does not prove a real production rollout. |
| P07 [PostgreSQL 18 backup/restore](https://www.postgresql.org/docs/18/backup.html) | Concrete restore-method source entry for later disposable recovery tasks; chapter overview inspected, not every restore procedure executed. |
| P08 [PostgreSQL 18 full-text introduction](https://www.postgresql.org/docs/18/textsearch-intro.html) | Matching, language configuration and relevance support explicit search coverage. Benchmark data/version needed for performance claims. |
| P09 [S3 presigned uploads](https://docs.aws.amazon.com/AmazonS3/latest/userguide/PresignedUrlUploadObject.html) | Permission-limited temporary upload access and overwrite behavior are vendor-specific. SDK-based examples require a pinned implementation; no custom signing or live paid bucket. |
| P10 [OWASP file uploads](https://cheatsheetseries.owasp.org/cheatsheets/File_Upload_Cheat_Sheet.html) | Upload validation, access and resource limits support explicit storage tasks. Not proof that a file is harmless or of legal compliance. |

## Transcript intake still required

For every supplied transcript record its title/URL, provided source/file, reviewed sections, assumptions, technical claims to verify, overlap/prerequisites, missing/corrected concepts and target lesson/task. Source material informs original teaching; raw transcripts are not automatically committed, published or embedded. Source checks, executable behavior, independent review, learner understanding and publication remain separate statuses. The initial 18-source research plus ten additional checks is a planning foundation, not exhaustive review of all 32/34 topics or a representative international hiring study.

## Batch 1 — transcript source review

**Review date: 30 December 2026. Scope: playlist entries 1–5.** All five supplied transcripts were read in full, including the roadmap's 32 chapters and the HTTP transcript's 18 chapters. A separate fresh-context research pass read all 621 lines of the HTTP record and checked its claims against primary specifications. This is a textual source review with selected claim verification, not verification of every future topic mentioned in an introductory roadmap, execution of video demos, independent human review, or proof of interview readiness. No video was watched; unclear automatic captions remain uncertain. Original transcript files are unchanged.

### Six-batch review order

| Batch | Playlist entries | Scope | Status |
|---|---|---|---|
| 1 | 1–5 | Direction, fundamentals, HTTP | Source review complete; corrections below plus linked coverage/depth upgrade |
| 2 | 6–10 | Routing, serialization, authentication, validation, service structure | Source review complete; detailed linked record below |
| 3 | 11–15 | API design, databases, caching, jobs, search | Pending |
| 4 | 16–20 | Errors, configuration, observability, shutdown, security | Pending |
| 5 | 21–25 | Both scaling videos, concurrency, both object-storage videos | Pending |
| 6 | 26–31 | Real time, testing, Twelve-Factor, OpenAPI, webhooks, DevOps | Pending |

Numbers are playlist positions; source labels diverge after 21.1/21.2. A batch review does not approve implementation or change the agreed 0–4 YOE scope.

### Per-video decision

| Entry | Useful contribution | Treatment in PrepStack |
|---|---|---|
| 1: Roadmap | Connects request handling, data, reliability, operations and delivery. Goes beyond CRUD. | Keep as a coverage checklist. Do not reproduce its long tool list as the beginner's first lesson or interpret announced topics as taught/verified. Check detailed content in its later batch. |
| 2: Learning approach | Connects concepts to implementation and projects. | Keep the conceptual approach; insert small practice throughout. At 1:41–2:44 Node/Go implementation playlists are future intentions, not inspected deliverables or our reference-stack decision. At 3:24–3:46 million-user scale is an aspiration, not a demonstrated result. |
| 3: Backend introduction | A concrete browser → deployed service example and shared-data scenario. | Keep the visual request trace; correct DNS, proxying and trust boundaries. Explain AWS/NGINX/Node as one deployment example, not mandatory architecture. |
| 4: First-principles motivation | Start from an unfamiliar codebase, identify responsibilities and transfer concepts. | Use a short orientation plus a codebase-reading/debugging task. Drop unsupported speed/readiness claims and universal tool mappings. |
| 5: HTTP | Broad coverage of messages, methods, CORS, statuses, caches, negotiation and streaming. | Split into short decision-based lessons. Correct the specific rules below; keep version-dependent framing and advanced details optional. |

### Corrections from the overview and introductory transcripts

**Classification:** “correct” means fix the concept in original teaching; “qualify” means retain it with conditions; “caption uncertainty” is not proof that the speaker made the error. Do not silently edit the supplied sources.

| Source / time | Decision and plain-English correction | Evidence / verification boundary |
|---|---|---|
| V1 6:27–6:42 | **Correct:** for JSON, apply size/parser limits, parse safely, then validate shape and meaning before business processing. Do not present schema validation as something that always happens before parsing. Unsafe object deserialization is a different concern. | [OWASP Input Validation, Parse Safely Then Validate](https://cheatsheetseries.owasp.org/cheatsheets/Input_Validation_Cheat_Sheet.html#parse-safely-then-validate), [RFC 8259 §§9/12](https://www.rfc-editor.org/rfc/rfc8259.html#section-9). |
| V1 6:50–7:07 | **Qualify:** a binary format is not universally faster. Performance depends on data, implementation, message size and the measured operation. | Treat the unconditional comparison as unverified until a specified benchmark exists; no benchmark executed. |
| V1 10:23–10:39 | **Correct:** normalization is a domain decision. Preserve an email's local-part rather than teaching universal lowercasing; request sufficient country information before normalizing phone numbers. Do not remove meaningful characters by default. | [RFC 5321 §§2.3.11/2.4](https://www.rfc-editor.org/rfc/rfc5321.html#section-2.4) distinguishes local-part from domain case rules; phone behavior remains an explicit product-policy decision. |
| V1 10:39–10:46 | **Correct:** preventing SQL injection starts with parameterized values and fixed/allowlisted structural choices. Generic string cleaning is insufficient. | [OWASP SQL Injection Prevention](https://cheatsheetseries.owasp.org/cheatsheets/SQL_Injection_Prevention_Cheat_Sheet.html#primary-defenses). |
| V1 12:24–12:40 | **Qualify:** middleware order matters, but one universal chain does not fit every route/framework. Early limits, authentication, validation and error handling need a stated framework and threat boundary. | Architectural recommendation; concrete ordering and failure tests remain for Batch 2 and a later agreed reference stack. |
| V1 20:29–21:31 | **Qualify:** enqueueing work is not completion. Explain durable acceptance, failure/retry visibility and authorization for the job. | Carry to the queue/API reviews; do not claim the roadmap introduction establishes delivery guarantees. |
| V1 26:28–26:51 | **Qualify:** indexes and lazy loading are not automatic fixes. Query count/plans, data and workload decide; lazy loading can itself cause N+1. | Carry to database/performance batches and existing SQL examples; no plan measurement claimed here. |
| V1 28:29–28:45 | **Qualify:** complexity/maintainability metrics are signals, not proof of understandable, correct code. Cyclomatic complexity concerns independent control-flow paths. | The introduction contains no operational quality rubric or supporting measurement. Define behavior-based checks in later testing review. |
| V1 25:23–25:32, 31:10; V3 0:09, 6:11 | **Caption uncertainty:** signal names, “red green”, port 0, and changing localhost ports may be transcription errors. | Preserve raw text. Use verified terminology and consistent labelled ports when authoring; do not infer unseen configurations or missing words. |
| V3 0:00–0:41, 8:42–9:12 | **Correct:** a backend is server-side software and supporting services. A web server is a program role; it need not be a single public computer or keep every user's data in one place. Private services and workers exist. | [RFC 9110 §§3.3/3.6/3.7](https://www.rfc-editor.org/rfc/rfc9110.html#section-3.3) establishes program roles/intermediaries; workers are a curriculum scope clarification. |
| V3 2:00–3:07, 6:36–6:58 | **Correct:** DNS answers a name lookup; it does not forward the application's HTTP request to the machine. Cached resolution can avoid another lookup. Then the client connects to the destination. | [RFC 1034 §§3.6/5.1/5.2](https://www.rfc-editor.org/rfc/rfc1034.html#section-5). A/CNAME explanation is useful but not a complete record-type lesson. |
| V3 3:14–4:13 | **Keep with scope:** an AWS security group filters allowed traffic by rules. An allowed port alone does not prove application health or authorization. | [AWS VPC security groups](https://docs.aws.amazon.com/vpc/latest/userguide/vpc-security-groups.html). No real firewall was inspected or changed. |
| V3 4:21–6:58 | **Correct:** forwarding a request through a reverse proxy is different from returning a browser redirect. Keep these as two separate arrows. | [NGINX proxy_pass](https://nginx.org/en/docs/http/ngx_http_proxy_module.html#proxy_pass), [RFC 9110 §15.4](https://www.rfc-editor.org/rfc/rfc9110.html#section-15.4). |
| V3 12:04–12:35 | **Correct:** browsers can discover/request resources in parallel while parsing. Rendering and hydration are not one fixed “fetch everything, then run everything” sequence. | [Mozilla browser processing guide, parsing/preload scanner](https://developer.mozilla.org/en-US/docs/Web/Performance/Guides/How_browsers_work#parsing). No visual demo execution. |
| V3 14:04–14:45 | **Correct:** explain cross-origin response sharing, not “different domain always means request blocked.” An origin normally includes scheme, host and port. | [WHATWG Fetch CORS](https://fetch.spec.whatwg.org/#http-cors-protocol), [HTML origins](https://html.spec.whatwg.org/multipage/browsers.html#origin). HTTP details below. |
| V3 15:32–17:38 | **Correct emphasis:** authoritative permissions and secrets belong in a trusted service. Client code can be changed. Browsers also support binary data and persistent WebSocket connections; those capabilities do not make direct privileged DB access safe. | [OWASP Authorization](https://cheatsheetseries.owasp.org/cheatsheets/Authorization_Cheat_Sheet.html#validate-the-permissions-on-every-request), [Mozilla WebSocket API](https://developer.mozilla.org/en-US/docs/Web/API/WebSocket). |
| V3 16:21–17:38 | **Qualify:** do not say browser-to-data access is impossible in all systems. Managed client SDKs can use provider-enforced rules; this is not permission to expose administrative DB credentials. | [Firestore security rules](https://firebase.google.com/docs/firestore/security/get-started). Exception only, not a proposed PrepStack dependency. |
| V3 18:17–18:33 | **Qualify:** server capacity is controllable but bounded by cost, quotas and bottlenecks. More RAM/CPU is not a guarantee that a service can handle any load. | Curriculum guardrail; demonstrate a measured limit later rather than claiming a scaling result. |
| V4 2:18, 3:08–3:41, 6:30–6:47 | **Do not adopt:** “10x”, production quality in “2–3 days”, and fixed improvement timelines are unsupported here. Neither the transcript nor this review supplies an outcome study. | Treat as motivational statements, not empirical results or learner promises. |
| V4 2:28–3:08, 4:12–6:39 | **Qualify:** concepts transfer, but runtime semantics and official framework/library documentation still matter. Switching language is more than translating syntax. | [Official Rust Book, ownership](https://doc.rust-lang.org/book/ch04-01-what-is-ownership.html) provides a concrete distinct semantic requirement; this does not select Rust for our course. |
| V4 7:23–7:49 | **Qualify:** tool choice needs requirements, consistency, operations and cost. “Relational data → PostgreSQL / unstructured → MongoDB / events → Kafka” is not a sufficient decision process. | Recommendation for a trade-off exercise, not a claim those tools are unsuitable. Detailed engine guarantees deferred to their batches. |

### HTTP corrections checked against specifications

The HTTP review covers the entire supplied transcript. The checks below target consequential rules, not every incidental number, anecdote or unseen demo. All linked specifications/documentation were opened in this review; section links identify the relevant rule.

| V5 time | Required correction / qualification | Primary source |
|---|---|---|
| 0:36–2:20 | Stateless HTTP does not prohibit application sessions or persisted state. | [RFC 6265 §3](https://www.rfc-editor.org/rfc/rfc6265.html#section-3). |
| 4:11–7:04 | HTTP/3 uses QUIC; do not extend TCP or unqualified head-of-line claims to all versions. | [RFC 9114 §§1/4.2.1](https://www.rfc-editor.org/rfc/rfc9114.html#section-1). |
| 8:16; 13:51–13:58 | Host identifies the request target. HttpOnly and Secure have different jobs. | [RFC 9110 §7.2](https://www.rfc-editor.org/rfc/rfc9110.html#section-7.2), [RFC 6265 §§4.1.2.5–6](https://www.rfc-editor.org/rfc/rfc6265.html#section-4.1.2.5). |
| 16:57–20:00 | POST is broader than creation; PUT can create/replace. Idempotency concerns intended effect, not identical responses. PATCH is not inherently idempotent. | [RFC 9110 §§9.2.2/9.3.3/9.3.4](https://www.rfc-editor.org/rfc/rfc9110.html#section-9.2.2), [RFC 5789 §2](https://www.rfc-editor.org/rfc/rfc5789.html#section-2). |
| 20:47–21:29; 32:14–34:44 | A browser may send a simple cross-origin request but prevent script access to its response. CORS does not replace server authorization or CSRF defenses. | [WHATWG Fetch §3.3](https://fetch.spec.whatwg.org/#http-cors-protocol). |
| 23:03–23:12; 28:08–28:17; 33:10–33:19 | Wildcard origin permission does not authorize credentialed response sharing. | [Fetch §3.3.5](https://fetch.spec.whatwg.org/#cors-protocol-and-credentials). |
| 25:15–26:06 | `Accept: application/json` alone differs from request `Content-Type: application/json`; the latter is outside the CORS safelist. | [Fetch CORS-safelisted request-header definition](https://fetch.spec.whatwg.org/#cors-safelisted-request-header). |
| 28:49–29:15 | Preflight caching is scoped to origin, URL, credentials and permitted methods/headers, with browser limits. It is not a blanket exemption for every route. | [Fetch §§4.8–4.9](https://fetch.spec.whatwg.org/#cors-preflight-cache). |
| 35:32–35:40; 38:01–38:08 | Preflight can succeed with 200 or 204; 204 is not mandatory. | [Fetch §3.3.3](https://fetch.spec.whatwg.org/#http-responses). |
| 40:42; 46:46; 48:04; 50:21–50:45 | Success is not always 200. Teach 401's challenge and 405's Allow header. 501 is not a promise of later implementation. | [RFC 9110 §§11.6.1/10.2.1/15.6.2](https://www.rfc-editor.org/rfc/rfc9110.html#section-15.6.2). |
| 56:48–56:57 | Freshness expiry does not mean immediate cache deletion. | [RFC 9111 §§4.2–4.3](https://www.rfc-editor.org/rfc/rfc9111.html#section-4.2). |
| 56:57–57:20; 58:24–59:34 | ETags are opaque validators. If-None-Match takes precedence over If-Modified-Since; do not combine them with OR. | [RFC 9110 §§8.8.3/13.1.3](https://www.rfc-editor.org/rfc/rfc9110.html#section-13.1.3). |
| 1:01:34–1:02:23 | A query-data cache and HTTP caches serve different layers; “React Query is better” is an opinion, not a replacement rule. | [TanStack Query caching](https://tanstack.com/query/latest/docs/framework/react/guides/caching), [RFC 9111 §6](https://www.rfc-editor.org/rfc/rfc9111.html#section-6). |
| 1:09:34–1:10:33 | HTTP/1.1 persistence is the default, not enabled by adding Keep-Alive. | [RFC 9112 §9.3](https://www.rfc-editor.org/rfc/rfc9112.html#section-9.3). |
| 1:11:46–1:13:32 | Multipart form-data separates fields/files; it does not automatically chunk one file for resumable uploads. | [RFC 7578 §§4–4.4](https://www.rfc-editor.org/rfc/rfc7578.html#section-4). |
| 1:14:09–1:15:13 | SSE events, application streaming and HTTP framing are different. SSE is UTF-8 text over a response. HTTP/2 and HTTP/3 do not use HTTP/1.1 chunked transfer coding. | [HTML SSE §9.2](https://html.spec.whatwg.org/multipage/server-sent-events.html#server-sent-events), [RFC 9112 §7.1](https://www.rfc-editor.org/rfc/rfc9112.html#section-7.1), [RFC 9113 §8.1](https://www.rfc-editor.org/rfc/rfc9113.html#section-8.1), [RFC 9114 §4.2](https://www.rfc-editor.org/rfc/rfc9114.html#section-4.2). |
| 1:15:21–1:17:11 | HTTPS adds transport protection. The caption “TLS 1.” is incomplete; use documented modern TLS policy rather than invent a missing version. | [RFC 9325 §3.1.1](https://www.rfc-editor.org/rfc/rfc9325.html#section-3.1.1). |

At 53:42–53:53, “401 bad request” appears to be a caption/spoken slip; the authored concept should use 400. No audio confirmation. V5's “90% of codebases” (0:08), “HTTP/1.1 most used” (8:09), “95% of use cases” (52:05) and completeness claims (1:17:28 onward) lack dated evidence in the supplied material; do not repeat them as facts. Unsupported numbers are not replaced with guessed numbers.

### Gaps and recommendations for our existing curriculum

These are **Batch 1 teaching requirements/recommendations**, not claims that later transcripts omit them. Batches 2–6 must decide whether a gap is absent, only mentioned, correctly demonstrated, or still needs an original task.

| Priority | Learner outcome / proposed small check | Existing home; depth boundary |
|---|---|---|
| Core | Explain the trust boundary: a changed browser request must not change who may access an order. Distinguish authentication, authorization and validation. | Topics 1/9/20–22; link existing security prerequisites, no attack lab. |
| Core | Draw a name lookup separately from the request; name browser, proxy and application responsibilities. Explain localhost from each machine's perspective. | Topics 1/3; link Networking for DNS/TCP/TLS internals. |
| Core | Read method, path, headers, body and response; distinguish a DNS/connection failure from an HTTP error response. | Topics 1/7/8; keep packets/transport internals optional. |
| Core | Separate safe operations, idempotent effects and safe retries. Predict a repeated DELETE with a changed response, then explain why duplicate POST needs a separate contract. | Topics 7/12/13. Do not require retrying all failures. |
| Core | Given two origins and request headers, predict preflight, actual request and script-visible response separately. Include credentialed sharing and a negative server-permission check. | Topics 3/20–22; CORS is not the permission check. |
| Core | Distinguish malformed JSON, a wrong field type, an invalid business value and an unauthorized operation. State size limits before parsing. | Topics 2/8/9; short HTTP/JSON examples, no full language lesson. |
| Core, then deeper | Explain fresh cache, revalidation/304, no-cache versus no-store, private/shared caches and Vary. Avoid personalized-data leakage. Predict conflicting validators correctly. | Topic 19 plus Topic 7/11. Caching rules are an original lesson task, not a second database course. |
| Core | Trace timeout/cancellation and bounded input/work, then say what evidence supports the next debugging step. | Topics 3/5/13/14/31. Introduce one failure at a time. |
| Deeper | Explain conditional updates, 202/pending work, redirects that preserve a method, range downloads, proxy buffering and streamed responses. | Topics 7/11/18/23–28 and proposed storage candidate; do not front-load this entire list. |
| Throughout | Read a small existing service, make one compatible change, add the relevant check and explain the trade-off. | Topics 4/11/30/32. Choose a reference stack only after approval; language-independent does not mean unverifiable. |

### Proposed opening sequence, for owner discussion

Do not copy the five-video order as five compulsory chapters. V1/V2/V4 overlap in motivation. Proposed learner progression inside existing topics:

1. **What does a backend do?** One familiar action, shared state and one protected business rule. Explain client/server roles without cloud tools.
2. **Follow one request.** Name lookup separately, then connection/proxy/application/response; contrast local and deployed environments.
3. **Read an HTTP conversation.** Method/target/headers/body/status; request Content-Type versus Accept for the desired response.
4. **Choose the operation and failure response.** Safe/idempotent operations, repeated requests, useful errors; link later duplicate-protection depth.
5. **Understand the browser boundary.** Origins, cookies/session recap, CORS/preflight versus actual permission checks.
6. **Avoid unnecessary work.** Freshness, validation, validators and private responses; deeper version/framing/streaming cases remain expandable.

These are proposed lesson groupings, **not six new pillars, a replacement roadmap, approved final topic counts or implementation subphases**. Keep eight pillars/32 baseline plus two candidates until all six batches are reconciled. Use the existing order/reservation example and simple language: explain “idempotent” as “repeating the same operation has the same intended effect,” then show its limits.

For beginners, ask the learner to trace and predict the normal path before one failure. For learners with experience, add proxy, race, retry, conditional-update and measurement variations. Offer depth by demonstrated needs, not hard YOE gates. Staff advice and a large syllabus do not establish MAANG equivalence; standards-correct explanations plus relevant demonstrated tasks are the quality target.

### Verification and next gate

- Completed: full supplied-text review of entries 1–5; timestamped correction/qualification map; opened relevant official standards/vendor sources; curriculum/prerequisite/task recommendations.
- Not executed: video demos, HTTP servers, browser experiments, load measurements or lesson examples. Proposed checks above are requirements, not passing test results.
- Pending: Batches 2–6; final curriculum/reference-stack/UI approval; original lesson authoring and execution; human/learner review; publication and Knowledge export.
- No application code, original transcript text, personal progress, runtime, package, live database, seeds or embeddings changed. Documentation checks only; no unrelated server/client suites, build or lint.

## Batch 2 — full coverage, depth and diagrams

**30 December 2026:** [Detailed Batch 2 review](backend-phase140-batch2.md) records complete reading of entries 6–10, all **48 supplied chapters** and the substantive subtopics/examples within them, timestamped corrections/conditions, opened official references, advanced engineering questions, diagram storyboards and unexecuted verification proposals. This is not a final curriculum, UI approval, implementation, independent human review or proof of hiring readiness. Some historical, speculative and provider-specific claims remain explicitly unresolved.

The owner's post-Batch-1 clarification governs later consolidation: this flagship is not beginner-only, simple English must preserve advanced depth, every transcript topic remains traceable, and the design must not default to the SQL/LLD presentation. Diagrams explain state, time, ownership and failure rather than decorate a page. Keep 0–4 YOE as the audience without using years as a depth ceiling. Preserve every topic's coverage obligation while correcting claims and combining repeated explanations into one clear home. No topic count/design is approved by this review. [Batch 1 coverage/depth upgrade](backend-phase140-batch1-depth.md) is complete at the owner's request: all 66 supplied chapters, 12 depth threads, 10 diagram storyboards and eight explicitly unexecuted transfer cases. The original correction tables remain intact.

## Batch 1 — expanded review standard completed

**30 December 2026:** the owner requested the same full topic/subtopic, advanced-depth and diagram treatment as Batch 2. The [Batch 1 supplement](backend-phase140-batch1-depth.md) records all 66 supplied chapters, meaningful secondary topics/examples, announced versus explained versus narrated-demo status, advanced engineering questions, diagram/text-equivalent directions, changed-condition tasks and additional official-source checks. It supplements rather than replaces the original Batch 1 corrections above. Both Batches 1 and 2 now have the explicit expanded format; the total remains ten reviewed transcripts, not fifteen. Twenty-one transcripts await review. Application examples remain unexecuted, and final curriculum/UI approval remains pending.

## Consolidated chapter-to-teaching map — 30 December 2026

This appendix consolidates the six existing reviews into the [single Phase 14 curriculum proposal](../../../direction/whole/MODULE_IMPLEMENTATION_PLANS.md#consolidated-curriculum-proposal--eight-pillars-34-topic-families). It is a coverage index for authoring, not a learner menu or proof of executed examples. **31 source entries / 401 supplied chapters / 34 proposed teaching families**; the original transcripts are unchanged.

**How coverage is retained:** read each row together with the linked batch record, which retains that chapter's substantive subtopics, examples, assumptions, corrections, diagram opportunities, sources and proposed checks. A chapter can reference several families; author one canonical explanation and cross-link it. The first listed family is the main teaching home. B01–B34 are planning labels, not progress/runtime IDs. Overview/context is an explicit disposition outside the technical-family count. Chapters that only announce a subject do not independently establish its depth.

**Authoring closure:** bind every retained subtopic/correction in the detailed review to an actual section ID, source and check/disposition before marking the family technically complete. Chapter-count parity checks verify accounting, not semantic completeness or correctness. False source claims are corrected, not copied; ads remain source context. Security subjects stay defensive, using established libraries without cryptanalytic/attack research.

### Entry 01 — roadmap for backend from first principles

[Supplied transcript](backend-transcripts/01-roadmap-for-backend-from-first-principles.md) · [Detailed Batch 1 subtopics, corrections and checks](backend-phase140-batch1-depth.md).

| Source chapter | Supplied chapter title | Teaching home / explicit disposition |
|---|---|---|
| 01.01 | Roadmap intro | Overview — orientation/practice philosophy; no separate technical lesson |
| 01.02 | A high-level understanding | B01 |
| 01.03 | HTTP protocol | B01 |
| 01.04 | Routing | B01 |
| 01.05 | Serialisation and deserialisation | B02 |
| 01.06 | Authentication and authorisation | B20 / B21 |
| 01.07 | Validation and transformation | B09 |
| 01.08 | Middlewares | B03 |
| 01.09 | Request context | B03 |
| 01.10 | Handlers, controllers and services | B04 |
| 01.11 | CRUD deepdive | B07 |
| 01.12 | RESTful architecture and best practices | B07 |
| 01.13 | Databases | B16 / B17 |
| 01.14 | Business logic layer (BLL) | B04 |
| 01.15 | Caching | B19 |
| 01.16 | Transactional emails | B23 |
| 01.17 | Task queuing and scheduling | B24 / B25 |
| 01.18 | Elasticsearch | B33 |
| 01.19 | Error handling | B08 / B13 |
| 01.20 | Config management | B29 |
| 01.21 | Logging, monitoring and observability | B31 |
| 01.22 | Graceful shutdown | B06 |
| 01.23 | Security | B22 |
| 01.24 | Scaling and performance | B14 / B31 / B32 |
| 01.25 | Concurrency and parallelism | B05 |
| 01.26 | Object storage and large files | B34 |
| 01.27 | Real-time backend systems | B27 / B28 |
| 01.28 | Testing and code quality | B30 |
| 01.29 | 12 factor app | B29 / B32 |
| 01.30 | OpenAPI standards | B11 |
| 01.31 | Webhooks | B26 |
| 01.32 | DevOps for backend engineers | B32 |

### Entry 02 — walk the path of a true backend engineer

[Supplied transcript](backend-transcripts/02-walk-the-path-of-a-true-backend-engineer.md) · [Detailed Batch 1 subtopics, corrections and checks](backend-phase140-batch1-depth.md).

| Source chapter | Supplied chapter title | Teaching home / explicit disposition |
|---|---|---|
| 02.01 | Course overview and philosophy | Overview — orientation/practice philosophy; no separate technical lesson |
| 02.02 | Implementation deep dive | Overview — orientation/practice philosophy; no separate technical lesson |
| 02.03 | Production projects and goals | Overview — orientation/practice philosophy; no separate technical lesson |

### Entry 03 — what is a backend

[Supplied transcript](backend-transcripts/03-what-is-a-backend.md) · [Detailed Batch 1 subtopics, corrections and checks](backend-phase140-batch1-depth.md).

| Source chapter | Supplied chapter title | Teaching home / explicit disposition |
|---|---|---|
| 03.01 | What is a backend? | B01 |
| 03.02 | How backends work? | B01 |
| 03.03 | Why do we need backends? | B01 |
| 03.04 | How frontends work? | B01 |
| 03.05 | Why can't we write backend logic in frontends? | B20 / B22 |

### Entry 04 — benefits of learning backend from first principles

[Supplied transcript](backend-transcripts/04-benefits-of-learning-backend-from-first-principles.md) · [Detailed Batch 1 subtopics, corrections and checks](backend-phase140-batch1-depth.md).

| Source chapter | Supplied chapter title | Teaching home / explicit disposition |
|---|---|---|
| 04.01 | Common backend challenges | Overview — orientation/practice philosophy; no separate technical lesson |
| 04.02 | Understanding first principles | Overview — orientation/practice philosophy; no separate technical lesson |
| 04.03 | Onboarding and new projects | Overview — orientation/practice philosophy; no separate technical lesson |
| 04.04 | Overcoming language fatigue | Overview — orientation/practice philosophy; no separate technical lesson |
| 04.05 | Applying concepts in practice | Overview — orientation/practice philosophy; no separate technical lesson |
| 04.06 | Choosing the right tools | Overview — orientation/practice philosophy; no separate technical lesson |
| 04.07 | Career impact and next steps | Overview — orientation/practice philosophy; no separate technical lesson |
| 04.08 | Introduction to principles | Overview — orientation/practice philosophy; no separate technical lesson |

### Entry 05 — understanding http for backend engineers

[Supplied transcript](backend-transcripts/05-understanding-http-for-backend-engineers.md) · [Detailed Batch 1 subtopics, corrections and checks](backend-phase140-batch1-depth.md).

| Source chapter | Supplied chapter title | Teaching home / explicit disposition |
|---|---|---|
| 05.01 | Intro | B01 |
| 05.02 | HTTP intro | B01 |
| 05.03 | Evolution of HTTP | B01 |
| 05.04 | HTTP messages | B02 / B07 |
| 05.05 | Why do we need HTTP headers | B07 |
| 05.06 | Types of HTTP headers | B07 |
| 05.07 | HTTP methods | B07 |
| 05.08 | Idempotent vs non-idempotent | B07 / B12 |
| 05.09 | OPTIONS method and CORS workflow | B20 / B22 |
| 05.10 | CORS demo with burp suite | B22 |
| 05.11 | Response status codes | B07 / B08 |
| 05.12 | Response status codes demo | B07 / B08 |
| 05.13 | HTTP caching | B19 |
| 05.14 | HTTP content negotiation | B02 / B07 |
| 05.15 | HTTP compression | B02 / B14 |
| 05.16 | Persistend connections and keep-alive | B01 / B06 |
| 05.17 | Multipart data and chunked transfer | B02 / B34 |
| 05.18 | SSL, TLS and HTTPS | B01 / B21 |

### Entry 06 — routing in backend

[Supplied transcript](backend-transcripts/06-routing-in-backend.md) · [Detailed Batch 2 subtopics, corrections and checks](backend-phase140-batch2.md).

| Source chapter | Supplied chapter title | Teaching home / explicit disposition |
|---|---|---|
| 06.01 | Introduction to Routing | B01 |
| 06.02 | Demonstrating Static Routes | B01 |
| 06.03 | Understanding Dynamic Routes | B01 / B09 |
| 06.04 | Query Parameters | B01 / B10 |
| 06.05 | Nested Routing | B01 |
| 06.06 | Versioning and Deprecation | B11 |
| 06.07 | Catch-All Route | B01 / B08 |
| 06.08 | Conclusion | B01 |

### Entry 07 — serialization and deserialization

[Supplied transcript](backend-transcripts/07-serialization-and-deserialization.md) · [Detailed Batch 2 subtopics, corrections and checks](backend-phase140-batch2.md).

| Source chapter | Supplied chapter title | Teaching home / explicit disposition |
|---|---|---|
| 07.01 | Client server communication | B02 |
| 07.02 | Data transmission basics | B02 |
| 07.03 | Serialization standards | B02 |
| 07.04 | Introduction to JSON | B02 |
| 07.05 | JSON in API demo | B02 / B09 |

### Entry 08 — authentication and authorization

[Supplied transcript](backend-transcripts/08-authentication-and-authorization.md) · [Detailed Batch 2 subtopics, corrections and checks](backend-phase140-batch2.md).

| Source chapter | Supplied chapter title | Teaching home / explicit disposition |
|---|---|---|
| 08.01 | Introduction | B20 |
| 08.02 | Historical context | B21 |
| 08.03 | Digital era origins | B21 |
| 08.04 | Multifactor authentication | B21 |
| 08.05 | Modern authentication | B21 |
| 08.06 | Session based auth | B21 |
| 08.07 | Understanding JWT | B21 |
| 08.08 | Hybrid auth approach | B21 |
| 08.09 | Role of cookies | B21 / B22 |
| 08.10 | Auth strategies compared | B21 |
| 08.11 | API key auth | B21 |
| 08.12 | OAuth2 explained | B21 |
| 08.13 | OpenID Connect | B21 |
| 08.14 | Choosing auth methods | B20 / B21 |
| 08.15 | Introduction to Arback | B20 |
| 08.16 | Security best practices | B21 / B22 |

### Entry 09 — validations and transformations

[Supplied transcript](backend-transcripts/09-validations-and-transformations.md) · [Detailed Batch 2 subtopics, corrections and checks](backend-phase140-batch2.md).

| Source chapter | Supplied chapter title | Teaching home / explicit disposition |
|---|---|---|
| 09.01 | API architecture overview | B04 / B09 |
| 09.02 | Validation and transformation | B09 |
| 09.03 | Implementing validations | B09 |
| 09.04 | Syntactic validation demo | B09 |
| 09.05 | Types of validations | B09 |
| 09.06 | Data transformation techniques | B09 |
| 09.07 | Semantic validation demo | B09 |
| 09.08 | Complex validation scenarios | B09 / B20 |
| 09.09 | Transformation demo | B09 |
| 09.10 | Type validation demo | B02 / B09 |
| 09.11 | Frontend vs backend validation | B09 / B22 |

### Entry 10 — controllers services repositories middlewares request context

[Supplied transcript](backend-transcripts/10-controllers-services-repositories-middlewares-request-context.md) · [Detailed Batch 2 subtopics, corrections and checks](backend-phase140-batch2.md).

| Source chapter | Supplied chapter title | Teaching home / explicit disposition |
|---|---|---|
| 10.01 | Introduction to backends | B01 / B04 |
| 10.02 | Request lifecycle overview | B01 / B03 |
| 10.03 | Handler responsibilities | B04 |
| 10.04 | Validation and transformation | B09 |
| 10.05 | Service layer role | B04 |
| 10.06 | Repository pattern | B04 / B16 |
| 10.07 | Middleware implementation | B03 |
| 10.08 | Request context usage | B03 / B05 |

### Entry 11 — complete rest api design

[Supplied transcript](backend-transcripts/11-complete-rest-api-design.md) · [Detailed Batch 3 subtopics, corrections and checks](backend-phase140-batch3.md).

| Source chapter | Supplied chapter title | Teaching home / explicit disposition |
|---|---|---|
| 11.01 | Introduction to API design | B07 |
| 11.02 | History and core constraints | B07 |
| 11.03 | Understanding REST principles | B07 |
| 11.04 | URL structure and design | B01 / B07 |
| 11.05 | API route conventions | B07 |
| 11.06 | HTTP methods and idempotency | B07 / B12 |
| 11.07 | API design workflow | B07 / B11 |
| 11.08 | Resource and schema design | B07 / B09 |
| 11.09 | Implementing CRUD operations | B07 / B17 |
| 11.10 | Pagination and sorting | B10 |
| 11.11 | Filtering and custom actions | B07 / B10 |
| 11.12 | Advanced API implementation | B07 / B11 |
| 11.13 | Consistent API design patterns | B07 / B08 |
| 11.14 | Project resource endpoints | B07 |
| 11.15 | API best practices summary | B07 / B11 |

### Entry 12 — mastering databases with postgres

[Supplied transcript](backend-transcripts/12-mastering-databases-with-postgres.md) · [Detailed Batch 3 subtopics, corrections and checks](backend-phase140-batch3.md).

| Source chapter | Supplied chapter title | Teaching home / explicit disposition |
|---|---|---|
| 12.01 | Introduction to databases | B16 |
| 12.02 | Disk-based systems | B16 |
| 12.03 | Database management systems | B16 |
| 12.04 | Limitations of text files | B16 / B17 |
| 12.05 | SQL vs NoSQL | B16 |
| 12.06 | Choosing Postgres | B16 |
| 12.07 | Postgres data types | B02 / B16 |
| 12.08 | Database migrations | B18 |
| 12.09 | Designing a schema | B16 / B17 |
| 12.10 | Data seeding | B16 / B30 |
| 12.11 | Querying data | B16 |
| 12.12 | Advanced database features | B16 / B17 |

### Entry 13 — caching

[Supplied transcript](backend-transcripts/13-caching.md) · [Detailed Batch 3 subtopics, corrections and checks](backend-phase140-batch3.md).

| Source chapter | Supplied chapter title | Teaching home / explicit disposition |
|---|---|---|
| 13.01 | Understanding caching basics | B19 |
| 13.02 | Google search caching example | B19 |
| 13.03 | Netflix and CDN technology | B19 / B32 |
| 13.04 | Social media trending topics | B19 |
| 13.05 | Network level caching in depth | B19 |
| 13.06 | DNS caching layers | B19 |
| 13.07 | Hardware and in-memory caches | B19 / B05 |
| 13.08 | Caching strategies and eviction | B19 |
| 13.09 | Practical use cases for caching | B19 |

### Entry 14 — task queues and background jobs

[Supplied transcript](backend-transcripts/14-task-queues-and-background-jobs.md) · [Detailed Batch 3 subtopics, corrections and checks](backend-phase140-batch3.md).

| Source chapter | Supplied chapter title | Teaching home / explicit disposition |
|---|---|---|
| 14.01 | Introduction to background jobs | B23 |
| 14.02 | How background tasks work | B23 / B25 |
| 14.03 | Technical architecture | B23 / B25 |
| 14.04 | Types of background tasks | B23 / B24 |
| 14.05 | Design considerations | B23 / B25 |
| 14.06 | Best practices and summary | B23 / B25 |

### Entry 15 — full text search

[Supplied transcript](backend-transcripts/15-full-text-search.md) · [Detailed Batch 3 subtopics, corrections and checks](backend-phase140-batch3.md).

| Source chapter | Supplied chapter title | Teaching home / explicit disposition |
|---|---|---|
| 15.01 | The SQL search problem | B33 |
| 15.02 | Requirements for better search | B33 |
| 15.03 | Databases as librarians | B33 |
| 15.04 | The information explosion | B33 |
| 15.05 | Inverted index technology | B33 |
| 15.06 | Apache Lucene and Elasticsearch | B33 |
| 15.07 | Relevance scoring algorithms | B33 |
| 15.08 | Advanced search features | B33 |
| 15.09 | Elasticsearch use cases | B33 |
| 15.10 | Demo project setup | B33 |
| 15.11 | Populating the databases | B33 |
| 15.12 | API implementation | B33 |
| 15.13 | Performance benchmark results | B33 / B31 |

### Entry 16 — error handling and fault tolerance

[Supplied transcript](backend-transcripts/16-error-handling-and-fault-tolerance.md) · [Detailed Batch 4 subtopics, corrections and checks](backend-phase140-batch4.md).

| Source chapter | Supplied chapter title | Teaching home / explicit disposition |
|---|---|---|
| 16.01 | The reality of backend errors | B08 / B13 |
| 16.02 | Understanding logic errors | B04 / B30 |
| 16.03 | Database error management | B08 / B17 |
| 16.04 | External service failures | B13 |
| 16.05 | Input validation best practices | B09 |
| 16.06 | Configuration error prevention | B29 |
| 16.07 | Proactive error detection | B30 |
| 16.08 | Monitoring and observability | B31 |
| 16.09 | Handling errors gracefully | B08 / B13 |
| 16.10 | Global error handling | B03 / B08 |
| 16.11 | Security implications | B22 |

### Entry 17 — configuration management

[Supplied transcript](backend-transcripts/17-configuration-management.md) · [Detailed Batch 4 subtopics, corrections and checks](backend-phase140-batch4.md).

| Source chapter | Supplied chapter title | Teaching home / explicit disposition |
|---|---|---|
| 17.01 | Introduction to config | B29 |
| 17.02 | E-commerce example | B29 |
| 17.03 | Challenges in modern systems | B29 |
| 17.04 | Sponsor: Sevalla | Source context only — sponsorship; not a learner requirement |
| 17.05 | Types of configuration | B29 |
| 17.06 | Config storage and sources | B29 |
| 17.07 | Environment specific config | B29 |
| 17.08 | Security and validation | B29 / B22 |

### Entry 18 — logging monitoring and observability

[Supplied transcript](backend-transcripts/18-logging-monitoring-and-observability.md) · [Detailed Batch 4 subtopics, corrections and checks](backend-phase140-batch4.md).

| Source chapter | Supplied chapter title | Teaching home / explicit disposition |
|---|---|---|
| 18.01 | Introduction to observability | B31 |
| 18.02 | Why distributed systems need it | B31 |
| 18.03 | The fundamentals of logging | B31 |
| 18.04 | Monitoring system health | B31 |
| 18.05 | The three pillars of observability | B31 |
| 18.06 | Debugging workflow | B31 |
| 18.07 | Platform as a service options | B31 / B32 |
| 18.08 | Log levels and formatting | B31 |
| 18.09 | Implementing monitoring in Go | B31 |
| 18.10 | Instrumenting code for traces | B03 / B31 |
| 18.11 | Reviewing data in New Relic | B31 |

### Entry 19 — graceful shutdown

[Supplied transcript](backend-transcripts/19-graceful-shutdown.md) · [Detailed Batch 4 subtopics, corrections and checks](backend-phase140-batch4.md).

| Source chapter | Supplied chapter title | Teaching home / explicit disposition |
|---|---|---|
| 19.01 | The problem of shutdowns | B06 |
| 19.02 | Process lifecycle | B06 |
| 19.03 | Interprocess communication | B06 |
| 19.04 | Polite termination signals | B06 |
| 19.05 | Handling SIGINT interrupts | B06 |
| 19.06 | The kill signal | B06 |
| 19.07 | Connection draining | B06 |
| 19.08 | Setting timeouts | B06 / B13 |
| 19.09 | Resource cleanup | B06 / B15 |
| 19.10 | Implementation example | B06 |

### Entry 20 — backend security

[Supplied transcript](backend-transcripts/20-backend-security.md) · [Detailed Batch 4 subtopics, corrections and checks](backend-phase140-batch4.md).

| Source chapter | Supplied chapter title | Teaching home / explicit disposition |
|---|---|---|
| 20.01 | Introduction to Security | B22 |
| 20.02 | Injection Attacks Overview | B22 |
| 20.03 | SQL Injection Deep Dive | B22 |
| 20.04 | Parameterized Queries (Prevention) | B22 |
| 20.05 | Command Injection | B22 |
| 20.06 | Authentication Security & Password Storage | B21 |
| 20.07 | Session Management & Cookie Security | B21 |
| 20.08 | JWT & Stateless Authentication | B21 |
| 20.09 | Rate Limiting Strategies | B14 |
| 20.10 | Authorization Vulnerabilities (BOLA/BFLA) | B20 |
| 20.11 | Cross-Site Scripting (XSS) | B22 |
| 20.12 | CSRF Overview | B21 / B22 |
| 20.13 | Security Misconfiguration | B22 / B29 |
| 20.14 | Security Mindset & Resources | B22 |

### Entry 21 — scaling and performance part 1

[Supplied transcript](backend-transcripts/21-scaling-and-performance-part-1.md) · [Detailed Batch 5 subtopics, corrections and checks](backend-phase140-batch5.md).

| Source chapter | Supplied chapter title | Teaching home / explicit disposition |
|---|---|---|
| 21.01 | Introduction | B31 |
| 21.02 | What is Latency? | B31 |
| 21.03 | Why Averages Are Misleading | B31 |
| 21.04 | Percentiles: P50, P90, P99 | B31 |
| 21.05 | Throughput Explained | B31 |
| 21.06 | Utilization & The Latency Curve | B14 / B31 |
| 21.07 | Finding Bottlenecks: Measure, Don't Guess | B31 |
| 21.08 | Profiling & Distributed Tracing | B31 |
| 21.09 | The N+1 Query Problem | B16 |
| 21.10 | Database Indexes Deep Dive | B16 |
| 21.11 | Connection Pooling (Internal vs External) | B15 |
| 21.12 | Caching Strategies & Invalidation | B19 |
| 21.13 | Cache Hit Ratio | B19 / B31 |
| 21.14 | Vertical Scaling (Scaling Up) | B14 / B32 |
| 21.15 | Horizontal Scaling (Scaling Out) | B06 / B14 / B32 |

### Entry 22 — scaling and performance part 2

[Supplied transcript](backend-transcripts/22-scaling-and-performance-part-2.md) · [Detailed Batch 5 subtopics, corrections and checks](backend-phase140-batch5.md).

| Source chapter | Supplied chapter title | Teaching home / explicit disposition |
|---|---|---|
| 22.01 | Introduction & Recap | B32 |
| 22.02 | Statelessness: The Key to Horizontal Scaling | B06 / B32 |
| 22.03 | Load Balancers & Algorithms | B14 / B32 |
| 22.04 | Database Scaling (Read Replicas & Sharding) | B16 / B32 |
| 22.05 | Content Delivery Networks (CDNs) | B19 / B34 |
| 22.06 | Edge Computing | B32 |
| 22.07 | Asynchronous Processing & Background Jobs | B23 |
| 22.08 | Microservices vs Monolith | B04 / B32 |
| 22.09 | Serverless Computing | B06 / B32 |
| 22.10 | Key Takeaways & Mental Models | B32 |

### Entry 23 — concurrency and parallelism

[Supplied transcript](backend-transcripts/23-concurrency-and-parallelism.md) · [Detailed Batch 5 subtopics, corrections and checks](backend-phase140-batch5.md).

| Source chapter | Supplied chapter title | Teaching home / explicit disposition |
|---|---|---|
| 23.01 | Introduction: Why Concurrency Matters | B05 |
| 23.02 | The Cost of Not Using Concurrency | B05 |
| 23.03 | IO Bound vs CPU Bound Operations | B05 |
| 23.04 | Concurrency vs Parallelism Explained | B05 |
| 23.05 | Visualizing Concurrent Request Handling | B05 |
| 23.06 | Threading Model Deep Dive | B05 |
| 23.07 | Thread Overhead & Context Switching | B05 |
| 23.08 | Event Loop Model Deep Dive | B05 |
| 23.09 | Async/Await Explained | B05 |
| 23.10 | Virtual Threads & Goroutines (Go Runtime) | B05 |
| 23.11 | How Async/Await Works Under the Hood (State Machines) | B05 |
| 23.12 | Race Conditions & Shared State Problems | B05 / B17 |
| 23.13 | Solutions: Locks, Mutexes & Channels | B05 / B17 |
| 23.14 | Summary & Key Takeaways | B05 |

### Entry 24 — object storage part 1

[Supplied transcript](backend-transcripts/24-object-storage-part-1.md) · [Detailed Batch 5 subtopics, corrections and checks](backend-phase140-batch5.md).

| Source chapter | Supplied chapter title | Teaching home / explicit disposition |
|---|---|---|
| 24.01 | Introduction: the backend you already have | B34 |
| 24.02 | The naive design: save the file, store the path | B34 |
| 24.03 | Where it breaks: size, memory and the 4 GB video | B02 / B14 / B34 |
| 24.04 | Ephemeral disks and three instances | B06 / B34 |
| 24.05 | Why object storage exists | B34 |
| 24.06 | Problem 1: the disk is ephemeral | B06 / B34 |
| 24.07 | Problem 2: horizontal scaling | B06 / B34 |
| 24.08 | Problem 4: durability | B34 |
| 24.09 | Problem 5: downloads through your server | B14 / B34 |
| 24.10 | Three kinds of storage: block, file, object | B34 |
| 24.11 | Object storage: the interface | B34 |
| 24.12 | The trade-offs, and what you get back | B34 |
| 24.13 | What an object actually is | B34 |
| 24.14 | Folders are an illusion | B34 |
| 24.15 | Designing the key | B34 |
| 24.16 | Behind the interface: the two planes | B34 |
| 24.17 | Eleven nines and erasure coding | B34 |
| 24.18 | The metadata plane | B34 |
| 24.19 | Conditional writes: If-None-Match and If-Match | B17 / B34 |
| 24.20 | Getting the file in: two architectures | B34 |
| 24.21 | The buffering trap, and streaming | B14 / B34 |
| 24.22 | The ceiling you cannot stream past | B14 / B34 |
| 24.23 | Pre-signed URLs | B21 / B34 |
| 24.24 | The hole in a signed URL: POST policies | B09 / B34 |
| 24.25 | The two-phase flow: telling your database | B17 / B34 |
| 24.26 | Cleanup: the uploads that never finish | B34 |
| 24.27 | CORS | B22 / B34 |

### Entry 25 — object storage part 2

[Supplied transcript](backend-transcripts/25-object-storage-part-2.md) · [Detailed Batch 5 subtopics, corrections and checks](backend-phase140-batch5.md).

| Source chapter | Supplied chapter title | Teaching home / explicit disposition |
|---|---|---|
| 25.01 | Why a single PUT stops working | B34 |
| 25.02 | Multipart upload: the three calls | B34 |
| 25.03 | Choosing the part size, and the 10,000 part cap | B34 |
| 25.04 | The ETag trap on multipart objects | B34 |
| 25.05 | Abandoned uploads: the storage you pay for and cannot see | B34 |
| 25.06 | Pre-signed URLs and multipart, the full architecture | B34 |
| 25.07 | Four implementation notes, and resumable uploads | B34 |
| 25.08 | Demo: a 2 GB upload, 125 parts, five at a time | B34 |
| 25.09 | Downloads: never proxy them through your server | B34 |
| 25.10 | Pattern 1: a public bucket, or a CDN in front of a private one | B19 / B34 |
| 25.11 | Pattern 2: pre-signed GET, and why it kills your cache | B19 / B34 |
| 25.12 | Range requests: 206, Content-Range and 416 | B07 / B34 |
| 25.13 | What ranges unlock: seeking, resuming, parallel downloads | B34 |
| 25.14 | Demo: range requests against MinIO | B34 |
| 25.15 | Segmented streaming, HLS and DASH | B34 |
| 25.16 | What changes on the storage side (nothing) | B34 |
| 25.17 | Cost: storage, operations and egress | B34 |
| 25.18 | Recap of both parts | B34 |

### Entry 26 — real time backends

[Supplied transcript](backend-transcripts/26-real-time-backends.md) · [Detailed Batch 6 subtopics, corrections and checks](backend-phase140-batch6.md).

| Source chapter | Supplied chapter title | Teaching home / explicit disposition |
|---|---|---|
| 26.01 | Intro | B27 |
| 26.02 | Polling | B27 |
| 26.03 | What polling costs | B14 / B27 |
| 26.04 | Long polling | B27 |
| 26.05 | Server-sent events | B27 |
| 26.06 | One direction only | B27 |
| 26.07 | The WebSocket handshake | B27 |
| 26.08 | Frames, and the mask bit | B27 |
| 26.09 | Ping, pong, and a connection that is already dead | B28 |
| 26.10 | One machine: file descriptors | B28 |
| 26.11 | Ports, and the four-tuple | B28 |
| 26.12 | Memory per connection | B28 |
| 26.13 | The second machine | B28 |
| 26.14 | Publish and subscribe | B25 / B28 |
| 26.15 | At most once, and catching up | B28 |
| 26.16 | Fan-out, and reconnect storms | B14 / B28 |
| 26.17 | What we measured | B28 / B31 |

### Entry 27 — testing for backend engineers

[Supplied transcript](backend-transcripts/27-testing-for-backend-engineers.md) · [Detailed Batch 6 subtopics, corrections and checks](backend-phase140-batch6.md).

| Source chapter | Supplied chapter title | Teaching home / explicit disposition |
|---|---|---|
| 27.01 | A backend with zero tests | B30 |
| 27.02 | What a test actually is | B30 |
| 27.03 | The first test, red then green | B30 |
| 27.04 | Unit, integration, end to end | B30 |
| 27.05 | The test pyramid and test sizes | B30 |
| 27.06 | Test doubles: dummy, stub, spy, mock, fake | B30 |
| 27.07 | Dependency injection and the functional core | B04 / B30 |
| 27.08 | Testing the database with Testcontainers | B17 / B30 |
| 27.09 | Network and time in tests | B13 / B30 |
| 27.10 | TDD: red, green, refactor | B30 |
| 27.11 | Flaky tests and their causes | B30 |
| 27.12 | Code coverage, what it can and cannot say | B30 |
| 27.13 | Mutation testing with Stryker | B30 |
| 27.14 | Cyclomatic and cognitive complexity | B30 |
| 27.15 | Linters, formatters and type checkers | B09 / B30 |

### Entry 28 — twelve factor app

[Supplied transcript](backend-transcripts/28-twelve-factor-app.md) · [Detailed Batch 6 subtopics, corrections and checks](backend-phase140-batch6.md).

| Source chapter | Supplied chapter title | Teaching home / explicit disposition |
|---|---|---|
| 28.01 | The twelve-factor app, and why it runs our lives | B29 / B32 |
| 28.02 | Where it came from: Heroku, 2011, software erosion | B29 / B32 |
| 28.03 | Who owns it now: open-sourced, and being revised | B29 / B32 |
| 28.04 | I. Codebase | B32 |
| 28.05 | II. Dependencies | B29 / B32 |
| 28.06 | III. Config | B29 |
| 28.07 | IV. Backing services | B29 |
| 28.08 | V. Build, release, run | B32 |
| 28.09 | VI. Processes | B06 |
| 28.10 | VII. Port binding | B01 / B06 |
| 28.11 | VIII. Concurrency | B05 / B14 |
| 28.12 | IX. Disposability | B06 |
| 28.13 | X. Dev/prod parity | B29 / B30 |
| 28.14 | XI. Logs | B31 |
| 28.15 | XII. Admin processes, and the live formation | B24 / B32 |

### Entry 29 — openapi

[Supplied transcript](backend-transcripts/29-openapi.md) · [Detailed Batch 6 subtopics, corrections and checks](backend-phase140-batch6.md).

| Source chapter | Supplied chapter title | Teaching home / explicit disposition |
|---|---|---|
| 29.01 | The knowledge that lives in three places | B11 |
| 29.02 | A signature for the remote call | B11 |
| 29.03 | One file, and the programs that read it | B11 |
| 29.04 | What OpenAPI is, and where it came from | B11 |
| 29.05 | The document: info, servers, paths | B11 |
| 29.06 | Operations, parameters and the request body | B11 |
| 29.07 | Responses and the Schema Object | B11 |
| 29.08 | Code-first and design-first | B11 |
| 29.09 | The design-first pipeline: lint, mock, generate | B11 |
| 29.10 | Test the server against the file | B11 / B30 |
| 29.11 | GitHub, Stripe, and the standard | B11 |
| 29.12 | What OpenAPI is, in one sentence | B11 |

### Entry 30 — webhooks

[Supplied transcript](backend-transcripts/30-webhooks.md) · [Detailed Batch 6 subtopics, corrections and checks](backend-phase140-batch6.md).

| Source chapter | Supplied chapter title | Teaching home / explicit disposition |
|---|---|---|
| 30.01 | What a webhook is: the server calls you | B26 |
| 30.02 | Polling against pushing | B26 / B27 |
| 30.03 | Where the name came from, and who sends them | B26 |
| 30.04 | One delivery, end to end: the receiver | B26 |
| 30.05 | The anatomy of a delivery, and the timeouts | B13 / B26 |
| 30.06 | Handshakes, and a tunnel to your laptop | B26 |
| 30.07 | Trusting a delivery: the threat | B21 / B26 |
| 30.08 | Five ways to prove it, and HMAC | B21 / B26 |
| 30.09 | What exactly is signed, and the raw-body trap | B21 / B26 |
| 30.10 | Replays, and constant-time comparison | B21 / B26 |
| 30.11 | SSRF: the provider's own danger | B22 / B26 |
| 30.12 | At least once: idempotency and ordering | B25 / B26 |
| 30.13 | Retries, backoff, and the clock against the load | B13 / B26 |
| 30.14 | Building your own: the outbox | B23 / B26 |
| 30.15 | The dispatcher: sign, POST, record, retry | B26 |
| 30.16 | When a webhook is the wrong tool: syncing | B26 |
| 30.17 | The event log: the right way to sync | B26 / B28 |

### Entry 31 — devops for backend engineers

[Supplied transcript](backend-transcripts/31-devops-for-backend-engineers.md) · [Detailed Batch 6 subtopics, corrections and checks](backend-phase140-batch6.md).

| Source chapter | Supplied chapter title | Teaching home / explicit disposition |
|---|---|---|
| 31.01 | What DevOps is, and why it exists | B32 |
| 31.02 | How it is measured: the four DORA numbers | B31 / B32 |
| 31.03 | Git branching: trunk, git-flow, releases | B32 |
| 31.04 | Continuous integration: the pipeline, GitHub Actions | B32 |
| 31.05 | Secrets, and how the pipeline talks to the cloud | B22 / B29 / B32 |
| 31.06 | What a container is | B32 |
| 31.07 | Namespaces, cgroups, a container from scratch | B05 / B32 |
| 31.08 | Images, layers, and the Dockerfile | B32 |
| 31.09 | Registries, runtimes, the OCI, and scanning the image | B22 / B32 |
| 31.10 | Running it on one machine: systemd, TLS, Kamal | B06 / B32 |
| 31.11 | Kubernetes: the cluster, pods, the control loop | B32 |
| 31.12 | Manifests, rollouts, and the ladder of hosting | B06 / B32 |
| 31.13 | Shipping a change safely: rolling, blue-green, canary | B18 / B32 |
| 31.14 | GitOps and Argo CD | B32 |
| 31.15 | Infrastructure as code: Terraform, state, drift | B29 / B32 |
| 31.16 | Keeping it up: SLOs, on-call, incidents, postmortems | B31 / B32 |
| 31.17 | Trusting what you ship: the supply chain and xz | B22 / B32 |
| 31.18 | The whole picture, end to end | B32 |
