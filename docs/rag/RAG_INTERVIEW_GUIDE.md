# PrepStack RAG & Embeddings — Simple Learning & Interview Guide

> **Goal:** Easy, beginner-friendly notes for everything we build in PrepStack's Knowledge Engine—so you understand how it works and can explain it clearly in any interview.

---

## Part 1: The Basics (In Plain English)

### 1. Why normal search isn't enough
- **Keyword search** only looks for exact words. If a student searches *"two transactions overwriting each other"*, keyword search misses our note titled *"Concurrency Control"* because the words don't match.
- **Semantic (meaning) search** looks for **meaning**. It finds *"Concurrency Control"* even when the student uses completely different words—or Hinglish like *"deadlock aur livelock mein kya difference hai?"*.

### 2. What is an Embedding?
- An **embedding** is just a list of numbers (for us, **768 numbers**, like `[0.012, -0.44, ...]`) that represents the **meaning** of a piece of text.
- Think of it like GPS coordinates for meaning: two sentences that mean the same thing get coordinates close to each other, even if they use different words.

### 3. How do we measure how close two meanings are?
- **Cosine similarity** checks how close two number lists point (`1` = exact same meaning, `0` = unrelated).
- **One MongoDB Atlas quirk:** MongoDB Atlas `$vectorSearch` turns that score into `(1 + cosine) / 2` so the score always stays between `0` and `1`.
- Because of that, our offline backup search in JavaScript uses the **exact same `(1 + cosine) / 2` formula** so our tests and live website always behave the same way.

### 4. What is Chunking (and why cut notes into pieces)?
- A full CS note has 1,000–2,000 words and covers 5–10 different topics. If we turn the whole file into 1 embedding, search becomes blurry.
- **Chunking** means cutting each note into small pieces (~150–400 words each, one per `## Topic:`) so search finds the *exact* paragraph the student needs—without cutting inside code blocks.

### 5. What is RAG?
- **Normal AI (without RAG):** You ask a question → the AI guesses from memory → it can make up wrong answers (hallucinations) and gives no links.
- **RAG (Retrieval-Augmented Generation = "Open-Book Exam"):**
  1. **Search:** Turn the student's question into an embedding and grab the top 3–4 matching PrepStack note pieces.
  2. **Answer:** Give those 3–4 pieces to Gemini and say: *"Answer using ONLY these pieces, and quote the exact line you used."*
  3. **Check in code:** Our backend checks that the note link and quote actually exist inside those pieces before showing the answer.
- **Why RAG instead of training/fine-tuning a model?** Training a model is expensive, slow, and hard to update when you edit a note. With RAG, your notes stay in MongoDB—when you edit a note, you only update that one chunk, and every answer links straight back to your notes.

### 6. Why `768` numbers instead of `3072`?
- Google's `gemini-embedding-001` can output `3072` numbers, or shrink down to `768` numbers. Using `768` keeps search accurate while using **4x less space** (~5–10 MB total for ~800 chunks, easily fitting MongoDB Atlas's 512 MB free tier).

---

## Part 2: What We Built (Updated Phase by Phase)

### Phase 0 — Checking & Prep *(Done)*
- **Counted our real notes:** Confirmed **64** active CS note files (`cn`: 10, `dbms`: 10, `hld`: 23, `oops`: 10, `os`: 11), ignoring `_example.md`.
- **Built a 50-question "exam paper" (`server/test/fixtures/knowledge-eval.json`):**
  - **25 `dev` questions** (10 normal, 10 written in different words, 5 in Hinglish) to tune search.
  - **25 `holdout` questions** (15 unseen questions + 10 out-of-scope questions like *"Write my resume"*) kept separate so we test honestly at the end.
- **Added Atlas index script (`npm run knowledge:index`):** Creates the `768`-number vector search index in MongoDB Atlas and waits until it's ready, without ever printing `MONGO_URI`.
- **Shared math helper:** Reused the `wilson` confidence-interval helper in `server/scripts/lib/benchmark-metrics.js` so our accuracy numbers stay honest.

### Phase 1 — Cutting Notes, Embeddings & Search *(Done)*
- **Database models (`knowledgeChunk.model.js`):**
  - `KnowledgeChunk` stores each piece of text, its `768`-number embedding, its `url`, and its `embedKey` (a fingerprint of the text + model).
  - `KnowledgeMeta` is **1 tiny document** that stores `corpusVersion` so caches know when any note changed without rewriting all 623 rows.
- **Chunker (`chunker.js`):** Cut our 64 CS notes, 9 roadmaps, and 50 behavioral Qs into **623 clean chunks** (keeping each topic's Definition, Why, Example, and Failure together, and never cutting inside code blocks).
- **Embedder (`embedder.js`):** Calls `gemini-embedding-001` (`768` numbers), normalizes every vector, and **fails closed** if its budget entry is missing in `AI_BUDGETS` so Search can never silently burn your free quota.
- **Safe seed script (`npm run seed:knowledge`):** Supports `--dry-run` (0 API calls) and `--max N`, skips unchanged chunks using `embedKey`, deletes old removed chunks, and has a `knowledge-manifest.json` drift test.
- **Retriever (`retriever.js`):** Uses MongoDB Atlas `$vectorSearch` in production, automatically falls back to an in-memory `(1 + cosine) / 2` scan if Atlas is warming up or in tests, and falls back to `$text` keyword search if embeddings are unavailable.

### Phase 2 — Semantic Search (`Ctrl+K` & `/notes`) *(Done)*
- **Search API (`GET /api/knowledge/search`):**
  - Checks query validity (`2–200` chars) and limits requests per IP (`30/min`).
  - Caches query embeddings (`15 min`) so repeat searches don't waste Gemini quota.
  - Deduplicates chunks by `sectionId` (so 1 note doesn't fill all 5 slots) and applies `searchMinScore` **only** to vector scores—if embeddings are off/spent, it falls back to `$text` keyword search automatically.
- **Frontend (`Ctrl+K` & `/notes`):**
  - Instant page matching stays immediate (0 API calls while typing short words).
  - Semantic search only runs after a `450 ms` pause (or `Enter`) on 4+ chars, using `AbortController` so old slow responses never overwrite newer ones.
  - Updated `PrivacyPolicy.jsx` to tell users that Search/Ask questions go to Gemini/Groq.
- **Keyword Baseline Benchmark (`npm run benchmark:knowledge -- --baseline-only`):**
  - On our 25 `dev` questions, keyword search got `80.0% hit@1` (`84.0% hit@3`) overall, **but dropped to `50.0% hit@1` (`60.0% hit@3`) on paraphrased questions**—proving why vector search is needed once you seed Atlas!
- **Real Vector Benchmark (`npm run benchmark:knowledge -- --split dev`, 18 Dec 2026):**
  - Overall `hit@1`: **84.0%** (vs 80.0% keyword) | `hit@3`: **100.0%** (vs 84.0% keyword) | `MRR`: **0.920** (vs 0.813 keyword).
  - **Paraphrase (`n=10`):** `hit@3` jumped from **60.0% → 100.0%** (`MRR 0.533 → 0.800`).

### Phase 3 — Ask PrepStack (`POST /api/knowledge/ask` + UI) *(Done — ready for final `holdout` run)*
- **Login, validation & double-click lock:** Only signed-in users can ask (`401` otherwise), questions are checked with Zod (`3–300` chars), and a lock returns `409` if you click Ask twice before the first answer finishes.
- **Saves free quota:**
  - Good answers are **cached** by `(question + subject + interviewMode + corpusVersion)`—repeat questions cost **0 AI calls** and **0 daily user quota**.
  - If no note scores above `askMinScore` (`0.80`), we say *"I couldn't find this in PrepStack's notes."* with **0 AI calls**.
  - A **budget reserve (`ASK_BUDGET_RESERVE_PCT`, default `25%`)** keeps quota safe for Role Analyzer and AI Project Ideas. If quota is low or missing, we show **"Related sections"** snippets instead of failing.
- **No fake citations:** After Gemini/Groq answers, our code checks that every `sectionId` is real **and** the exact `quote` appears inside that note (ignoring markdown formatting). Bad quotes are dropped; if none survive, we show **"Related sections"** and do **not** cache it.
- **Privacy-safe usage counter:** `KnowledgeAskUsage` stores only your user ID and timestamp (never your question text) and shows remaining daily questions via `GET /api/usage`.
- **Clean UI (`AskPrepStack.jsx`):** Placed on `/notes` and `/notes/:subject/:sectionId` with a *"45-second interview answer"* toggle, remaining daily count, sign-in prompt when logged out, and clickable note links.
- **Final Unseen `holdout` Benchmark (`npm run benchmark:knowledge -- --split holdout`, `n=15`, 19 Dec 2026):**
  - Overall `hit@1`: **93.3%** (vs 60.0% keyword) | `hit@3`: **100.0%** (vs 93.3% keyword) | `MRR`: **0.967** (vs 0.756 keyword).
  - **Paraphrase (`n=7`):** `hit@1` jumped from **42.9% → 100.0%** (`MRR 0.643 → 1.000`).
  - Full report: `docs/research/KNOWLEDGE_BENCHMARK.md`.

### Phase 4 — "Stuck?" Help in My Plan *(Done)*
- **Zero clutter on `Today`:** Placed inside the task options dialog (`StudyDialogs.jsx`), never touching `StudyToday.jsx`.
- **Direct link first (`0` API calls):** Catalog `notes`, `roadmap`, and `behavioral` items already know their PrepStack link, so they open instantly.
- **Semantic search only for custom tasks:** Tasks a student typed themselves get a click-to-search **"Find related PrepStack notes"** button calling `GET /api/knowledge/search` with `AbortController`. `dsa` items show nothing in v1 (external links, no forced note matches).

### Final Test Scorecard (All 5 Runs Combined — 19 Dec 2026)
- **All 5 eval sets (`137` real CS questions total):** Vector `hit@3` = **`137 / 137` (`100.0%`)**
  - `holdout` (`n=15`): `hit@1` **60.0% → 93.3%**, paraphrase `hit@1` **42.9% → 100.0%**
  - `v2` hard stress test (`n=35`): **pure Hinglish** `hit@1` **25.0% → 75.0%** (`hit@3` **37.5% → 100.0%**)
  - `v3` unseen final set (`n=32`): `hit@1` **75.0% → 90.6%**, **pure Hinglish** `hit@1` **33.3% → 66.7%**
  - `v4` real-world `r/developersIndia` set (`n=30`): `hit@1` **93.3% → 96.7%** (`MRR 0.961 → 0.978`)
- **Off-topic blocking at `askMinScore = 0.80` (`v2 + v3 + v4`):** **`38 / 43` (`88.4%`) blocked with `0` AI calls**, and **`0 / 97` (`0.0%`) real CS questions wrongly blocked**.
- Full tables: `docs/research/KNOWLEDGE_BENCHMARK.md`.

### Ready-to-Use Resume Bullet
> **Semantic Search & Grounded Q&A (RAG):** Built a custom topic-chunked RAG pipeline over 64 CS notes (`gemini-embedding-001`, MongoDB Atlas `$vectorSearch`, Redis caching, zero-LLM extractive fallback) with code-verified citations and a budget reserve protecting existing AI features; improved unseen holdout retrieval `hit@1` from **60.0% to 93.3%** (`MRR 0.756 → 0.967`; paraphrase `hit@1` **42.9% → 100.0%**) against a `$text` keyword baseline.

---

## Part 3: Interview Questions & Easy Answers

**Q1: What is RAG in simple words, and why did you use it instead of fine-tuning?**
> RAG is like giving the AI an open-book exam. Instead of guessing from memory, our code first searches PrepStack's 64 CS notes, passes only the top 3–4 matching pieces to Gemini, and checks the citations in code. We chose RAG over fine-tuning because notes change often—with RAG we just re-embed the changed chunk in MongoDB, and every answer gives the student a clickable note link.

**Q2: Why did you use `gemini-embedding-001` with 768 dimensions?**
> Our notes are short text chunks (150–400 words). `gemini-embedding-001` is built for text search and has separate modes for saving notes (`RETRIEVAL_DOCUMENT`) and asking questions (`RETRIEVAL_QUERY`). Shrinking the vector to 768 numbers keeps our entire database under ~10 MB on MongoDB Atlas's 512 MB free tier.

**Q3: Why did you create a 50-question test file before building the search?**
> Without real test questions—especially paraphrased and Hinglish ones—you are just guessing whether search works. Splitting 25 tuning questions and 25 hidden holdout questions lets us measure whether vector search actually beats basic keyword search (`$text`).

**Q4: Why didn't you use LangChain or a separate vector database like Pinecone?**
> Our notes are only ~600–800 chunks. MongoDB Atlas `$vectorSearch` works directly inside our existing database with no extra service to host or pay for, and writing our own small `chunker`, `embedder`, and `retriever` files in Node.js gives us full control over free-tier rate limits, caching, and tests.

**Q5: How do you stop the AI from making things up or burning your free API limits?**
> Four safety layers: (1) If no note chunk scores high enough, we say *"I couldn't find this in PrepStack's notes"* with **0 AI calls**. (2) Good answers are cached so repeat questions are free. (3) A budget reserve makes sure `Ask` never steals free quota from Role Analyzer or AI Project Ideas. (4) Our code checks that every cited note link and quote actually came from the retrieved chunks—and if all AI providers are down, we still show the top matching note snippets.

**Q6: How did you choose your similarity threshold for refusing off-topic questions?**
> We first guessed `0.68`, and then stress-tested it on `v2` (**15 near-miss tech traps** vs. **35 hard in-scope questions**). Because Atlas's normalized `(1 + cosine) / 2` scores for `gemini-embedding-001` cluster tightly between `0.72` and `0.91`, `0.68` blocked **0/15** traps! Sweeping thresholds showed **`0.80`** blocked **15/15 (100%)** on `v2` with **0/35** false abstains. We then verified `0.80` without retuning on unseen `v3` (**17/18** blocked, **0/32** false abstains) and real-world `v4` (**6/10** blocked, **0/30** false abstains — where the 4 borderline leaks were CS-adjacent topics handled downstream by `insufficientContext` and quote checking). Combined: **38/43 (88.4%)** off-topic blocked with `0` AI calls and **0/97** false abstains.

**Q7: What happens when you add or edit a note later?**
> Just run `npm run build:knowledge-manifest` and `npm run seed:knowledge`. Every chunk has an `embedKey` fingerprint (title + text + model + dims + task type), so only new or edited chunks are re-embedded. Deleted note chunks are cleaned up automatically, and `KnowledgeMeta.corpusVersion` updates so old cached answers are never served.
