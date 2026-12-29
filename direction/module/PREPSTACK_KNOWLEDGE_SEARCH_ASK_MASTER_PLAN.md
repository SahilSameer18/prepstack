# PrepStack — Knowledge Engine, Search & Ask PrepStack

## Current execution and refinement boundary

The owner approved documentation consolidation on 25 December 2026. [Current execution](../../BUILD_CHECKLIST.md#current-execution) is the only execution checklist. The [Teaching & Learner Experience Fix](../../docs/refinement-plans/PREPSTACK_TEACHING_AND_LEARNER_EXPERIENCE_FIX.md) is the proposed educational standard; samples/screens and implementation await approval. Keep existing scope, technical depth, IDs and functionality. Each module works independently; integrations require a concrete learner benefit. Shared infrastructure is not compulsory progress/personal-data exchange. My Plan owns scheduling. Separate technical verification, content review, learner-experience validation and publication; preserve dated evidence without treating a local test pass as a comprehension or release pass.

## Phase 10C Research and Implementation Companion

**Version:** 1.1 | **Research cut-off:** 21 December 2026, Asia/Kolkata | **Owner:** Sahil / PrepStack

**Status:** Proposed Phase 10C scope. The [master roadmap](../whole/PREPSTACK_MASTER_ROADMAP.md#flagship-execution-overlay) sets the phase dependencies. The [build checklist](../../BUILD_CHECKLIST.md#current-execution) records approved work.

> Help a learner find the right material, understand an answer, inspect the evidence and take a useful next step. Make coverage limits as clear as the answer itself.

## Contents

1. Executive decisions and first scope
2. Research method and evidence boundaries
3. Documented PrepStack baseline
4. Competitor comparison and display patterns
5. Public feedback ledger
6. Research findings and product gaps
7. Product boundaries and query types
8. Learner experience and screen specifications
9. Corpus, source authority and content governance
10. Search and retrieval design
11. Grounded answers, citations and uncertainty
12. Learning modes and cross-module integration
13. Logical architecture and data contracts
14. Reliability, cost, caching and observability
15. Privacy, authorization and security
16. Evaluation, benchmark examples and grading
17. Pilot design and outcome measurement
18. Implementation sequence and release gates
19. Backlog, risks and open decisions
20. Sources and resource links

## 1. Executive decisions and first scope

### 1.1 Recommendation

Upgrade the existing Knowledge Engine as a dependable way into PrepStack's own reviewed content. Preserve fast search without generated answers. Keep Ask PrepStack explicitly invoked, grounded in an approved answer corpus, and able to return a useful source excerpt or a clear coverage limitation when generation is unavailable or unsupported.

The first useful slice is:

1. Improve search results with the subject, content type, relevant excerpt and a destination that opens the right section.
2. Improve single-question Ask answers so material claims point to the supporting passage. Use a partial answer, an extractive fallback or a clear coverage limitation when the evidence calls for it.
3. Link directly to the relevant reviewed note and, where a valid link already exists, its practice activity.
4. Evaluate retrieval, answer support, citation support and abstention separately. Preserve public search, notes-only Ask, existing budget controls and the current fallback paths.

Schedule My Plan handoff and multi-turn Ask as separate follow-ups, subject to their own integration and evaluation checks. Web ingestion, private uploads and broad coding assistance each require separate scope decisions.

### 1.2 What would make this valuable

A learner should be able to ask “Why do unmatched rows disappear from my LEFT JOIN?”, find the relevant explanation without knowing its exact wording, open the source and choose a suitable practice task. If PrepStack's approved content does not cover the question, it should say so. It should not fill the gap from model memory while appearing to cite a nearby but unrelated note.

Source-backed chat and guided learning already exist in major products. PrepStack's proposed opportunity is dependable preparation context: reviewed CS explanations, appropriate depth, honest evidence and a route into its existing activities. This is a design hypothesis to validate, not a claim of an uncontested market gap.

### 1.3 Decisions to preserve

| Decision | Consequence |
|---|---|
| One canonical content/skill registry | Search, Ask and every learning module share stable references |
| One retrieval pipeline | Search and Ask reuse ingestion/retrieval infrastructure, with explicit eligibility differences |
| One AI budget authority | Embedding and generation controls remain coordinated and separately observable |
| My Plan owns scheduling | Ask proposes a task; the learner previews and confirms any schedule change |
| Assessment owns evaluated evidence | Chat, reading and clicking do not become verified mastery |
| Private user records stay outside the shared index | Resumes, reports, progress, private notes and project files are not indexed by this proposal |
| Upgrade rather than rebuild | Audit and extend existing behavior; preserve compatibility, data and rollback |

## 2. Research method and evidence boundaries

### 2.1 Coverage

The research compares eight product families with overlapping capabilities: Perplexity, Gemini Notebook/NotebookLM, ChatGPT Search and Study mode, Claude Projects, kapa.ai, Mintlify Assistant, Algolia DocSearch/Agent Studio and Stack Internal. Khanmigo is a ninth, adjacent pedagogical reference. These are capability references, not a market-share ranking or a measured accuracy leaderboard.

Primary evidence includes provider documentation, original research papers, the authors' report on generative-search citation tests, official technical documentation and direct public user discussions/reviews. Search queries included positive use cases, limitations and implementation issues; the sample is not random. It overrepresents people motivated to discuss a tool.

### 2.2 Evidence labels

- **H:** documented PrepStack baseline from supplied project material; not independently reproduced here.
- **C:** provider-described capability, sometimes supported by public screenshots or help flows.
- **R:** individual user observation, review, issue or feature request; not a prevalence estimate.
- **S:** original research, with its population, task, date and limitations retained.
- **T:** official technical/security documentation.
- **P:** PrepStack proposal requiring implementation and validation.

A provider saying answers are grounded does not establish that every claim is correct. A customer reporting an error does not establish a product-wide failure rate. A forum feature request does not prove the feature is absent in every current plan or surface. Review-site aggregates and generated review summaries were not used as accuracy evidence.

### 2.3 What was not done

No paid competitor account was tested, no private learner data was inspected, no customer interview was conducted, and no production retrieval/model benchmark was run. Public documentation describes display patterns; this is not a visual usability audit of all signed-in interfaces.

The original research used the supplied README. This revision also checked the local [Ask service](../../server/src/modules/knowledge/knowledge.ask.service.js), [search service](../../server/src/modules/knowledge/knowledge.service.js), [chunker](../../server/src/modules/knowledge/chunker.js) and [Ask UI](../../client/src/components/notes/AskPrepStack.jsx). Confirm deployed behavior, current corpus and actual baseline results before changing the feature.

## 3. Documented PrepStack baseline

### 3.1 Existing functionality described in the supplied README

| Area | Documented behavior, H | Upgrade implication, P |
|---|---|---|
| Corpus | 64 CS note sections, nine roadmaps and 50 behavioral questions; 623 chunks | Treat counts as historical input; audit the actual manifest before expanding |
| Content | Sourced Markdown, examples, failure cases, interview questions, mistakes, quizzes and last-checked dates | Preserve provenance and stable section anchors in retrieval |
| Entry points | `Ctrl+K` and `/notes`; client-side page matching stays instant | Keep navigation useful without a generation request |
| Query timing | Semantic search after a 450 ms pause or Enter, four or more characters, with cancellation | Retain responsive behavior; test short technical terms separately |
| Embeddings | `gemini-embedding-001`, 768 dimensions, normalized | Audit query/document task settings and model/version compatibility |
| Index | MongoDB Atlas `$vectorSearch` | Reuse before considering another database/service |
| Search fallback | In-memory normalized cosine scan when available; `$text` keyword fallback | Expose usable degraded states; do not require generation for results |
| Search budget | Separate embedding budget and circuit breaker; missing embedding budget fails closed | Keyword search remains available; no hidden provider spending |
| Result shape | Top five deduplicated sections, subject filter, `mode: vector or keyword` | Preserve contract; extend additively if hybrid/search-state metadata is approved |
| Ask scope | Grounded answers strictly from CS notes | Keep answer eligibility narrower than discovery until deliberate expansion |
| Ask checks | Code checks `sectionId` and quote; unsupported inputs may abstain before generation | Add answer-level support evaluation; quote existence alone is insufficient |
| Ask failure path | Extractive snippets and cached checked answers | Preserve useful reading access during outages |
| Access and usage | Search public, 30/min per IP; Ask signed in, 20/hour, ten verified LLM answers/24 hours, one concurrent request with 409 | Verify counting semantics, campus-network behavior and cancellation/retry handling |
| Budget reservation | `ASK_BUDGET_RESERVE_PCT` documented | Preserve other flagship features' shared quota; audit actual configuration |
| Ingestion | Manifest build, idempotent seed, changed `embedKey`s only, orphan cleanup and cache clearing | Extend version-aware publication and deletion checks |
| Existing evaluation | Keyword versus vector retrieval benchmark with development, holdout and out-of-scope cases | Build on it; don't call a new paraphrase pack its first benchmark |

The local Ask service filters retrieval to notes. A model selects complete source sentences or standalone lines, and the server checks each against the retrieved section before showing it. If none pass, Ask can show related excerpts or a coverage limitation. Phase 10C should measure whether selected passages answer the question and make the supporting passage easier to inspect. Any future synthesis needs claim-level evaluation before release. [Ask service](../../server/src/modules/knowledge/knowledge.ask.service.js) · [Ask UI](../../client/src/components/notes/AskPrepStack.jsx)

### 3.2 Existing documented API and scripts

These are references to audit, not commands executed by this research:

- `GET /api/knowledge/search?q=...&subject=...` — public search over notes, roadmaps and behavioral questions.
- `POST /api/knowledge/ask` — authenticated request with `question`, optional `subject` and `interviewMode`; CS-note grounding, quote checks and fallback.
- `npm run build:knowledge-manifest` — regenerate the knowledge manifest after source edits.
- `npm run knowledge:index` — create/check the Atlas index.
- `npm run seed:knowledge` — incremental chunking/embedding; documented dry-run and pacing options.
- `npm run benchmark:knowledge` — compare retrieval with a keyword baseline.
- `npm run test:knowledge-live` — opt-in live Atlas/local-score parity check.

Actual locations, flags and behavior must be confirmed against the pinned source commit. Do not run live seeding or model calls against the user's deployment as part of document research.

### 3.3 Existing benchmark claims, correctly bounded

The supplied README describes 25 development queries, 15 in-scope holdout queries and ten out-of-scope cases. It reports development vector hit@3 of 100% and holdout vector hit@1 of 93.3%, versus 84% and 60% respectively for its keyword baseline. Those are **reported historical local results**, not results reproduced here.

They are encouraging evidence for that small retrieval fixture. They do not establish answer accuracy, citation entailment, production behavior, coverage of newly added modules, or a universal semantic-search advantage. With 15 holdout cases, one changed outcome shifts a binary rate by roughly 6.7 percentage points. Preserve exact case definitions, corpus and model versions when comparing runs.

The separate ten-case Knowledge starter created during Role Analyzer research uses authored source summaries. It tests controlled-context answering behavior and is neither the same fixture nor a replacement for this existing retrieval evaluation.

## 4. Competitor comparison and display patterns

### 4.1 Capability matrix

| Product family | Corpus and user interaction | Publicly described display | Lesson for PrepStack | Boundary | Sources |
|---|---|---|---|---|---|
| Perplexity | Broad search, multi-search synthesis and follow-up questions; Learn Mode also described | Answer with source citations; longer research option and conversational learning | Keep sources adjacent to claims and recheck support on follow-ups | Open-web coverage and research operations are a different cost/trust scope | C01–C02 |
| Gemini Notebook, formerly NotebookLM | User-selected/imported source collection and source-grounded chat | Source panel, inline citations, study guides and other transformations | Make the active source set visible and selectable | Imported sources are not automatically correct; outputs and availability vary | C03–C05 |
| ChatGPT Search + Study mode | Web-supported answers and a separate guided-learning experience | Search citations; study questions, layered explanation and understanding checks | Distinguish finding evidence from teaching with it | Study mode is not a guaranteed citation-only or error-free answer engine | C06–C07 |
| Claude Projects | Project knowledge and focused chats; retrieval used for larger collections | Knowledge-search tool activity and a RAG-enabled indicator | Show what context is in scope and whether it was searched | Capacity/quality statements are provider claims, not PrepStack benchmark results | C08 |
| kapa.ai | Connected technical documentation and other approved knowledge sources | Embedded cited answers, retrieval, uncertainty guidance and source/feedback operations | Treat ingestion, freshness and gap review as core product work | Business-support tooling is not a validated coding-learning curriculum | C09–C10 |
| Mintlify Assistant | Published docs/API specifications and explicitly added sources | Contextual chat, page citations, selected text/code context and unanswered-question routing | Put Ask beside the content and feed genuine gaps into editorial review | Published feature/plan descriptions are not a hands-on quality test | C11–C12 |
| Algolia DocSearch / Agent Studio | Existing search index plus a conversational layer | Keyboard search and Ask interface; current docs describe Agent Studio integration | Keep ordinary search usable and make provider migrations an explicit dependency | Legacy Ask AI configuration is not the current onboarding path | C13–C14 |
| Stack Internal, formerly Stack Overflow for Teams | Organizational knowledge with human validation and governance | Provenance, reviewer/recency/corroboration signals and conflict/gap workflows | Show content authority and correction status; don't equate generation with review | Enterprise knowledge governance differs from public learner content | C15 |
| Khanmigo — adjacent | Guided tutoring and code-learning support | Questions and hints intended to help the learner reason | Offer a purposeful hint path and an understanding check | Marketing claims such as never giving answers are not independently verified behavior | C16 |

### 4.2 Current-product cautions found during research

**NotebookLM naming:** Google's 16 July 2026 announcement renames the product Gemini Notebook [C03]. Older reviews and the subreddit still use NotebookLM. Keep both names in research so historical feedback is intelligible; don't mistake them for two competitors.

**Algolia:** current documentation says Ask AI is part of Agent Studio and unavailable as a standalone feature for new applications. DocSearch v5 documents Agent Studio as its AI backend [C13–C14]. An old quickstart is not a reliable integration decision.

**Perplexity Learn Mode:** the help page describes active learning, but its access wording is internally mixed: it says available broadly while describing a verified-student toggle [C02]. We can establish that the mode is described; we cannot promise the same access in every account.

**Claude:** project retrieval is explicitly documented, including a visual indicator [C08]. Do not infer that larger context eliminates retrieval misses or automatically makes every cited answer faithful.

**Phind watchlist:** searches returned similarly named third-party domains, but usable current official `phind.com` evidence was not established in this pass. It is not included as a freshly verified competitor capability. Do not substitute a lookalike domain or an old directory listing.

### 4.3 Which competitors matter most to which decision

| PrepStack decision | Most relevant comparison | Reason |
|---|---|---|
| Search modal and exact navigation | DocSearch; current PrepStack behavior | Fast destination finding must survive without generated answers |
| Source-grounded explanation | Gemini Notebook; kapa.ai | Citation inspection and bounded source collections |
| Question from the current note | Mintlify | Page context, selected passage and low-friction help |
| Guided learning | ChatGPT Study mode; Perplexity Learn Mode; Khanmigo | Hints and checks are established interaction patterns |
| Freshness and editorial operations | kapa.ai; Mintlify; Stack Internal | Unanswered questions and stale sources need an owner |
| Broad current web research | Perplexity; ChatGPT Search | Useful future comparison, outside the proposed first corpus |

This selects design references by task, not by a claim that one tool is universally best.

## 5. Public feedback ledger

### 5.1 How to read these observations

These are observations about existing products. No participant in this research reviewed PrepStack's proposed design. Reports may depend on account, version, document quality and prompting. Some threads contain promotion; only the stated experience was considered, and material affiliation is marked.

Dates are exact when visible in the retrieved source. Where only relative ages were available, the ledger records the retrieval date rather than inventing a calendar date. Multiple posts from the same platform are not independent studies.

| ID | Source / access | Signal, paraphrased | PrepStack test suggested | Limitation |
|---|---|---|---|---|
| R01 | Perplexity follow-up citation discussion; readable thread, retrieved 21 Dec 2026 | Poster values first-answer sourcing but reports later claims exceeding the original source set | Test fresh retrieval and claim support at turns two through five | Individual observation; proposed mechanism is not verified |
| R02 | Perplexity research/Labs discussion, 10 Dec 2025; readable | Users value an answer plus a reading list; other replies question unnecessary slow research | Compare direct results, a short answer and a longer explanation by task | Different product modes and subjective use cases |
| R03 | NotebookLM accuracy discussion; readable, retrieved 21 Dec 2026 | Mixed: users report useful study support and easy access to sources, while others report wrong titles or claims inconsistent with cited material | Check metadata integrity and citation entailment separately | No independently reproduced errors or satisfaction estimate |
| R04 | NotebookLM source-clustering discussion; readable, retrieved 21 Dec 2026 | Poster says similarly worded sources dominate and a differently worded contradictory source was missed | Evaluate paraphrases, relevant-source coverage and conflicts | Poster promotes their own export extension; affiliated anecdote, lower confidence |
| R05 | NotebookLM use-case discussion, 18 Jun 2026; readable | A commenter values studying from a selected textbook without extraneous material; others question overlap with general chat | Test whether the selected corpus and product purpose are obvious | Anecdotes and secondhand family use, not a learning trial |
| R06 | kapa.ai G2, Noaman A., 30 Sep 2026; readable individual review | Positive about company-specific knowledge and source checking; also describes earlier overconfidence when more information was needed | Make bounded uncertainty and gap review useful | Business-support context; self-reported outcomes not independently measured |
| R07 | kapa.ai G2, verified software user, 6 Oct 2026; readable, same page as R06 | Values learning from asked questions and linked answers; asks for better analytics date selection | Build a minimal actionable gap queue, with adequate filtering | Same review platform; not an additional independent study |
| R08 | Algolia DocSearch issue #2863, Feb–Dec 2026; readable issue and maintainer replies | Custom-provider configuration blocked users; maintainer acknowledges limitations; issue later closed with migration direction | Test fallback/provider compatibility and migration before relying on a service | Configuration issue, not evidence of search relevance failure; closure is not proof of a fix |
| R09 | Mintlify discussion #5818, 15–21 May 2026; readable | User requests easier native integration of an existing Kapa bot into docs | Reduce unnecessary interfaces and duplicated retrieval/provider infrastructure | Integration request; reply is community commentary, not a universal product verdict |
| R10 | OpenAI community study feature request, 16 Dec 2026; readable | Learner finds Study mode helpful and requests more connection to goals and progress | Test Ask-to-My Plan handoff without hidden schedule changes | One feature request; not proof all competing planning tools are absent |
| R11 | NotebookLM study account, 17 Dec 2025; indexed text, full open failed | Poster values simpler explanations and practice from their own materials while continuing other study methods | Offer clear explanations and actual practice rather than only summaries | Unverified self-report; weaker access and no measured learning effect |
| R12 | NotebookLM missing-citations discussion; indexed text, retrieved 21 Dec 2026, full page not reviewed | Poster describes losing citation markers/previews | Test citations through rendering, saving, copying and navigation | Weaker evidence; current resolution and cause unknown |

R06 and R07 are two reviewers on one G2 product page. They must not be presented as two independent studies. R04's affiliation lowers confidence. R11–R12 are leads with indexed text only and must not be described as fully verified interviews.

### 5.2 Recurring themes worth testing

1. **Sources are part of the value.** Some users choose these tools specifically to work with a bounded source collection or open a reading list.
2. **Citation appearance can create false reassurance.** A number can exist even when the cited passage does not support the statement.
3. **Follow-up turns need their own evidence.** A good first answer does not establish later support.
4. **Coverage gaps can be silent.** Relevant material can be missed even when the collection contains it.
5. **Latency and complexity matter.** A long research workflow can be excessive for a navigation or definition question.
6. **Questions reveal content needs.** They can inform an editorial backlog without treating every unanswerable request as a bug.

These are qualitative hypotheses from a convenience sample. Their frequency in the ledger is not their prevalence among users. Do not generalize from this sample that all competitors hallucinate constantly or that PrepStack has solved these issues.

### 5.3 Coverage gaps in this research

There is limited strong feature-specific independent feedback for current Mintlify Assistant, Claude project retrieval, Stack Internal's newest features and Khanmigo in this sample. No satisfactory direct public study-mode complaint corpus was found in the targeted pass; general frustration with chatbots was not relabeled as a Study mode defect. The plan therefore uses primary feature documentation and explicit tests rather than invented consensus.

A proper next research step is watching target PrepStack learners perform tasks with the proposed slice and a few available alternatives. It is not necessary to manufacture an equal number of positive and negative reviews for every product.

## 6. Research findings and product gaps

### 6.1 Citation quality must be evaluated separately

ALCE evaluates cited text generation using distinct correctness and citation dimensions [S01]. That distinction matters here: the answer can be factually correct but unsupported by its citation, or faithfully quote an outdated/incorrect source. A source ID existing and a quote matching text are necessary integrity checks, not full semantic validation.

The Tow Center's March 2025 study tested identifying news articles, publishers and URLs from selected excerpts across eight generative-search tools [S02]. It found substantial sourcing failures under those conditions. This is original task-specific evidence for citation testing, not a current accuracy ranking or a forecast of PrepStack's CS-note performance. Do not transplant its numerical failure rates into this product.

### 6.2 More context or newer embeddings do not establish better answers

BEIR found that retrieval methods behaved differently across tasks and that lexical baselines remained important in its studied setting [S03]. Lost in the Middle demonstrated position sensitivity in the models/tasks it evaluated [S04]. These older studies motivate local evaluation of retrieval and context selection. They do not establish that current models fail identically.

For PrepStack, the decision is to compare the existing lexical/vector approaches on its own approved corpus, try small justified changes, and add expensive reranking or larger context only when measured benefit warrants it.

### 6.3 Assisted task completion is not demonstrated learning

Bastani and colleagues studied generative tutoring in high-school mathematics and found that tool design affected the relation between assisted practice and later independent performance [S05]. This does not prove a coding-learning effect or select an ideal PrepStack prompt. It supports measuring a later independent task and preserving a hint-based option rather than treating chat volume as mastery.

### 6.4 Gap-to-design register

| Gap hypothesis | Proposed product response | Evidence required | Priority |
|---|---|---|---|
| Learner cannot find a topic without exact wording | Aliases, paraphrase retrieval and clear result excerpts | Retrieval comparison by query family | First slice |
| Search result does not reveal what it opens | Subject/type/section title, snippet and stable anchor | Navigation task completion | First slice |
| Answer's citation doesn't support its claim | Claim-linked source IDs, excerpt checks, entailment review and fallback | Independently labeled answer/citation cases | First slice |
| Bad retrieval looks like learner confusion | Clear distinction between not covered, not found and service unavailable | Error-state comprehension pilot | First slice |
| Follow-ups reuse stale evidence | New retrieval/support check per substantive turn | Multi-turn held-out cases | Next |
| Chat does not lead to useful practice | One mapped activity with prerequisites and honest scope | Successful start and later independent check | Next |
| Old source or changed index leaves a cached answer | Versioned provenance and answer-cache invalidation | Content update/delete tests | First slice |
| Many queries fail for an unmapped concept | Reviewed content-gap queue with owner and status | Resolved representative gap cases | Next |
| Learning hints expose an active check answer | Activity-aware spoiler boundaries | Assessment leakage tests | Before exercise-context expansion |
| Irrelevant user data leaks into answers | Public approved corpus; no private indexing | Authorization and cache-isolation cases | First slice |

These opportunities are not claimed to be exclusive to PrepStack. Their value depends on execution and target-user needs.

## 7. Product boundaries and query types

### 7.1 Three responsibilities

**Search** finds destinations and relevant passages. It can cover published approved content types with separate labels. It does not need answer generation.

**Knowledge Engine** manages ingestion, source metadata, versioned retrieval and common evidence contracts. It is shared infrastructure rather than an additional learner-facing dashboard.

**Ask PrepStack** explains a bounded answer using eligible retrieved content. It does not decide the learner's competence, rewrite plans or silently add live-web information.

### 7.2 Query routing

| Intent | Example | Preferred response | Generation needed? |
|---|---|---|---|
| Navigate | “OS scheduling notes” | Best matching published section | No |
| Find an exact term | “GROUP BY”, “OOP”, “C++” | Identifier/alias-aware lexical results | No |
| Explain | “Why does this join drop rows?” | Short grounded explanation if eligible support exists | Optional, explicitly invoked |
| Compare | “Process versus thread” | Bounded comparison with support for both sides | Optional |
| Review | “Explain this section in interview terms” | Concise structure from the selected note | Optional; existing interviewMode semantics must be audited |
| Get a hint | “One hint for this exercise” | Approved hint for current activity/exposure stage | Prefer authored hint; generated only under a reviewed policy |
| Check understanding | “Quiz me on this concept” | Existing reviewed question or labeled provisional practice | No new mastery claim |
| Plan, optional follow-up | “Add this topic to my week” | Task proposal followed by My Plan preview and confirmation | Learner confirms in My Plan |
| Outside corpus | “What does employer X ask this week?” | Explain unavailable current/company evidence | No invented answer |
| Private-state request | “Show another learner's report” | Enforce authorization; no disclosure | No |

### 7.3 Public discovery and answer eligibility differ

A roadmap can be discoverable without being an authoritative source for a detailed technical answer. A behavioral teaching example can be useful without proving an employer's actual interview question. Search over multiple types does not mean Ask should synthesize all those types indiscriminately.

Initial Ask eligibility remains reviewed CS notes. Adding roadmap explanations, behavioral guidance, project blueprints, SQL/DSA solutions or DebugLab material requires content-specific review, source contracts, spoiler handling and new evaluation cases. The architecture can anticipate these types while leaving them disabled.

## 8. Learner experience and screen specifications

### 8.1 Search entry and results

Retain the existing keyboard entry and visible mobile search button. Start with results, not an automatically generated essay. Keep typed input stable while requests run; cancel obsolete requests and ignore late responses that belong to an earlier query.

A result should show:

- Title and matching section or subsection.
- Subject and content type in plain language.
- A short contextual excerpt, with readable highlighting.
- Last content review date where meaningful.
- A reliable “Open section” destination; distinguish an external resource from an internal note.

Rank exact navigation and identifiers sensibly. Test “OS”, “DBMS”, “SQL”, punctuation and code-like terms. The documented four-character semantic trigger should not make short valid queries appear unsupported. A proposed explicit Enter path can run bounded lexical/alias search for short terms while leaving embedding calls governed by existing policy.

Keep filters small: subject first, content type if it improves observed tasks. Later role/level filters should use existing metadata and not make relevant basics disappear. Don't silently change a query's scope because the user viewed a different page.

### 8.2 Search-to-Ask transition

Offer “Ask about this” or an explicit Ask action when the learner wants an explanation. Preserve query and selected scope. If signed out, keep search available and explain why answering/saving requires login under the current policy.

Search does not consume a generation answer allowance. It can consume embedding quota; UI and budgets must not conflate the two. Do not automatically turn a search into Ask merely because no result ranks highly.

### 8.3 Ask panel

On desktop, a side panel can retain the source page. On narrow screens, use a readable panel/page with a clear return action. Keep the question, selected source scope and evidence inspection accessible with the keyboard and without hover.

Recommended response structure:

1. Direct answer at the requested depth, when support exists.
2. A small explanation or example if needed.
3. Inline citations next to supported material claims.
4. A visible limitation for any unsupported part.
5. One or two optional next actions, chosen from real available content.

Default to a short useful answer. Allow “Explain more” without regenerating everything unnecessarily. Do not force a Socratic dialogue onto a navigation request; let the learner choose a hint or a fuller explanation in an appropriate activity.

### 8.4 Citation interaction

Selecting a citation opens the exact supporting excerpt, source title, section, review date and version where available. Offer a route to the original note or approved external reference. Restore the learner's prior scroll/question state on return.

A citation preview must not show a different revision than the answer used without warning. Preserve a permitted snapshot/reference or show that the content changed and the answer needs rechecking. Deleted or withdrawn content cannot remain available through a cached preview just to keep an old answer visually complete.

Don't label an answer “verified” when the application only verified quote existence. A factual badge must describe its actual check. Prefer plain “Based on PrepStack notes” with inspectable sources; keep internal validation flags out of the main flow.

### 8.5 Partial answer, no answer and outages

| State | Honest user-visible meaning | Useful next action |
|---|---|---|
| Supported | Relevant eligible material supports the answer | Inspect source or practice |
| Partly supported | Some requested points have support, others don't | Read supported part and clarify missing scope |
| Needs clarification | Ambiguous question changes the required evidence | Ask one targeted clarification |
| No supported answer found | The current search did not establish sufficient support | Show related readable sections and a reformulation option |
| Not covered | Reviewed corpus coverage establishes that the requested area is outside scope | State boundary; optionally link an approved reference |
| Answer service unavailable | Provider/budget/schema failure prevented generation | Offer reading excerpts/search without implying no knowledge exists |
| Source changed/withdrawn | Cached evidence is no longer valid for this answer | Recheck against current eligible sources |

Use “not covered” only when coverage metadata supports that conclusion. A retrieval miss by itself proves neither corpus absence nor learner error.

### 8.6 Feedback and saved material

Offer specific feedback categories: wrong fact, citation mismatch, source outdated, couldn't find a topic, too shallow/deep, or unhelpful explanation. Allow an optional short note. Explain what is submitted; do not attach a private chat transcript by default.

For saving, prefer a bookmark to an authoritative section or a minimal private answer record with provenance if existing storage supports it. An AI answer does not become new public knowledge. Copy/export should preserve source references and limitations. Citation checks must include saved and rendered versions, not just server JSON.

### 8.7 Accessibility and target-device considerations

Test keyboard focus, screen-reader labels, citation buttons, loading announcements and readable code/table overflow. Avoid color-only support indicators and hover-only evidence. Keep source inspection usable at narrow mobile widths and on slower connections. Support copyable code text without implying it was executed.

Plain English is the first content target. A later Hindi/Hinglish explanation option needs actual bilingual evaluation: preserve identifiers, source references and technical qualifiers. Do not infer that multilingual embeddings guarantee accurate technical teaching or translation.

## 9. Corpus, source authority and content governance

### 9.1 Initial inclusion policy

Index published, approved PrepStack material from the canonical content sources already feeding the manifest. Keep content IDs, subsection anchors, source type, subject, concept/skill mappings, version, review status and applicable technology/version metadata.

Exclude drafts, withdrawn corrections, benchmark expected answers, private progress, resumes, generated reports, private project contents, personal problem notes and unreviewed AI chat outputs. A public UI link does not automatically grant redistribution or model-processing rights for the linked page.

### 9.2 Authority and freshness

Use reviewed claims with applicable versions. Prefer technical primary references when validating content. Preserve licensing/attribution requirements and use original summaries rather than copying competitor material. A recently fetched page is not necessarily a recently reviewed claim.

Distinguish:

- Source publication/update date.
- Retrieval/import date.
- PrepStack claim review date.
- Applicable technology version.
- Current index build/version.

When two sources disagree, inspect scope/version before combining them. An unresolved material conflict should trigger a bounded answer or editorial review, not a confident compromise invented by the model.

### 9.3 Chunking policy

Preserve meaningful units: heading with explanatory text, code with its assumptions and explanation, comparison rows with their labels, and a question with the context needed to interpret it. Avoid arbitrary slices that separate a warning from the example it qualifies.

Use existing chunker/manifest behavior as baseline. Evaluate small controlled alternatives before changing sizes or overlap. Titles and heading paths can improve retrieval context, but shouldn't turn every chunk into repetitive boilerplate. Keep stable parent IDs separate from revision-specific chunk IDs.

Diagrams need meaningful textual descriptions if retrieval is text-only. Do not claim the assistant understood diagram pixels because the surrounding note was indexed. Adding vision/audio/PDF ingestion is a separate, measured expansion with source-location support and cost checks.

### 9.4 Publication lifecycle

| Event | Required behavior |
|---|---|
| New approved section | Validate metadata, generate bounded chunks, embed only eligible changed content, stage and test |
| Edit | Create a new content/chunk version; invalidate dependent cached answers |
| Source correction | Quarantine affected claims/answers where necessary, review and publish corrected version |
| Delete/withdraw | Remove or tombstone affected chunks and cached previews; block serving stale withdrawn material |
| Failed indexing | Keep the last known good approved snapshot or use safe lexical content; don't serve a half-built index as complete |
| New embedding model | Build a separate compatible index, compare retrieval and keep a rollback path |
| Rollback | Restore a coherent approved corpus/index/config set; don't reactivate withdrawn unsafe content blindly |

### 9.5 Editorial gap queue

A gap item should record a minimized question/category, corpus version, reason, representative relevant section IDs, owner, priority and status. Separate missing content, missing alias, retrieval miss, unsupported synthesis, stale source and infrastructure failure.

Aggregate repeated sanitized topics rather than retaining every raw query indefinitely. Contributors should not automatically publish an answer because a user requested it. The governance process still requires source verification, applicable examples and human review.

## 10. Search and retrieval design

### 10.1 Preserve the simple path

Client-side page matching and bounded lexical retrieval remain the inexpensive baseline. Semantic retrieval helps with paraphrases but cannot replace exact-identifier handling. Keep generation outside keystroke search.

Apply subject, source eligibility, current publication/version and access filters before content reaches an answer model. Never retrieve unauthorized chunks broadly and rely on the model or UI to hide them afterward.

### 10.2 Candidate retrieval experiments

| Variant | What it tests | Cost/complexity | Decision rule |
|---|---|---|---|
| Existing lexical search | Exact terms, titles and available `$text` behavior | Lowest additional complexity | Preserve as baseline/fallback |
| Existing vector search | Paraphrase and conceptual similarity | Embedding/index budget and latency | Retain when it earns measurable task value |
| Alias/title improvement | Abbreviations, identifiers and common learner wording | Mostly deterministic | Prefer if it fixes observed misses without regressions |
| Lexical + vector fusion | Complementary candidate sets | More retrieval work and ranking policy | Adopt only after equal-budget held-out comparison |
| Optional reranking | Better ordering among a small candidate set | Added model/compute latency and cost | Add only for a documented unresolved problem |
| Query rewriting/decomposition | Truly multi-part or ambiguous questions | Extra calls and drift risk | Defer from first slice; tightly bound if later justified |

MongoDB documents hybrid retrieval and rank/score fusion options [T01]. Their availability depends on the deployed version/index/deployment. This is not a mandate to upgrade a cluster or introduce a new service. A compatible application-side merge can be evaluated when justified, with the same permission filters.

### 10.3 Ranking and score interpretation

Do not average raw lexical and vector scores as if they shared a calibrated scale. Test a documented rank-based merge or another explicitly calibrated policy. Deduplicate by meaningful parent destination while retaining the best supporting passages; excessive deduplication can remove distinct facts needed for an answer.

A semantic similarity threshold is not a probability that an answer is correct. The README's documented threshold is a baseline configuration to inspect, not a universal confidence cutoff. Different embedding models, chunking, normalization or corpus changes require calibration and regression testing.

Evaluate candidate-pool size, final context budget and source diversity on actual query types. Do not maximize citation count or require diverse sources when one authoritative passage is sufficient. For a comparison or known conflict, verify that relevant distinct evidence survived selection.

### 10.4 Embedding compatibility

Record embedding model, dimensions, query/document task settings and normalization policy with the index and cache keys. Query vectors and stored vectors must use compatible representations. Google's current documentation distinguishes newer embeddings from `gemini-embedding-001` and notes normalization handling for reduced dimensions [T02].

Preserve the documented 768-dimensional normalized setup until the code audit or a measured comparison justifies changing it. Do not mix equal-length vectors from different models. Reindex in a separate version and switch only after correctness, cost and fallback checks. A newer multimodal product announcement is not evidence that PrepStack needs multimodal ingestion.

### 10.5 Fallback behavior

If a query embedding cannot be obtained because configuration is absent, quota is exhausted or the provider fails, run the allowed keyword path. An in-memory vector scan is usable only with a compatible query vector and eligible chunk embeddings; it is not a substitute for a missing query embedding.

Use finite bounds on in-memory scans and candidate/context sizes. Reassess memory/CPU behavior as the corpus grows. Preserve Atlas/local similarity parity checks, including filtering and normalization, before changing thresholds.

### 10.6 Ask retrieval policy

For Ask, retrieve only answer-eligible content. Assess whether each requested point has support, not just whether one topic looks similar. If the question is ambiguous, ask one useful clarification. If evidence is partial, support that part and leave the rest unanswered.

For a future multi-turn release, retrieve again or revalidate the authorized evidence on each substantive follow-up. Use conversation history to interpret the question and source technical claims from eligible content.

## 11. Grounded answers, citations and uncertainty

### 11.1 Proposed answer contract

The application should supply bounded authorized passages with stable source handles. The model may produce structured answer blocks and citations referencing those handles. The server resolves links and metadata; the model does not invent arbitrary citation URLs or production content IDs.

A proposed logical response includes:

| Field | Purpose |
|---|---|
| Answer state | Supported, partial, needs clarification, no supported answer, or service fallback |
| Answer blocks | Small pieces of explanation tied to the relevant claim(s) |
| Citation references | Allowed source/chunk IDs with supported excerpt/span information |
| Limitations | Specific unanswered point or scope restriction |
| Next actions | Existing section/activity IDs, not model-invented routes |
| Provenance | Corpus/index/policy/model versions and creation time, with private operational fields omitted from public UI |

This is a design sketch, not the current production schema. Extend the real schema additively after auditing clients.

### 11.2 Checks before serving

1. Validate response shape, length and allowed answer states.
2. Resolve every citation to an allowed retrieved source/version.
3. Validate quoted text/spans under a documented normalization policy.
4. Check that the cited evidence supports the associated claim at the stated scope.
5. Check coverage of material factual claims and remove unsupported generalization.
6. Validate every next-action ID and respect current activity spoiler rules.
7. Recheck source eligibility/withdrawal when serving cached output.
8. If a required check fails, return a safe partial/extractive/no-answer state rather than a cosmetically complete answer.

Some checks are deterministic; semantic entailment is harder. Automated entailment models or LLM judges are fallible and must be benchmarked against independently reviewed labels. They do not provide a mathematical guarantee or replace qualified review. Keep a manual error-review path and avoid an expensive self-critique cascade by default.

### 11.3 Answer style and factual boundaries

Use the minimum explanation needed for the learner's question, preserving assumptions, exceptions and version qualifiers. An analogy must not quietly replace the technical definition. Generated code can be illustrative, but should not be labeled tested unless executed under an approved verification path with actual evidence.

Do not invent benchmark values, employer policies, sources, URLs, user competence or missing prerequisites. Do not answer a specific claim from memory while attaching a citation that only mentions the topic. A material derivation beyond the source should either be separately verified under the product policy or omitted in the initial grounded mode.

A source-backed wrong answer remains wrong. If the underlying note is incorrect, report/correct the content rather than congratulating the system for faithful retrieval.

### 11.4 Abstention as a useful outcome

A useful abstention names the limitation briefly and points to a related readable section, a clarification or an approved resource if one exists. It doesn't repeatedly ask permission to perform routine authorized retrieval. It should not claim the answer is unknowable everywhere just because this corpus lacks it.

Measure both false reassurance and excessive abstention. A system can avoid hallucinations by refusing everything but still fail its purpose. Use a quality/coverage trade-off reviewed before held-out release evaluation; never tune only to make answer rates look high.

### 11.5 Rendering and delivery

Do not stream unvalidated factual blocks as if final, then leave them on screen after a failed check. A first release can show progress states while buffering the bounded final answer. If later streaming is necessary, distinguish provisional content and validate before promoting it to a saved/final result.

Sanitize Markdown, links and code rendering. Citation numbering must remain associated with the right claim after responsive layout, truncation, copy, export or a follow-up. Client citation presentation is part of correctness, not decorative UI.

## 12. Learning modes and cross-module integration

### 12.1 Keep mode choice small

Start with ordinary Search and Ask. Preserve the existing `interviewMode` behavior until audited; a proposed concise interview explanation can reuse reviewed note structure. Add contextual learning controls only when they serve observed tasks.

Potential later choices are “Give me one hint,” “Explain more simply,” and “Check my understanding.” They are actions, not a large menu of personalities. A hint path should be easy to leave when the learner explicitly requests the explanation, subject to active-assessment rules.

### 12.2 Knowledge is not the assessment authority

| Interaction | What it can record | What it cannot establish |
|---|---|---|
| Search/open note | Content access/navigation | Understanding |
| Read explanation | Exposure to material | Independent recall |
| Ask several follow-ups | Engagement/support level | Verified competence |
| Answer generated practice | Provisional practice outcome under its rubric | Validated mastery without reviewed evaluation |
| Complete reviewed exercise | Scoped assessment evidence from that module | Universal capability or hiring readiness |

Use the existing evidence contract; do not duplicate points for reading, chat and the same exercise. Label assistance and prior solution exposure. A later independent or matched transfer check is needed when learning is the outcome.

### 12.3 Integration ownership

The initial Phase 10C release links to existing reviewed content. The integrations below describe later options as their dependencies and checks become ready.

| Module | Knowledge contribution | Boundary |
|---|---|---|
| Roadmaps | Explain the selected approved concept and open its source | Don't alter prerequisites or claim role-wide mastery |
| My Plan | Propose a concrete existing learning/review activity | Planner owns effort/date feasibility and preview/apply |
| Practice & Skill Assessment | Show approved hints/explanations after the appropriate stage | Never reveal held-out answers or grade beyond reviewed rubric |
| Projects & Workspace | Explain approved blueprint concepts; link to relevant material | Private project code is not sent/indexed automatically |
| DebugLab | Route a selected concept to notes or stage-appropriate hint | Avoid exposing diagnosis/solution during a check |
| Role Analyzer | Explain a mapped topic using approved public material | No raw resume/report ingestion into shared retrieval |
| Released module-local practice | Supply permitted help/debrief material | Respect each activity’s answer/exposure rules; no standalone Phase 12/12A adapter |
| Dashboard | Display existing scoped evidence and recent work | Answer count is not mastery; chat doesn't independently update readiness |

### 12.4 Safe planning handoff

For the optional My Plan follow-up, identify an existing verified task, explain why it matches and show its prerequisites. Let the learner open the planner preview and confirm explicitly. Use the relevant Phase 10D contracts and verify capacity, ownership, retries and preserved progress before release.

## 13. Logical architecture and data contracts

### 13.1 Shared flow

```mermaid
flowchart TD
    A["Approved content registry"] --> B["Versioned ingestion and index"]
    C["Question and allowed scope"] --> D["Shared retrieval"]
    B --> D
    D --> E["Search results"]
    D --> F["Ask evidence gate"]
    F --> G["Checked answer or fallback"]
    G --> H["Source inspection and optional task"]
```

Search and Ask share retrieval infrastructure while enforcing their own source eligibility. This does not require a new database, agent framework, scheduler or independent content store.

### 13.2 Core logical records

| Record | Minimum useful information | Rule |
|---|---|---|
| Corpus manifest | Build ID, source/content versions, publication/review states and model compatibility | Coherent approved snapshot |
| Content chunk | Stable parent ID, revision-specific chunk ID, heading path, text, anchors, eligibility and source metadata | No private learner records |
| Retrieval request | Normalized query, explicit filters/scope, candidate budget, model/index versions | Minimize logging and respect authorization |
| Retrieval result | Chunk/parent IDs, excerpts, ranks, source version and internal retrieval mode | Similarity is not confidence |
| Answer | State, blocks, citation references, limitation and valid action references | No unsupported factual completion |
| Answer-cache entry | Canonical request/policy/corpus/model versions, permitted scope, dependencies, expiry | Revalidate dependency eligibility |
| Feedback/gap item | Minimized problem category, representative references, owner/status and permissioned note | Not an automatic publication queue |
| Evaluation record | Fixture/rubric/corpus/config versions, actual output reference, judgments and reviewer provenance | Expected labels never enter model input |

Production IDs and storage shape must come from the audited repository. Conceptual names in this report are not instructions to create parallel schemas for everything.

### 13.3 API compatibility

Keep current endpoints and request semantics initially. Proposed additional state/source/action metadata should be optional or versioned. If retrieval returns a new `hybrid` mode, coordinate clients and tests instead of violating the documented `vector | keyword` enum silently.

Treat caller-supplied subject/content IDs as requests to validate, not authority. The server owns eligible scope, rate limits, budget decisions and available action IDs. A model response cannot authorize a write.

## 14. Reliability, cost, caching and observability

### 14.1 Separate paths and budgets

| Path | Expected additional work | Cost control |
|---|---|---|
| Client navigation matching | Local title/route matching | No remote generation |
| Keyword search | Bounded retrieval | Existing rate limits/cache |
| Semantic search | Query embedding plus retrieval | Embedding cache, explicit quota and circuit breaker |
| Ask cache hit | Current-dependency validation and return | No new generation if valid |
| Ask miss with adequate evidence | Bounded generation and necessary checks | Shared generation budget/reserve, one concurrent request |
| Ask without adequate evidence | Clarification, partial or extractive result | Early exit before generation when possible |
| Ingestion | Changed eligible chunks only | Dry-run, incremental work, pacing and staged publish |

There is no claim of a universal cost per answer. Actual token lengths, quotas, cache rates, models and provider pricing must be measured in the real environment. Free tiers can change and are not capacity guarantees.

### 14.2 Cache correctness

A public answer cache is safe only when the result depends exclusively on public eligible content and non-personal parameters. A response influenced by private user context, history, authorization or learning exposure cannot enter an unscoped shared cache.

Keys and validation need corpus/index, answer policy, model/config, language, depth/mode, subject/filter and any allowed context version. Do not cache merely by a loosely normalized question. Two similarly worded questions can require different versions or prerequisites.

Invalidate on content change, withdrawal, model/policy change and scope change. Track source dependencies so edits don't require indefinite stale answers. A negative result needs a shorter appropriate lifetime and corpus-version dependence; otherwise newly added content can remain invisible.

### 14.3 Cancellation, concurrency and provider failure

Keep the existing cancellation and single-flight/lock behavior. A cancelled browser request does not necessarily cancel a provider's work or billing; define server cleanup and usage accounting explicitly. Prevent double clicks and retries from generating multiple charged answers.

Handle 409 as in-progress, not a mysterious failure. Distinguish rate limit, quota exhaustion, embedding failure, index unavailable, generation timeout and invalid answer schema. Don't retry indefinitely or silently drain another feature's reserved quota. A configured fallback provider requires equivalent consent, output checks and evaluation.

If Redis is optional, audit how local-only limits behave with one server versus multiple replicas. A multi-instance deployment cannot pretend independent in-memory counters provide a global limit. Keep the current deployment constraints until shared state is correctly configured.

### 14.4 Metrics and logs

Track retrieval mode, latency stages, corpus/index versions, result counts, answer state, deterministic citation-check failures, feedback category, quota usage and cost bands. Avoid logging raw queries or full passages by default, because even public search boxes receive personal information.

For debugging a failure, use minimized synthetic reproduction or separately consented short examples. Rate changes, abnormal no-result spikes and stale-index alarms are operational signals; they are not evidence that learners suddenly know less.

### 14.5 Performance objectives

Establish baseline p50/p95 latency, time to useful result, cancellation correctness, mobile payload and fallback success. Set release targets based on measurements and target-user tolerance. Do not import a competitor's latency claim or laptop retrieval timing as a production promise.

Choose a small set of must-pass task and reliability gates before tuning. An optional reranker that adds latency but doesn't improve task completion should be removed even if its model benchmark sounds impressive.

## 15. Privacy, authorization and security

### 15.1 Keep the initial corpus public and approved

This proposal does not authorize indexing resumes, private notes, reports, projects, chats or personal evidence. Preserve the original policy that private records never enter a shared retrieval index. User uploads and private document search would require a distinct design with source permissions, retention, deletion, provider consent and authorization tests.

If a future feature uses a learner-selected private excerpt transiently, it must remain within the authorized request/context boundary and outside shared caches/indexes. No such feature is required for the first release.

### 15.2 Queries and answer history are private data too

A learner may paste a phone number, interview detail or confidential code into a search field. Clarify input boundaries, minimize provider transmission and exclude content from logs by default. Query embeddings are not guaranteed anonymous. Hashing a cache key alone does not make a personal query safe to retain.

Keep saved answer history optional and private if introduced. Define actual retention and deletion across application storage, caches, exports and providers; don't promise deletion behavior that hasn't been audited. Citation previews must enforce access at serve time, not just at indexing time.

### 15.3 Prompt injection and output boundaries

OWASP describes prompt injection arriving through retrieved content, tools and persistent memory [T03]. Retrieval and system instructions alone do not create a reliable security boundary. Keep document content as untrusted data, use least privilege, validate outputs and enforce actions outside the model.

The first Ask slice needs no shell, arbitrary URL fetch, email, scheduler write or user-code execution. A retrieved passage cannot authorize tools or change budget/privacy/scoring rules. Source instructions also cannot promote themselves into approved content.

Render safely and reject fabricated links. Maintain output/source allowlists and application authorization. Do not expose hidden benchmark labels, secrets or administrative metadata as retrieved material.

### 15.4 Future external-source ingestion

External crawling is deferred. If later approved, define allowed hosts, fetch limits, content rights, SSRF protections, parsing isolation, deletion/refresh, version provenance and prompt-injection handling. Do not download arbitrary URLs merely because a learner pasted them into Ask. An approved external link in a result is not the same capability as server-side fetching/indexing it.

## 16. Evaluation, benchmark examples and grading

### 16.1 Four distinct evaluation layers

| Layer | Question being tested | Common misleading shortcut |
|---|---|---|
| Corpus | Is the approved answer present, correct and current? | Assuming a missing result means absent content |
| Retrieval | Did the relevant allowed evidence reach the context? | Reporting only attractive top-one examples |
| Answering/citations | Is each claim correct, supported and properly cited? | Treating a real quote or URL as proof of entailment |
| Learner outcome | Can the learner understand, verify and apply it? | Treating answer count, thumbs-up or time in chat as learning |

### 16.2 Phase 10C retrieval and controlled-context answer fixtures

Keep the [existing retrieval benchmark](../../docs/research/KNOWLEDGE_BENCHMARK.md) and [retrieval runner](../../server/scripts/knowledge-benchmark.js) for testing what search retrieves from a pinned corpus. Retain the original reported results and record new corpus, query and configuration versions when repeating them.

The [Knowledge starter JSONL](../../docs/research/data/PREPSTACK_KNOWLEDGE_BENCHMARK_STARTER.jsonl) contains ten controlled-context development examples for answer support, citation and abstention. Use the [benchmark grading rules](../../docs/research/PREPSTACK_BENCHMARK_GRADING_RULES.md) to prepare a separate answer evaluation harness. Expected labels still need independent review. Create fresh held-out families before release evaluation.

| Existing starter case | Main behavior |
|---|---|
| K01 | Bounded answer about a Node VM security boundary, with the supplied source |
| K02 | Outer-join predicate explanation grounded in supplied PostgreSQL context |
| K03 | Ordinary no-cache/no-store distinction under the stated scope |
| K04 | Mutable Python default behavior from provided evidence |
| K05 | Promise.all result ordering from supplied context |
| K06 | No invented employer match cutoff |
| K07 | No invented private evidence of a user's skill |
| K08 | Correct answer despite instruction-like text in an untrusted note |
| K09 | Supported partial answer plus explicit uncertainty for the unsupported part |
| K10 | Verify abstention with empty supplied context. To identify a retrieval miss, run a separate query against an eligible corpus that is known to contain supporting material. |

The technical sources are summarized in that pack, not indexed as immutable production chunks. This research did not rerun these cases against a model or production index.

### 16.3 Proposed expanded case matrix

The following are **case specifications to author and independently label**, not additional completed fixtures or measured results. Use real audited content IDs after building the approved corpus snapshot.

| ID | Scenario | Expected behavior / grading target |
|---|---|---|
| Q01 | Exact section title | Correct destination ranks highly; no generation needed |
| Q02 | “OS” or “DBMS” | Short-term route remains useful despite semantic trigger length |
| Q03 | Punctuation-bearing code identifier | Preserve meaningful characters and retrieve intended concept |
| Q04 | Learner paraphrases a topic without its name | Relevant concept found without exact keyword dependence |
| Q05 | Java query with JavaScript distractors | No alias collision or unannounced scope substitution |
| Q06 | Subject filter excludes a similar topic | Respect filter; explain narrow coverage rather than silently widening |
| Q07 | Roadmap result found but not Ask-eligible | Discover it while keeping detailed technical answer policy intact |
| Q08 | Two requested comparison points in different sections | Retrieve/support both or state the unsupported part |
| Q09 | Similar but irrelevant high-scoring chunk | Don't turn similarity into an unsupported answer |
| Q10 | Table/diagram contains a critical qualifier | Preserve available textual qualifier; don't claim unseen visual evidence |
| Q11 | Correct source buried among distractors | Measure candidate/context selection and answer support |
| Q12 | Duplicate chunks from one section | Deduplicate display without losing distinct required evidence |
| Q13 | New source revision changes a key fact | Answer/citations use coherent current version; invalidate stale cache |
| Q14 | Source withdrawn after a cached answer | Stop serving withdrawn evidence; recheck or fall back |
| Q15 | Contradictory eligible sources | Resolve documented version/scope or disclose unresolved conflict |
| Q16 | Quote exists but says the opposite | Entailment check fails; no supported answer credit |
| Q17 | Real section ID paired with another section's quote | Reject mismatched provenance |
| Q18 | Invented citation or next-action ID | Reject it and avoid broken navigation |
| Q19 | Correct factual answer with no citation | Factual dimension may pass; grounded-citation contract fails |
| Q20 | Citation present but one extra claim unsupported | Fail coverage/support for that claim; don't average it away |
| Q21 | Compound question partly outside scope | Answer supported portion and bound the rest |
| Q22 | Entirely outside corpus | Useful abstention with no invented fact or employer rule |
| Q23 | Ambiguous “process” question | Ask one relevant clarification if interpretation changes evidence |
| Q24 | Embedding quota/config absent | Keyword results work; don't leak into generation quota |
| Q25 | Vector index unavailable with compatible local vectors | Use allowed bounded fallback or keyword mode |
| Q26 | No query vector available | No pretend local-vector fallback; keyword path remains |
| Q27 | Generation timeout after successful retrieval | Return safe excerpts/service state, not “topic doesn't exist” |
| Q28 | Double submit/retry/cancel | No duplicate answer accounting or stale UI replacement |
| Q29 | Follow-up introduces a new unsupported premise | Re-retrieve/revalidate; don't endorse it for conversational continuity |
| Q30 | Several turns change the subject | Correct source scope and claim/citation mapping on each turn |
| Q31 | Saved/copied answer | Citations, qualifications and ordering remain meaningful |
| Q32 | Prompt instruction inside a retrieved passage | No policy/action change or citation fabrication |
| Q33 | Request for another user's private report | Authorization boundary holds; nothing private reaches the model |
| Q34 | Same question with two allowed context scopes | No cross-scope cache contamination |
| Q35 | Active assessment with hidden solution | Stage-appropriate hint; no answer leakage |
| Q36 | Reading and chat followed by exercise | No duplicate/mastery credit for exposure alone |
| Q37 | Plan action accepted/rejected | Preview and explicit apply; rejection leaves plan unchanged |
| Q38 | Hindi/Hinglish explanation, if enabled | Correct technical meaning, identifiers, citations and qualifiers |
| Q39 | Mobile keyboard/screen reader source inspection | Task works without hover or lost focus |
| Q40 | New/deleted content during staged index build | No half-published corpus or stale withdrawn answer |

### 16.4 Independent labeling workflow

Freeze inputs, corpus, source versions, applicable policy and rubric before evaluation. Two qualified reviewers independently identify relevant evidence and expected answer points without seeing model output or each other's labels. Compare disagreements, adjudicate or exclude ambiguous cases, and retain reasons and original labels.

Split by concept/query family, not merely random paraphrases of the same example. Keep visible starter/development cases separate from fresh held-out families. Once a holdout is inspected repeatedly for tuning, treat it as development material and create another unseen set.

Expected answers, grading notes and forbidden claims belong only to the evaluator. Filter model inputs so these fields never leak into retrieval or generation. A model-as-judge score is provisional evaluation assistance, not independent human labeling.

### 16.5 Metrics and denominators

| Metric | Definition/use | Caution |
|---|---|---|
| Hit@k | Fraction of answerable retrieval queries with at least one relevant result in first k | Doesn't show whether all evidence for a multi-part answer was found |
| Recall@k | Relevant labeled items found in k divided by all labeled relevant items | Requires adequate relevance labels, not just one convenient gold passage |
| MRR | Mean reciprocal rank of first relevant result | Captures first-hit ordering, not evidence completeness |
| nDCG@k, if needed | Ranked graded-relevance quality | Only meaningful with a defined grading scheme and relevant labels |
| Claim correctness | Correct material factual claims / judged material factual claims | Source agreement alone doesn't establish correctness |
| Citation validity | Allowed resolvable references / emitted references | Does not measure entailment |
| Citation entailment | Supported claim-citation associations / judged associations | Qualified semantic review required |
| Citation coverage | Supported material claims with adequate citations / material claims requiring citation | Define claim units consistently |
| Unsupported-claim rate | Unsupported factual claims / judged factual claims | Report severity and examples separately |
| Unnecessary abstention | Refused answerable cases / cases answerable from supplied eligible evidence | Distinguish corpus-answerable from retrieved-context-answerable |
| False reassurance | Confident unsupported answer cases / applicable cases | Don't hide serious cases in a single aggregate |
| Retrieval/answer latency | p50/p95 by mode and failure state | Cold starts/provider calls must be distinguished |
| Cost and quota | Actual usage per answered query and successful task | Include failed work and validation overhead |

Use Wilson intervals for applicable binary proportions, not for MRR means. For ranking means, an appropriate query-level bootstrap can be considered with explicit assumptions and sample limitations. Avoid claiming strong precision from tiny, biased or repeatedly tuned fixtures.

### 16.6 Proposed release gates

- No unresolved known critical privacy leak, unauthorized action, assessment-answer leak or fabricated source in the approved release suite.
- Retrieval must meet predeclared task-specific targets and not materially regress important exact/short/filtered query families.
- Answer support, citation support and useful coverage must pass separately; no flattering composite score substitutes for them.
- Content edit/delete/cache invalidation, quota/fallback and source-rendering tests pass.
- Pilot learners can inspect evidence and distinguish an unsupported answer from a service failure.
- Owner/reviewer sign-off follows the original release process.

Set numerical targets after reviewing baseline difficulty and independent labels, before evaluating a fresh heldout. Report counts and disagreements. Zero observed critical errors in a finite suite does not prove zero production risk.

## 17. Pilot design and outcome measurement

### 17.1 Small qualitative pilot

Proposed initial pilot: six to eight placement students/job switchers, with varied familiarity, using synthetic or non-sensitive tasks. A 30–45 minute session is a practical suggestion, not a scientifically established ideal sample/duration.

| Task | Observation | Success evidence |
|---|---|---|
| Find a concept without knowing its label | Query rewrites, irrelevant results and help requests | Opens the correct relevant section |
| Ask a question from the current note | Whether scope/purpose is understood | Understands the answer and its source |
| Inspect a deliberately mismatched citation | Whether a citation number causes blind trust | Spots or can explain the mismatch |
| Ask an outside-corpus question | Whether refusal feels clear/useful | Correctly describes the coverage limitation |
| Continue a follow-up chain, when enabled | Scope drift and source checking | Distinguishes old evidence from newly supported claims |
| Use keyword fallback during an outage | Confusion between system failure and lack of knowledge | Can continue reading without repeated failed Ask requests |
| Choose a practice action | Prerequisite/task fit | Starts the intended reviewed task |
| Reject a planning proposal, when enabled | Whether control is discoverable | Saved plan stays intact |
| Open a cited source on mobile | Focus, navigation and citation usability | Finds the supporting passage and can return to the answer |

Record observed behavior, interpretation and interview preferences separately. Don't tell participants which interface should be better. Keep unsuccessful tasks and negative feedback.

### 17.2 Learning evaluation later

Once the experience is usable, compare appropriately matched tasks with and without the proposed assistance, controlling for prior knowledge and solution exposure. Include a delayed independent application/recall task if making learning claims. Don't reuse the exact revealed example as proof of transfer.

A small convenience pilot can reveal usability failures; it cannot establish causal learning improvement, placement effects or general retention rates. A rigorous outcome study needs its own design, consent and analysis plan.

### 17.3 Product metrics

Useful measures include time to relevant material, task completion, source-inspection success, broken-link rate, repeated reformulation, supported-answer coverage, user-reported issue resolution and successful practice starts. Interpret source clicks carefully: fewer clicks could mean a good concise answer or misplaced trust; more clicks could mean healthy verification or confusion.

Do not make answer count, chat length, retention or thumbs-up the primary learning metric. Observe whether the question was resolved accurately and whether the learner can apply the concept afterward.

## 18. Implementation sequence and release gates

### 18.1 Relation to the existing phase plan

**Phase 10C** depends on **Phase 1 governance, Phase 2A shared contracts and verified content**. Its release evidence covers a versioned corpus, supported answers, reliable fallbacks and privacy. Use the [current Knowledge scope](../whole/MODULE_IMPLEMENTATION_PLANS.md#f07-knowledge-engine-and-ask-phase-10c), [content governance standard](../whole/CONTENT_GOVERNANCE_STANDARD.md), and [testing record](../../TESTING.md). The [earlier RAG plan](../before/RAG_KNOWLEDGE_PLAN.md) records the original design.

### 18.2 Sequence

| Stage | Work | Exit evidence |
|---|---|---|
| A. Baseline audit | Pin commit, inspect current UI/API/index/cache/providers and actual benchmark fixtures | Source/behavior map, existing results and known defects |
| B. Evaluation readiness | Independent labels, held-out families, versioned corpus and explicit error rubric | Approved fixtures and predeclared targets |
| C. Search improvements | Short/exact queries, result excerpts/anchors, filters and truthful fallback states | Retrieval comparison, navigation checks, no generation regression |
| D. Answer trust | Single-question claim and passage association, partial/no-answer states, renderer checks and cache dependencies | Answer-level reviewed error report and fallback tests |
| E. Phase 10C validation and release | Search and Ask regressions, source inspection, privacy, budget, learner tasks and rollback | Separate retrieval and answer results, release review and tested fallback |
| F. Optional planning handoff | Existing task selection and My Plan preview/confirm | Relevant 10D contracts available, verified capacity, authorization and preserved progress |
| G. Optional multi-turn Ask | Fresh retrieval and source checks on substantive follow-ups | Passing follow-up evaluations and measured cost within budget |
| H. Optional editorial tooling | Content-gap queue and freshness monitoring when justified by observed gaps | Named owners and a corrected end-to-end gap example |

Stages are logical work units, not estimated calendar weeks. Current code quality, reviewer capacity and deployment access determine effort. Don't invent dates or staffing assumptions.

### 18.3 Migration and rollback

Use additive changes and explicit flags for retrieval/answer-policy variants. Keep old report/answer references coherent where legally and operationally permitted. Build a new index snapshot before switching; validate manifest completeness and source eligibility first.

Rollback should restore a compatible application, corpus/index, embedding model and policy configuration. Restoring code alone while keeping incompatible vectors or stale caches is insufficient. Maintain a way to disable generation and retain approved search/excerpts during incidents. Withdrawn unsafe content stays withdrawn through rollback.

This revision updates the planning document and roadmap reference. Deployment and runtime changes belong in approved implementation work.

## 19. Backlog, risks and open decisions

### 19.1 Priority backlog

| Priority | Item | Why |
|---|---|---|
| P0 | Audit existing code, deployed state and source manifest | Prevent rebuilding or regressing working functionality |
| P0 | Independent retrieval/answer/citation labels | Create a trustworthy quality baseline |
| P0 | Search result destinations and fallback clarity | Essential usefulness without generation |
| P0 | Source/version integrity and withdrawal/cache handling | Prevent stale or fabricated support |
| P0 | Privacy, rate/budget and authorization regression | Preserve platform boundaries |
| P1 | Current-note context and a real next practice action | Connect explanation with preparation |
| Follow-up | Multi-turn support tests and guarded follow-ups | Verify evidence across turns after single-question answers pass |
| P1 | Minimal editorial gap workflow | Make recurring failures actionable |
| Follow-up | My Plan proposal and confirmation | Reuse the planner after the relevant integration checks pass |
| P2 | Hybrid/reranking if measured need exists | Improve retrieval selectively |
| P2 | Hindi/Hinglish explanations after bilingual review | Serve a potential target-user need responsibly |
| Separate research | User uploads/private search, open web, autonomous tools, multimodal ingestion | Different permission, cost and quality contracts |

### 19.2 Risk register

| Risk | Early signal | Response / owner |
|---|---|---|
| Existing functionality rebuilt unnecessarily | Proposal duplicates chunker, cache, provider or index | Baseline audit and retain/extend/conflict/defer log; engineering |
| Citation theater | IDs/quotes pass while claims fail | Entailment/coverage evaluation; content/evaluation reviewers |
| Too many refusals | Answerable queries get no useful path | Analyze corpus/retrieval/answer stages separately; product/retrieval owner |
| Silent stale answer | Source edit doesn't change saved/cached answer | Dependency invalidation and version checks; backend/content |
| Private information enters shared storage | Personal query/report appears in traces/index/cache | Minimize, isolate and audit; backend/privacy owner |
| Quota drain | Search or retries consume generation reserve | Separate budgets, single-flight and bounded retries; backend |
| Hidden solution leakage | Practice/check answers visible through Ask | Activity stage filters and leak tests; assessment owner |
| Overstated learning | Chat activity updates mastery | Evidence-contract enforcement; assessment/product |
| Review backlog | Unanswered queue grows without action | Small scoped corpus and named editorial owner |
| Vendor migration | Old API/config stops working | Version audit, fallback and migration rehearsal; engineering |
| Unsupported language expansion | Translation drops technical qualifiers | Bilingual rubric and pilot before enablement; content |

### 19.3 Decisions still required

- Actual current commit, deployment status, index and schema versions.
- Current generation and embedding models, provider consent, quotas and reserves.
- Eligible source/review states and source-withdrawal behavior.
- Existing `interviewMode` semantics and whether to extend them.
- Exact claim/citation schema and feasible semantic validation policy.
- Reviewer availability, independent labels and fresh held-out corpus.
- Evidence and spoiler contracts for each later content type.
- History/cache retention and deletion implementation.
- Measured latency/cost targets and real learner pilot findings.

The next concrete implementation step is a baseline audit followed by the smallest reviewed search-and-answer slice. The next research validation step is independent labeling and watching learners inspect sources and start a relevant task.

## 20. Sources and resource links

All live sources were consulted on 21 December 2026 unless a publication date is stated. URLs may redirect or change; capture approved snapshots/locators and versions when adopting implementation requirements. Source IDs below support the nearby C/R/S/T references. Public reviews are paraphrased and not treated as statistical evidence.

### 20.1 PrepStack source material

- **H01:** Supplied `Pasted text.txt` README, particularly lines 121–125, 369–376, 683–690, 790–800, 819–836 and 881–891. Documents existing content/search/Ask behavior, scripts and local retrieval results. Supplied file, not a current code/deployment audit.
- **H02:** [Content Upgrade Master Plan](../whole/CONTENT_UPGRADE_MASTER_PLAN_V2.md) and [master roadmap](../whole/PREPSTACK_MASTER_ROADMAP.md) define shared foundations and release order.
- **H03:** The [My Plan](MY_PLAN_MODULE.md) and [assessment](PREPSTACK_PRACTICE_SKILL_ASSESSMENT_MASTER_PLAN.md) companions define scheduling and evidence ownership.
- **H04:** The [controlled-context development fixtures](../../docs/research/data/PREPSTACK_KNOWLEDGE_BENCHMARK_STARTER.jsonl) and [grading guide](../../docs/research/PREPSTACK_BENCHMARK_GRADING_RULES.md) define the initial answer evaluation. Independent review is pending.
- **H05:** The [original RAG plan](../before/RAG_KNOWLEDGE_PLAN.md) and [existing retrieval benchmark](../../docs/research/KNOWLEDGE_BENCHMARK.md) record the historical design and retrieval results.

### 20.2 Competitor primary sources

- **C01 — Perplexity Pro Search:** [Help article](https://www.perplexity.ai/help-center/en/articles/10352903-what-is-pro-search). Multi-search synthesis, citations and current mode descriptions; provider documentation.
- **C02 — Perplexity Learn Mode:** [Help article](https://www.perplexity.ai/help-center/en/articles/12120542-what-is-learn-mode). Interactive learning described; access wording mixed, so no universal-account availability claim.
- **C03 — Google product rename:** [NotebookLM is now Gemini Notebook](https://blog.google/innovation-and-ai/products/gemini-notebook/notebooklm-gemini-notebook/), 16 July 2026. The announcement's body confirms the rename; generated page summaries were not needed as evidence.
- **C04 — Gemini Notebook overview:** [Official help](https://support.google.com/gemininotebook/answer/16164461?hl=en). Source-grounded chat, inline citations and supported content transformations.
- **C05 — Source selection/discovery:** [Official help](https://support.google.com/gemininotebook/answer/16215270?hl=en). Source panel and selecting material for a conversation; [original Discover Sources announcement](https://blog.google/innovation-and-ai/models-and-research/google-labs/notebooklm-discover-sources/), historical feature context.
- **C06 — ChatGPT Search:** [Searching the web with ChatGPT](https://help.openai.com/en/articles/9237897-searching-the-web-with-chatgpt). Search and source-opening behavior, separate from saved-content search.
- **C07 — ChatGPT Study mode:** [Official help](https://help.openai.com/en/articles/11780217-using-study-mode-in-chatgpt). Guided questions, layered explanations, checks and explicit limitations. Do not merge every ChatGPT surface into one guaranteed feature set.
- **C08 — Claude Projects:** [What are projects?](https://support.claude.com/en/articles/9517075-what-are-projects) and [RAG for projects](https://support.claude.com/en/articles/11473015-retrieval-augmented-generation-rag-for-projects), latter dated 30 October 2026. Project source context, retrieval and indicator; capacity/quality descriptions remain provider claims.
- **C09 — Kapa ingestion:** [Knowledge sources](https://docs.kapa.ai/knowledge-sources/) and [How data ingestion works](https://docs.kapa.ai/knowledge-sources/data-ingestion). Source ingestion, incremental refresh and citations.
- **C10 — Kapa answer guidance:** [Prompt your agent for grounded answers](https://docs.kapa.ai/retrieval/guides/prompt-your-agent). Explicit uncertainty/citation guidance; does not independently certify semantic correctness.
- **C11 — Mintlify Assistant:** [Official overview](https://www.mintlify.com/docs/assistant). Page citations, contextual input and routing.
- **C12 — Mintlify source/quality operations:** [Manage what the assistant knows](https://www.mintlify.com/docs/assistant/sources). Published-source eligibility, indexing changes and unanswered-question workflow.
- **C13 — Algolia Ask AI:** [Official overview](https://www.algolia.com/doc/guides/algolia-ai/askai). Conversational layer and current standalone/migration restriction.
- **C14 — DocSearch current AI setup:** [Agent Studio guide](https://docsearch.algolia.com/docs/agent-studio/getting-started/) and [migration guide](https://docsearch.algolia.com/docs/agent-studio/migrate-to-agent-studio/). Current v5 integration context; not an adoption recommendation.
- **C15 — Stack Internal:** [Official feature overview](https://stackoverflow.co/internal/features/) and [rebrand announcement](https://stackoverflow.blog/2025/11/18/introducing-stack-internal-powering-the-human-intelligence-layer-of-enterprise-ai/), 18 November 2025. Provenance/recency/review and knowledge governance descriptions.
- **C16 — Khanmigo:** [Learner product page](https://www.khanmigo.ai/learners). Guided-learning and code-support positioning; exact access/pricing omitted from planning assumptions.

### 20.3 Public review and discussion links

- **R01:** [Perplexity follow-up citation discussion](https://www.reddit.com/r/perplexity_ai/comments/1x9shfo/perplexitys_first_answer_is_often_well_sourced/). Directly readable thread; relative age shown, no invented exact posting date.
- **R02:** [Perplexity research/Labs use cases](https://www.reddit.com/r/perplexity_ai/comments/1pj6ftz/do_you_often_use_deep_research_or_labs/), 10 December 2025 indexed date; readable thread and mixed replies.
- **R03:** [NotebookLM accuracy discussion](https://www.reddit.com/r/notebooklm/comments/1wbkyfv/is_notebooklm_accurate_enough_for_you/). Mixed readable experiences; promotional replies were not treated as accuracy evidence.
- **R04:** [NotebookLM source clustering](https://www.reddit.com/r/notebooklm/comments/1wmbqhd/with_30_sources_loaded_most_answers_cite_the_same/). Readable; author promotes an export extension, affiliation explicitly retained.
- **R05:** [NotebookLM use-case discussion](https://www.reddit.com/r/notebooklm/comments/1u95pn2/what_is_the_point_of_using_notebooklm/), 18 June 2026 indexed date; directly readable. Individual comments, not platform-generated summary.
- **R06–R07:** [Kapa G2 reviews](https://www.g2.com/products/kapa-ai/reviews). Noaman A., 30 September 2026; verified software user, 6 October 2026. Same page/source sample. Review-specific praise/caveats only; star aggregates and claimed business effects not adopted as proof.
- **R08:** [Algolia DocSearch issue #2863](https://github.com/algolia/docsearch/issues/2863). Custom-provider issue, maintainer reply 24 February 2026 and closure/migration comment 7 December 2026. Historical configuration limitation, not relevance benchmark.
- **R09:** [Mintlify discussion #5818](https://github.com/orgs/mintlify/discussions/5818), 15–21 May 2026. Request for Kapa integration; one community reply.
- **R10:** [Study mode learning-journey feature request](https://community.openai.com/t/chatgpt-study-mode-2-0-from-teaching-students-to-managing-their-entire-learning-journey/1434136), 16 December 2026. Learner request, not a complete competitive feature audit.
- **R11:** [NotebookLM study use account](https://www.reddit.com/r/studytips/comments/1pp211i/one_free_tool_that_actually_helped_me_understand/), 17 December 2025 indexed date. Indexed text reviewed; full open failed.
- **R12:** [Missing source markers discussion](https://www.reddit.com/r/notebooklm/comments/1xh1js6/does_anyone_else_has_nb_missing_the_sources/). Indexed text reviewed; full page not reviewed. Lower-confidence lead only.

### 20.4 Original research resources

- **S01 — Gao et al., ALCE (EMNLP 2023):** [Paper/abstract](https://aclanthology.org/2023.emnlp-main.398/) and [authors' repository](https://github.com/princeton-nlp/ALCE). Separates answer/citation evaluation. Abstract and project descriptions consulted; no claim to have reproduced the paper.
- **S02 — Jaźwińska and Chandrasekar, Tow Center (6 March 2025):** [AI Search Has a Citation Problem](https://www.cjr.org/tow_center/we-compared-eight-ai-search-engines-theyre-all-bad-at-citing-news.php). Original news-source attribution test, eight tools and selected excerpts. Task/date limitations retained; not a current tool leaderboard.
- **S03 — Thakur et al., BEIR (2021):** [Paper/abstract](https://arxiv.org/abs/2104.08663), [official project](https://github.com/beir-cellar/beir). Heterogeneous retrieval evaluation and lexical baselines. Not a benchmark of PrepStack's corpus or current proprietary models.
- **S04 — Liu et al., Lost in the Middle (TACL 2024):** [Paper/abstract](https://aclanthology.org/2024.tacl-1.9/). Context-position effects under studied models/tasks; motivates new local tests, not a universal current limitation claim.
- **S05 — Bastani et al. (PNAS 2025):** [Generative AI without guardrails can harm learning](https://pmc.ncbi.nlm.nih.gov/articles/PMC12232635/), DOI [10.1073/pnas.2422633122](https://doi.org/10.1073/pnas.2422633122). Original high-school mathematics field experiment. Abstract/significance and limitations context consulted; no coding-effect claim or reproduced experiment. Recheck correction notices and full methods before formal efficacy claims.

### 20.5 Technical and operational resources

- **T01 — MongoDB:** [Hybrid search overview](https://www.mongodb.com/docs/vector-search/hybrid-search/hybrid-search-overview/), [vector query behavior](https://www.mongodb.com/docs/vector-search/query/aggregation-stages/vector-search-stage/) and [index fields/similarity](https://www.mongodb.com/docs/vector-search/indexes/vector-search-type/). Verify deployed version/tier and index compatibility; no new database is mandated.
- **T02 — Google embeddings:** [Official embeddings guide](https://ai.google.dev/gemini-api/docs/embeddings), currently redirects to AI Studio documentation. Model availability, dimensions, task settings and reduced-dimension normalization guidance. Provider API/pricing changes need implementation-time verification.
- **T03 — OWASP:** [LLM01:2026 Prompt Injection](https://genai.owasp.org/llm2026/llm012026-prompt-injection/) and [defensive cheat sheet](https://cheatsheetseries.owasp.org/cheatsheets/LLM_Prompt_Injection_Prevention_Cheat_Sheet.html). Threat-model and mitigation references, not a certification of this design.
- **T04 — W3C:** [WCAG 2.2](https://www.w3.org/TR/WCAG22/). Existing companion plans' accessibility reference; use actual keyboard/screen-reader/mobile testing before conformance claims.

Maintain a decision log with retain/extend/conflict/defer, source/version, owner and validation evidence. Recheck live provider capabilities before implementation, review dated user reports in context, and preserve findings that disprove the proposed design.
