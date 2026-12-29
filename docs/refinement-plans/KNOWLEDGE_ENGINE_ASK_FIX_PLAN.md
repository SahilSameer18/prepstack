# PrepStack — Knowledge Engine & Ask PrepStack corrective implementation plan

## Consolidated authority and approval boundary

Documentation consolidation approved by the owner, 25 December 2026. Product implementation, sample screens and broad rollout remain pending approval. [BUILD_CHECKLIST.md](../../BUILD_CHECKLIST.md#current-execution) is the only execution checklist; task lists here specify acceptance, not a separate backlog. The [educational standard](PREPSTACK_TEACHING_AND_LEARNER_EXPERIENCE_FIX.md#2-shared-teaching-contract-author-and-reviewer-not-a-screen-template) is proposed for learner-facing review. Its [screen proposals](PREPSTACK_TEACHING_AND_LEARNER_EXPERIENCE_FIX.md#reviewable-content-and-screen-proposals) are not implemented UI.

Preserve the sixteen phases, existing functionality, content depth, IDs and history. Integrations are optional and need a concrete learner benefit. Share infrastructure without requiring every module to exchange progress or personal data. My Plan alone owns scheduling. Record technical verification, content review, learner-experience validation and publication separately; unknown is not passed. No Java examples or verification harnesses are included in this documentation task; existing Java-first curriculum remains intact.

**Owner:** Sahil / PrepStack | **Date:** 25 December 2026 | **Target:** Phase 10C, with maintenance and later integration gates | **Baseline:** `ff3468552bb18aa31af689c638e8be3ad1c1fdd5`

## 0. Agent execution contract

This is a corrective companion, not a replacement for `direction/module/PREPSTACK_KNOWLEDGE_SEARCH_ASK_MASTER_PLAN.md` (v1.1) or the original 16-phase master roadmap. Read AGENTS.md, current handoff, BUILD_CHECKLIST, PROJECT_STATUS, TESTING, product charter, protection policy, master roadmap, module implementation plans, the Knowledge companion and prior corrective plans before coding. Reconcile against the actual working tree; do not overwrite newer local work. Inventory exact paths, routes, identities, corpus versions, provider configuration names (never secret values), tests and release gates. Do not assume the baseline is the deployed revision. No production data, credentials, live indexing, staging, commits or pushes without owner authorization. Use disposable local fixtures and mock providers by default. Implement only the authorized slice. Record contradictions and request owner decisions rather than silently expanding scope.

Product principle: powerful underneath, simple on the surface. A learner should know what was found, understand it, see its evidence and know what to do next. Preserve free learning, deterministic scheduling, stable IDs, existing progress, authentication, privacy, accessibility, budgets and fallbacks. No new paid dependency, separate vector database, agent framework or second planner is required.

## 1. Evidence and current baseline

Source inspection in this audit covered retriever, embedder, search/Ask services, controller, routes, source eligibility, Ask UI, historical benchmark and relevant portions of the 93 KB Knowledge companion. Earlier navigation audit inspected CommandPalette. No fresh provider calls, live database tests, browser tests, full corpus audit or independent learner evaluation were performed. Findings below distinguish observed source behavior from risks requiring reproduction. Historical benchmarks are repository-reported, not newly measured.

- Public GET `/api/knowledge/search`; authenticated POST `/api/knowledge/ask`; validation, rate limiting and per-user lock (60 seconds).
- Gemini embedding-001, 768 dimensions by default, normalized; document/query task types; separate budget and circuit breaker. Atlas vector search, in-memory cosine fallback, MongoDB text fallback. Search retrieves 15 chunks then deduplicates to five sections; Ask retrieves four chunks. Default normalized vector thresholds 0.78 search and 0.80 Ask. Never apply these to text scores.
- Public search covers notes, roadmaps and behavioral; Ask notes only. Explicit nonproduction DSA preview can add guides; production must reject drafts. Verify current manifest, not historical counts.
- Ask uses Gemini/Groq candidates, shared reserve, schema validation, complete exact passage verification and source-only response. Model output `answer` is not served; verified quotes are joined. Fallback returns related excerpts, abstention or error. Preserve this safety property until synthesis is independently gated.
- Redis/memory query cache 15 minutes; answer cache one hour; default 10 verified generated answers per rolling 24 hours. Cached and extractive results do not increment usage. Existing rate limits still apply. Current UI labels selected excerpts and shows source links.
- Historical v2 stress test (35 in-scope): vector hit@1 80%, hit@3 100%; text 51.4%, 65.7%. v3 unseen 32 in-scope: vector hit@1 90.6%, hit@3 100%. Combined v2/v3 OOS blocked 32/33; false abstains 0/67. Small datasets and older corpus; retrieval success is not answer correctness or learning effectiveness.

## 2. Correctness and reliability maintenance register

Each item requires a failing regression test or documented policy decision before modification. Keep current API compatibility and existing tests.

| ID | Source observation / risk | Required action and acceptance |
|---|---|---|
| K01 | Ask checks daily usage before cache | Decide policy: verified cached public answers remain available at cap; rate limit still applies. Check eligible cache before generation allowance; at cap return safe excerpts or clear limitation. Test hit/miss/corpus invalidation and no generation or usage increment on cache hit. |
| K02 | Memory vector fallback fetches all matching docs | Bound scan by explicit measured corpus/resource limit, projection and deadline; use keyword fallback when unsafe or failed. Never silently sample and claim exhaustive similarity. Test large corpus, Atlas failure and DB failure. |
| K03 | Query cache key includes model but not dimensions | Include dimensions, task type and normalization/version; validate cached vector length and finite values. Test model/dimension change, malformed cache and Redis outage. |
| K04 | Atlas empty/low relevance does not automatically try text | Evaluate bounded lexical rescue; distinguish no match from unavailable. Do not use raw text score as vector confidence or turn unrelated excerpts into an answer. Test exact identifiers and out-of-scope queries. |
| K05 | Ask top four chunks may duplicate sections | Retrieve bounded candidates, deduplicate/diversify by canonical source and preserve adjacent passages where necessary. Compare recall and answer support; do not blindly increase context. |
| K06 | Ask provider loop has no explicit overall deadline in inspected service; lock TTL 60s | Audit SDK defaults and lock ownership. Set end-to-end deadline below lease or renew with ownership fencing; abort where supported, reject late results, release only owned lock. Test slow provider, retries, concurrent requests, lock expiry, client cancellation and no duplicate usage. |
| K07 | UI says left today, backend rolling 24h | Explain rolling allowance plainly; do not promise midnight reset. Preserve correct usage refresh and no quota charge for excerpts/cache. |
| K08 | Command palette old semantic results may survive new input | Bind results and active selection to query/request ID; clear stale semantic state immediately; abort on close/change; ignore late responses. Test typing, Enter during debounce, reopen and keyboard. |
| K09 | Semantic minimum four chars excludes OS/SQL/TCP | Keep local destination matching; evaluate exact short-term aliases/keyword search without embedding calls. Test C++, OS, SQL, TCP, JVM and case-sensitive identifiers. |
| K10 | Corpus version read failure falls back to v0 | Avoid serving/writing ambiguous versioned cache when authoritative version unknown. Test source deletion, version outage, stale Redis and preview isolation. |
| K11 | Reserve check then reservation are separate operations | Inspect shared budget atomicity; reproduce concurrent reserve boundary before change. Preserve reserves for Role Analyzer/projects. No separate quota authority. |
| K12 | Client abort does not necessarily stop server/provider work | Audit cancellation propagation, accounting and request identity. Never claim quota refunded unless provider/accounting proves it. |

K01, K03, K07, K08 are straightforward maintenance candidates. K02/K06/K10 are reliability/security-sensitive; reproduce and prioritize based on actual limits. Other items are experiments or risks, not proven production incidents.

## 3. User experience and language constitution

One global search entry and optional contextual Ask entry. Global Navigation owns destination metadata and palette interaction; this companion owns retrieval, grounded answers and corpus eligibility. Reuse one implementation of the search-race fix. Search is fast, public, useful without AI. Ask is explicit, not automatically triggered by typing or opening a lesson. Show current scope in plain language: e.g. “Searching PrepStack's CS notes”. Default answer short and direct, familiar example, technical term after intuition, one relevant next action. Use progressive disclosure for detail, interview answer, code and sources. Avoid jargon such as vector score, RAG, embeddings, retrieval mode in normal learner UI. No mandatory mode questionnaire. Avoid forced chat, animations, multiple competing buttons or full-screen interruption. Preserve reading position and focus when returning from sources. Do not invent a learning activity when none exists.

Proposed example (illustrative, not verified corpus output): “An index is like the index at the back of a book. It helps the database find matching rows without necessarily scanning every row. Indexes also require storage and maintenance when data changes.” Link each material claim to a supporting reviewed passage. Optional deeper view explains query optimizer, selectivity and B-tree where supported. Interview view gives a concise standalone answer and one follow-up. A check asks why not index every column; use authored activity or explicitly ungraded reflection. Never mark mastery from viewing answer.

### Screen contract

Search: query, local page matches, relevant content results grouped by type, title, subject, relevant excerpt, precise destination; optional filters only when needed. Distinguish loading, no match, degraded keyword, unavailable, and draft exclusion. No generation by default. Ask: current context, question field, one Ask action, answer/excerpts, source links adjacent to passages, optional deeper/interview/hint actions, one relevant next step. Source inspection shows exact passage and opens canonical anchor. On partial evidence say what is supported and what is missing. On outage show related reading if available. On quota exhaustion explain limit and keep search available. No fake certainty badges or universal confidence percentage. Use responsive typography, keyboard navigation, focus return, screen reader announcements, 44px preferred targets, reduced motion, 320px and 200% zoom tests. Avoid persistent overlay obscuring content.

## 4. Retrieval design and experiments

Retain current Atlas/MongoDB stack. Start with baseline rerun using pinned manifest, embedding model/dims, fixtures and documented thresholds. Evaluate exact-title/alias matches, lexical rescue, vector-only, bounded hybrid reciprocal rank fusion (RRF), diversity and context-aware retrieval separately. RRF uses rank positions, not incompatible raw scores. A simple Node implementation or supported Atlas feature is sufficient; verify tier availability before choosing. No paid reranker or mandatory LLM query rewrite. Measure latency, database work, embedding calls, hit@1/3/5, MRR, multi-source coverage, precision, out-of-scope and false abstention by query class. Use independent holdout; do not tune on it. Preserve baseline when candidate fails cost or accuracy gates. Recalibrate thresholds after model/corpus changes; similarity is not probability of truth.

Chunking: inspect actual chunker/manifest first. Preserve stable canonical source/section/activity IDs, headings, version, source type, publication eligibility, language, precise anchors and code/qualifier boundaries. Avoid duplicate representations of same content. Keep necessary neighboring passages for examples, conditions and counterexamples. Incremental re-embedding by content hash and embedding configuration; staged publication and rollback. Verify deleted/withdrawn sources disappear from search, Ask and caches. Do not index private resumes, reports, project files, progress, chats or draft material in shared corpus. Expand discovery and answer eligibility separately; verified DSA/SQL/LLD/engineering batches require their own gates.

## 5. Grounded answer architecture

Stage A (mandatory): improve selected-excerpt experience without changing safety contract. Model selects complete passages; validate source identity, exact text, version and eligibility. Measure whether passages actually answer question, include necessary qualifiers and avoid misleading juxtaposition. Related snippets are not verified answers.

Stage B (conditional): pilot short synthesis only after controlled-context and end-to-end evaluation. Proposed additive response fields: `answerKind` (selected-excerpts, supported-synthesis, partial, related-reading, unavailable), `claims[]` with text and source passage IDs, `sources[]` with canonical ID/version/anchor/quote, `nextActivity` only if valid, `coverageLimit`, `cached`. Preserve legacy `mode`, `answer`, `citations` until migration approved. Validate schema, lengths, source allowlist, quote match and claim-to-passage support. Exact quote verification alone cannot prove entailment. Use conservative checks and independently labeled evaluations; a second model is not proof. If material claim lacks support, remove it or downgrade to verified excerpts/partial answer. Never present model memory as cited fact. No external web retrieval by default. No streaming unverified claims; stream status only if useful. No raw HTML or executable output.

Stage C (separate approval): follow-up questions with bounded context and fresh retrieval for each turn; explicit reset, source scope visible, no cross-user history, retention/deletion policy. Do not implement general autonomous agent, uploads, broad coding copilot or web ingestion in initial 10C. Context is selected by user/current canonical activity, not inferred from private profile. Avoid copying raw resume or progress into provider prompts. If contextual/private answers later enabled, cache isolation and consent are mandatory.

## 6. Learning assistance and integrations

Use existing activity registry and shared evidence contract from Phase 2A/other corrective plans. No duplicate content library or assessment engine. Three intents: explain, hint, interview; default explain, show hint only where activity supports it. In guided practice offer one graduated hint, ask learner to attempt, then reveal next hint or solution only by explicit action. Preserve help exposure and assessment rules; do not reveal answer during independent assessment. Do not treat reading/chat/clicks as verified skill. Use authored checks and verified activity IDs, not AI-generated graded claims by default.

| Module | Integration contract |
|---|---|
| CS Notes | Current section/subject, precise source link, optional reviewed practice |
| DSA Thinking/Sheets | Published guide/pattern/activity IDs; hint exposure and neutral task restrictions |
| Roadmaps | Concept/milestone IDs, link to reviewed lesson, no duplicate curriculum |
| SQL/LLD | Verified query/design activities; no hosted execution introduced here |
| Role Analyzer | Explicit selected skill gap only; no raw resume/report by default |
| Projects | No required connection in the standalone idea/blueprint slice; private briefs excluded from the shared corpus |
| My Plan | Read current activity context with authorization; propose valid activity, preview and confirm in existing scheduler; never mutate schedule from Ask |
| DebugLab and released module-local practice | Later verified activities; help restrictions, post-attempt feedback, no hidden solution leakage; no Phase 12/12A adapter |
| Dashboard | Link to existing search/Ask; no competing AI recommendations or scheduler |

Phase 10D owns adaptive decisions, reviews, recovery and evidence summary. Knowledge owns discovery and explanation. Assessment owns evaluated evidence. Integrations must remain usable if AI unavailable.

## 7. Free-tier, reliability and privacy

Reuse existing Gemini/Groq configuration and central budget ledger. Do not promise provider quotas or model availability; verify official current limits and configuration before release. No paid fallback, background generation, automatic multi-agent loops, new vector store or always-on worker. Prefer cached verified public answers, local navigation, keyword search, authored material. Reserve before each provider call; bound attempts, tokens, deadlines, concurrency and context. Use existing circuit breaker/retry infrastructure where compatible; do not duplicate it. Track embedding vs generation calls, attempted vs served answers, fallback reasons, p50/p95 latency, cache hit rate, memory and DB work. Do not log raw questions, source-private context, secrets or embeddings by default. Hashing low-entropy questions does not anonymize them; review retention, access, deletion and provider terms. Do not cache private/contextual content globally. Public rate limiting and per-user limits remain. Campus/shared IP behavior requires test. Prompt injection: treat questions and retrieved content as untrusted, never grant tool access, enforce source eligibility server-side, sanitize output, prevent unauthorized source retrieval. Test malicious text, stale draft, cross-account cache, source deletion, malformed payload and quota race.

## 8. Evaluation and release gates

Re-run existing `knowledge-eval*.json`, `knowledge-phase*.test.js`, opt-in live parity only with approval, and `docs/research/data/PREPSTACK_KNOWLEDGE_BENCHMARK_STARTER.jsonl`. Record exact commit, corpus version, model/dims, thresholds, configuration, raw denominators, failures and cost. Separate retrieval, answer correctness, citation validity, claim support, completeness, abstention and learning. Build fresh independently labeled holdout across direct, paraphrase, Hinglish, typo, short acronym, confusable pairs, multi-source, version-specific, missing coverage, partial coverage, injection, stale source and assessment leakage. Include controlled-context cases to isolate answer generation from retrieval. Preserve existing benchmark splits. Human reviewer checks technical correctness, qualifier retention, source entailment and readability; AI judge optional secondary signal. No claim of 100% accuracy from small fixtures.

Proposed gates (owner ratifies after baseline): zero known critical unsupported claims, unauthorized source exposures, draft leaks, assessment leaks or quota bypass in release suite; all cited IDs/versions/quotes valid; no material regression on existing holdout; report claim support and completeness separately with denominators; no unbounded fallback or provider deadline; keyword/local navigation works during provider outage; no paid dependency. Synthesis stays disabled until independent review passes; selected excerpts remain rollback. Test accessibility, mobile, keyboard, source return, loading, cancellation, cache, rate limit, auth, concurrency and deployment constraints. Run relevant server/client tests, lint/build and browser smoke locally; record actual commands/results, not assumed pass.

Learner pilot: 6–10 consented participants across beginner/placement/switcher, compare baseline and candidate with matched tasks: find concept without jargon, distinguish two similar concepts, explain in own words, inspect citation, solve unfamiliar small variation, handle missing coverage and return to study. Observe without coaching. Measure time, navigation success, comprehension, delayed recall/transfer and confusion; small sample directional only. Proposed target 80% find and explain, 70% transfer; revise after baseline, not claimed outcomes. Collect minimal consented feedback; no raw private query retention by default.

## 9. Implementation sequence and timing

| Slice | When | Work / gate |
|---|---|---|
| K-R0 | Start of authorized work | Reconcile current code and plans; baseline, inventory, tests, privacy/cost review |
| K-R1 | Optional maintenance now or start 10C | Reproduce and fix correctness register; preserve API and safety |
| K-R2 | Phase 9 / early 10C | Shared navigation, precise source anchors, simple authored content from CS/DSA/Roadmap fixes |
| K-R3 | Phase 10C first release | Search UI, bounded retrieval experiments, excerpt UX, source inspection, fallback states |
| K-R4 | Phase 10C conditional | Claim-level synthesis pilot and evaluation; release only after gates |
| K-R5 | Phase 10C follow-up | Contextual assistance, verified activity links, optional bounded follow-ups after approval |
| K-R6 | Phase 10D | My Plan preview/confirm handoff and evidence adapters, no second scheduler |
| K-R7 | Phases 11–14 | Incremental verified curriculum indexing and help restrictions |
| K-R8 | Phase 15 | Ecosystem regression, learner evaluation, cost and rollback verification |

Suggested timeboxes, not commitments: R0 1–2 focused days, R1 3–6, R3 4–7, R4 5–10 plus independent review, R5 3–6. R2/R6–R8 follow their existing phase schedules. Do not renumber master phases. Major work belongs in 10C, not current Phase 8. Existing 10C companion's release gates and scope remain authoritative unless owner explicitly approves change. Keep homepage/onboarding redesign separately deferred. No mandatory synthesis or follow-up release to close initial search/excerpt slice.

## 10. Repository implementation map

Inspect actual paths and tests before edits. `server/src/modules/knowledge/{retriever,embedder,knowledge.service,knowledge.ask.service,knowledge.controller,knowledge.routes,knowledge.validators,knowledge.sources,chunker,knowledgeChunk.model,knowledgeAskUsage.model}.js`; `server/src/modules/ai/{ai.service,aiBudget}.js`; shared lock, usage, rate limit, quote check and Redis modules; `server/scripts/{buildKnowledgeManifest,knowledgeIndex,seedKnowledge,knowledge-benchmark}.js`; knowledge manifest and DSA preview manifest; `client/src/components/CommandPalette.jsx`, `client/src/components/notes/AskPrepStack.jsx`, `client/src/api/services/knowledgeService.js`, `client/src/data/destinations`, `client/src/utils/studyHelp.js`, usage hooks and existing notes/plan integration. Tests under `server/test/knowledge-*`, fixtures and client e2e. Extend existing modules; do not create parallel services without justified need. Additive migrations with versioned cache keys and rollback. Feature flag synthesis and expanded source eligibility independently. Preserve old API consumers and canonical links. Document changes and test results in existing project records. Suggested location `direction/module/KNOWLEDGE_ENGINE_ASK_FIX_PLAN.md` with cross-reference to 10C companion; owner decides placement.

## 11. Research and evidence references

Existing repo research (21 Dec 2026) compares Perplexity, Gemini Notebook/NotebookLM, ChatGPT Search/Study, Claude Projects, kapa.ai, Mintlify, Algolia, Stack Internal and Khanmigo. Its provider descriptions and individual public feedback are not independent accuracy rankings. Reuse its detailed source ledger rather than duplicate it. Additional sources checked 25 Dec 2026:

- OpenAI Study Mode help: https://help.openai.com/en/articles/11780217-using-study-mode-in-chatgpt — layered explanations, hints and checks are interaction patterns, not proof of learning gains.
- Gao et al., ALCE (2023): https://arxiv.org/abs/2305.14627 — separate correctness and citation support evaluation.
- MongoDB hybrid retrieval and reranking: https://www.mongodb.com/company/blog/product-release-announcements/improving-agent-retrieval-native-reranking-hybrid-search — candidate technique, verify tier and benchmark locally.
- Microsoft RAG retrieval guidance: https://learn.microsoft.com/azure/architecture/ai-ml/guide/rag/rag-information-retrieval — rank fusion avoids mixing incomparable score scales.
- Oracle retrieval evaluation: https://blogs.oracle.com/developers/production-rag-evaluation-keyword-vector-sql-or-hybrid-search — hybrid is not automatically better; compare on own dataset.
- Repo benchmark: https://github.com/SahilSameer18/prepstack/blob/ff346855/docs/research/KNOWLEDGE_BENCHMARK.md
- Repo companion: https://github.com/SahilSameer18/prepstack/blob/ff346855/direction/module/PREPSTACK_KNOWLEDGE_SEARCH_ASK_MASTER_PLAN.md

## 12. Definition of done and non-goals

Done for each authorized slice means verified requirements, tests, documented baseline comparison, preserved source/progress IDs, no new mandatory costs, clear fallback and rollback, accessible learner experience and owner review. Report unresolved findings and decisions. Do not claim live validation, human review or learning outcomes without evidence. Non-goals: unrestricted web search, private uploads, persistent personal chat memory, autonomous agents, paid rerankers, new databases, generated curriculum, independent scheduling, universal readiness scores, automatic assessment grading, arbitrary code execution. These require separate decisions. This audit did not modify repository or run tests; implementation agent must verify every finding against latest source.
