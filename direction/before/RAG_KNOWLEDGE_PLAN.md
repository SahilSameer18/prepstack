# PrepStack Knowledge Engine (RAG & Embeddings) — Implementation Plan

**Status:** **Complete (Phases 0–4 built, tested, and benchmarked — 19 Dec 2026).** See `docs/research/KNOWLEDGE_BENCHMARK.md` for `dev` (`n=25`) and unseen `holdout` (`n=15`) results. **Revision 4** (fixes Phase 3.1 step numbering & `$text` extractive source, Ask counting/embedding-budget/in-flight lock, atomic `KnowledgeChunkV2` migration, fail-closed `AI_BUDGETS`, `title` in `embedKey`, and single-doc `corpusVersion`; tightens 25/25 dev-holdout split + Hinglish evals, quote normalization/fallback, model-tied thresholds, real-Atlas parity check, D5 wording, and Phase 2 go/no-go gate).  
**Owner priority note:** Execute after Phase 0 user validation / DebugLab priorities in `BUILD_CHECKLIST.md`, or when the owner explicitly starts Knowledge Engine work. The benchmark harness (Phase 0 and Phase 2) may start earlier because it shares code with `benchmark:analyzer`.  
**Purpose:** Give any engineer or AI agent the exact architecture, design rationale ("why we chose this"), free-tier constraints, and step-by-step build order for adding Semantic Search, **Ask PrepStack**, and **"Stuck?"** contextual help.

---

## 0. Rules for AI Agents Implementing This Plan

1. **Never stage, commit, or push.** After each completed phase, give the owner `git add` and a one-line `git commit -m "..."` without trailers.
2. **Never read, edit, or print `server/.env`.** Never use ports `3000` or `5173` for throwaway checks.
3. **Respect module boundaries:** `server/test/architecture.test.js` enforces allowed imports across `server/src/modules/*`. Place new code under `server/src/modules/knowledge/` and wire shared AI/cache helpers cleanly.
4. **Today screen is sacred:** Do not add search bars, chatboxes, or extra buttons directly onto the `Today` task list (`StudyToday.jsx`). Put "Stuck?" help inside task detail / `StudyLearning` surfaces.
5. **Plain words:** All UI copy and generated explanations must follow PrepStack's plain-wording rule (explain jargon inline).
6. **Tests & mutations:** Every backend phase requires unit/integration tests, at least one mutation check (break a rule, confirm a test fails, restore), `cd server && npm test`, and `cd client && npm run build && npm run lint`. Update `PROJECT_STATUS.md`, `TESTING.md`, and `BUILD_CHECKLIST.md` before closing.
7. **Provider limits live in config, never in code.** Every rate limit, daily cap, and model name in this plan comes from 2026 summaries and can be stale or cut without notice. Before relying on a number, check the provider's own console or docs, record the dated values in Appendix A, and put them in an env setting (as `AI_BUDGETS` already does).
8. **Never log question text.** Log counts and status only, like the existing access log.

---

## 1. Why We Chose This Design (Decision Log)

Future agents: **do not undo these decisions without owner approval.**

| # | Decision | Why we chose it (and what we rejected) |
|---|---|---|
| **D1** | **Single embedder to start:** `gemini-embedding-001` at `768` dims. **Every chunk stores `embeddingModel`, `embeddingDims`, and `embedKey`.** The embedder adapter exposes `embedDocument(text, title)` and `embedQuery(text)`, not one `embedText`. | Different embedding models live in incompatible vector spaces, so a model switch can silently leave mixed vectors behind. The vector index filters on `embeddingModel`, and the retriever also guards against mismatched `embeddingDims`. Gemini's embedding API has paired task types: `RETRIEVAL_DOCUMENT` for the corpus (with optional `title`) and `RETRIEVAL_QUERY` for questions—using both improves retrieval quality. Normalize vectors in the adapter (harmless for cosine). Two parallel vector sets would consume 2 of the 3 free Atlas M0 indexes and double maintenance, so that is deferred (see Appendix B). If daily search volume nears the embedding cap, switch the adapter and re-run `seed:knowledge`. |
| **D2** | **No local `Transformers.js` / ONNX models on Render in v1** | Render's free web service has 512 MB RAM. An in-process ONNX model risks slow cold starts and out-of-memory crashes. Revisit only after measuring real memory use. |
| **D3** | **No per-keystroke embedding calls in `Ctrl+K`** | Free embedding APIs have strict caps (`gemini-embedding-001` is unguaranteed and subject to account limits). Keep instant client-side keyword search as **Layer 1**, and trigger semantic search only on **Enter or after a debounce pause** (`>= 450 ms`, min `4` chars), backed by query-embedding caching in Redis/memory. |
| **D4** | **Strict corpus boundaries (never embed resumes; keep Behavioral out of `Ask`)** | PrepStack promises never to store raw resumes, so never embed resumes or private text. Index **64 CS notes + 9 roadmaps + 50 behavioral Qs** for **Semantic Search**, but restrict **Ask PrepStack** generation strictly to the **64 CS notes**, so generic behavioral STAR examples are never presented as personal advice. |
| **D5** | **Deterministic links first for "Stuck?" in `My Plan`** | Audited catalog-backed planner task types carry their own reference. A deterministic direct link is instant, free, and exact. Scope Phase 4 only to audited task types that map to notes/roadmaps (see Phase 4.0). |
| **D6** | **Zero-LLM extractive fallback + answer cache storing only verified LLM answers** | Free LLM limits shrink without notice. Cache `Ask` answers by `(normalizedQuestion + subject + corpusVersion)`, **only** when produced by an LLM that passed citation & quote verification. Extractive fallback results are never cached under that key (or get a ~1-minute TTL) so students don't stay stuck on weak answers after LLM recovery. **Answer-cache hits do not count against a user's daily Ask cap** (since they cost zero LLM quota). Send only the top `3–4` chunks and cap output at `<= 300` tokens. If every provider fails or budgets are spent, return the top matching note snippets as *"Related sections"* instead of an error. Verify Groq console limits in Phase 0.6; if daily limits are ~100 RPD, treat Groq as outage insurance, not primary capacity. |
| **D7** | **Normalized `(1 + cosine) / 2` retrieval fallback for both tests and production** | Atlas `$vectorSearch` does **not** return raw cosine similarity; for cosine, Atlas normalizes scores to `(1 + cosine) / 2` (`0` to `1`). `retriever.js` must return the exact same `(1 + cosine) / 2` score in the in-memory JS cosine fallback so thresholds behave identically across Atlas and `mongodb-memory-server` / fallback mode. If Atlas index is still building, waking up, or errors, production falls back to this in-memory scan seamlessly. Add opt-in `npm run test:knowledge-live` (like `test:redis-live`) that asserts real Atlas `$vectorSearch` and the in-memory path return the same score for known vector pairs within tolerance. |
| **D8** | **Labeled benchmark before tuning; vector and keyword scales stay separate; thresholds tied to model/chunker** | Do not guess cosine cutoffs from 5–10 ad-hoc queries. Build a ~50-question set (~25 `dev` / ~25 `holdout`) with **paraphrased** and **Hinglish** questions (Phase 0). **Thresholds are calibrated on the normalized `(1 + cosine) / 2` scale and stored with the `embeddingModel` and `chunkerVersion`. Changing either requires re-running `benchmark:knowledge` before enabling Ask. Keyword (`$text`) scores are on a different scale and are never compared with or gated by vector thresholds.** If embeddings are unavailable, Ask runs in extractive mode only and never uses keyword scores to decide whether to answer. |
| **D9** | **Privacy disclosure** | Gemini's free tier allows Google to use sent content to improve products. Update `PrivacyPolicy.jsx` before shipping Search and Ask on free-tier keys. Explicitly state that **questions typed into Search and Ask are sent to Google** (and to Groq if used as a fallback). |
| **D10** | **Embedding quota protected separately and fails closed** | Search and Ask both call `embedQuery`, so anyone could drain the embedding cap. Use a per-IP limiter on Search, a per-user limiter on Ask, a global embedding budget in `AI_BUDGETS` under its own key, and its own circuit breaker so a `429` on embeddings never trips generation. **Fail closed:** if the required embedding `AI_BUDGETS` entry is missing, Search stays keyword-only (`$text`), Ask stays extractive-only, and the server logs a startup warning. |
| **D11** | **Citations checked for content (`quote`), with code-selected fallback** | Verifying `sectionId` stops fake links but not answers that misstate a real section. Prompt for short verbatim quotes; before matching, normalize whitespace, case, and markdown (backticks, bullets, emphasis) and reuse Role Analyzer's quote-check helper. Track **quote-validity rate** in the benchmark. Drop failed citations; if none survive, downgrade to extractive. If benchmark quote-validity is low, switch to **code-selected evidence** (model cites only `sectionId`, and code picks the best-matching sentence from that chunk to display). Look up titles and URLs server-side from the chunk. |
| **D12** | **Search is public; Ask requires login** | Signed-out Ask would let strangers burn the shared LLM quota. Search stays public (IP-limited) because it needs only the embedding call. |
| **D13** | **Ask is best-effort and fails closed (protect AI Project Ideas & Role Analyzer)** | `AI_BUDGETS` is app-wide, and AI Project Ideas and Role Analyzer share the same free Gemini generation quota. **Ask may use a provider only while that provider's remaining daily budget is above a configured reserve (e.g. `ASK_BUDGET_RESERVE_PCT`).** Below that reserve—or **if the required `AI_BUDGETS` entry is missing (fail closed + startup warning)**—Ask returns the extractive answer so Project Ideas and Role Analyzer keep their capacity. |

---

## 2. Scope & Feature Ranking

Build in this exact order (each phase delivers working value on its own):

1. **Foundation + Semantic Search (`Ctrl+K` & `/notes`)**: zero LLM generation cost; verifies chunking, embeddings, Atlas index, and `hit@k`.
2. **Ask PrepStack (`/notes` & `/notes/:subject/:sectionId`)**: grounded Q&A strictly from the 64 CS notes, with verified citations/quotes, answer caching, usage limits, and zero-LLM extractive fallback.
3. **"Stuck?" help in `My Plan`** *(subject to Phase 4.0 audit)*: deterministic note link for audited catalog tasks; semantic search fallback for custom tasks inside task detail / `StudyLearning`.

**Explicit non-goals (do not build):**
- A floating "Chat with AI" widget on every page.
- "Upload & chat with your resume PDF", and embedding resumes in any form.
- Multi-turn conversational memory, BullMQ indexing for static content, or AI-graded student answers (see Appendix B).

---

## 3. Free-Tier Architecture & Capacity

- **Vector DB:** MongoDB Atlas `M0` (`512 MB` total cluster storage; max `3` search/vector indexes total; `3 KB` limit on an index definition). Index builds are **asynchronous**.
- **Corpus size:** `64` CS note sections (`_example.md` is ignored by `markdownSections.js`) + `9` roadmaps + `50` behavioral questions ≈ `600–800` chunks.
- **Vector size:** at `768` dimensions, `800` vectors are ~`2.4 MB` as raw 4-byte floats (~`5–10 MB` in MongoDB doubles + index). Check **Data Size** in Atlas after the first seed. Well inside `512 MB`.
- **Retrieval & Migration Runbook:**
  - `$vectorSearch` filters on `subject`, `sourceType`, and `embeddingModel` **inside** the search. Set `numCandidates` to ~`10–20x` `limit`.
  - **Dimension/model-change migration (atomic collection swap):** Vector dimensions are fixed in the Atlas index definition, and re-seeding in place would break the existing index mid-run. Instead: seed the new vectors into a **new collection** (e.g., `KnowledgeChunkV2`) with its own index (within M0's 3-index cap), verify with `benchmark:knowledge`, switch the active collection and index names in config, and then drop the old collection/index.

---

## 4. Canonical Build Order

### Phase 0 — Contracts, Index Prep, Console Limits & Benchmark Set

- [x] **0.1** Confirm `npm run seed:notes` / `markdownSections.js` metadata: `64` active note files across `cn`, `dbms`, `hld`, `oops`, `os`, excluding `_example.md`.
- [x] **0.2** Create `server/test/fixtures/knowledge-eval.json` with **~50 questions** split **~25 `dev` / ~25 `holdout`** (`{ id, split: "dev" | "holdout", type: "direct" | "paraphrase" | "hinglish" | "out_of_scope", question, goldSectionIds: [...] }`):
  - **Dev (~25):** ~`10` direct questions, ~`10` **paraphrases** sharing little vocabulary with the note (e.g., *"two transactions overwriting each other"*), and ~`5` **Hinglish / mixed-language** questions (`type: "hinglish"`, e.g., *"deadlock aur livelock mein kya difference hai?"*) so retrieval on Indian student queries is measured, not assumed.
  - **Holdout (~25):** **15–20 anonymous, opt-in questions** from classmates/friends (consent obtained, personal details stripped since the repo is public, pasted manually by the owner, nothing logged) plus ~`5–10` out-of-scope / trick questions where Ask must abstain.
  - **Labeling rule:** Write all `goldSectionIds` from the notes and quizzes **before** running any retrieval on them, and do not inspect holdout results while tuning.
- [x] **0.3** Record Atlas index definition (`knowledge_vector_index`, `cosine`, `numDimensions: 768`, filter fields: `subject`, `sourceType`, `embeddingModel`). Add `npm run knowledge:index` to create the index if missing, **wait until it is queryable**, and never print the connection string.
- [x] **0.4** Review `client/src/pages/legal/PrivacyPolicy.jsx` for D9 wording before Phase 2 ships.
- [x] **0.5** Extend the benchmark runner so `benchmark:analyzer` and `benchmark:knowledge` share Wilson-interval and reporting code.
- [x] **0.6** Read Gemini embedding/generation limits from Google AI Studio and Groq limits from the Groq console; record **dated values** in Appendix A and put them in env config (`AI_BUDGETS`), including the required embedding and Ask-generation entries (verifying fail-closed startup warnings when missing).

**Exit:** benchmark fixture reviewed; dated console limits recorded; index script works on a throwaway collection.

---

### Phase 1 — Chunking, Model, Manifest & Ingestion (`seed:knowledge`)

- [x] **1.1** Create `server/src/modules/knowledge/knowledgeChunk.model.js` with schema:
  ```js
  {
    chunkId: String,         // e.g. "dbms-transactions#atomicity"
    sourceType: String,      // "notes" | "roadmap" | "behavioral"
    subject: String,         // "dbms" | "os" | "cn" | "oops" | "hld" | roadmap slug | category
    sectionId: String,       // e.g. "dbms-transactions"
    title: String,
    url: String,             // e.g. "/notes/dbms/dbms-transactions"
    contentHash: String,     // SHA-256 of chunk text + metadata
    embedKey: String,        // SHA-256 of title + text + embeddingModel + embeddingDims + task type
    embeddingModel: String,  // "gemini-embedding-001"
    embeddingDims: Number,   // 768
    text: String,            // 150-400 words
    embedding: [Number],     // 768 floats, normalized
  }
  ```
  - **Metadata doc:** Store `corpusVersion` (hash of all sorted `embedKey`s) in **one small metadata document** (e.g. `KnowledgeMeta`), not on all ~800 chunk rows, so cache keys read from one place without rewriting every chunk on any edit.
  - **Indexes:** unique index on `chunkId`, compound index on `{ sourceType: 1, subject: 1 }`, and text index on `{ title: "text", text: "text" }` for the `$text` keyword path.
- [x] **1.2** Create `server/src/modules/knowledge/embedder.js` wrapping `gemini-embedding-001` (`@google/genai`, `outputDimensionality: 768`):
  - `embedDocument(text, title)` (`RETRIEVAL_DOCUMENT`) and `embedQuery(text)` (`RETRIEVAL_QUERY`).
  - Normalizes vectors, applies timeout, normalizes errors, and records usage against its **own** budget key (D10).
- [x] **1.3** Create `server/src/modules/knowledge/chunker.js` (pure function):
  - Splits CS notes by `## Overview` and `## Topic:`, keeping `Definition`, `Why`, `Example`, and `Failure` together. Never split inside code blocks. Prefix each chunk with its path (`"Operating Systems > Deadlocks"`).
  - Formats roadmap steps and behavioral questions into searchable chunks.
- [x] **1.4** Add `server/scripts/seedKnowledge.js` (`npm run seed:knowledge`) and `build:knowledge-manifest`:
  - **Quota-safe seeding:** throttle below RPM cap, back off on `429`, resume safely by skipping unchanged `embedKey`s, and accept `--max N` and `--dry-run` (prints count to embed with 0 API calls).
  - **Orphan cleanup:** delete chunks from MongoDB whose `chunkId` is not in the current build.
  - **Corpus version:** compute `corpusVersion` as a hash of all sorted `embedKey`s and write it to the single `KnowledgeMeta` document; clear answer/query caches when Redis is set.
  - **Drift guard:** commit `knowledge-manifest.json` (listing expected `chunkId`s) and add a test that fails until `npm run build:knowledge-manifest` is re-run after content changes, plus a test verifying every chunk `url` resolves to a real note section, roadmap, or behavioral item.
- [x] **1.5** Create `server/src/modules/knowledge/retriever.js`:
  - Production: Atlas `$vectorSearch` with `filter` on `subject`, `sourceType`, and `embeddingModel` (and verify `embeddingDims` matches config).
  - **Runtime fallback (D7):** if `$vectorSearch` is unavailable or errors, run the in-memory JS cosine scan normalized to `(1 + cosine) / 2` so scores match Atlas exactly. If embeddings are unavailable, fall back to `$text` keyword search (returning a `path` field for logging).
- [x] **1.6** Tests: chunker stability, **offline contract test** verifying Atlas-shaped and in-memory paths return the same `(1 + cosine) / 2` score within tolerance, model/dim mismatch guard, manifest drift test, URL resolution test, and mutation checks on cosine scoring and filtering. Also ensure `test:knowledge-live` asserts real Atlas `$vectorSearch` scores match the in-memory path within tolerance for known vector pairs.

**Exit:** `npm run seed:knowledge -- --dry-run` and live seed run idempotently; all offline tests pass; `test:knowledge-live` passes on Atlas.

---

### Phase 2 — Semantic Search (`Ctrl+K` & `/notes`)

- [x] **2.1** Add `GET /api/knowledge/search?q=...&subject=...`:
  - Zod validation (`q`: 2–200 chars), per-IP rate limiter, query-embedding cache (Redis/memory), and D10 embedding budget (keyword-only `$text` results when spent).
  - Returns top `5` deduplicated sections `{ sectionId, title, subject, sourceType, url, snippet, score }`.
- [x] **2.2** Add `npm run benchmark:knowledge`:
  - Compares **keyword baseline (`$text`) vs vector** on `dev` (`hit@1`, `hit@3`, `hit@5`, MRR, Wilson 95% intervals).
  - Picks `searchMinScore` and stricter `askMinScore` on the normalized `(1 + cosine) / 2` scale (never applied to `$text` scores), stored alongside `embeddingModel` and `chunkerVersion` (D8), plus tests a **top-1 vs top-2 score gap** rule.
  - *Quota rule for chunk-size experiments:* run with a separate Google project/key, or one variant per day / second provider.
  - Runs `holdout` **once** at the end and records results in `docs/research/KNOWLEDGE_BENCHMARK.md`.
- [x] **2.3** Wire into `client/src/components/CommandPalette.jsx` (`Ctrl+K` on desktop) and `client/src/pages/csNotes/Notes.jsx` (also serves as mobile entry point since phones have no `Ctrl+K`):
  - Instant keyword results stay immediate (Layer 1).
  - Semantic results fetch **only on Enter or `>= 450 ms` pause** (`>= 4` chars), labelled *"Related by meaning"*.
  - **Client robustness:** use `AbortController` to prevent stale responses overwriting newer ones, plus clean loading/error states and a clear message for slow Render cold starts.
- [x] **2.4** Tests: search endpoint, threshold/dedup rules, per-IP limiter, budget-spent keyword fallback, client build and lint.
- [ ] **2.5** *(Optional, only if benchmark shows keyword and vector fail on different queries.)* Reciprocal rank fusion in code.

**Go / No-Go Gate after Phase 2:** Check whether vector search clearly beats the `$text` keyword baseline on the **paraphrase** (and Hinglish) questions—e.g. non-overlapping Wilson intervals or a pre-set margin. If the gap is small, pause and inspect chunking before building Phase 3 (`Ask`). A hybrid keyword + semantic search is still a clean, shippable improvement on its own.

**Exit:** Semantic search works on desktop (`Ctrl+K` + `/notes`) and mobile (`/notes`) with `0` LLM generation calls, benchmark numbers are recorded, and the Phase 2 go/no-go gate is evaluated.

---

### Phase 3 — "Ask PrepStack" on `/notes`

- [x] **3.1** Add `POST /api/knowledge/ask`:
  1. Zod validation (`q` max `300` chars), **login required** (D12), and **per-user Ask rate limiter** (protects D10 embedding quota even on out-of-scope spam).
  2. **Per-user in-flight lock (`409` pattern from Role Analyzer)** so a double click triggers only one run.
  3. **Check** per-user hourly/daily caps here via existing usage/budget helpers (**increment the user's daily count ONLY in step 10 when a verified LLM answer is generated and returned**—cache hits, abstains, and extractive fallbacks do not count).
  4. Normalize question and check **answer cache** (D6, reading `corpusVersion` from `KnowledgeMeta`).
  5. Charge `embedQuery` (cached) to the **D10 embedding budget**, then retrieve top `3–4` chunks with `sourceType: "notes"` **inside the search filter** (never `behavioral`).
  6. **Abstain or fallback early (0 LLM calls):** if embeddings failed (never gate on `$text` scores) → go straight to **step 11** (extractive fallback). If vector score < `askMinScore` or gap rule fails → return `{ mode: "abstain", answer: "I couldn't find this in PrepStack's notes.", citations: [] }`.
  7. Check **D13 reserve (`ASK_BUDGET_RESERVE_PCT`)** and fail-closed budget presence: if missing or remaining daily budget is at/below reserve, skip LLM and go to **step 11** (extractive fallback).
  8. Generate with existing Gemini cascade → Groq fallback (`<= 300` output tokens).
  9. Validate JSON with Zod (`{ answer: string, citations: [{ sectionId, quote }], insufficientContext: boolean }`), then **verify in code (D11)**: each `sectionId` must be in retrieved chunks, and each `quote` must match in that chunk after normalizing whitespace, case, and markdown (backticks, bullets, emphasis). Drop failed citations; if none survive, downgrade to **step 11** (extractive fallback). Look up titles/URLs server-side. *(Fallback design if benchmark quote-validity is low: switch to code-selected evidence.)*
  10. Cache **only** verified LLM answers, **increment the user's daily Ask count**, and return.
  11. **Zero-LLM extractive fallback:** if embeddings were unavailable, use the `$text` results (labelled *"Related sections"*); otherwise use the top 3 vector results. Return `{ mode: "extractive", answer: null, citations: top3Snippets }`, uncached or cached ~1 minute.
- [x] **3.2** Prompt-injection resilience: treat questions and chunk text strictly as untrusted data, not instructions. Test both.
- [x] **3.3** Frontend on `Notes.jsx` / `NotesDetail.jsx` (**client-only** so prerender/SEO checks stay unaffected):
  - "Ask PrepStack" box + *"45-second interview answer"* toggle + remaining daily Ask count via `/api/usage`.
  - `AbortController` + loading/error/Render-cold-start states + login prompt for signed-out visitors.
  - Graceful *"Related sections"* view for extractive and abstain modes.
- [ ] **3.4** Evaluation & Tests:
  - Run `knowledge-eval.json` against Ask: abstention precision/recall, `100%` citation ID validity, and **quote-validity rate** (plus ~20 hand-checked answers for faithfulness).
  - Mutation checks: remove citation check, remove quote check, remove abstain check, remove D13 reserve check, cache an extractive result → each must fail a test. Also verify double-click in-flight `409` lock and that cache hits/extractive/abstain responses don't increment daily Ask count.
- [ ] **3.5** *(Optional)* Answer feedback (thumbs up/down) storing only `{ mode, citedSectionIds, rating, corpusVersion }`—never question text (Rule 8).

**Exit:** Ask answers accurately with quote-verified citations, respects D13 reserve, abstains cleanly, never breaks when LLMs are down, and benchmark numbers are recorded.

---

### Phase 4 — "Stuck?" Contextual Help in `My Plan`

- [x] **4.0 Audit (blocking check before 4.1):**
  - Inspect `plan.model.js`, `planGenerator.js`, and `planLearning.js`: list every item `type`, which ones carry note/roadmap references and their exact field names (`ref`, `materialRef`, `stepId` — note `noteSectionId` does not exist), and measure what share of typical plan minutes they cover (most plan time is DSA problems, which have external `link`s and no CS notes).
  - Re-read `IMP/MY_PLAN_USER_FEEDBACK_RESEARCH_2026-12-11.md` to confirm what "stuck" means for learners. If the covered share is too small, defer Phase 4 below Appendix B items.
- [x] **4.1** Deterministic-first lookup in `StudyLearning.jsx` / task detail modal (**never** `StudyToday.jsx`):
  - For audited catalog types with `ref` / `materialRef` / `stepId`, show the direct note or prerequisite link immediately (0 API calls). For DSA problems, show nothing in v1.
  - Only for **custom/unlinked** tasks, offer *"Find related PrepStack notes"* calling `GET /api/knowledge/search`.
- [x] **4.2** Tests: catalog tasks resolve deterministically; custom tasks fall back to `/api/knowledge/search`; `StudyToday.jsx` remains untouched.

**Exit & Documentation Checklist:**
- Full server tests, `architecture.test.js`, client unit tests, `npm run build`, `npm run lint`, and SEO checks pass.
- Update `README.md`: Features, Key Engineering Decisions table, API reference (`/api/knowledge/*`), Scripts table (`seed:knowledge`, `knowledge:index`, `benchmark:knowledge`, `test:knowledge-live`, `build:knowledge-manifest`), test counts, `KnowledgeChunk` schema, rate-limit table, and update the sentence claiming AI is used only for project ideas and resume/JD reading.
- Create `docs/research/KNOWLEDGE_BENCHMARK.md` (mirroring `ANALYZER_BENCHMARK.md`).
- Update `PROJECT_STATUS.md`, `TESTING.md`, and `BUILD_CHECKLIST.md`.

---

## Appendix A — Free Provider Reference (Verify in Console Before Use)

*Record exact console values with the date checked before relying on any limit in `AI_BUDGETS`.*

| Use | Provider | Console-checked values | Notes |
|---|---|---|---|
| Embeddings (v1) | Gemini `gemini-embedding-001` (Embedding 1 / 2) | **Checked 16 Dec 2026 (`prepstack` AI Studio):** `100 RPM / 30K TPM / 1K RPD` | `768` dims via Matryoshka; Embedding 1 and 2 each show `1K RPD`; free-tier prompts may be used by Google |
| Embeddings (later) | Cloudflare Workers AI | *Unverified — check CF Dashboard on [YYYY-MM-DD]* | `10,000` Neurons/day free, **shared with generation**; check free-plan model eligibility |
| Generation 1 (Ask primary) | Gemini `3.5 Flash Lite` / `3.1 Flash Lite` | **Checked 16 Dec 2026 (`prepstack` AI Studio):** each `15 RPM / 250K TPM / 500 RPD` | **Shared across Role Analyzer, AI Project Ideas, and Ask** (`500 + 500 = 1,000 RPD` total, not Ask-only). Keep `Gemini 3 Flash` (`20 RPD`) reserved; protect Analyzer/Projects with `D13` (`ASK_BUDGET_RESERVE_PCT`) |
| Generation 1b (optional backup) | `Gemma 4 31B` / `26B` | **Checked 16 Dec 2026 (`prepstack` AI Studio):** `30 RPM / 16K TPM / 14.4K RPD` | Huge RPD, tight `16K TPM`—only use if Zod JSON compliance passes evals |
| Generation 2 | Groq `openai/gpt-oss-120b` | **Checked 16 Dec 2026 (Groq Free Plan docs):** `10 RPM / 100 RPD / 8K TPM / 200K TPD` | Treat as outage insurance (`100 RPD`, `8K TPM`, also shared with existing AI fallback). Read `x-ratelimit-remaining-*` headers |
| Generation 3 (optional) | Groq `openai/gpt-oss-20b` or `qwen/qwen3.8-27b`, or Cloudflare Workers AI | **Checked 16 Dec 2026 (Groq Free Plan docs):** `10 RPM / 100 RPD / 8K TPM / 200K TPD` each | Groq quotas are per model and per org; Cloudflare shares the 10K Neuron pool |
| Last resort | OpenRouter `:free` | *Unverified* | ~`50` RPD (`1,000` after buying credits); few free models active |
| Not recommended | Cerebras | Checked `cerebras.ai` | Requires verified payment method for 30-day `$5` trial credit |

## Appendix B — Deferred Ideas

- **Second embedding set for provider fallback:** Keep one vector set per provider (searched via in-memory scan so Atlas stays within 3 indexes). Build only if embedding quota becomes a real bottleneck.
- **Gap-to-lesson matcher (Role Analyzer):** Suggest nearest CS note sections above threshold (labelled *"Suggested"*) for the ~43 of 120 catalog skills lacking direct lessons, validated on labeled analyzer pairs.
- **Reviewed question bank (not live quiz generation) — *Owner-selected future candidate (19 Dec 2026)*:** Batch-generate candidate MCQs/short questions with Gemini offline from the 64 CS notes, review each against the source manually, store statically with `reviewedAt` and source `sectionId`, and plug into `Quiz.jsx` and `My Plan` reviews (0 runtime quota, full accuracy).
- **Rubric-based answer checker:** Hand-write 3–6 key concepts + synonyms per interview question and match student answers deterministically in code (*"covered / missing"*), with no LLM verdict and nothing stored.
- **Behavioral story-bank matcher — *Owner-selected future candidate (19 Dec 2026)*:** Let users save 3–5 short project/internship stories and match them by meaning to the 50 behavioral questions. Stores private user text, so requires a separate privacy disclosure, GDPR deletion path (covered by account wipe), and strict rule to never embed raw resumes.
- **Parked with reasons:** multi-turn chat (quota & hallucination risk), BullMQ indexing (corpus is static; only needed for user-uploaded docs), and AI-graded answers (unreliable + privacy cost).
