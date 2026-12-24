# Roadmap source notes: DevOps & Cloud (11 Nov 2026)

Facts are restated in our own words. Tags: [V] read verbatim, [S] from the fetch tool's summary of an unread part. Time ranges, goals, checkpoints and projects are our estimates and opinions. Written for a non-technical reader (owner rule). Status: read by us; one AI reviewer (not an outside reader).

## Pages used and what we took
- **Pro Git (git-scm.com/book/en/v2)** (CC BY-NC-SA 3.0): ten chapters (getting started, basics, branching, Git on the server, distributed Git, GitHub, tools, customizing, other systems, internals). "What is Git?" [V]: snapshots not differences; nearly every operation is local; integrity by checksums; data is generally only added; three states modified, staged, committed. **GitHub docs "What is GitHub?"** [V]: repositories hosted in the cloud; GitHub across the software lifecycle.
- **Linux Journey** (moved to labex.io/linuxjourney, "no cost and no sign-up" per its page): groups: command line, text processing, user management, permissions, processes, packages; devices, filesystem, boot, kernel, logging; networking (basics, subnetting, routing, DNS). **man7.org man pages**: HTML man pages from the Linux man-pages project. TLDP "Introduction to Linux" was read (2008, old) and not linked. The GNU Bash manual returned HTTP 429 twice and was not read.
- **AWS "What is Amazon VPC?"** [V]: VPCs, subnets, IP addressing, routing, gateways and endpoints, peering, flow logs, VPN; a default VPC per Region; no charge for the VPC itself, some components and public IPv4 addresses are charged. **IAM** [V]: identities, authentication and authorization; IAM itself no extra charge. **S3** [V]: buckets, objects, keys, versioning, bucket policies; pay for use, a free tier for new customers. **EC2** [V]: instances, AMIs, instance types, EBS volumes, key pairs, security groups; Free Tier plus on-demand, savings plans, reserved, spot, per-second billing. The AWS pages "what is DevOps" and "what is CI/CD" are 404 and were not used; the Well-Architected page was read only in its introduction.
- **Docker docs** [V]: overview (platform, images, containers, daemon, client, registries, Linux namespaces); `docker run` (general form, options, foreground/background -d, networking, volume and bind mounts, exit codes 125, 126, 127, CPU/memory/block I/O limits; the tail is [S]); Compose (multi-container apps from one YAML file); Build overview (Buildx client, BuildKit server).
- **GitHub Actions docs** [V]: CI/CD platform; workflows (YAML in `.github/workflows`), events, jobs, actions, runners; quickstart creates a first workflow and shows results in the Actions tab; the CI concept page is a 404, replaced by the "Building and testing your code" tutorial index (Go, Java, .NET, Node.js, Python, Ruby, Rust and others).
- **Kubernetes docs**: overview (why needed; what it is not: not an all-in-one PaaS, does not build code, ships no databases) and "Learn Kubernetes Basics" (create a cluster, deploy an app, explore, expose, scale, update); both pages read in part, rest [S]; CC BY 4.0 per summary. **Terraform intro** [V]: write, plan, apply; state; modules; works with any infrastructure.
- **Prometheus overview** [V]: open-source monitoring and alerting toolkit; multi-dimensional data model; PromQL; pull model over HTTP; service discovery (Apache 2.0). **Grafana "Get started"** [V]: first dashboard, data sources such as Prometheus. **Google SRE book table of contents** [V] (CC BY-NC-ND 4.0): monitoring is chapter 6, release engineering chapter 8; also chapters on alerting, on-call, troubleshooting, postmortem culture.
- **The Twelve-Factor App** [V]: I codebase, II dependencies, III config, IV backing services, V build, release, run, VI processes, VII port binding, VIII concurrency, IX disposability, X dev/prod parity, XI logs, XII admin processes (last updated 2017).

## Our own wording, not from a page
Step order; the plain-language glosses; the idea that "post-incident reviews" are blameless (the SRE book lists postmortem culture; the word "blameless" was not read on a page and is flagged as general knowledge); "the least access idea" (general security principle); the claim that CI/CD means building, testing and releasing automatically (the Actions page calls it a CI/CD platform; the longer wording is ours); every time range, checkpoint and project.

## Added after the accuracy review (11 Nov 2026)
From general knowledge, not from a page we read (flagged in SOURCES.md): the basic Git commands, .gitignore and pull requests; shell scripts (TLDP appendix lists shell features only); WSL on Windows; ping, curl and dig; docker ps, logs and exec; Docker Hub as an example registry (the Docker overview names registries); free minutes and secrets in GitHub Actions; budget alerts and a non-root AWS user (the IAM page covers the root user and other identities); that AWS free-tier terms change; Pod, Deployment and Service; terraform destroy and a local text-file resource; that a Prometheus-readable page needs a client library; PromQL (named on the Prometheus page). Fixes made: Prometheus described as a monitoring and alerting toolkit, not as a tool that sends the message itself; a free local capstone path; cron removed from the Linux project; time ranges raised for Kubernetes and Terraform and for the capstone.

## Not read, unverified, or removed
GNU Bash manual (429); AWS DevOps and CI/CD pages (404); Microsoft Learn and Google learning paths (no free beginner cloud path confirmed); roadmap.sh DevOps (only the text part was readable, no steps); Kubernetes details beyond the overview; HashiCorp tutorials; Terraform pricing and licence terms; the Well-Architected pillars (not in the extracted text); free-tier terms change often, so the steps tell learners to read the pricing page.

## Terms of use
Pro Git CC BY-NC-SA 3.0; Kubernetes docs CC BY 4.0 (summary); SRE book CC BY-NC-ND 4.0; Prometheus Apache 2.0; other sites copyright notices; we restate and link, we do not copy.

## Phase 8.1 research — 24 December 2026 (UTC)

This dated addendum supersedes broad topic-summary presentation decisions, not the historical execution/review records above. It records curriculum design research, not a new lesson release, independent review or measured learner outcome.

### Primary sources read for this batch

- **P19 — [Docker container concepts](https://docs.docker.com/learn/content/what-is-a-container/)**: Container/image/process distinction and portability context; no container run.
- **P20 — [GitHub Actions concepts](https://docs.github.com/en/actions/get-started/understand-github-actions)**: Events, jobs, steps, runners, workflows and dependencies; no CI execution.
- **P29 — [CNCF Platforms White Paper](https://tag-app-delivery.cncf.io/whitepapers/platforms/)**: Internal platform users, cognitive load, reuse, platform capabilities and success considerations; not proof of measured learner outcomes.
- **P31 — [Linux user-command manual introduction](https://man7.org/linux/man-pages/man1/intro.1.html)**: Command/manual categories and shell/tools navigation only; individual command semantics are not verified by this overview.
- **P33 — [Google SRE monitoring chapter](https://sre.google/sre-book/monitoring-distributed-systems/)**: Monitoring definitions, user-visible versus internal checks, signals and alert context; not a measured service guarantee.

### Resulting curriculum decisions

- Expose Git, Linux and networking foundations before packaging/automation; avoid turning the path into an undifferentiated tool list.
- Keep cloud concepts core while AWS, Kubernetes and Terraform remain explicit branches/depth. The local capstone must not require a billable cluster.
- Distinguish useful service signals, deployment recovery and runbooks from installing monitoring tools.

The [DevOps & Cloud draft](../roadmap-curriculum.json) uses design key `devops-cloud` and retains every current milestone ID. Named group topics, explicit prerequisites, entry bridges, optional depth and experienced follow-ups are in that single structured overlay. Sources support the stated scope, not every linked site in full; exact group-level resource assignments, original exercises and rubric execution are Phase 8.3 work. Existing estimates are preserved, not newly calibrated.

Learner/practical evidence and research limits are separated in the [Phase 8.1 synthesis](roadmap-phase81.md#learner-and-interview-evidence). Public reports guide emphasis; no survey/interview-frequency or employer-readiness claim is inferred. Existing teacher review of Notes does not review this new roadmap draft.
