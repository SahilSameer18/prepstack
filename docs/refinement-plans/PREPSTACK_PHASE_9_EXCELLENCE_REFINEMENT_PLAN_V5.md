## Current 9.3 implementation checkpoint

The owner authorized implementation and the final two-action sidebar design. The local Thinking and Sheets implementation is delivered; see [the evidence record](../content/checks/phase93-refinement-output.json). Keep original technical/preservation contracts below. All authored content and versions remain; original traces and static/text alternatives remain where a full structural simulator is not implemented. The extra Browse topics layer is replaced by topic links plus independent one-click expansion, keyboard support and mobile Topics control. Navigation preferences last only for the current app visit; they do not store learner data or change progress.

474 client tests, full lint/build/SEO/governance and finite Java/content checks passed. The final URL-state correction then passed scoped lint and two focused browser checks. The owner requested stopping broad verification; no further full-suite rerun is claimed. Two stale Knowledge tests were corrected; the existing planner legacy remainder read-back failure remains outside this UI change, with planner/Today unchanged. Physical-device/learner/field-performance outcomes and deployment are not asserted. 9.4+ remains paused until the owner decides the next work.

## Latest owner confirmation and next scope

All CS Notes are **verified by the owner; no further Notes content/UI review is needed**. The owner confirms the **embedding refresh is done**. This supersedes earlier pending Notes review/ingestion requirements for the delivered scope; retain historical check evidence. Client/server deployment was not newly confirmed. Next is 9.3 planning only: see [the eight-package delivery plan](#910-current-93-delivery-plan--thinking-and-sheets). No production changes or new embedding call.

## Latest 9.2 owner instruction and delivery — 1 January 2027

The owner authorized end-to-end implementation after section8.11 planning. During implementation they explicitly restored the earlier split desktop sidebar: section navigation left, main lesson centre, topic outline right. This latest instruction supersedes one-sidebar/no-third-panel design alternatives in sections8.1,8.7 and8.11; mobile retains drawers and local contents. All functional/technical/preservation requirements remain.

Owner-authorized 9.2 implementation is complete as a local technical candidate: Engineering Library and corrected labelled subject schematics, stable reader, restored left section/right topic sidebars per latest owner instruction, inline diagrams with text equivalents, code copy/highlighting, six finite causal teaching examples with explicit assumptions and alternative paths, and Notes-only explicit quiz checking. Original 66 sections / 467 topics / 127 diagrams / 330 quiz questions / 267 interview questions are preserved. A full topic/field/hash/disposition ledger records 182 Keep and 285 presentation Restructure decisions; this is not independent technical review. Shared navbar/hero/fonts, DSA pages, progress, Today and account contracts remain unchanged.

Verification:35 relevant client tests,14 distinct server checks across runs,five browser journeys plus final atlas recheck,full lint,production build(517 pages/248 indexable/zero SEO warnings),local Knowledge export and parity checks. Existing large-chunk warnings remain. Six additive public explanatory units bring the local corpus1262→1268 with old IDs/content hashes unchanged; predictions/private evidence excluded. At local verification the agent had not performed live ingestion or deployment. The owner now verifies all CS Notes with no further review needed and confirms the embedding refresh is complete. Physical-device and field measurements were not newly performed. The transient missing stylesheet import was fixed and is covered by the subsequent build/browser checks.

## Authorized cinematic landing storyboard — 1 January 2027

Owner requests a full landing-page motion pass using both V12 documents. This supersedes the earlier cautious homepage motion direction, preserves the approved layout/navbar and does not authorize lesson redesign, deployment or new dependencies. Surface: Persuade with Experience as supporting intent. Motion intensity: high at the opening, medium at chapter handoffs, quiet during reading/input. Existing Geist, colour tokens, source content and native scrolling stay intact.

All times below are deliberate marketing timings, not delays on functionality. Headline/copy/navigation/CTA remain full-opacity semantic content from first render. Movement supplies the entrance; essential text is never hidden behind a mask. No autoplay loop or scroll trapping. Existing EASE [0.23,1,0.32,1] controls entry. The user may interrupt immediately.

| Scene | Trigger and timing | Primary / supporting choreography | Rest, interruption and mobile |
|---|---|---|---|
| Hero: establish | First eligible visit, t=0–2.2s | Learn settles from +40px over 1.65s at 0; Think at .16s; Adapt at .32s. Full opacity throughout. Thread artwork opens over 2.08s after .12s. | Scroll/key settles the opening. Pointer interaction holds its hit target stable through click dispatch before settling. Hash/deep/back navigation skips it. Mobile: 620ms, offsets 0/70/140ms, 14px travel, static art. |
| Hero: connect | t=.45–1.95s | Captions slide 22px from the right at .45/.60/.75s over 1.1s; promise settles from +16px at .6s. Amber rule grows over 1.3s from .45s. | All three round linked arrows stay live. Preparation controls have no entry delay or transform. No navbar change. |
| Hero: depart | Native scroll, no timer | Three artwork planes travel at different bounded rates (12/32/64px); foreground scale up to 1.035. Title reaches a stable resting pose before reading continues. | Scroll reverses directly. No parallax on compact/coarse-pointer or reduced-motion devices. |
| Statement: breathe | First viewport entry, 1.1s | Single +32px rise; existing short amber rule resolves. No word-by-word animation. | A quiet centred beat; no opacity gate. |
| Example: invite | First viewport entry, heading 1.1s; panel 1.2s after 140ms | Heading from left and real specimen from right, up to 56px within available viewport gutters. Existing internal focus/selection motion continues with its own property owner. | Keyboard/focus settles the enclosing panel. Pointer-down pauses its current pose; pointer-up/click completes before the panel settles, so the target cannot move away mid-click. Tabs/answers keep immediate state updates. |
| Library: discover | First entry per item, 1.1s; alternating 0/140ms row offsets | Heading from right; six entries from left in paired rows. Existing spine traces on scroll. | No replays when revisiting; no extra empty grid cells. |
| Planning: adapt | First viewport entry, 1.1/1.2s; illustration follows 140ms | Intro left, calendar right; existing scroll-driven week line and recovery arrow explain the change. | Native details stays stationary and functional; no real schedule writes. |
| Roadmaps: choose | First viewport entry, 1.1/1.2s | Heading from right, bounded branch-map and links from left. Existing three branch traces retain staggered scroll progress. | Drawing remains in a separate layout track. No text/node overlap. |
| Career: prepare | First entry, 1.1s; entries 0/140ms | Heading left, four resources right in paired rows. Quiet accent provides continuity. | Resource links remain clickable throughout. |
| Trust / FAQ: resolve | First entry, 900ms; FAQ follows 140ms | Trust rises gently, FAQ panel enters from right 32px. | Individual FAQ controls retain their approved immediate/reversible disclosure. No per-answer cinematic animation. |
| Closing: echo | First entry, 1.2s; CTA follows 140ms | Closing copy rises 32px; CTA rises 16px. Existing thread echo provides a restrained scroll-linked return to the opening. | CTA is never hidden or delayed; no loop, countdown or forced wait. |

**Viewport reveal rule:** start when a target enters the lower 94% of the viewport (8% intersection). First entry only per mount. Scrolling away cancels it to rest; scrolling back does not replay text. Focus/keyboard settles the relevant moving container. Pointer interaction pauses its current pose through click dispatch before settling. Sideways travel is bounded by viewport gutters to prevent clipped headings or horizontal overflow. Scene wrappers own their transform; inner diagrams own their separate local effects. No transform controllers compete on a node.

**Mobile and reduced motion:** compact/coarse-pointer devices use a 16px rise over 620ms with at most 70ms stagger, no horizontal reveal/parallax. Reduced motion renders the settled composition immediately and cancels active effects live. Native zoom, scroll and keyboard access remain. Unsupported WAAPI/IntersectionObserver leaves the complete static page.

**Selected V12 principles:** 21,22,25,28,29,46–54,82,84,87,95,102,124,129–133. Masked reveal 30 is limited to decorative artwork; no masking of actual LCP text. No WebGL, heavy blur, forced horizontal scrolling or new animation dependency. These are deliberate exclusions, not missing implementation.

**Verification:** capture actual opening/midpoint/rest and left/right entries; inspect timed playback; test rapid scroll, scene exit/re-entry, keyboard/focus, navigation/unmount, both themes, compact layouts and live reduced-motion changes. Measure a local frame sample separately from field performance. Final owner playback acceptance remains separate from automated checks.

## Homepage layout and motion repair — 1 January 2027

This correction supersedes the earlier 9.0/9.1 completion wording. The owner rejected the oversized lower sections and incomplete motion pass. Repaired the compact chapter layout, even six-link library grid, roadmap drawing/label separation, bounded example and planning recovery arrow. Restored vertical dividers and round linked arrows on all three hero labels; the example uses one moving selection outline. Hero background, staggered heading and approved navbar remain. Existing motion presets remain; only a homepage HOME_MOTION export is appended. 228 protected files remain byte-identical; the motion export is the sole intentional baseline exception.

Latest checks: five focused Playwright journeys passed, six homepage/model tests passed, and production build passed (517 pages, 248 indexable, zero SEO warnings; existing large-chunk warnings). Earlier broad checks below are historical. Local screenshots/video are recorded in `docs/content/checks/phase9091-refinement-output.json`. Final owner visual/motion acceptance remains pending; no commit, deployment or RAG refresh. Physical-device, cross-browser and field-performance checks remain open.

| Chapter | Trigger / property owner | Reversal and reduced motion |
|---|---|---|
| Hero | First visit decorative clip; native-scroll background transform | Input cancels entrance; scroll reverses; mobile/reduced static |
| Statement | One-time decorative rule | Copy always visible; reduced static |
| Example | Scroll focus on array; spring tracks actual window/tab state | Rapid controls retarget; answers immediate; reduced instant |
| Library | Scroll spine and bounded icon offsets | Native reverse; mobile/reduced static |
| Planning | Scroll week path and recovery arrow | Reverse with scroll; no planner writes; reduced complete |
| Roadmaps | Scroll three decorative branches | Independent drawing track; reverse; mobile hidden/reduced complete |
| Career / FAQ | Quiet accent; user-driven disclosure | Immediate semantics; reversible; reduced instant |
| Closing | Scroll background echo | Native reverse; reduced static; CTA always visible |

# PrepStack — Phase 9.0–9.3 Excellence Refinement Plan V5

## Confirmed owner decisions — 1 January 2027

**Subsequent execution:** owner supplied the light/dark homepage concepts and explicitly authorized combined 9.0/9.1 implementation, including the background picture. The local candidate, source protection, selected principles, actual checks and limits are [recorded here](../content/checks/phase9091-refinement-output.json). This supersedes documentation-only wording for that bounded slice; it is not approval of completed motion, all V5 gates, other module redesigns or deployment.


This amendment records the owner's explicit “yes to 1–4” and overrides conflicting alternatives in the V5 body below. The supplied V5 remains a subordinate refinement specification; `BUILD_CHECKLIST.md` remains the only execution checklist. Importing this plan does not authorize production code changes or another deployment.

1. **Scope: refine 9.0–9.3 only.** Foundation, homepage/navigation, CS Notes, DSA Thinking and DSA Sheets are in this cycle. Phase 9.4 and later work remain paused. Existing public deployment/live acceptance remains valid; the new refinement is not implemented.
2. **Fonts: Geist and Geist Mono only, including headings.** Preserve the shared PrepStack typography. Later V5 suggestions about considering an editorial serif are not selected; do not introduce a third font.
3. **Motion: preserve the approved shared behaviour.** Retain navbar shrink, bounded expansion, swing and shared theme transition. Tune only a reproduced problem, with evidence and a focused review. Module animations reuse the shared motion system; module-specific timing suggestions do not authorize a separate theme controller or override approved navbar timing. State and interaction stay immediate; reduced-motion alternatives remain required.
4. **Reading: one shared comfortable prose-width role for Notes and DSA.** Diagrams, code and tables may use wider technical-visual tracks. Calibrate exact width against shared Geist and real viewports; conflicting numeric ranges in the body are proposals, not separate module defaults. Preserve content, anchors and technical depth.
5. **Review: one surface at a time, composition first, then working motion.** Review responsive light/dark composition before polishing its functioning animation, then verify behaviour. This new explicit owner choice supersedes earlier historical “no further preview rounds” wording for this refinement only. It is not permission to generate unsolicited image sets or to publish.
6. **V12 received and read; UI images pending.** Both owner-supplied V12 documents were read in full on 1 January 2027: Core (133 principles across 11 disciplines, selection rules, baselines and agent contract) and Guides/Appendices (Guides 1–6, all practical definitions and Appendices B–D). For this existing product, use Guide 2 and PrepStack Guide 4 with relevant Appendix C/D playbooks. Select only task-relevant IDs; retain separate suitability, implementation state and issue severity. User decisions and project scope govern application: Geist only, existing identity/approved motion, no unsolicited dependency, no 9.4 redesign. A technology menu or generic workflow does not authorize new features. Reading is not proof of implementation compliance. Exact UI images remain pending; do not infer fidelity from Library IDs or start production implementation without subsequent authorization. Current scope is documentation only.


**Read framework sources:** [V12 Core](<C:/Users/sahilsameer/Downloads/FRONTEND_DESIGN_ENGINEERING_MASTER_LIST_V12 (1).md>) (SHA-256 `78fb07d6d9587dfdddff4deabe1822e3b21f70b8ce06fa55cdf785b9de414c5e`); [V12 Guides and Appendices](<C:/Users/sahilsameer/Downloads/FRONTEND_DESIGN_ENGINEERING_GUIDES_V12 (1).md>) (SHA-256 `1bb923f35e1f225c5fa1c9edd380c10a6ab4e3595b6b91a9a62492aa9410c8dc`). These are owner-local source references, not portable repository copies. Neither source was modified.

The existing A1–A18 gap IDs retain their original meanings. In particular, A1 is help-history persistence (fixed in the deployed release); the “A1 Navigation/start” row below is a V5 labelling error, not a renamed gap. Navigation findings retain the UX IDs or explicit cross-references. Distinguish content-field counts from formatting-span counts when rederiving inventories; do not add unlike counting units.

**Provenance:** workspace copy of the owner-provided Downloads file, SHA-256 `188deb625d14e4386116fa80bbb9dca55a224c917b6e42c116d6ed9b0f467b6d`. Original supplied body retained below for traceability; this amendment controls conflicts. No original Downloads file, code, content, user data, Knowledge export or embeddings changed.

---

**Version:** 5.0 • **Date:** 1 January 2027 • **Owner:** Sahil Sameer / PrepStack  
**Status:** V5 proposed refinement; retains the V2 homepage, seven V3 DSA Thinking and three V4 CS Notes concepts, and incorporates the three V5 DSA Sheets concepts at the owner’s request. All in-scope pages have choreography and micro-interaction requirements. Static desktop concepts guide implementation; corrected responsive/themed designs, actual motion prototypes, learner testing and release still require explicit sign-off. Nothing in this document authorizes deployment, a code rewrite, paid infrastructure, or a curriculum deletion.  
**Checkpoint inspected:** `57266f28d0f4e4826caad0cb71a994682c6850d5`; production app at [prepstack-ss.vercel.app](https://prepstack-ss.vercel.app/).  
**Design authority:** Frontend Design & Engineering Master Framework V12 Core (133 principles, Library version 5) and V12 Guides & Appendices (version 2), particularly Guide 2, Guide 4, Appendix C and Appendix D.  
**Execution authority:** existing `BUILD_CHECKLIST.md`, with approved changes recorded in it; this is a subordinate corrective specification, not a new master plan.

> Impress when a student arrives. Make the next step obvious. Teach the underlying idea so well that the student can apply it to an unfamiliar problem. Preserve the engineering that already works.

## V5 revision summary and document precedence

V5 is the complete successor copy of V4, completing the proposed desktop visual direction for 9.0–9.3 with the DSA Sheets Practice Ledger specification (§§12.1–12.6) and cross-surface motion proof (§15.6). All previous content, teaching, engineering and release requirements are retained. Each in-scope page receives intentional, tested choreography and micro-interactions appropriate to its purpose; marketing cinema never overrides instructional clarity, accessibility or fast repeated actions. No expansion into 9.4+. V4 remains separately saved. For chronology, the previous revision notes follow:

V4 is a complete successor copy of V3, with additive CS Notes-specific specifications in §§8.5–8.10. It adopts the Engineering Library direction (catalogue, reader, and interview/knowledge check), corrects the static illustrations and specifies meaningful choreography, teaching clarity, content parity, route and accessibility obligations, plus verification. These clauses clarify older CS Notes visual alternatives only and do not waive or replace any prior technical requirements. All V3 DSA Thinking, V2 homepage, shared design foundation, DSA Sheets and release scope remain binding. V3 remains separately saved. For chronology, the V3 and V2 revision notes follow:

V3 is a complete successor copy of V2, not a shortened DSA-only addendum. It preserves the V2 scope, all engineering and teaching contracts, homepage refinement, CS Notes, DSA Sheets and future-phase boundaries. New §§9.4–9.9 establish a detailed seven-view DSA Thinking specification, reference images, corrected wording/technical states, choreography, content depth, mobile/theme behavior and acceptance checks. They override older DSA visual alternatives only, never the technical or preservation requirements. The previous V2 remains separately saved. For chronology, the original V2 revision note follows:

V2 is a complete successor copy of V1, not a replacement of the underlying curriculum or the 16-phase execution plan. Preserve all existing functional, technical, content, engineering, security, testing and release requirements. Changes are additive except for clarified visual decisions and outdated wording. Scope remains strictly 9.0–9.3. V12 Core and Guides remain the governing design framework. The detailed V2 homepage specification (§§7.11–7.15) resolves earlier alternative hero proposals and establishes section-level visual and motion contracts; it overrides those *visual alternatives only*. It does not waive earlier acceptance criteria. The learning additions clarify how to validate legibility, interventions and comprehension, not remove advanced content. Prior plan V1 remains separately available for comparison.

## Contents

1. Decision and scope
2. Evidence, state and severity audit
3. Research and transferable design/teaching principles
4. Preservation and architecture contracts
5. V12 design system and brand direction (9.0)
6. Motion engineering and interaction matrix (9.0)
7. Homepage, navbar, search and footer (9.1)
8. Shared reading contract and CS Notes (9.2; V4 Engineering Library specifications and choreography in §§8.5–8.10)
9. DSA Thinking information architecture and page specifications (9.3; V3 seven-view specification and choreography in §§9.4–9.9)
10. DSA teaching and simulation contracts (9.3)
11. DSA assessment, feedback, progress and integration (9.3)
12. DSA Sheets (9.3; V5 Practice Ledger specifications, notes and motion in §§12.1–12.6)
13. DSA gap reconciliation and scope boundaries
14. Responsive, accessibility, performance and resilience
15. Execution, verification and release gates
16. Visual approval brief and source register

---

## 1. Decision and scope

### 1.1 Why refine now?

Phase 9.0–9.3 has delivered real frontend and teaching improvements. The current problem is not insufficient feature quantity. Some of the pages still demand too much interpretation from a first-time learner: vocabulary, navigation, multiple panels, abrupt shifts between examples and assessment, and insufficient linkage between content and a student's goals. A technically correct implementation is not automatically a great learning experience. Complete a bounded refinement cycle before 9.4. Do not restart completed phases, renumber the original 16-phase roadmap, or claim that all DSA reference-plan stages were completed by the current release.

| Surface | Prior audit qualitative rating | Goal after refinement (not a guaranteed result) |
|---|---:|---:|
| Shared foundation | 8.1 | 9.5+ |
| Homepage and navigation | 8.0 | 9.5+ |
| CS Notes UI | 8.2 | 9.5+ |
| DSA Thinking UI | 7.9 | 9.5+ |
| DSA Sheets UI | 7.8 | 9+ |
| Content comprehension across these modules | 8.0 overall | Demonstrated learner improvement, not just reviewer opinion |

The owner's desired outcome is exceptional, cinematic, animated, premium UI with approachable content and MAANG-caliber preparation depth for beginners through approximately 0–4 YOE. No hiring guarantee, false mastery score, or unsupported award claim. High-end aesthetics alone do not establish effectiveness.

### 1.2 Scope and order

- **Refine 9.0:** shared tokens, global shell, design and motion language, reusable components, states, accessibility, responsiveness and measured performance. Every existing module receives compatible shared improvements; no unapproved restyling of module-local layouts.
- **Refine 9.1:** entire homepage, navbar/search/footer, access labels and discoverability; approved C/A direction remains the baseline.
- **Refine 9.2:** all five CS Notes subject groups and six content groupings; directory, lesson reader, diagrams, code, checks, quizzes, mobile navigation, Ask PrepStack placement and content authoring audit.
- **Refine 9.3:** DSA Thinking home/start/topic and clue browser/guide/practice/history, DSA Sheets directory/detail, learning transitions, meaningful visual actions and the remaining relevant education/UX gaps.
- **Closure checkpoint:** owner-approved static and interaction designs, content parity and reviewed technical depth, functional verification, learner observations, device/browser evidence, measured performance, explicit approval and rollback. Fix critical or major findings before handoff; do not use this as an indefinite expansion loop.
- **Then** original 9.4 SQL → LLD → Backend, 9.5 all roadmaps, 9.6 career/dashboard/My Plan/account, 9.7 cross-site closure. Phase 10 adaptive evidence; 11 DebugLab; other approved master plan dependencies retain their original scope. Phase 12/13 removed scopes stay removed.

**Not in scope without separate owner approval:** replatform, new judge or cloud runner, new paid provider, replacing RAG, redesign of SQL/LLD/backend/roadmaps/career/auth/dashboard page-specific UI in advance of their subphases, compulsory cross-module data exchange, major new database schema, removal of public content, a second pattern catalogue, new standalone simulation pages, new languages, bogus recommendation certainty, direct production publication. Fix a proven shared regression immediately in approved scope; document out-of-scope defects rather than quietly absorbing the entire backlog.

### 1.3 Product priorities

| Layer | Intent | Target experience |
|---|---|---|
| Brand | Persuade/Experience | Intellectual editorial luxury; unmistakable, cinematic in the right moments, clear promise and first action |
| Product | Operate | Quiet precision, effortless discovery, fluid state feedback, short time to useful work |
| Learning | Read + Operate | Stable prose, plain language, meaningful diagrams, one thinking task at a time, optional accessible depth |
| Assessment | Operate | Uncued problem, honest evidence, low distraction, no forced timer or reveal before appropriate submission |

A student should always know: **where am I, why am I here, what should I do next, and how do I get help?** Do not make all pages visually identical. Use shared design grammar, module-specific teaching compositions.

## 2. Evidence, state and severity audit

### 2.1 Source-backed baseline

Rechecked commit and project status before producing this plan. The owner confirmed live client/server deployment on Jan 1; prior public browser audit sampled actual homepage, DSA learning/practice, backend, Notes, SQL/LLD, roadmap and My Plan flows. This is not exhaustive authenticated testing or a fresh full test run. Technical test counts below are repository records, not independently rerun results.

| Area | Latest recorded state to preserve |
|---|---|
| 9.0 | Warm charcoal/ivory/amber, Geist/Geist Mono, synchronized theme, nav offsets, skip link, search/destination registry. 176 relevant tests, lint/build/SEO, sampled 320–1440px |
| 9.1 | Owner approved connected floating bar A + descending Learn/Think/Adapt inside C structure. 189 scoped tests, 465 protected files unchanged, 442 prerendered pages at checkpoint |
| 9.2–9.3 | 66 Notes sections, 467 topics, 127 mapped diagrams, 130 structured presentation fields (102 code spans, 2 tables, 43 answer reveals); shared readers, old anchors. 244 relevant client tests, 10 browser journeys, 158 protected files then unchanged |
| DSA current | 15 topic areas, 35 guides, 125 variations, 105 original manual/self-review tasks, 17 original sets, five sheets; 73 activities / 132 structured questions: 45 guided, 13 independent, 13 transfer, 2 diagnostics; 219 hints, 88 wrong-answer feedback entries, 18 new unfamiliar follow-ups; 26 own-approach activities across 14 families |
| DSA release | Hint/refresh fix, owner-scoped tab help, answer-preserving help-only API, checked 3/5/8 mixed sessions, skip/resume/recap, version-aware evidence and recommendations. 53 focused client tests, 17 distinct server checks, 103 finite checks, 5 browser journeys; build 517 pages, 248 indexable, no SEO warnings; large-chunk warning remains |
| Notes | Existing historical baseline 330 quiz questions and 666 Notes Knowledge IDs per CS Notes plan; re-derive current counts before edits. Five subjects: DBMS 10 sections/76 topics; OS 11/84; CN 10/70; Java OOP 12/76; HLD foundations 11/77 + HLD cases 12/84 |
| Other modules | 34 Backend lesson families/eight pillars/eight connected cases; SQL 14 lessons and 25 original exercises; LLD guides/cases/assignments; sixteen roadmaps; existing career/auth/planner. Preserve all existing features, access policies and tests |

### 2.2 Actual audit findings

Severity independently assigned: P0 blocker (inaccessible critical task, data/security risk, corrupt results), P1 major, P2 moderate, P3 polish. Suitability (high priority/recommended/selective/avoid) is not severity; implementation state (Existing/Planned/Implemented/Verified) is separate.

| ID | Finding and evidence | Severity | Refinement acceptance |
|---|---|---|---|
| UX-01 | DSA default screen and lesson require navigating multiple competing areas; optional scratchpad takes room in practice | P1 | One task and primary action in focal area; optional panels reachable without hiding question |
| UX-02 | In sampled fixed-window guide, numerical sum example shifts to frequency-map deletion check; technical terminology precedes intuition | P1 | Same input/goal through first prediction, explicitly introduce changed representation; derive optimization |
| UX-03 | Global Practice menu exposes only upcoming DebugLab despite working practice modules in registry | P1 | Link existing DSA practice, SQL practice, LLD practice, backend cases with short descriptions; keep DebugLab upcoming |
| UX-04 | My Plan defaults to actual sheet problems; new learners need DSA Thinking preparation | P1 | Within scope add clear contextual Thinking start links and existing opt-in offers. Full integrated planner/dashboard scheduling remains 9.6/10 |
| UX-05 | Homepage oversize headline dominates product promise and primary action on some sizes | P2 | Preserve descending words, tune optical sizing and important CTA visible immediately; no split hero |
| UX-06 | Homepage 1,276 DSA vs catalogue 1,307 observed; access label Resume Guide implies reading but route redirects signed-out users | P2 | Derive counts from same authoritative catalogue, define unique vs sheet entries if needed; label real access |
| UX-07 | Main sometimes temporarily blank/fading between route loads in sampled browser | P1 if task delayed, else P2 | Distinguish lazy route loading/API delay from decorative entrances; stable skeleton, immediate essential text |
| UX-08 | Mixed checked practice discoverability limited; users must find mode | P1 | Prominent visible mixed practice entry, mode explanation, no answer cue |
| UX-09 | Many display/learning panels share same rectangular composition; some low-density screens and dense readers both need attention | P2 | Module-specific composition, calm reading, verify actual desktop/mobile screenshots |
| UX-10 | Long-term memory, exact resume, skill-report coverage, device/learner evidence partial | P1/P2 | Resolve within-scope task blockers; retain wider adaptive tasks with explicit dependencies and status |
| ENG-01 | Large bundle warning; no measured p75 or device animation proof | P2 | Per-route production transfer and timing baseline; improve or explicitly approve exception |
| ENG-02 | Historical plan snapshots can be mistaken for current state | P2 | One current execution checklist + evidence-linked delta, no deceptive completed flags |
| ENG-03 | Shared styles/motion utilities already exist; adding independent controllers can conflict | P1 prevention | One owner per changing property, source state wins; regression and rapid reroute/toggle tests |

No confirmed P0 from representative public checks; not a security certification. Reproduce findings at actual HEAD, classify and record changed/new evidence. Do not turn isolated observations into universal claims.

## 3. Research and design rationale

Targeted research during this refinement planning and its preceding audit, plus V12 and the inspected source. References are methodological inspiration, not licenses to reproduce existing interfaces. Research does not prove the proposed design will improve PrepStack outcomes; pilots must establish that.

| Reference | Transferable technique | PrepStack decision / what not to copy |
|---|---|---|
| [IES What Works Clearinghouse practice guide](https://ies.ed.gov/ncee/wwc/PracticeGuide/1), 2007 | Worked examples alternated with attempts, concrete-to-abstract representations, visual/verbal pairing, spacing, retrieval, deep explanatory questions | Introduce real examples, predictive checks, faded help and unfamiliar transfer. Do not make every topic a long forced sequence. Evidence from general instruction, not direct proof for DSA interviews |
| [NN/g progressive disclosure](https://www.nngroup.com/articles/progressive-disclosure/) | Prioritize frequent actions; defer specialist controls; avoid excessive nesting | One action per learning moment, one-level optional advanced panels, scratchpad on demand, clear persistent path |
| [NN/g usability heuristics](https://www.nngroup.com/articles/ten-usability-heuristics/) and [UX writing guide](https://www.nngroup.com/articles/ux-writing-study-guide/) | Visible status, recognition over recall, familiar words, error recovery | Plain action labels, local examples, contextual help, truthful states |
| [NeetCode roadmap and pattern study philosophy](https://blog.neetcode.io/p/prepare-coding-interviews) | Ordered pattern-grouped preparation and review | Topic-first learning + clue-based comparison + uncued transfer. No cloning UI/problem bank or claiming exclusive market gap |
| [VisuAlgo](https://visualgo.net/en) | Algorithms with user inputs, visual states, graph examples | Bounded editable data, deterministic visual traces and step control; no giant toolbox or protected assets |
| [Brilliant](https://brilliant.org/faq/) | Small interactive concept tasks, immediate feedback, starting at appropriate level | Teach by doing, not slides. Product descriptions are marketing, not efficacy or competitive proof |
| [Bartosz Ciechanowski, Mechanical Watch](https://ciechanow.ski/mechanical-watch/) | Carefully sequenced explanatory visual focus, meaningful manipulation adjacent to text | Integrate diagrams into prose with controls and color meaning; do not replicate distinctive illustrations |
| [Taste Skill](https://www.tasteskill.dev/) | Reference and asset-driven design, actual viewport checking, anti-generic composition | Visual review at desktop/tablet/phone, original assets, purposeful section rhythm. V12 remains canonical |
| [Emil Kowalski, You Don't Need Animations](https://emilkowal.ski/ui/you-dont-need-animations) | Purpose/frequency of animation, speed on repeated tasks | Cinematic rare narrative moments; quick or immediate repeated input; no queued motion |
| [Motion layout animation](https://motion.dev/docs/react-layout-animations), [reduced motion](https://motion.dev/docs/react-use-reduced-motion) | Layout continuity, shared element and OS setting | Use current installed version after verifying compatibility; no unneeded install |
| [W3C WCAG 2.2](https://www.w3.org/TR/WCAG22/) | Testable accessibility requirements | AA target, keyboard, contrast, reflow, labels and reduced-motion alternatives |
| [web.dev Core Web Vitals](https://web.dev/articles/vitals) | User-visible loading, responsiveness, layout stability | Measure lab and distinguish field p75; route-specific budget |

Do not represent this as exhaustive competitor visual testing or new award-site benchmarking. Before final creative sign-off, capture and decompose an approved shortlist of relevant live reference screenshots: one brand-led editorial website (composition, cropping, material), one design-engineered product interface (state and motion), one educational explanation (diagram beside text), one DSA learning flow (sequence/transfer). Record URL/date/viewport, exactly one technique per reference, no copied asset/interface. Research technical claims only from authoritative source registers and docs; do not import protected paid questions or recreate copyrighted lesson content.

## 4. Preservation and engineering contracts

### 4.1 Immutable unless separately authorized

1. Preserve all canonical route paths, IDs, public URLs, aliases, old hashes, browser back/forward, SEO/canonical/prerender rules, sitemap indexability and accurate titles. Redirect/map only if approved and tested.
2. Preserve existing user data, auth/security/role gates, email/social auth, session/account lifecycle, deletion, progress, efforts, plan/Today/scheduler, notes quiz semantics, question/answer identities, downloads and read access.
3. Preserve all 35 DSA guides, 125 variations, 105 manual tasks, 17 legacy sets, 73 activities/132 questions and 5 sheets, correct structured answer mappings/versions, current hint history and evidence semantics. Preserve original technical correctness, examples, code language (Java for DSA), complexity, edge cases, limitations, alternative approaches, prerequisite links, interview and source coverage.
4. Preserve Notes full curriculum, 467 topics, 66 sections, 127 diagram associations, quiz identifiers/semantics, registers, source citations, existing checked code, expected outputs, read estimates and integrations. Human review required for changed technical claims. Do not silently delete advanced content, merge away IDs, count reading as mastery, or rewrite technical caveats into false absolutes.
5. Preserve existing public Knowledge retrieval, citations, stable chunk IDs where possible, permissions and offline fallbacks. CSS-only work does not justify re-embedding; changed public text requires the existing governed export/diff/review/test process. Never index private attempt/scratchpad, hints/solutions excluded by current policy, personal data or unpublished content. No unapproved atlas/embedding writes.
6. Maintain free-tier viability, no new paid API, no cloud execution service or assumption of premium assets. Keep existing dependency lock; inspect before extending. Browser simulations are bounded deterministic algorithms, not a remote judge.
7. Preserve all unaffected module behavior, including SQL safety and runner, LLD cases/downloads, backend traces/sources, roadmaps graph/read views, career modules, login/dashboard and account. Cross-site smoke on shared changes.
8. Preserve approved logo, Geist, colors, floating navbar and hero geometry concept; refinements need owner visual approval. Do not reintroduce removed Explore the code homepage section or speculative phases.

### 4.2 Before any code change

- Pin actual HEAD, check dirty files, branches, app/production versions, status and current checklist. Record route map, catalogue inventories, content/register/version hashes, screenshot/video baselines, protected files and existing APIs, state transitions, tests and production budgets.
- For content edits create per-unit record: original ID/version, disposition (Keep, Simplify, Restructure, Deepen, Correct), before/after claims, retained detail, source reference, test, owner review, compatibility/migration and Knowledge effect. Unchanged material should remain byte-identical where feasible. Additive fields with validated legacy fallbacks, never blindly replace schemas. Version actual changed released practice definition; do not mark new question version as historic evidence.
- Source path map (inspect actual HEAD before edits): `client/src/index.css`, `client/src/utils/motion.js`, `client/src/utils/theme.js`, shared Navbar/ThemeToggle/state components, `client/src/app.routes.jsx`, `client/src/data/destinations.js`, `client/src/pages/Home.jsx`, `client/src/components/homePage/*`, `client/src/components/learning/ReadingText.jsx` and `learning.css`, Notes detail and quiz/diagram components, `client/src/pages/dsaThinking/{ThinkingIndex,ThinkingGuide,ReasoningPractice,ThinkingScene}.jsx`, `thinking.css`, `mixedSessions.js`, `activities`, services, server DSA/notes modules and existing check scripts. Resolve actual paths rather than creating a second implementation.
- All changes in scoped preview or branch. No destructive DB migration, secret exposure, auth bypass, live seed, or publish without approval. Maintain existing screenshot evidence and documentation history. Use existing TESTING and PROJECT_STATUS records for actual outcomes.

## 5. 9.0 — Foundation: intellectual editorial luxury

### 5.1 Preserve first, refine second

Brand is not black-gold glamour or expensive-looking decoration. It should communicate intellectual confidence, precision, understanding and curiosity. Keep amber as emphasis with warm off-white and charcoal; premium is careful typography, purposeful detail, contrast and material. No generic AI-style panels, repeated grids, glowing gradients, glass blur everywhere, icon soup, badge overload, fake metrics, huge decorative numbers, generic robot imagery or cloned competitor visuals.

| Token family | Proposed system / verification |
|---|---|
| Colors | Use existing semantic `canvas/card/elevated/inset/line/fg/fg-2/fg-3/muted/brand/on-brand/ok/bad/warn/info`; measure real values from CSS, not hex in concept images. Maintain color meaning in both modes; pair with symbols/text |
| Light | Warm ivory canvas, subtle slightly raised paper, light inset; ink and legible muted text; amber for action/selected/teaching highlight |
| Dark | Soft warm charcoal, distinguish card/inset/elevated without near-black fog; warm-white body; amber readable; no low contrast decorative gray |
| Type | Existing Geist Variable + Geist Mono Variable; avoid third display font, DSA serif reversal or gratuitous font swaps. Distinguish brand display, editorial headings, reading, UI and mono via actual optical fitting |
| Space | Start from existing tokens, consistent rhythm (4/8/12/16/24/32/48/64px families), optical exceptions documented. 12-column responsive grid for brand and flexible reading tracks. Avoid nested container padding waste |
| Shape | Modest functional radii; pill only for true compact state/filter; diagram shapes represent actual semantics; consistent border weights |
| Depth | Quiet 1px rules, elevation for menus/focus only, original story assets for brand. Distinguish selected/hover/active/disabled from decorative material |
| Icons | Existing Phosphor, consistent size/stroke and accessible labels for icon-only controls; no meaning by icon alone |
| Copy | Plain English, active verbs, no ornamental overline repetition, redundant slogans, empty claims, fake badges or promises |

Starting design targets, subject to actual rendered review: body 16–18px / 1.6–1.8 line height in long-form (55–70ch), UI 14–16px, metadata 12–14px only secondary, code 14–16px with horizontal scroll inside code, heading scales via existing tokens and clamp (no arbitrary per-page h1); mobile body remains legible and 16px form inputs where appropriate. H1 fits real words at 320/360/390/768/1024/1280/1440 widths, short height 720px and 200% zoom. Do not treat fixed sizes as universal law.

### 5.2 Shared component catalogue and states

Audit and reuse existing primitives. Each component has state table: default, hover (capable pointer), focus-visible, pressed, selected, disabled plus reason where useful, loading, error, empty, success where relevant. Provide keyboard and screen reader behavior, long labels, high contrast, touch target, no overflow and reduced-motion behavior.

| Component | Required refinement / no regression |
|---|---|
| Button/link | One primary action per task; actual link vs button; immediate acknowledgment; no click latency; CTA arrow decorative |
| Input/select/checkbox/radio | Always label, inline error, autocomplete/inputmode as suitable, native keyboard semantics, no misleading pseudo-control |
| Segmented control/tabs | Correct roles, stable selected indicator, two-state motion derived from real active item, keyboard logic; never move focus without reason |
| Nav/dropdown | Anchor/origin, actual active routes, one open menu, outside/Escape/back, focus returns, search/auth controls stable |
| Search | Input first, categorized real destinations, aliases/synonyms, no results + remove filters, keyboard and screen-reader result counts, no full lesson bundle |
| Drawer/modal | Proper accessible dialog, content scroll, focus and escape, no hidden content behind overlay, safe mobile keyboard, restore trigger focus |
| Tooltip | Supplementary info only; tap/keyboard alternative; no essential info hover-only |
| List/card/table | Appropriate density and semantic structure, selection clearly visible; responsive stacking, local scroll for technical tables |
| Disclosure | Clear label and state; no nested maze or hidden crucial explanation; deep-link opens targeted section |
| Skeleton/loading | Reserve geometry from route, meaningful accessible busy state, render essential content ASAP; no fake progress |
| Error/retry/empty | Actionable, preserve draft and focus; expose explicit what is saved/not saved; distinguish network/auth/validation |
| Toast/feedback | Nonblocking, aria-live where appropriate, persistent error if important, no timer for critical message |
| Progress | Only real progress or observed evidence. Never label completion as mastery without assessment |
| Code, table, figure | Semantic code, accessible copy, labels and explanatory text, safe text rendering, horizontal scroll only within bounded container |

### 5.3 V12 sparse principle selection

All mandatory accessibility/performance baselines apply. Existing = already present, refine if needed; Planned = proposed only. For each selected ID, record evidence, suitability, proposed solution/fallback and acceptance. Do not enumerate all 133 on every page.

| Area | V12 IDs / suitability | State and acceptance |
|---|---|---|
| Foundation | 1–3, 56–58, 60, 93, 98–100, 110, 119 — high | Existing/refine; visual token matrix + screenshots, optical fit, no hard-coded drift |
| Brand art | 4–5, 7–10, 13, 54–55, 59, 61–69, 91–92, 94, 114, 120–121 — high/selected | Existing + planned targeted imagery and composition; accessible live type, asset crop proof, owner approval |
| Copy and clarity | 96, 101, 105, 108–109, 117 — high | Planned/refine; task observations, facts and disclosures verified |
| Motion | 21, 24, 29, 33–40, 42, 46–53, 87, 95, 102–104, 124, 129–131 — recommended/high where used | Existing/refine; frequency-aware, state-driven, interruptible, immediate input |
| Diagrams | 50, 63, 101, 125–128 (only real gesture), 130, 131 — high/recommended | Existing + planned teaching-specific; predict, step, reset, text equivalent |
| Mobile | 72, 82, 108, 119–120, 132 — high | Existing/refine, real device gesture/zoom/scroll evidence |
| Performance | 73–84, 87–88 — mandatory/selective as applicable | Existing/refine; production metrics, no unnecessary loops |
| Review | 89–90, 97, 106–107, 111–113, 115–118, 133 — high | Planned, visual/technical critique separately, rerender and approve |
| Exclusions | 15–20, 26, 31, 41, 43–45, 123 — avoid in readers/workspaces, optional 15/20 brand only | Not implementation requirements; no scroll hijacking, radial menu, gratuitous tilt/mascot, pointer spotlight or portal in frequent tasks |
| Wordmark | 122 — preserve approved existing | No logo redesign without explicit decision |

### 5.4 Design calibration per surface

Dial 0–10 (starting intent, not quality): landing design variance 8, motion 8, density 3; homepage sections 7/6/4; module entry 6/5/4; directory 4/3/5; Notes reader 3/2/4; DSA guide 5/7 educational only/4; practice 3/3/4; progress 4/3/5; Sheets 3/3/6. When learner focus conflicts with cinema, learner wins.

## 6. 9.0 — Motion engineering and micro-interaction contract

### 6.1 Architecture

Current `client/src/utils/motion.js` contains quick 240ms, medium 450ms, slow 1000ms easing and spring presets, including requested navbar swing. Keep one source of truth with named purpose-based tokens, not arbitrary per-component durations or a parallel system. Existing React/CSS/Framer Motion/Phosphor/SVG first, native View Transitions only with capability/fallback; verify installed version. CSS transitions for simple states, Motion for local shared geometry, SVG for accurate simulation. Consider GSAP or optional WebGL only after approved static proof, isolated measured prototype and simpler option comparison; no mandatory dependencies. Do not use WebGL for prose, editor/diagram essential state or loading gate. Free-tier and accessibility constraints are non-negotiable.

For each animation define trigger, current semantic state, properties/owner, start/end, frequency, curve/duration, interruption/reversal, fallback, keyboard/touch equivalent and test. No `transition: all`, forced artificial delays, delayed click handlers, hidden essential content, hard-coded fake progress. Prefer transform/opacity; expensive clip-path or layout only measured. Tear down timers, observers, RAF, subscriptions and animations on unmount; disable offscreen perpetual work. Important input responds immediately even during motion. Retarget from current visual state; latest user intent wins. Cursor effects only hover/fine-pointer and no interaction hit-area movement.

### 6.2 Motion specification matrix (starting values, tune with actual tests)

| Component/trigger | Motion / timing | Behavior and fallback |
|---|---|---|
| Primary CTA pointer down | Immediate color/scale ~0.98; settle 100–160ms | Actual action on correct click/up/keyboard semantics; no moving target; reduced motion instant |
| Rare marketing CTA hover | Optional parent-contained arrow shift 3–5px or subtle nonessential magnet | Never essential or touch; fixed hit area |
| Links/list row hover | Color/underline 100–180ms, instant focus | No row jerk or delayed state |
| Tabs/segmented select | Shared indicator 150–250ms ease-out / critically damped spring | Real selected state updates instantly; keyboard and rapid toggles; no content waiting |
| Checkbox/radio | Checked immediately + subtle 100–160ms settling | No confetti; error text persists |
| Navbar scroll | Preserve approved 480ms contraction, 64→60px row heights; verify short devices and stable control geometry | No content shift/overlap, reduced motion direct; do not regress owner decision |
| Nav open/close | Preserve 32px bounded expansion, 72px open row, existing 600ms reveal/800ms top-anchored swing pending owner review; test frequency and rapid reentry; close upward | Menus usable immediately; focus return, outside click/Escape/reverse, mobile 360ms existing group expansion. Shorten only with approval and evidence |
| Search | Origin-aware expansion 150–220ms; result list instant or shallow 80–120ms fade, no delayed keyboard | Ctrl+K, typing, arrows, Enter/Escape, no hydration gate |
| Theme | Existing 500ms circular View Transition anchored to control, fallback direct; clear rescue timer | Synchronized controls/system preference, rapid toggle/route change, saved choice, no slow half-theme |
| Modal/drawer | 180–350ms depending travel, bounded spring; native scroll | Immediate focus/state; Escape, swipe only if legitimate with tap alternative; reduced instant/fade |
| Disclosure | 120–220ms shallow fade/height where safe | Content available immediately, no nested scroll-jank; anchor reveal works |
| Page transition | No whole main opacity gate; optional short nonessential accent transform | Preserve scroll/route restore, skeleton on network load, no blank frame induced by ornament |
| Hero | Visible first render; optional rule/art reveal, restrained stagger on nonessential accents; preserve descending composition | No invisible/clip LCP text; stop offscreen, static assets no-motion; avoid auto loop |
| Hero estimator | Selected state instant, values update atomically; optional 150–200ms non-obstructing indicator | No imaginary progress, exact week query |
| Section reveals | Only nonessential layer, 150–400ms; rare chapter pacing | No full paragraph hidden; maintain layout, offscreen suspend |
| Educational next/previous | Focus relevant node/cell/pointer, 150–300ms motion tied to conceptual step; direction reflects progression | State changes now, no forced waiting; rapid input deterministic, pause if autoplay exists, reset/replay |
| Graph/array manipulation | 1:1 while actively dragging where useful, bounded valid state, no tween lag; velocity only if meaningful, snap after release | Keyboard/tap controls and static text alternative; no accidental commits on cancel; preserve native scroll |
| Input check | Immediate busy/checked acknowledgment; network status explicit | Prevent duplicate submission; wrong and correct text/indicator, preserve inputs, no delayed feedback |
| Hint/answer reveal | Immediate real help evidence, brief local reveal | Count help accurately, persist according to mode and owner; hide answer before permitted |
| Mixed practice step | Calm directional progress 120–200ms, no forced animation | Maintain state, skip/resume, focus new prompt, browser back |
| Progress/history | Display actual record immediately; optional small indicator transition only after real change | No mastery number from decorative animation |
| Loading/skeleton | Reserved geometry, optional subtle shimmer only under budget/reduced-motion off | No blocking decorative loader, practical retry/abort, stable content |

Record animation-specific reviews per V12 ID 133: trigger/repeat/interrupt/reverse/cancel mid-flight, escape, route unmount, rapid input, keyboard/pointer/touch, reduced-motion, constrained-device frame timings, largest realistic fixture, no layout shift or uncleared resources. Use motion based on frequency; a perfectly polished button may need almost no animation.

## 7. 9.1 — Complete homepage, floating nav and discovery

### 7.1 Creative brief: Learn · Think · Adapt

Preserve the current signature three descending words (Learn left, Think centered amber, Adapt right), connected floating bar A, hero captions, amber rule and preparation strip, and C section rhythm as the owner-requested direction. Refine this single-scene hero with original theme-adaptive transparent computational artwork, optical typography and cinematic motion; no generic center-text/split dashboard hero. Exact final visual asset and responsive composition require approval in §§7.11–7.15. Use live text, warm directional lighting only in supporting original academic artifacts (e.g. restrained engraved diagram strips or paper/amber geometry inspired by actual learning models), real product not stock laptop images; no image if composition more effective without it. Asset first: test crop at 390/768/1440, safe region, high contrast. A static high-quality still is sufficient. Main first render explains study/interview purpose and concrete learning outcomes; example copy for approval: “Understand engineering. Learn to recognize unfamiliar DSA problems. Prepare for interviews at your pace.” Main action “Build my study plan” remains per prior approval; show separate “Start learning”/“Explore learning” only if hierarchy clear. Signed-in return to dashboard via existing access. Copy and action variants in concept images are proposals, not override of owner-approved exact labels.

### 7.2 Section-by-section specification

| Section (approved C order) | Desired static composition and motion | Data/behavior |
|---|---|---|
| 1 Hero + preparation strip | Monumental offset live type, integrated subtle authentic visual, crisp promise, prominent main CTA; responsive stagger and optional art motion | 4/8/12 weeks; 1h/day ×5 days × weeks /40min per problem, capped at real Blind75 count, labeled illustration; query carry-through verified. Do not imply plan covers all curriculum |
| 2 Understanding-first | Editorial short statement, scale contrast and purposeful whitespace | Explain learn → reason → practice/review, no hiring claims |
| 3 Learning in action | One large authentic active example at a time, small tab control, text beside scene, step/predict interaction | Existing DSA/SQL/LLD/Backend public illustrative examples, correct outputs, no fake cloud judge or answer leak |
| 4 Directory | Distinct organized index, six linked learning modules with outcome, subtle row detail | DSA Thinking/Sheets, CS Notes, SQL, LLD, Backend; actual routes/counts, noncompulsory integration |
| 5 My Plan | Real schedule illustration and time allowance/adjust explanation, clear plan CTA | Existing supported tasks only, missed-day recovery, preview/confirm. No fake SQL/LLD/backend scheduling |
| 6 Roadmaps | Editorial pathway excerpts with skill/prerequisite/outcome | 16 real roadmaps, link complete directory, not duplicate roadmap |
| 7 Career | Concise module links and accurate access | Resume Guide, Behavioral Prep, Role Analyzer, Project Ideas; sign-in gates accurately labeled |
| 8 Trust/access | Calm factual access/privacy information | Free public reading as allowed; no fake company affiliations, testimonials, job guarantees, invented users |
| 9 FAQ | Native/accessible disclosure, direct answer | Correct auth, public reading, plans, prerequisites; do not hide critical entry |
| 10 Closing + footer | Strong final action, typographic closure; same shared footer | Existing legal/social and all available core routes, no Explore the code section |

### 7.3 Navigation and search

Keep DSA Thinking next to DSA Sheets in labeled desktop/mobile nav; Practice menu links to actual `/dsa/practice`, `/sql/practice`, `/lld/practice`, `/backend/practice` with short concrete descriptions, DebugLab stays non-clickable Upcoming. DSA/Practice active state support overlapping routes without simultaneously misleading selection; avoid duplicate top-level catalogues. My Plan direct, Learn and Career preserve available modules and icons/descriptions. Use shared destination registry, no fake links.

Keep actual logo, connected one-piece inset floating bar, search/theme/auth control geometry, sticky readability and computed offsets. Account avatar only outside; name in dropdown. Mobile logo/search/theme/menu, scrollable group with no clipped options or stuck offscreen. Search aliases for how to solve problems, arrays/sliding window, pattern recognition, reasoning practice, DBMS indexes, etc. Use existing 35 guide and public registry search; no private answer content or giant imported lesson data. Provide visible keyboard shortcut for desktop only, Escape/focus management, clear results and unavailable destinations truthfully. Footer uses actual access policy and real routes. Recompute public facts from canonical data; if unique vs repeated sheet entries differ, label both accurately; do not hardcode discrepancy or hide it with fabricated numbers.

### 7.4 Acceptance

At 320–1440px, dark/light, 720px-height short desktop, reduced motion, zoom: promise + primary action accessible immediately; no split layout or hidden essential text; visual focal order immediately readable; every link and estimator calculation tested; no route-level animation hiding content; mobile dropdown/search theme and signed-in account navigation verified. Compare screenshots against approved visual sources and previous baseline; owner approves final full desktop/mobile light/dark art direction, then motion preview. No deployment from concept image proof alone.

### 7.5 Cinematic direction — one continuous visual story, not a motion template

**V2 targeted refinement of the existing hero, replacing rejected alternatives.** Keep the existing amber identity, public promises, approved section order, descending type and single hero composition. Reject the prior generic mockups as final visual authority. Exact responsive typography, original theme-adaptive artwork and copy are subject to owner review; maintain the requested existing geometry as recognizable identity. Working creative concept: **The act of understanding**. From scattered information to a coherent model, to a decision, to a route forward. The film metaphor is expressed in composition, light, scale, continuity and pacing, not in a video that users must watch.

Research translation:

| Source | Technique | Specific PrepStack use |
|---|---|---|
| [Locomotive — Editorial New](https://locomotive.ca/en/work/editorial-new) | Typography is the subject, a tactile interactive typographic composition | Hero live display text establishes identity; the specimen is a real learning model, not a stock device rendering. |
| [Obys — Typography Principles](https://www.commarts.com/webpicks/typography-principles) | Distinct chapter openings and transitions, with an actual educational test | Chapter-scale statements punctuate the homepage; the example requires an actual prediction. |
| [Obys identity case study](https://tympanus.net/codrops/2026/05/14/designing-ourselves-the-new-obys-identity-and-website/) | Unify type, motion and geometry | Same amber thread and typographic baseline across scenes rather than independent template animations. |
| [Adobe — continuity editing](https://www.adobe.com/creativecloud/video/hub/ideas/what-is-continuity-editing-in-film.html), [match cuts](https://www.adobe.com/creativecloud/video/discover/match-cut) | Spatial continuity, eye trace, meaningful shared shapes across cuts | The hero's underline becomes a focus boundary in the example and later a route line. Do not fake data or animate unrelated objects as if they were one. |
| [Apple HIG Motion](https://developer.apple.com/design/human-interface-guidelines/motion), [NN/g attention and comprehension](https://www.nngroup.com/articles/animation-usability/) | Movement guides attention and explains change; redundancy can distract | One dominant moving element per beat; no animation that competes with the first reading action. |
| [Motion React transitions](https://motion.dev/docs/react-transitions), [GSAP ScrollTrigger](https://gsap.com/docs/v3/Plugins/ScrollTrigger/), [GSAP matchMedia](https://gsap.com/docs/v3/GSAP/gsap.matchMedia%28%29/) | Interruptible spring, normalized scroll progress, scoped breakpoint teardown | Physics for tactile controls; timeline for deliberate narrative beats; scroll-linked interpolation for reversible movement; never all engines on the same property. |

**Visual direction:** warm graphite and ink, ivory paper, precise amber highlights, material texture only when generated or sourced legitimately, strong typographic proportions, purposeful asymmetry within one cohesive composition. V2 selects a single original translucent computational background behind the existing type, with an optional lightweight second art layer for depth; academic specimens appear in the interactive demonstration rather than compete with the hero headline. No bento hero, random floating feature cards, fake depth, decorative gradient chains, oversized ornamental 3D globe, particle storm, logo wall with false affiliation, or AI stock imagery. If the scene is already strong in a still, motion amplifies it; motion cannot repair weak art direction. Build a static composition and record phone/desktop crops before any substantial animation work.

### 7.6 What comes first: dependency order of animation production

1. Information hierarchy, real copy, CTA, section order and actual lesson data; resolve product path.
2. Static frames: wide hero, closer explanation, transition frames, closing frame. Art-direct light and dark separately; verify only one focal subject.
3. **Storyboard and animatic**: low-cost browser prototype with shot lengths, focal paths, direction, start/end states and pacing. Approve geometry before polishing.
4. **Choreography graph**: describe what causes every change (initial entrance, scroll, click, hover, focus, state update), ownership, layer, progress range, ease, pause, reversal and fallback; distinguish automatically played vs scroll-controlled.
5. Motion foundation: shared spring presets, easing, reduced-motion, capability tier, viewport lifecycle, native navigation.
6. Hero opening sequence and exit transition; validate first-paint and quick scroll immediately. Do not implement ten isolated reveals first.
7. Main scroll story and match cuts; only then local progressive reveals, section transitions, depth/parallax. Verify native scroll and content order at each step.
8. Product demonstrations with real interactions and deterministic state; wire springs to user actions, not narrative playback.
9. Micro-interaction pass on all visible controls and edge states; test pointer/touch/keyboard.
10. Mobile/light/dark adaptation, reduced motion and slow hardware; remove expensive effects first, never functionality.
11. Film-style critique (frame by frame, also at full scroll speed), performance tracing, learner testing, fix and re-record. Final owner review of static frames and actual moving preview. Only approved work may ship.

### 7.7 Hero shot list and opening timeline

Timing below is a proposed tuning target, not an enforced viewing duration. Time starts at useful first render, never at a preloader. The semantic headline, product purpose and primary CTA are readable and operable at t=0. Motion affects accent and nonessential visual layers, not their availability. No entrance for returning anchor/back navigation, reduced-motion users, or when the hero is already offscreen.

| Beat | Timing after first useful paint | Composition / action | Motion technique |
|---|---|---|---|
| Establish | 0–120ms | Single composition, existing navbar in place, ivory/charcoal directional lighting, complete title and CTA. | No waiting or curtain. Baseline stable; subtle line/texture already visible. |
| Focus | 120–440ms | Eye moves from first word to Think; amber emphasis identifies the conceptual center. | Graphic rule expands from origin, light mask on decorative layer only; restrained ease-out. |
| Resolve | 330–760ms | Adapt and the connected study model complete the idea. | Decorative hero art layer settles from 12–24px offset / 0.985 scale with a heavy, nearly critically damped spring. Word accents follow a small 45–65ms stagger only if readable. |
| Invite | 650–1050ms | Preparation strip/CTA is the obvious next move; scene settles fully. | Underline and optional arrow micro-settle; no automatic repeated pulse or bounce. |
| Rest | after ~1.05s | Still state; user reads, selects weeks or navigates. | Zero idle loops. Hero motion cancels on interaction or leaving viewport. |

Frame composition: reserve central title field; use a single typographic hierarchy with functional body copy and CTA; lower band overlaps the same visual field rather than splitting screen. Typography sizing based on optical width at 320–1440 and short viewport, not a fixed 180px. Use original diagrams/geometry with accurate data (where educational), not pretend product screenshots. Test still frame at 0, 300, 750 and 1050ms. All must look intentional.

### 7.8 Full scroll choreography — sequence, parallax, reveals and transitions

Scroll is user-controlled. Each chapter has local normalized progress p = 0..1 based on viewport intersection and its actual measured section geometry (not hard-coded page pixels). Decorative progress clamps between endpoints; backwards scroll restores the matching state. No smooth-scroll hijacking, forced snap, midpage replay, fake cursor, full-screen wipe over content or prolonged empty vertical spacer. Intro/exit do not require users to scroll a whole viewport just to unlock text. A native sticky stage is optional only for the learning-in-action sequence; maximum proposed sticky travel ~0.6–1 viewport, on desktop tall viewports, no blocking navigation/touch/zoom/focus. Every section works in document flow without JS.

| Sequence / shot | Camera and pacing | Exact motion order/trigger | Mobile/reduced fallback |
|---|---|---|---|
| 1. Hero, wide establishing frame | Slow deliberate emphasis, then rest | Intro beat above; when scroll begins cancel remaining intro. For local p=0..0.55, decorative computational artwork translates up to 24–36px relative to natural flow and background texture ≤12px. Foreground text stays in natural scroll and fully readable. At p=0.55..1, amber rule aligns to lower chapter edge, then exits with hero. No forced opacity blackout. | No depth/scale effects on mobile by default; title, still art and CTAs remain. |
| 2. Understanding-first, medium shot | Quiet editorial contrast, generous breathing space | Chapter rule/heading accent reveals once at ~15–25% visible; 160–300ms mask or opacity transform of decorative content only. One reference shape from hero links to next chapter; no word-by-word paragraph scramble. | Static heading, short optional fade. |
| 3. Learning-in-action, close-up | The feature film's turning point: show understanding happen | Present actual worked example; as section enters, the amber line resolves visually into the active array window. Optional scroll-linked camera accent (not actual algorithm step) goes from scale 0.985 to 1.0, 10–20px depth offset. User presses Predict/Next; the logical window moves using spring, old/new cell states update instantly. Optional desktop sticky stage holds only while explanatory text adjacent; never auto-advance question/answer by scroll. Tabs switch real examples with a shared active indicator and short crossfade. | Normal stacked section; user-controlled step controls; reduced motion static state. If sticky fails, remove it. |
| 4. Directory, wide overview | A clear release from close-up, deliberate change of density | Section unfolds in two groups with 35–50ms row stagger up to 240ms on first entrance. Rows remain visible and focusable. Hover/focus highlights row rule and arrow using 100–180ms. No moving cards on every scroll. | No stagger if it delays scanning. |
| 5. My Plan, tracking metaphor | Amber focus boundary now becomes an honest route/sequence visualization | Plan illustration follows document flow; local p 0..0.6 interpolates decorative trace only. Week selection/schedule edit responds immediately with spring indicator, derived real values and status. No fabricated progress animation. | Still path and same native controls. |
| 6. Roadmaps, long shot | Widen the field; show where learning leads | Optional original route paths reveal a decorative stroke in 300–450ms; readable route titles/link available immediately. Selection follows real path state, spring only for local active marker. | Static path and text; all destinations accessible. |
| 7. Career, practical cut | Calm, direct evidence | A single reveal on section accent, lightweight list feedback and link motion. No generic cinematic overlay. | Direct layout. |
| 8. Trust & access | Deliberate pause, no showmanship | Static accurate information; no animation on critical access wording. | Same. |
| 9. FAQ | Task-centered, stable | One bounded 120–220ms expand/collapse, direct content update; height measured only if needed. | Instant or short fade. |
| 10. Closing, echo of opening | Visual resolution | Reprise amber geometry and type rhythm; local accent reveal 250–400ms after entering, CTA already actionable. Footer calmly follows. Do not rerun full intro or auto-scroll to CTA. | Static closure and full footer. |

**Parallax design:** separate background/mid/foreground only inside decorative hero and one optional stage. Start desktop maximum amplitudes 12px background, 24px midground, 36px focal art; text remains natural flow. Keep art within clipped local container, never introduce horizontal overflow. Interpolate with scroll progress; optional mild smoothing of 80–140ms maximum, no lag behind fast input; if reversals lag remain direct mapping. Do not combine scroll translate and hovered element spring on the same transform: nest wrappers (scene owns position, child owns tactile transform). No page-wide background fixed-position hacks on mobile. No cursor-linked parallax on coarse pointer; if tested fine-pointer accent is ≤4px displacement, stops when not hovered, decorative only and never on click geometry.

**Scroll reveal system:** three meaningful classes only: chapter accent (medium reveal, ~250–400ms); small list group (short stagger, ~120–200ms per item with bounded aggregate); artifact focus (measured scale/translation, no content gate). Start effects when section meets threshold and is actually visible, not when the route mounts. Once-only reveals except genuinely scroll-linked geometry. Keyboard focus, hash navigation, fast scrolling or viewport restoration immediately bypass entrances; content stays present without animation or JS. Avoid blanket intersection-observer wrapper around every heading/card.

### 7.9 Spring system, easing and cinematic effects vocabulary

Use existing Motion installation and update central token file, not a second motion library for common interactions. Starting physics presets (mass=1 unless specified): tactile press k=550/d=34/m=0.75; indicator k=440/d=34/m=0.8; layout shift k=290/d=34/m=1; specimen settle k=185/d=27/m=1. Verify actual feel with fixture and velocity interruption; use low/no overshoot for text, menus, numerical values and diagrams. If installed version supports visualDuration use a time-oriented alternative e.g. 0.18–0.28s bounce 0.05–0.12 for indicators, 0.4–0.55s bounce 0–0.08 for artwork. Do NOT specify both incompatible timing and physical options together. Spring position is display only; semantic value and disabled/loading state follow application state immediately. Spring current value on reversal; no queue.

| Effect | Where approved to prototype | Where to avoid |
|---|---|---|
| Stagger / typographic mask | First chapter accent, grouped list, nonessential graphic | Long prose, every row, links/screen reader duplicated text |
| Cinematic scale and depth | Hero art, one close-up artifact; subtle perspective and static lighting | Learning text/code/data panels; giant scroll zoom |
| Match cut / shared geometry | Amber rule → window → route; design continuity first; layout ID only if actual logical continuity | Morph unrelated content or overlap interactive elements |
| Scroll-linked parallax | Two decorative scenes only, bounded motion | Reader, practice, controls, mobile by default |
| Spring / inertia | Press, segmented control, layout selection, bounded educational step; inertia only genuine drag | Text oscillation, checked state lag, forced scrolling |
| Reveal / clipping | Asset layer, decorative lines, focus state | Essential content, LCP, focusable nodes hidden |
| Crossfade / directional cut | Switching examples and optional true route continuity | Full app fade/blank/loading delay |
| Canvas/3D | Optional isolated scene if it clearly improves approved hero design, static poster always | Main product, standard data visualization, mandatory GPU, idle loop |
| Noise/shadow/light | Static original material, optional slow single entrance only | Giant constantly moving filters, blur, fullscreen shader |
| Sound | None by default; no automatic audio | All learning and marketing navigation |

Proposed architecture: existing shared motion tokens → useMotionPolicy hook (OS preference, visibility, capability flag, pointer) → homepage-only scene progress controller → chapter components that own their own transition → local Motion interaction components. CSS for simple hover/focus, Motion for physics/local layout and scroll values if sufficient; optionally dynamic-import GSAP only for an approved multi-track timeline where measured benefits justify bundle cost. One owner per element/property, scoped contexts and teardown; body scroll remains native. Use native CSS sticky and transforms before pinning/plugin. Use timeline labels (establish/focus/resolve/rest, exit/bridge/closeup/rest); log the scene boundaries in development only. No speculative new dependency required. If adopting GSAP, verify current package/license, test responsive matchMedia revert and route cleanup; no overlapping Motion/GSAP writer. Do not introduce Lenis or a global virtual scroller by default.

### 7.10 Motion direction and review deliverables

- Static art-direction sheet (hero and whole page in both themes at chosen widths); actual copy and model values. No AI mockup is implementation evidence.
- Low-cost animatic (local browser render); shot sequence, 0/25/50/75/100% scroll keyframes, motion graph, no UI pictures generated until the owner requests particular ones.
- Real prototype review: first load, revisit, scroll at slow/read/fast speed, reverse mid-scene, anchor jump, resize, keyboard and touch, theme change while mid-motion, open menu while hero transitions, navigation interruption, tab background/rest.
- Record 15–30s normal scroll at desktop and mobile plus short reduced-motion and rapid-interaction clips. User can skip, no publication without approval. Inspect at actual speed and frame advance; grade focal continuity, line alignment, visual rhythm, natural spring settling, idle stillness, responsiveness, absence of seams, clarity. A screen recording of broken motion is evidence to fix, never evidence of completion.
- Performance and fallback requirements in §14 are blocking. Compare static control against motion version with real learner comprehension and action tasks; if motion slows understanding, revise effect or remove it. Never optimize for motion count.

### 7.11 V2 design decision register: preserve the signature, evolve the chapters

This section operationalizes §§7.1–7.10 and supersedes earlier *alternative visual proposals* only, not their functional, technical, accessibility or acceptance requirements. Based on the owner's explicit feedback and the live homepage inspection of January 1, 2027 (desktop dark view, observed 1357×932; source `client/src/pages/Home.jsx` and `client/src/components/homePage/*` on the default branch), the current composition is worth retaining. The two subsequent dark/light concept images are visual direction references, **not final screenshots to reproduce pixel for pixel** and not implementation evidence.

| Decision | Status / treatment |
|---|---|
| Current descending Learn. Think. Adapt. hero, in one full-bleed scene | Owner requested preservation; retain recognizable geometry, meaning, captions and existing P mark. Refine spacing, readability, asset and motion rather than replace the hero. |
| Existing amber/ivory/charcoal identity and Geist typography | Preserve actual semantic tokens, font assets and logo. Light and dark are equal first-class designs. No unrelated third font, arbitrary template palette or logo change. |
| Transparent computational background graphic | Requested direction; proposed original low-opacity alpha artwork. Exact asset, tint, placement, mobile crop and contrast still require review. |
| Hero estimator and links | Preserve actual functional behavior; no new scheduling scope. Keep the meaningful CTA above the fold. |
| Homepage chapter order | Retain approved information architecture, with trust and FAQ visually associated but not deleted. Recompose each section. |
| Previous generated mockups | Rejected/insufficient as final design: generic stationery hero, repeated left-title/right-content bands, compressed lower chapters, inconsistent navigation and misleading examples. Do not copy these defects. Latest dark/light concept pair illustrates palette and motif only; owner has not yet approved the entire page pixel contract. |
| CS Notes and DSA Thinking/Sheets | Existing V1 requirements retained. Do not finalize individual static screens until owner reviews each relevant surface separately. |
| Motion | User requests cinematic, fluid, spring, parallax, scroll reveal and pervasive meaningful micro-feedback. Strongest expression on homepage; comprehension-first inside learning. Still concepts cannot certify motion quality. |

Reference pair for review: the saved images named “PrepStack: Learn. Think. Adapt(2).png” (dark) and “PrepStack warm ivory learning homepage.png” (light), created Jan 1, 2027. These show a shared motif, not a final approval. Do not infer feature existence from image generation. Verify actual source, actual deployed behavior and current data rather than treating reference numbers as current truth.

### 7.12 Signature hero: static geometry, theme-aware artwork and content fidelity

**Surface intent:** Persuade + Experience. Dials: design variance 8/10, motion intensity 8/10 in rare transitions, visual density 3/10. Hero is one typographic scene, not a side-by-side commercial banner or collage.

- Desktop grid: use the existing full-bleed canvas with inset floating connected navigation. Work from baseline three descending words: Learn. starts at the left; Think. occupies the central lower band and carries the existing amber emphasis; Adapt. descends toward the right. Preserve the caption relationships and thin amber rule. Starting visual anchors across 12 columns: Learn. starts at col 1, Think. around col 4, Adapt. around col 5–6; caption/short promise occupy naturally available space. Adjust against actual glyph widths and existing geometry rather than force exact columns. The top-right promise explains engineering preparation and Explore learning. All text is semantic live text, not baked into a background picture.
- Retain current wordmark and actual navbar groups (My Plan, DSA, Learn, Practice, Career, Search, theme, Get Started / signed-in controls). Do not replace with a fictitious navigation scheme. DSA Thinking alongside Sheets remains discoverable in the DSA menu as well as labeled mobile/search pathways, per §§7.3 and 9.1.
- Bottom estimator: a visually integrated horizontal preparation strip, not a second giant hero card. Keep current 4 / 8 / 12 week choices, one selected, current week passed to My Plan, real estimate explanation and action. For 8 weeks, 5 study days/week, 1 hr/day, 40 min/problem, 40 study days and about 60 of 75 Blind 75 problems; for 4 weeks 20 days/~30, for 12 weeks 60 days/~75 capped, subject to verification of the current canonical model and actual sheet length. This is an illustrative workload estimate, not mastery or an automatic curriculum schedule. On phone, stack selected weeks, result, assumptions and CTA in reading order.
- **Art direction “The thread of understanding”:** one original transparent computational field: sparse precise curved topology lines, subtle finite nodes and restrained sculptural depth, sweeping diagonally through negative space, guiding the eye from Learn to Think to Adapt. It is suggestive artwork, not an actual graph lesson. Avoid stock laptops, desks, plants, plastic tiles, busy circuitry, neon overlays, fake interactive connections, decorative particle swarms and logos. Typography remains the subject.
- Asset policy: create or obtain one original/licensed alpha-channel image (transparent WebP/PNG or equivalent tested mask) with an optional second lightweight layer for real depth separation. Prefer a single neutral alpha mask recolored via theme tokens over two unrelated flattened images. In an implementation prototype compare CSS mask-image + background current semantic tint against alpha WebP rendered on a themed canvas. If mask compatibility or visual grading is poor, provide two matching pre-rendered transparent variants with same dimensions and crop; no full-viewport opaque image. Source art, rights, focal region, alpha values, actual encoded size, fallback and responsive crop specification belong in the existing asset register.
- Theme mapping: derive canvas, ink, accent and art tint from actual project tokens. In dark mode artwork may use warm muted amber or warm gray ink; in light mode use softer restrained amber/stone ink, not literal color inversion. Starting opacity candidates 0.06/0.10/0.14 for each theme; measure the rendered contrast at all text positions before choosing, and independently tune both themes. Essential controls and typography must remain WCAG AA. Decorative art is aria-hidden, pointer-events none, clipped locally, never layered in front of links or text. Use locally scoped mask/fade as needed in occupied text regions; no full-screen expensive blur or moving filter.
- Keep visual continuity across theme toggle: same asset geometry, layout and selected values, only semantic colors/tint and accessible control state adapt. Existing theme persistence and theme transition remain the single source of truth. Do not restart hero entrance or recalculate planner on theme changes. Preview light/dark with image blocked, reduced-motion, forced colors if supported and slow load. A missing decorative asset must look intentionally clean, not broken. Asset is not allowed to gate headline or route interaction; reserve dimensions. Starting decorative artwork target <=150 KB compressed across above-fold delivered layers per theme (measure; approve budget exceptions), avoid mandatory 3D/video.
- Mobile: recompose the three words inside one coherent vertical field using fit/spacing, not merely shrink desktop type. Preserve reading order, captions, promise and estimator; art has an intentional safe crop, reduced amplitude or disabled parallax. Verify 320, 360, 390, 430, tablet portrait and short desktop/zoom. Do not fix viewport height such that content clips; no horizontal overflow or obscured focus.

### 7.13 The editorial composition system: section-by-section construction

Full-page design is a sequence of different compositions, not a single left-title/right-panel component repeated with different text. Keep the exact learning journey and routes in §7.2. Aim for **at least five distinguishable layout families** across the core chapters, with no two adjacent major narrative chapters using the same primary composition family. A section is not required to use a card. Design with a 12-column common grid but varying span, scale, alignment, texture, focal point and density. At 1440 starting section vertical space 96–144px for large narrative chapters, 56–88px for compact functional sections, subject to actual viewport/reading tests; no giant blank spacer or unnecessary panels. Avoid extreme tiny type to compress every chapter into one tall mockup. Separate screen-level captures prove actual reading size; long-scroll contact sheet proves rhythm.

| Chapter / role | Required spatial composition | Genuine material and content | Motion focus and functional acceptance |
|---|---|---|---|
| Hero / identity | Monumental descending type, full bleed unified field | Theme-tinted computational alpha art, real existing captions, CTA, estimator | Scene establishes identity with text immediately usable; parallax art only. |
| Understanding / narrative pause | One large independently composed typographic statement centered or offset as an editorial spread; single supporting sentence | Preparation is more than memorisation. It’s understanding. Avoid generic feature promises. | Quiet tempo; one amber trace cues next scene. |
| Learning in action / proof | Large landscape central specimen beneath a heading, not small preview beside giant headline; purposeful annotation adjacent to actual diagram | Real tabs DSA Thinking, SQL, LLD, Backend. DSA current preview uses [-4,2,-1,3], exactly two consecutive items, sums -2, 1, 2, best initially -2, final 2. Preserve all original examples and destinations. | Tab spring indicator, deterministic next/previous; show changed values and reason. No independent decorative array that conflicts with actual state. Optional short camera emphasis on specimen. |
| Learning library / exploration | Editorial directory spread: prominent DSA Thinking feature, followed by asymmetrical compact two-column index with distinct typographic treatment; no equal-box grid | Six modules and links DSA Thinking, DSA Sheets, CS Notes, SQL, LLD & Machine Coding, Backend Engineering. Use accurate short outcomes. If including complexity on real fixed-size example, naive O(nk) generally and O(n) when k fixed; do not claim O(n²) for k=2. | Row reveal/arrow focus subtle, no hidden destinations; mobile grouped single-column catalogue. |
| My Plan / personalization | One full-width flowing time track + calendar close-up underneath (or two scales within same scene), then short explanation and action | Existing illustration of eight weeks, real plan preview, missed-day adjustment before confirmation, preservation of completed work. No invented SQL/LLD/backend tasks or false completed state. Keep all three original explanatory steps and assumptions. | Amber path visually extends; selecting/revising if functional updates state instantly; illustration clearly labeled if not live; no faux automatic reschedule. |
| Roadmaps / direction | Expansive branched editorial map on the grid with three linked destinations and clear heading; avoid the same timetable or repeated left/right split | Real 16-roadmap count at baseline, derive actual count, featured DSA & Problem Solving / Backend / Frontend and link complete directory. Branches represent independent routes, not universal prerequisite graph. | Decorative lines reveal once or normalize to scroll; routes accessible at t=0 and native keyboard/touch. |
| Career / application | Compact publication-like resource index with four service links and supporting descriptions; not four equal cards or fake testimonials | Resume Guide, Behavioral Prep, Role Analyzer, Project Ideas, accurately label auth requirements and preserves real destination state. | Minimal row motion only; direct navigation immediately. |
| Trust / reassurance | Calm typographic strip with two real benefits in plain language; can visually share FAQ region but retain content and headings | Open reading and honest estimates; don't imply account-only features public. Privacy details remain accessible. | Near-static, prioritise factual accuracy and readable contrast. |
| FAQ / resolve objections | Narrow one-column readable accordion, appropriately left-anchored or centered, paired with trust only if clear | All existing six questions/answers including access, differences, start, progress, AI project and privacy. Do not remove because the concept image displays three. | Origin-aware spring disclosure, keyboard/Escape as applicable, immediate content state. |
| Closing / resolution | Monumental but smaller-than-hero typography over a quieter echo of the alpha thread; standalone CTA and breathing room; complete footer | Existing Become the engineer you want to be, Get started free / Open My Plan; footer all links, legal, social and author attribution. | One short accent reveal, no second hero-length animation, no blocking or fake countdown. |

For real reference transfer: Brilliant's CS landing demonstrates learn-by-doing and approachable explanation ([source](https://brilliant.org/cs/)); NeetCode emphasizes patterns and structured study ([source](https://blog.neetcode.io/p/prepare-coding-interviews)); Locomotive's Editorial New demonstrates type-led visual identity and meaningful typographic interaction ([source](https://locomotive.ca/en/work/editorial-new)). These inform hierarchy and chapter variety, not copying the websites, testimonials or claims. Existing source register remains authoritative.

### 7.14 V2 choreography score: primary sequence, secondary actions and micro-feedback

These recipes refine §§6, 7.7–7.9. Use the already installed motion library and tokens, test actual settling. The numbers are tuning ranges, not guarantees. Only one dominant visual movement per moment: the typography remains stable, the decorative field moves gently, then the lesson visual takes attention. A viewer who scrolls faster than the narrative can still understand every feature.

| Trigger / beat | Primary motion | Secondary follow-through | Interruption & reduced |
|---|---|---|---|
| First paint | Logo/navigation, all three hero words, captions, promise, estimator and CTA immediately visible | Existing alpha artwork appears in stable reserved field; if asset loads later, 200–350ms decorative fade, no text mask | No blank route fade or delayed click; reduced static. |
| Hero opening 120–440ms | Amber rule expands visually toward Think from left, transform-origin left | Very low-amplitude art drift begins after rule start, 45–65ms stagger on optional line accents; no word opacity gate | Cancel/settle on direct interaction or fast scroll; no replay on theme toggle. |
| Hero opening 330–760ms | Decorative mid-layer settles ~12–24px / 0.985–1 scale using existing specimen spring | Follow-through only after main move; no bounce on heading/caption; compact estimator stable | Rest by ~1.05s; if early user input immediately respond. |
| Hero scrolling local progress 0..1 | BG ≤12px, midground ≤24px, focal art ≤36px variation from natural flow (starting bounds); text native flow | At 0.55..1 trace narrows toward next chapter rule via local geometry; visual match cut, not scroll-controlled text/CTA | Clamp, reverse predictably, no global virtual scroller; mobile reduced ranges or none. |
| Enter philosophy | One thin line reveal ~220–350ms; strong static statement | Deliberate silence/rest, do not stagger prose | Content fixed at first view; never replay on fast viewport reentry. |
| Enter demonstration | Shift focus from thread to array highlight around actual window; optional 0.985→1 specimen accent | 140–220ms tab/panel transition after semantic selection; next/previous only driven by click/key | No scroll auto-advance, no answer cue outside selected lesson. Preserve logical state through reversal/resize. |
| Library reveal | DSA Thinking first as feature; grouped entry accent stagger 35–50ms, bounded aggregate ~240ms | Small underline/arrow offset 3–4px as focus/hover, immediate pressed state | No blocked rows, reduced instant. |
| Plan and roadmaps | Stroke/indicator progressive reveal 300–450ms on decorative time track/path | Selected week pill glides; route arrows respond locally | No fake progress, no schedule write via illustration; real controls available before decoration. |
| Closing | Subtle alpha-thread echo, 250–400ms at visibility threshold | CTA small nonessential follow-through | Never auto-scroll or hide CTA. |
| Theme toggle midmotion | Existing theme state/overlay mechanism; artwork tint and surface tokens transition together | No new entrance or geometry change | Latest toggle wins, correct actual theme on all routes; reduced instant. |

Micro-interaction inventory for the landing page (in addition to §6 shared matrix):

- **Navbar:** preserve existing approved contraction and menu swing; focus/hover/open originate at trigger, maintain hit areas, immediate expanded semantics, close/return focus, rapid switch between menus and search. One shared animation owner. Check mobile disclosure groups with no hidden content.
- **Primary CTA:** tactile press 0.98 scale visual only, 100–160ms settle; arrow 3px drift for eligible pointer, no magnetic offset on actual hit area. Keyboard Enter/Space semantics as appropriate, touch feedback and cancelled pointer no action.
- **Estimator segmented control:** actual week updates on correct activation atomically; shared indicator low-bounce spring from current position; 120–250ms apparent settle, no number count-up that suggests fake progress. Test 4→12→8 rapidly and current weeks query.
- **Example tabs:** keyboard arrow navigation, selected state immediate, shared indicator 150–250ms; different content sizes handled without suppressing focused element or jumping outside section. Tab data independent of hero/scroll.
- **Next/Previous:** apply algorithm state synchronously, active window transition visually 150–300ms, old/new entries remain understandable. Disable at bounds semantically before animation. Check rapid sequential presses, reverse, route change, tab switch, reset behavior per existing contract.
- **Directory/roadmap/career links:** native link with consistent underline/arrow shift, no delayed navigation, clear focus and visited/active as appropriate. No hover-only descriptions; no moving links.
- **FAQ:** accessible button with expanded state and appropriate focus; 120–220ms height/fade where suitable, simple icon rotate using spring only if meaningful. Reverse/tap multiple, anchored focus and mobile touch.
- **Menu/search/theme/auth states:** existing behavior and feedback retained. Errors, loading, disabled, empty and focus visible in both themes. Avoid a second bespoke interaction engine just for homepage.

Reduced-motion and low capability: remove parallax, camera depth, scale entrance, and spatially excessive transitions while retaining immediate state, static art and relevant labels. Suspend offscreen work, no idle autoplay/RAF; prefer transform/opacity on decorative isolated wrappers. Scroll uses native flow, no forced motion, one animation owner per property. Separate artwork wrapper for scroll transform from child interaction transform. For normal motion, retain hold periods so students can read. Measure real frame timings and interaction latency before/after.

### 7.15 Homepage proof checklist: reject visual sameness before implementation

The owner asked to examine one surface at a time. First show a meaningful desktop hero and whole-page design where each chapter can be inspected, with matching light/dark theme, then mobile. Avoid another unsolicited set of images. The applicable visual mockup references are not approval of microcopy, content claims, breakpoint details, navigation or animation.

1. Hero: exact recognizable three descending words, no split scene, live semantic text, primary action, actual navigation/estimator, alpha art has no opaque image rectangle or contrast loss. Overlay no text; no decorative mark looks clickable. Confirm image failed gracefully.
2. Chapter diversity: from thumbnail alone identify statement, demonstration, editorial library, timeline, roadmap, resource index, FAQ and closing. At least five major layout families; no repeated heading-left/content-right sequence for adjacent chapters. At actual 1440 width evaluate paragraph line lengths, whitespace and focal order, not condensed concept-sheet density.
3. Both themes: same functional hierarchy and composition, theme-specific art grade and contrast, no unauthorized palette or type change, actual responsive crop and recorded screenshot at identical widths. Both readable without artwork. Footer and all learning modules/FAQ remain available.
4. Truth: use actual module catalogue and public access states, current site model, test estimator, all real example outputs and complexity assumptions, all CTA destinations, source-grounded schedule and roadmap illustration. No fictional metrics or unavailable capabilities. If generated art contains mislabels, do not render them as site text.
5. Motion: record initial 0/.3/.75/1.05s frames, chapter 0/25/50/75/100% scroll progress, slow and fast scroll, reverse/anchor jump, resize, tap/focus menu and switch theme during motion. Verify immediate input, no clipping/layout shift, no flashing or large running blur, no animation while offscreen. Inspect at normal speed and frame advance.
6. Performance: actual production run and representative devices per §14. Record baseline and transfer, film frames/dropped frames, keyboard/touch/reduced motion, contrast. Separate rendered QA from proposed visuals; no claim of “top 0.1%” based on mockups.
7. Approval order: selected concept → complete static desktop and mobile art direction, both themes → animated functional preview → implementation and regression sign-off → owner release approval. If static design still looks generic, return to visual composition, not add more effects. No phase 9.4 entry until §15 gates pass.


## 8. 9.2 — Shared reading and CS Notes teaching refinement

### 8.1 Reader architecture and content audit

Retain all five subject groups, six content groupings, 66 sections, 467 topics and 127 mapped diagrams at the inspected baseline, plus all existing quizzes and Knowledge entries (recount rather than treating historical 330 quiz / 666 Knowledge numbers as immutable current counts). Directory and subject reader keep canonical routes and topic hashes. Each editorial change must have source, preserved claims, reviewer and regression record. No blind complete content rewrite; classify every topic by Keep/Simplify/Restructure/Deepen/Correct and review all topics. No deletion of technical concepts or cross-questions. Audit diagrams, code, tables, answer reveals and quizzes across all subjects; only change where evidence requires.

| Surface | Layout and teaching behavior |
|---|---|
| Notes directory | Subject name + what you will understand + real groups, meaningful entry and resume if available; straightforward search/filter, no repeated tags or fake scores. |
| Subject contents | Ordered sections with prerequisites and specific lesson titles, current reading state only if known. Deep links work; collapsed groups reveal active item automatically. |
| Reader | Main 55–70ch text column; optional outline adjacent desktop, drawer on mobile; one visible next/previous path, explicit actual topic position. No obligatory 3-panel workspace. |
| Inline diagram | Positioned directly after a concept it explains; legible labels, stable semantic colors, prose equivalent, optional zoom/step controls; no isolated image gallery. |
| Code | Syntax highlighting that remains readable in both themes, copy with confirmation, language label, expected output and explanation of serious failure cases. No gratuitous editor chrome. |
| Interview check | Ask from understanding; attempt or think before reveal, reveal correct answer + why + follow-up. Quiz grading separate from reading state. |
| Ask PrepStack | Existing retrieval/citation behavior stays accessible, contextual and optional; does not obscure text or give unverified technical claims. |
| Mobile | Contents via visible button; stable heading/next action; local horizontal scroll for code and complex diagrams only; no forced island navigation. |

### 8.2 Teaching intervention contract across modules

Each topic must answer: **What is this? Why does it exist? What happens in a real example? How does it work? Where does it fail? How do I recognize/use it? How would I explain it in an interview?** The order can adapt to the concept; do not mandate a long 15-step lesson. Provide visible beginner-friendly core first, with optional advanced expansion; never conceal essential prerequisites or failure cases in the advanced layer. Existing advanced technical depth, formulas, code, proofs and caveats remain discoverable and searchable.

- Start with a concrete problem, relatable scenario, exact input/output, or a small trace. Define terms only as they're needed; keep precise vocabulary in parentheses after plain-language meaning, not replace it with inaccurate analogy.
- Teach one new concept per paragraph/diagram; use meaningful transitions (“We just saw why this breaks. Now let's change one thing…”). Avoid disconnected bullets, list of definitions, jargon piles, acronyms not introduced, excessive labels, redundant overview cards.
- Show baseline → observation → proposed improvement → mechanism → worked trace → code (when appropriate) → invariant/correctness → complexity/trade-off → boundary/counterexample → interview question. Skip irrelevant stages but do not skip reasoning.
- Worked examples alternate with small predictions, self-explanation, delayed retrieval and faded support. Incorrect prediction leads to an explanation of the misconception, then an actionable next step/second attempt; not merely a red mark. Provide skip, replay, static explanation, and optional harder transfer. No learner humiliation or forced gamification.
- Headings ask concrete questions: “Why an index can make a query faster”, “What changes when two requests update the same value?” rather than “Cognitive layer”, “Mental model lab”, or internal architecture labels.
- Define what “next” does (“Try a new example”, “Read the next topic”, “Check my reasoning”, “Show a hint”). Keep internal terms such as versioned evidence and assessment taxonomy in documentation, not learner-facing labels.
- Use a small glossary for unfamiliar terms, first-use explanation in context and examples; plain English is not a substitute for correct technical terms. Preserve Java baseline, source-backed definitions, language semantics, all limits.

### 8.3 Six priority pilot lessons and full review gate

| Pilot | Simple first principle | Retained depth and active interaction |
|---|---|---|
| DBMS concurrency/lost update | Two sessions read the same balance before either updates | Draw read/write interleaving, predict final value; explain isolation, dirty/non-repeatable reads where relevant, locks/MVCC, DB-specific caveats |
| OS synchronization/counter race | Two threads increment one shared value | Step read/modify/write; predict result; atomicity, mutex, scheduling, memory-model nuance |
| CN HTTP/HTTPS/TLS | What a browser requests and what can an observer see? | Request/response, certificate validation, encryption/authentication, HTTPS limitations; TLS explanation tied to actual sequence |
| Java OOP generics | A container can be restricted to an intended type | Compile-time guarantees, wildcards/invariance, erasure and limitations; contrast valid/invalid snippets |
| HLD caching | Repeated lookup is expensive | Hit/miss trace, TTL, invalidation, stale reads, write policy, failure and workload trade-offs |
| HLD ticket booking | Two people try to reserve the last seat | Predict race, explain transaction/constraint/idempotency, retries, contention, recovery, trade-off and architecture; no fake reservation service |

Example rewrite: start with balance 100, A reads 100, B reads 100, A adds 10 and writes 110, B adds 20 and writes 120. The expected final balance if both increments are applied is 130, but the shown interleaving gives 120. Ask what disappeared; then introduce “lost update.” Explain that outcomes depend on transaction/isolation engine and exact statements; an atomic database increment or appropriate lock/transaction control differs from read-modify-write. Diagram step animation highlights the operation that just occurred and retains the prior values, with textual equivalent. Do not equate every isolation implementation or promise a universal remedy.

Pilot review: beginner can retell the example and answer a fresh follow-up without memorization; experienced reviewer verifies technical claims/code. Then audit every remaining unit, prioritize blockers/high-frequency learning routes, mark unchanged with explicit reason. For all 43 recorded answer reveals and current quiz sets, validate answer metadata, keyboard behavior, old anchors, optional reveal and independent quiz semantics. Keep the existing correct-answer mappings and persisted records. Changed public Notes text follows existing Knowledge review and version workflow.

### 8.4 V2 learning clarity gate and intervention design

Do not treat the generated Notes concept as final. Review a representative desktop/mobile reader individually with the owner. For each of the six existing pilots and every materially changed lesson, use a compact teaching-review rubric:

| Dimension | Required pass evidence |
|---|---|
| First 15 seconds | A new reader can tell what the lesson teaches and what to do next without internal terminology or extra onboarding. |
| Plain wording | Begin with a real problem, explain unfamiliar term at first use, use active verbs, examples and connected prose. No unexplained acronym, ambiguous “next” or needless label. |
| Diagram and code | Text points to exact visual state, trace and code; labels and expected outputs match; explain what changed and why, not merely animate. |
| Technical depth | Technical reviewer checks all retained definitions, prerequisites, invariants, caveats, code, complexities, failure cases and interview follow-ups; no hidden omissions, incorrect simplification or source loss. |
| Intervention | Student may predict/attempt; incorrect response triggers specific misconception explanation, smallest useful hint, retry and independent transfer. No mandatory interruption of reading, no answer reveal before intended attempt. |
| Comprehension | Student explains in own words and answers a new related question, not just repeats text; score reasoning accuracy and misconception, not only completion or time. |
| Visual hierarchy | One content focal area; stable reading column, meaningful interactivity, optional outline, no multi-card orientation puzzle. Verify mobile, both themes, keyboard, reduced motion. |

Record failures by content ID, severity, original claim, learner confusion, proposed edit, technical reviewer, answer/trace correctness and new observation. Revisit unchanged topics per V1 full inventory; a high-level rating is not evidence that a specific lesson is comprehensible. No new content engine, mandatory gamification or unnecessary feature scope. If confusion originates from poor copy or representation, fix that before adding animation.


### 8.5 V4 — CS Notes: The Engineering Library / design decision

**Decision (1 January 2027):** following the owner's request to update the plan after seeing the three CS Notes concepts, adopt the proposed engineering-library and editorial textbook visual direction. This extends §§8.1–8.4, not replaces their teaching, content or compatibility requirements. The new specifications apply to CS Notes only; the V2 homepage and V3 DSA Thinking directions remain untouched. Static light-theme desktop references are not proof of working animations, validated learning, mobile/dark readiness or release approval.

| Visual reference | Library ID | Actual surface / state |
|---|---|---|
| PrepStack CS Notes: Software Fundamentals.png | `libfile_652d27680aa08191a073390adeec5123` | Catalogue, `/notes` |
| Database concurrency: the lost update.png | `libfile_6325af0e61d88191bd7e8e67353d57d7` | Subject/section reader, `/notes/:subject` and `/notes/:subject/:sectionId`; mid-lesson worked example |
| DBMS transaction interview and knowledge check.png | `libfile_e8867771991c819181ca5845442c6cf7` | Same reader, anchored interview question / quiz and feedback state |

There are two existing page types and three visual concepts; the section contents, worked examples, interview questions and feedback are states of the reader, not new routes. Maintain both subject-default and individual-section URLs, all existing section IDs, topic fragments, links, SEO and Knowledge retrieval/citation compatibility. Do not move quizzes into a separate application or require completing a separate interactive course.

**Current inspection evidence:** the live `/notes` catalogue currently presents an understated heading and flat numbered rows rather than meaningful visual explanations of the subjects. In the sampled live DBMS reader, loading skeletons persisted during inspection; a fully loaded live article was not independently verified in this review. The repository's default-branch `client/src/pages/csNotes/Notes.jsx` and `NotesDetail.jsx` were read, along with actual route definitions. These establish current subject/section navigation, semantic search, reviewed-versus-legacy rendering, section summary and source metadata, inline diagrams, interview answer accordions, quizzes, signed-in/guest behavior, contextual Ask PrepStack and related links. The reader source uses a left section list, a central article, and on wide screens an additional right outline; many topics repeat definition/why/example/failure labels. Legacy topics use repeated boxed blocks. This makes navigation and reading unnecessarily mechanical for some learners. Preserve these capabilities while making explanations more connected, avoiding needless competing panels and overlabeling. Re-pin current HEAD, verify live loaded reader states and run baseline tests at R0; no unverified claim of latest complete content or production readiness.

#### V12 visual grammar and intent

- A subject directory is an editorial **engineering atlas**; a reader is an excellent technical textbook; a knowledge check is a focused learning intervention. Shared PrepStack colors, actual logo, navigation, tokens and keyboard behavior; not a visual copy of the DSA Thinking module.
- Warm ivory paper-like surface in light theme; warm charcoal surface in dark; amber ink/selection/control accents, sufficient contrast and a neutral reading plane. No glowing background behind long prose, gratuitous 3D, generic bento cards, decorative counters, heavy borders, repeated pills or needless status text.
- V12 Core (133 principles), Guidelines, Guide 2/4 and applicable Appendix C/D govern the screen. Choose relevant V12 IDs by intent (Persuade + Find on catalogue; Read + Operate in reader; Operate + Evaluate in knowledge checks), log specific applied rules and preserve all mandatory baseline accessibility, motion and engineering requirements.
- Use actual Geist/Geist Mono and shared typography unless a separate licensed editorial display face is explicitly approved; serif treatment in the previews is a direction for restrained display headings only, not a mandate to alter body fonts or to load a costly new font. Keep paragraphs, technical labels, code and controls optically aligned and very legible. Consistent single global nav and one optional section outline, no conflicting subnav between the three mockups.
- One main reading column about 55–70 characters wide (wider visual plate only when it needs the space); typical 16–18px body, ~1.6–1.8 line height, meaningful section spacing, sufficient secondary/meta size, actual measurement at phone/desktop/text zoom and both themes. Use headings and whitespace for hierarchy, not a wall of cards. Clearly distinguish definitions, examples, mechanisms, code, caveats, and interview questions without reusing the exact same block template for every concept.
- Prose and diagrams are content, not decoration. Introductory diagrams must be technically correct, labelled and purpose-driven. A small artistic book-stack motif is optional and theme-responsive; use only approved original/licensed artwork, avoid carrying terminology or answer evidence solely in the art. No invented statistics or check claims. Native text/accessible diagram alternatives are essential.

### 8.6 V4 — CS Notes catalogue / editorial atlas

**Goal:** a new student understands the five subjects and chooses one quickly; a returning student finds an exact topic or question immediately. Preserve `/notes` and actual underlying subject slugs `os`, `dbms`, `cn`, `oops`, `hld`. No new separate subject routes for foundations vs cases; system design retains existing both groups and full case content.

1. **Opening:** compact CS Notes label, expressive editorial headline “Understand how software works.” and concise promise “Build the fundamentals behind real engineering interviews.” Direct search in the first screen: “Search concepts, e.g. database index”. Do not duplicate the global navbar search or make both controls identical in scope without a clear label. Preserve existing subject filtering, query debounce, subject discovery and semantic results (“Related by meaning” or plainer “Topics matching your search”), actual links, cancellation and errors. Fix stale result race by verifying identity of request before displaying, if reproduced; use existing knowledge service, no new RAG engine.
2. **Distinct atlas composition:** a featured broad Database Management Systems (DBMS) editorial spread, and four balanced but individually illustrated subject blocks below, separated by fine rules. Each block is an accessible full meaningful link with subject name, concrete question, correct light/dark technical schematic and clear entry arrow/label. Keep all five discoverable and equally reachable; featuring DBMS is a visual choice, not a prescribed learning order nor claim of user preference. Other subjects must not become tiny secondary items. If owner review favors another primary subject, swap feature without changing canonical routes.
3. **Plain-language subject promises:** 

| Subject | Learner-facing question | Diagram concept / retained depth |
|---|---|---|
| Database Management Systems (DBMS) | How does a database find the right data and keep it correct? | A tiny relational table and an accurate index lookup; preserve SQL, relational modeling, keys, normalization, indexes, transactions and other canonical sections. |
| Operating Systems | How does a computer run many programs? | CPU with scheduler and distinct processes/threads and memory relationships, not an inaccurate connection diagram; retain scheduling, synchronization, memory, file systems and all sections. |
| Computer Networks | How does a request travel across the internet? | Client, network path and server with clearly labelled direction; retain layered protocols, TCP/IP, DNS, HTTP/TLS, routing and sockets. |
| Java & OOP | How do objects organize and reuse code? | Labelled class/instance relationship or valid UML-like inheritance sketch; retain existing Java/OOP curriculum, design, generics and technical caveats. |
| System Design | How do we build reliable systems at scale? | Client, load balancer, service instances and data store with accurate flow; retain HLD foundations + 12 cases where current inventory confirms, all existing architecture depth. |

4. **Technical correction in the concept:** the DBMS mockup labels a sketch “B-Tree” with repeating separator keys and leaves containing 104–105 while its table shows only 101–103. Do not implement this literally. Either a consistent small B-tree with nonduplicated keys and correct search semantics, or clearly label a pedagogical B+ tree index with table rows 101–105 (or expressly identify the table as a partial visible excerpt), correct separator/leaf routing and data pointers. Explain what the index is for in the accessible text, no promise of universal query complexity or speed. Validate every subject schematic (connections, labels, arrows) against source/technical review. Artwork changes on theme without relying on newly fetched proprietary diagrams.
5. **Useful metadata:** retain real section/topic counts, estimated reading time and last technical self-check metadata when returned from current API; place discreetly next to subject, not giant metrics, fake numbers, mastery or claims of independent review. Loading shows limited skeletons without blocking subject links; if API fails state unavailable rather than show guessed numbers. Any Resume action derives from actual existing user-scoped evidence; no invented reading state, no new tracking requirement.
6. **Ask PrepStack:** retain searchable/queryable content and current sign-in/access rules. Keep bottom contextual question entry as a meaningful secondary action (“Have a question? Ask PrepStack”), preserve actual citation and error/empty/pending behavior. Do not promise verified knowledge if retrieval is unavailable, no artificial new chat surface.
7. **Responsive and states:** desktop atlas has an intentional asymmetric feature + two subject columns, phone content reflows into illustrated full-width rows, no overflow or hidden subjects; search stays visible early, clear no-match, loading, semantic failure, exact results, cancellation, filter reset and back navigation. Preserve actual reading/subject links, global search shortcuts, theme and auth. Provide complete content immediately; cinematic accents never delay interactions.

### 8.7 V4 — CS Notes reader / interactive technical textbook

#### 8.7.1 Reading architecture and navigation

- Keep existing subject picker, previous/next section, contents, active section, read time, last self-check, report-a-mistake, citations and contextual cross-module links. Source data and section order remain canonical. The mockup titles in the sidebar are illustrative; rederive exact real names/IDs at HEAD, not hardcode them. Do not introduce a new third permanent reading sidebar.
- Desktop: compact left contents rail with subject switcher and “All subjects”; selected section expands related topic anchors if feasible without duplicating canonical lists. Main reading canvas, clear breadcrumb, actual section title as H1, concrete topic heading as H2/H3 in semantic order. An “In this section” control offers the optional real outline, preserving all anchors (including old diagrams/topics/mistakes/questions/quiz/keep-going hashes). Optional popover/drawer with accessible focus, not a compulsory right rail. Keep wide central area for complex visual plate/table with contained overflow if necessary; paragraphs remain comfortably measured.
- Mobile: compact context and clearly labelled Sections control using existing drawer semantics; subject switcher, same content and anchors. Inline outline or accessible disclosure, stable back navigation, current section context, keyboard/touch and orientation. Sticky control only when genuinely useful, never obscure content, no buried previous/next, no open-on-load overlay. Local horizontal scroll only for genuinely wide diagrams/tables/code; text and controls reflow. Verify safe-area, zoom and deep links below floating navbar.
- Section title, real subsection index and estimates are helpful orientation; no duplicate CS Notes headings, repeated chapter badges, false reading completion or oversized typography that pushes the key question offscreen. Keep actual source/check date interpretation: previous self-check is not independent peer review or proof of interview readiness. Keep report/contact and sources; preserve guest notice for quiz score and My Plan behavior.

#### 8.7.2 One continuous lesson, not a pile of blocks

Keep all existing assertions and nuance. The content review in §§8.1–8.4 must address reviewed and legacy schemas without a destructive rewrite. A presentation adapter may group fields and retain original content IDs/anchors; no blind normalization that drops legacy fields, examples, flow, conditions, traps, interview answers or follow-ups. Teach in connected order:
- State a concrete question, problem and stakes; explain what a term means in ordinary English before formal definition when possible.
- Show the smallest correct example, what happens and why; connect explanation to inline diagram or trace with the same values and terminology.
- Compare normal vs failure behavior; show the relevant mechanism, constraints, guarantees, caveats, trade-offs and use cases. Preserve precisely defined vocabulary, formal properties, proofs/complexities and real-world distinctions.
- Add code/query examples only when helpful, connected to the example; label language, expected result, error/deviation and explanation. Preserve syntax highlighting, copy confirmation and readable code in both themes. Do not claim to execute a snippet; existing modules (e.g. SQL) provide actual supported practice instead of a fabricated runner.
- Invite optional prediction/check, interview explanation and harder related scenario; preserve existing questions, answer reveals, quizzes, related links and sources. No compulsory multi-step wizard or new route for each fragment. Optional advanced expansion is discoverable but core failure cases/requirements must remain visible. Appropriate teaching variation by concept: code for generics, packet flow for networks, concurrency trace for DBMS/OS, architectural diagram for HLD, static diagram when interactivity adds no value.

#### 8.7.3 Flagship pilot — lost update interactive plate

Use §8.3 canonical teaching scenario. This is an illustrative allowed read–modify–write interleaving, not a universal claim about SQL isolation or the current production quiz. Adopt the picture's lane-based timeline, not a fixed screenshot. Question: “Why can a database lose an update?” Introduce two separate users/transactions reading the same initial account balance (₹100), then performing read–modify–write of computed values. Make explicit the hypothetical concurrency behavior permits the demonstrated stale overwrite; show writes as committed/visible according to the chosen simplified model, not treat all uncommitted writes as globally visible. Clarify the model, then discuss actual isolation, database engine semantics, statement shape, commit/locking and write-conflict behavior. The shown arithmetic is:

| Step | Transaction A | Transaction B | Stored balance under illustrated model | Learning prompt |
|---|---|---|---:|---|
| Initial | — | — | ₹100 | Two independent deposits should both be retained. |
| 1 | Reads ₹100 | — | ₹100 | Which number did A read? |
| 2 | — | Reads ₹100 | ₹100 | Does B know A's intended change? |
| 3 | Writes computed ₹110 (+₹10) | — | ₹110 | A's change is applied in this model. |
| 4 | — | Writes computed ₹120 (+₹20) from stale read | ₹120 | What happened to A's ₹10? |

Expected serial/atomic total after both increments: ₹130. Illustrated final stored total ₹120, lost ₹10. Introduce the term “lost update” after the intuitive observation. Step 4 shown in mockup, but initial screen starts before result; never spoil prediction. Prior operations stay visible for context, future operations and final answer hidden or clearly unrevealed until appropriate. Prev/Next/Replay or Reset controls have deterministic state and proper bounds; Next disabled at final unless changed to labelled next learning action. Current operation, affected value and stored balance update atomically; timeline emphasis follows. On mobile use a stacked step trace with precise chronological order, not a shrunk unreadable desktop table. Text equivalent and short state announcement. Relevant input options only if validated finite states; no arbitrary query execution.
 
Retain granular isolation mechanisms and prevention explanations, including why atomic increments (`SET balance = balance + amount` where supported and appropriate) or adequately scoped locks/concurrency control can avoid the stale-read overwrite; isolation levels and database implementations differ. Contrast atomic single statement vs transaction encompassing read/write; account for optimistic concurrency conditional update and retry where applicable, costs, deadlocks, contention and transaction aborts as relevant. Avoid claims that any transaction automatically fixes the anomaly, that a universal isolation level guarantees behavior across engines, or that the simple illustration models all database visibility. Demonstrate corrected path with actual coherent trace, and compare dirty read/non-repeatable read and other phenomena only with correct definitions. Preserve existing advanced discussion, sources and cross-questions. No new interactive database service.

#### 8.7.4 Subject-specific active visual pilots

Extend §8.3 six pilot topics and §8.1 inventory of 127 baseline mapped diagrams. Not all 127 require animation. Select interaction only if it reveals a useful causal or state transition; static text, tables and diagrams remain valid. Every pilot identifies exact current content ID and original referenced diagram, glossary, model assumptions, finite state/trace, learner prediction, misconception-specific feedback, relevant variant and reviewer.

| Pilot | Visual scene / learner action | Required accuracy and depth |
|---|---|---|
| DBMS lost update | Two-lane trace with prediction and alternative prevented path | See §8.7.3; write assumptions, actual engine caveats and no result before prediction. |
| OS counter race | Two threads read/modify/write a shared variable; compare mutex or atomic operation | Distinguish scheduler interleaving from simultaneous execution; thread safety, memory semantics, atomicity and synchronization overhead. |
| Computer networks HTTP/HTTPS/TLS | Browser sends request through the network; show what observer sees at each stage | Sequence TLS handshake at the appropriate protocol model, certificate validation/identity trust, encrypted application data versus exposed metadata; don't overclaim privacy. |
| Java generics | Compare a type-restricted container with invalid insertion; inspect why a snippet is invalid | Actual compile-time guarantees, invariance/wildcards, type erasure and limitations; no simulated compiler claim without supported execution. |
| HLD caching | Request arrives, cache hit/miss, fetch origin, TTL expires, inspect stale state | Correct cache key and workload, latency estimates only with assumptions, TTL vs invalidation, stampede/staleness, write policy and failure trade-offs. |
| HLD ticket booking | Competing requests for one seat, predict who succeeds; replay safely controlled flow | Transaction/unique constraints/locking and conditional update assumptions, retries/idempotency, retries after ambiguous failure, contention and recovery; bounded pedagogical sim not a real booking service. |

Use shared deterministic model/render separation from §10.2 where applicable but no dependence on DSA-specific domain state. A pure step model and validated data define semantics; animation never determines answer, persisted score, or state. Golden traces, boundary inputs, text equivalent, reset/cancellation, no timers unless explicitly enabled. Inventory all diagrams including static/caption accessibility, preserve originals/anchors until compatible replacement is verified. Test every modified example; record those intentionally unchanged with reason.

### 8.8 V4 — Interview and knowledge-check state

The third reference belongs to the same reader, not a separate examination app. The purpose is retrieval, explanation, and targeted correction—not memorizing a canned answer or filling a dashboard. Preserve the actual reviewed section interview question accordions, answers, follow-ups (including legacy fields), Quiz behavior, grading, guest notice, saved authenticated evidence, existing Knowledge IDs and links. Do not introduce unsupported typed-answer grading, mandatory AI assessment, remote code runner or new schema without approval.

- Interview question heading and one concrete prompt near relevant concept, e.g., “Why can a read–modify–write operation lose an update?” Ask the student to think or explain aloud before optional “Reveal sample answer”. The sample answer should be useful in an interview, technically correct and paired with why + common follow-up; no insistence on verbatim memorization. Preserve all currently accessible answers and source information. Reveal control is native accessible disclosure/accordion with expanded state and focus; collapsing/revealing doesn't mutate quiz answers or reading progress.
- “Check your understanding” shows one focused question in current supported quiz format; existing question navigation, total, answer selection, check/continue, review, score completion and guest status remain truthfully derived. For the illustrated proposed lost-update question, given A and B both read ₹100, then A writes ₹110 and B overwrites with ₹120, actual answer ₹120 with ₹130 as the misconception (expected sum). Use only after confirming content and schema; explicitly state writes are applied as shown and the question is about that permitted interleaving. Don't treat mockup as a released quiz record; validate, preserve released answer mapping/version semantics and compare existing tasks before adding/changing one. If current content cannot support it, use a validated existing question with the same visual structure.
- Unanswered: neutral options, no answer cues, clear controls. Selected: immediately reflect selection, no correct/incorrect marker before the existing check event. Checked correct: concise why it works and explanation of close alternatives. Incorrect: label “Not quite”/“Incorrect” with visible status and specific misconception; e.g., “₹130 is what should happen if both deposits are applied. B actually wrote ₹120 from its earlier read, overwriting A’s update.” Clearly identify correct answer when the actual grading policy allows reveal; if reattempt before reveal is supported, provide a smallest hint rather than leaked answer. No shake, punishment, forced restart or gamified confetti.
- Offer “Try another example” only when a validated question/variant and appropriate support actually exist, otherwise review example, try supported next question, or read next section. “Continue reading” is nonblocking and does not falsely mark quiz complete. Inline intervention flow: confusion -> concise misconception -> return to exact relevant trace -> optional fresh example -> independent follow-up. Never loop user indefinitely or hide technical depth. Preserve no-auth/signed-in behavior (if guest score not persisted, honest sign-in notice), no fake evidence or automatic scheduling changes. Existing supported retry/attempt/version rules govern persistence.
- Ask PrepStack and Sources and review remain optionally accessible just after content, not a modal takeover; retain current contextual subject selection, citations and errors. Referring to generated answers as sourced requires actual retrieval evidence. Preserve previous/next section and cross-links; don't replace real reading actions with generic “done”.
- Mobile controls use accessible labelled radio inputs, visible error feedback, no clipping or horizontal overflow, focus predictably on next question/status where appropriate, no scrolling away from selected answer. Announce status and preserve user input on network/loading interruptions and navigation within supported behavior.

### 8.9 V4 — CS Notes motion score / micro-interactions

**Editorial calm and active causal explanation.** Motion should make a complex concept easier to understand; cinematic touches are for arrival and section transitions, never a distraction from study. Keep §6 motion engineering contract, §14 budgets/accessibility and current shared library/tokens. No added dependency solely for the previews; reuse CSS/native scroll and existing Motion primitives, with single motion owner per element. No scroll-jacking, pinned reading, cursor replacement, animated paragraphs, indefinite loops or mandatory autoplay. First paint presents content and usable routes; never hide needed reading under entrance effect. Static equivalent for all visuals, prefers-reduced-motion support and low-device tier.

Suggested starting values, subject to measured refinement and existing motion tokens: editorial entry 180–300 ms, 6–12 px max movement and optional 35–55 ms stagger for noncritical illustration accents; quick interaction 90–160 ms, disclosure 160–240 ms; restrained selection spring (stiffness ~260–350, damping ~26–34, mass ~0.8–1.0), no overshoot in data labels. Theme paint 160–240 ms but legibility and semantic styles immediate. No number count-up for exact stored values.

| View / trigger | Choreography / sequencing | Safeguard and reduced variant |
|---|---|---|
| Catalogue entry | Heading/search/subject links visible at first paint; short subtle art settle; fine line traces around feature motif if useful; later subject art settles as naturally entering viewport. | No hidden search or subjects; no above-fold loading due to animation; optional low-amplitude bounded parallax only on nonessential catalogue artwork, off on mobile/low capability/reduced. |
| Subject hover/focus | Amber ink/arrow shifts subtly; technical illustration may emphasize one useful component without implying state change. | Touch/keyboard equivalent; no layout jump, no hover-only links; instant reduced. |
| Semantic search | Text updates immediately, pending indicator reflects request, matching list appears with small transition when actual results arrive. | Abort/ignore stale responses; no animation-dependent search or delayed error; reduced instant. |
| Contents and section change | Active line/indicator spring moves to actual selected section, short transition of already available content; native hash scroll and existing navbar offset. | No blank article or scroll trap; Back/deep-link restore, focus preserved, mobile drawer dismisses correctly; reduced no smooth scroll. |
| Lesson scene | State model updates immediately on explicit step; relevant read/write/thread/node/edge highlighted, line/marker moves to correct stage, numerical state and explanation update together; after final step optional gentle result emphasis. | Previous/reset retarget and cancel visual, rapid taps deterministic, no automatic advancement; labels/text equivalent, reduced instant. |
| Code and diagrams | Explicit trace action highlights corresponding code line/operation; figure zoom/disclosure if appropriate, copy gives restrained visual and accessible status. | No fake execution, no persistent glow, no hover-only caption, no layout overflow; reduced no movement. |
| Interview answer reveal | Expand only on request, answer visible immediately with calm transition of layout/opacity and focus. | Reversible, no answer leak in collapsed state, no progress mutation; reduced instant. |
| Quiz choice / checked answer | Immediate neutral selection; actual check updates semantic status, subtle check/rule emphasis; misconception feedback appears inline and CTA remains clear. | No shaking, fireworks, fake success, delayed grade, or unrequested autoscroll; reduced static status. |
| Next section / related link | Arrow presses gently; native routing and associated loading/error; actual new heading receives focus according to current accessible routing policy. | No masking navigation latency; no extra gate. |
| Theme / shared controls | Keep actual shared nav, keyboard focus immediate, short coordinated surface/ink transition, press/hover responsive. | Both themes maintain contrast, no flashes or blurred prose, reduce motion. |

**Production choreography proof:** storyboard and record (1) catalogue search and subject entry, including loading/error; (2) subject switch/contents/deep link and return; (3) lost-update prediction -> next -> previous -> reset -> corrected trace -> technical explanation; (4) code/diagram controls; (5) interview reveal -> quiz selection/check -> explanation -> supported next action; (6) mobile drawer and reader / both themes / reduced motion. Verify real state, rapid input reversal, keyboard, touch, native scroll and network interruption. A static screenshot is not acceptance for motion; records must be captured from actual prototype/build. Do not animate every line or make per-lesson motion divergent.

### 8.10 V4 — CS Notes implementation, preservation and acceptance

R0 inventory current routes, content grouping and counts, section IDs, old anchors, diagrams, code/table presentation fields, quizzes/answer metadata, Knowledge/semantic search links and auth rules. Current reported baseline: five subjects, six content groupings, 66 sections, 467 topics, 127 mapped diagrams, 130 structured presentation fields (102 code spans, 2 tables, 43 answer reveals), plus existing historical quiz/Knowledge counts requiring rederivation. Preserve everything unless a specific technical correction is reviewed and versioned as required. Actual source and current baseline prevail over historical counts or mockups. No deletion of original deep content, no silent change to quiz grading/auth/persistence, no fabricated “verified” status. Keep search/Ask services, current notes hooks/data, presentation helpers and quiz components. Do not rewrite unrelated modules, introduce a paid service or alter existing data ownership.

Recommended R4/R5 work slices:
1. Shared design tokens/navigation + atlas pilot/search states; inventory and annotate all content/parity.
2. Reader outline/layout and reviewed/legacy presentation compatibility, existing deep links and mobile drawer.
3. Six pilot units from §8.3 with connected copy, figures, accurate code and checked transitions; prototype interaction before scaling.
4. Interview disclosure/check/feedback and source/related links with existing supported state; test guest and authenticated flow.
5. All remaining content dispositions/targeted corrections, static/interactive diagram inventory and QA; no wholesale rewrite; technical reviewer and source provenance.
6. Full accessibility, device/theme performance and regression evidence, learner observation and corrective passes; owner sign-off as part of G3/G5/G6.

| Acceptance dimension | Required proof |
|---|---|
| Catalogue | Five real subject links, six content groupings reachable; actual summary loading/error/search/semantic/no results and valid context links; accurate labelled diagrams, no invented stats, correct DBMS index reference; desktop/mobile both themes. |
| Reader | All canonical sections and topics reachable, route/hash restoration, correct title hierarchy and side/drawer controls, actual previous/next, source/check date/report, no obligatory third panel; legacy fields and reviewed presentation preserved. |
| Teaching / content parity | Every topic disposition recorded against original fields, all existing technical claims/depth with any proposed corrections explicitly reviewed, current counts reconciled, valid code and diagrams, 6 pilot examples and follow-ups verified. |
| Interactive diagrams | Deterministic golden trace; lost-update example 100→100→110→120 with expected 130 and explicit assumptions; component names, values and operation order accurate; model vs animation independent, text fallback, step/reset/reversal, no arbitrary code. |
| Assessment | Original interview answers/follow-ups and quiz metadata accessible; supported status, genuine correctness/review, no cue leakage, existing signed-in/guest score semantics, targeted feedback not fabricated; new illustrative items validated/versioned and not assumed already released. |
| Knowledge and links | Actual old anchors/IDs, Knowledge source mappings and semantic search, Ask PrepStack availability/citations/errors, report and contextual related practice preserved; no unsupported RAG claim. |
| Motion | Real clips of storyboard events in both themes, reduced/low capability and mobile, responsive spring and scroll effects, no scroll trap or delayed essential content, no state driven by animation. |
| Accessibility and resilience | WCAG-oriented manual/automated checks per §14, contrast/focus, keyboard, text and zoom/reflow, drawer and announcements, loading/error and network interruption, no horizontal document overflow. |
| Comprehension | Actual novice pilot can explain problem, trace causes and effect, define term correctly, answer a fresh question and find advanced depth without help; experienced reviewer checks caveats/implementation trade-offs. Compare baseline and revised study, record misunderstanding and repeat failures; no unsupported claims of MAANG readiness. |

V4 adds design/detail within R4/R5, G3 and G5/G6. Re-estimate after baseline/pilots; no new phase. For all 66 sections/467 topics at baseline, apply §8.4 rubric and retain complete content review; correct high-risk misconceptions first, don't use polished typography or visual inspection as substitute for proof. All five subjects and HLD cases receive the same editorial quality while visual teaching form differs according to content. Verify actual dark/mobile designs and interaction clips before final approval; normalize global chrome across three concepts. The owner requested recording the direction, not publication or execution. No scope creep outside Phase 9.0–9.3.


### 8.11 Owner-confirmed 9.2 execution plan — 1 January 2027

**Decision and scope:** retain numbering. 9.2 is CS Notes; the ten newly supplied DSA images are saved for 9.3. The three subsequent CS Notes images are the 9.2 reference set. This is planning authorization, not permission to begin production changes or release. Preserve the approved homepage, floating navbar, menu/profile/theme behavior and Geist/Geist Mono. The serif wordmarks/headings and alternative navbars in the concepts do not override the owner's existing decisions. Sections 8.1–8.10 remain binding; this breakdown makes their delivery concrete.

**Reference mapping:** `phase9-inspiration/cs-notes-v5/03-engineering-library.png` guides `/notes`; `02-reader-lost-update.png` guides a reader's worked-example state; `01-interview-check.png` guides interview/quiz feedback within that same reader. They do not create three separate applications. Keep `/notes/:subject` and `/notes/:subject/:sectionId` plus their existing hash links. The ten DSA references and their source hashes are retained separately under `phase9-inspiration/dsa-v5/` for 9.3.

**Current local source inventory, recounted during planning:**

| Subject | Sections | Topics | Diagrams | Quiz questions |
|---|---:|---:|---:|---:|
| Operating Systems | 11 | 84 | 11 | 55 |
| DBMS | 10 | 76 | 16 | 50 |
| Computer Networks | 10 | 70 | 12 | 50 |
| Java & OOP | 12 | 76 | 4 | 60 |
| System Design, both existing groups | 23 | 161 | 84 | 115 |
| **Total** | **66** | **467** | **127** | **330** |

These are source counts, not a live Atlas query or a new content-review claim. Preserve the six existing content groupings, including HLD foundations/cases. Evidence: `docs/content/checks/phase92-refinement-plan-output.json`. Re-pin content/ID/anchor/quiz/Knowledge hashes before implementation; rederive the current Knowledge-unit count rather than copying a historical number. Existing diagram bindings, structured presentation metadata, legacy support and paragraph helpers are useful foundations, not work to throw away.

| Order | Work package | What we will build and why | Acceptance |
|---|---|---|---|
| 1 | Preservation and gap map | Inventory every topic, diagram, code/table field, interview answer, quiz and route. Classify each topic Keep / Simplify / Restructure / Deepen / Correct with an explicit reason. Inspect the existing reviewed/legacy renderers before changing them. | All current units accounted for; no missing field, changed ID, lost caveat or silent quiz change. Baseline is reproducible. |
| 2 | Engineering Library | A clear catalogue opening and scoped search, featured DBMS spread and four illustrated subject entries. Use the supplied atlas composition and actual subject routes, metadata and access rules. Technical illustrations use accessible live labels. | Five subjects equally reachable; real loading/error/empty/search states; no guessed counts or fabricated resume state. Preserve existing semantic search/Ask contracts. |
| 3 | One coherent reader | A stable readable column, wider technical plates, one optional desktop contents area, mobile contents drawer and compact within-section outline. Combine topic explanation into a connected lesson rather than repeating a box/label pattern mechanically. | Existing subject picker, active/expanded section, previous/next, sources, report action, self-check meaning and old anchors work. No permanent competing third panel. 64ch is the shared starting role, calibrated within the V5 55–70ch range. |
| 4 | Flagship worked example | Build the DBMS lost-update pilot first: precise chronological lanes, prediction before result, manual Previous/Next/Replay, stored value and corresponding explanation. Provide a prevented-path comparison with explicitly stated assumptions. | Start before the answer; trace state, label and operation update together; no automatic advance. A text equivalent and stacked mobile chronology are complete. Review actual database/statement/isolation caveats against primary sources before changing claims. |
| 5 | Five further pilots and full content pass | OS counter race; networking HTTP/HTTPS/TLS; Java generics; HLD cache hit/miss; HLD last-seat booking. Then finish all remaining topic dispositions and diagram checks across the complete inventory. | Interaction only where it explains a cause/state change; static figures remain valid. Retain normal path, failure cases, guarantees, trade-offs and harder interview follow-ups. Every edited technical example has a checked model/source record; not all 127 diagrams need animation. |
| 6 | Interview and knowledge checks | Integrate try-first interview answer disclosure, existing quiz selection/check/retry/score, useful misconception feedback, sources and contextual Ask in the same reading flow. | Selection is neutral until the existing check action; wrong/correct status is explicit and not colour-only. Keep original IDs, scoring, guest/auth/account boundaries and saved evidence. New illustrative checks are not silently added to persisted quiz scores. Offer another example only when an actual validated variant exists. |
| 7 | Purposeful motion and responsive polish | Apply the Notes motion score below; align headings, code, diagrams, sidebars and next actions across light/soft-dark and narrow/wide layouts. Keep controls responsive during transitions. | No marketing-style cinema on reading prose, no moving paragraphs or blocked reading. Native scroll/zoom, visible keyboard focus, reduced-motion equivalent, readable labels/code and reliable scrolled drawer/anchor offsets. |
| 8 | Verification and handoff | Verify changed rendering/model behavior with focused tests, browser evidence and actual source/ID parity. Review the diff and update the existing records last. | No data/progress loss. Record actual results separately from unobserved human/phone/performance outcomes. Obtain owner review of the working pilot before broadly replicating its interaction pattern; final publication remains a separate decision. |

**Implementation sequence:** baseline → catalogue/reader shell → DBMS working pilot and owner review → five other subject-specific pilots → full 467-topic / 127-diagram audit with targeted changes → checks/motion/accessibility → closeout. The six pilots do not replace the full review, and full review does not mean rewriting already-correct material. Keep code changes localized and reuse the installed stack.

#### Reference corrections and conflict resolution

- Use the actual PrepStack logo, Geist fonts, tokens and approved floating navbar. Do not copy inconsistent screenshot headers, serif body text or tiny mockup-sized labels.
- The DBMS catalogue drawing needs correction before implementation: use one internally consistent, correctly labelled index illustration and matching table keys, as required by 8.6. Do not ship the mockup's literal B-Tree labels/data merely because they look attractive.
- The reader image is a completed trace, not the initial state. Its stored outcome is conditional on the stated simplified stale-overwrite model; explain actual engine/isolation/statement differences. A transaction by itself is not presented as a universal remedy. Section names in both sidebars come from the real catalogue.
- The quiz image shows feedback after checking. Selecting an option alone must not expose correctness. Preserve the existing grading action and guest/authenticated behavior; the new pilot's check is distinct from existing saved quiz evidence unless deliberately versioned.
- Use short, connected paragraphs and plain wording, while preserving technical terms, mechanisms, counterexamples and interview depth. Optional advanced disclosure must not hide essential prerequisites or failure cases.
- `Notes.jsx` currently starts/cancels semantic requests but does not check a request identity before committing results. Record this as a source-observed race risk; reproduce it with controlled responses before claiming a runtime bug or choosing its localized fix. Preserve the existing debounce/quota/service rather than add another search backend.

#### 9.2 motion storyboard and timing

This follows V12 Read/Operate intent and V5 8.9. It does not reuse the 2.2-second landing scene. Timing is calibrated against actual existing tokens; approved navbar/theme timings remain untouched.

| Moment | Planned motion | Timing / safeguards |
|---|---|---|
| Library arrival | Subtle illustration/rule settle; headline, search and subject links immediately present | 180–300ms, 6–12px at most; optional noncritical art accents 35–55ms apart. No moving body copy. |
| Subject action | Small ink/arrow response and clear focus | About 90–160ms visual feedback; immediate navigation/state. Touch and keyboard equivalents. |
| Search | Actual pending/results/error state, restrained list transition if useful | Preserve existing request debounce; no artificial wait, stale result or animation-driven fetch. |
| Contents/drawer | Active indicator follows the real section; anchored drawer transition | Existing shared quick/disclosure tokens, around 160–240ms where appropriate; focus restoration, hash offset, rapid reversal and reduced motion. |
| Manual diagram step | Model changes immediately; relevant marker/operation follows with bounded movement | About 180–300ms or calibrated restrained selection spring; exact labels/values never count up. Previous/Reset can retarget mid-motion. |
| Answer/quiz | Neutral selection, requested disclosure, inline status and explanation | Roughly 160–240ms disclosure; grade/state immediate. No shake, confetti, automatic advance or unsolicited scroll. |
| Sources/Ask/next | Quiet optional disclosure or native link | No covering the article, invented loading or forced interaction; preserve citations, errors and contextual subject. |
| Reduced/compact | Static state or instant equivalent; mobile chronology instead of shrunk desktop timeline | Remove spatial decoration; preserve controls, text alternatives, supported zoom and safe areas. |

**Verification scope:** full inventory/legacy-field parity; concept-to-diagram placement and old `#diagrams` links; all modified golden traces and boundary states; quiz/question/answer hashes and existing account semantics; source/Ask/search availability and controlled stale-response scenarios; loading, failed, empty and resume states only where supported. Inspect actual light/dark desktop/mobile, keyboard, text zoom, focus, native anchors, rapid step/reversal/reset and live reduced-motion changes. Run relevant Notes/diagram/quiz/model tests, client lint/build and targeted server tests if their contracts or public content change. Content corrections require primary sources and the normal governance checks. No unrelated full planner reruns for CSS. Physical-device checks, independent technical/human learning review and measured field performance remain separate and must not be fabricated.

**Knowledge/release boundary:** no embedding refresh for CSS/presentation alone. Changed public lesson text/URLs requires the existing reviewed Knowledge/SEO export and stable-ID/diff checks, with live ingestion separately approved. No paid provider calls, production seed, new schema/progress API, scheduler/Today change or deployment in planning or styling. 9.3 references are retained, not authorization to implement DSA in the Notes pass.


## 9. 9.3 — DSA Thinking: product and information architecture

**Purpose:** Teach pattern-wise DSA, recognize unfamiliar questions, reason from constraints and structure, build the algorithm, implement it, explain correctness and complexity, distinguish near-miss patterns and perform under interview conditions. Beginner → advanced transfer; not just a problem list, not a second DSA sheet. The central unit is not an isolated algorithm fact but **specific clues + conditions → candidate strategies → reasoned choice → implementation → transfer**. Topic-wise is an accessible entry for beginners; clue-based recognition and uncued mixed practice are mandatory complements. Never teach “keyword X always means pattern Y.”

### 9.1 Six mental surfaces; reuse existing routes

| Surface | Actual route / behavior | First impression and primary action |
|---|---|---|
| DSA Thinking home | `/dsa/thinking`; existing topic catalogue and property/clue view in same index | “Learn how to approach new DSA problems.” Resume / Start learning; option to browse topics, not competing dashboard metrics. |
| Start / guided entry | `/dsa/thinking/start` | “New to DSA? Begin here.” Pick level or optional short assessment, show next recommended topic with reason, skip available. No compulsory diagnostic or new onboarding maze. |
| Pattern guide | `/dsa/thinking/:patternId` | Topic + one question, one central teaching scene and next action. Prerequisites and compact optional outline. |
| Practice catalogue | `/dsa/practice` | Choose “Practice this pattern” or “Try mixed problems”, clarify guided vs independent vs transfer. Search/filter existing tasks, preserve all sets. |
| Practice task | `/dsa/practice/:taskId` and existing mixed-session behavior | First show problem without answer cue. Main question, choice/response, check/continue, hint on request; scratchpad optional. |
| Progress/evidence | `/dsa/thinking/progress` | What was attempted, what evidence shows, what needs practice, why the recommendation and next action. No invented mastery score. |

Keep index property explorer as linked optional alternate view (query/aliases preserved), not a second mandatory catalogue or inaccessible third hierarchy. Verify current route precedence and exact parameter identifiers at pinned HEAD before edits, never reroute old links incorrectly. All 35 guides, 15 topic areas, similarity comparisons and all existing discovery methods stay. Actions in context (e.g. from a sheet problem) lead to the most useful relevant guide only if mapping is grounded.

### 9.2 Learning paths and simple UI contracts
- First-time learner: one sentence explaining Pattern Recognition (“Recognize the kind of approach that fits a problem, even if you've never seen it before”), start with basic array/complexity/prerequisite topic per existing path, one example immediately. Show recommended next step and why, plus topic browse and optional assessment.
- Returning learner: resume actual guide/task/attempt if available; otherwise say what was last known, not “resume” to fabricated progress.
- Learner stuck on unfamiliar problem: browse by structural clues (contiguous? sorted? repeated work? counts? overlapping subproblems? graph edges? constraints?) and compare candidate patterns. Explain useful conditions, what rules out candidates and where guessing fails.
- Advanced learner: jump straight to comparisons, independent/mixed/transfer practice, implementation and follow-ups. No forced elementary sequence.
- Guide: compact heading + actual objective; a focused example with narrative beside it, no side-by-side forest of tools. On desktop a reading column with one meaningful visual, outline optional; mobile single column with step controls next to scene. Provide clear “See code”, “Try another problem”, “When this fails” targets; do not hide necessary reasoning behind tabs. Show concise step name and position only when sequence is real.
- End of guide: recall in own words, predict a variation, compare similar pattern and independent question. Progress reflects separate evidence, not completed scrolling.
- Practice: minimize chrome; no pattern label in uncued mode except deliberately selected guided context. All answers/hints/why-not explanations accessible at appropriate state. No arbitrary mandatory timer; if existing timed mode, opt-in and explain behavior.

### 9.3 V2 DSA Thinking design sign-off and first-value walkthrough

The prior generated screens illustrate information hierarchy only. Keep six mental surfaces and existing routes; final art direction, content states and navigation need individual owner review. Design and verify the first-time learner path as one continuous teaching experience, not six isolated pretty screenshots.

- Home: “Learn how to approach new DSA problems” + one visible start option + browse topics and optional clue-based comparison. If using quick preview, use a coherent example and explain differences between candidate patterns without implying every problem with similar words has the same solution. No dashboard of metrics.
- Guided start: ask no unnecessary setup; explain recommended starting point in plain words; optional assessment and skip. Verify prerequisites and current progress; avoid unverified mastery.
- Lesson: one primary problem, one meaningful interactive visual, one core learning action. Explicitly label consecutive items, fixed size and sum before algorithm name. Current stage/progress truthful, controls near relevant scene. At first step, Previous disabled when appropriate; final step label becomes appropriate next action, not an impossible Next step. Optional technical explanation should be discoverable, not visually erase proof, code or limitations.
- Practice: independent/transfer mode uses an unfamiliar prompt without pattern hint, no answer leakage via title, diagram or accessible text. Guided mode can progressively cue. Preserve answer schema, all existing variants/types, hint and feedback semantics, scratchpad access, mixed sessions and evidence.
- Feedback: wrong or uncertain → misconception-specific reason → smallest hint → reattempt → optional worked explanation → similar fresh item → independent challenge. Do not gate every lesson behind test; distinguish assisted evidence and self-review.
- Progress: show evidence already obtained and what to try next in plain English; no made-up scores, no compulsory plan changes. DSA Sheets stays a distinct practice catalogue with current filters, progress and links.
- Pilot with total beginners and experienced learners using an unseen question: can they identify useful features, explain plausible candidates, reject a near-miss, choose and justify an approach, trace it, implement it in Java and explain trade-offs where these skills are actually assessed? Confirm language and UI clarity without cues. Preserve technical depth from V1 and existing plans. Test both themes, phone viewport, keyboard, reduced motion, interruption and resume. Actual learner results required before claiming quality improvement.


### 9.4 V3 — DSA Thinking visual direction and decision record

**Decision (1 January 2027):** the owner requested updating the plan after seeing the complete set of DSA Thinking previews. Adopt the seven-view editorial amber direction as the proposed implementation baseline, subject to correction and actual device/interaction sign-off. This does not approve a production release or assert that the static designs already animate, that a learner pilot passed, or that every mockup detail is technically valid. Sections 9.4–9.9 are the DSA-specific visual and interaction authority where they clarify older visual alternatives only. Sections 9.1–9.3, 10–11, 13–15 remain binding, including every preservation and teaching contract.

The **six mental surfaces and seven visual states** are intentional: the topic/clue explorer is an expanded state of the homepage/index, not a new permanent navigation destination. Do not add a new route for each variant, force an onboarding wizard, or duplicate the DSA Sheets catalogue. Existing URL semantics, deep links, state, IDs and data owners are preserved. The user should be able to enter from a deep link or practice without taking an artificial sequence.

| Concept | Saved visual reference (Library filename and stable ID) | Screen role / route |
|---|---|---|
| 1. DSA Thinking homepage | Recognize patterns, build DSA logic.png — `libfile_9b3ba59b960c8191b90a4279a1658af6` | `/dsa/thinking`, welcome and first insight |
| 2. Guided entry | Start your DSA journey.png — `libfile_92d9cfd7ee6c81919313ea787c31b207` | `/dsa/thinking/start`, recommend a starting point |
| 3. Topic and pattern field guide | Arrays pattern field guide.png — `libfile_ecb4f07cb8608191a72e3f1af8249669` | `/dsa/thinking?area=arrays` or existing compatible explorer state; same index |
| 4. Pattern guide | Fixed-Size Sliding Window Guide.png — `libfile_1bf6798fce2881919f9244b79eeb5867` | `/dsa/thinking/:patternId`, teach and derive an approach |
| 5. Practice catalogue | DSA Thinking: Mixed practice library.png — `libfile_d8f7e6d0f73c8191b197e204a48dc371` | `/dsa/practice`, choose supported practice modes/sets |
| 6. Practice task / mixed session | Daily deliveries reasoning practice(1).png — `libfile_79b0c4b08e188191b2a89be85df59b3f` | `/dsa/practice/:taskId` and existing mixed-session behavior |
| 7. Practice history and progress | DSA thinking practice journal.png — `libfile_d26ee181e8d8819190b5bd2306271c4c` | `/dsa/thinking/progress`, evidence and next action |

Reference images are visual concepts (light theme, desktop), not literal pixel specifications. Use the actual logo, brand tokens, Geist/Geist Mono and current shared components. A restrained licensed editorial serif may be considered for display accents according to §§5, 7 and V12; do not silently add a font, replace body typography, or accept inconsistent glyphs, nav sizes or wordmarks across the seven images. Match the actual current warm ivory and charcoal themes; dark mode is a first-class design, not inverted colors. Confirm actual tokens at HEAD. Retain shared navigation decisions from §7 and the global skip/search/theme/accessibility contract. DSA module nav: Learn / Practice / Practice history (or an owner-approved equally understandable label, same routes). The active state, heading hierarchy, focus, button treatment and spacing must be identical in meaning across all surfaces.

**Audit finding behind this direction:** the inspected live DSA Thinking index uses a boxed two-column hero and an interactive range example without establishing the learner's task before showing totals; topic summaries and multiple hierarchy layers can leave learners unsure what they should do. Relevant code inspected for the preceding design review: `ThinkingIndex.jsx`, `ThinkingLayout.jsx`, `ThinkingStart.jsx`, `ThinkingGuide.jsx`, `ReasoningPractice.jsx`, `ThinkingPracticeSets.jsx`, `ThinkingProgress.jsx`, `ThinkingScene.jsx`, `TracePlayer.jsx`, `WindowDiscovery.jsx`, `TopicSketch.jsx`, `thinking.css`, `thinkingCatalog.js`, `thinkingTopics.js`, `dsaThinkingCatalog.json`, route and shared motion definitions. This is inspection evidence, not a new test run or assertion of a fresh pinned commit. Confirm paths, exact current versions and feature support at G0. Do not replace working code just because the art direction changes.

#### Design grammar by reading and action intent

- The premium impression comes from typographic contrast, carefully aligned generous whitespace, clear focal objects, small meaningful technical illustrations and editorial rules. No decorative badges, generic bento grids, oversized navigation, arbitrary extra containers, fake progress, shadows everywhere, fake glass, ornamental 3D, or a second dashboard. Preserve high density where it aids search, history or technical reference rather than forcing maximal whitespace.
- Homepage uses a unified typographic hero and horizontal educational field; guided entry is a short calm decision form; explorer is an editorial index; guide is a digital textbook with an interactive reasoning stage; practice catalogue is a study library; task is an uncluttered focused question; progress is an evidence journal. Shared shell, different compositions. Do not treat these as seven variants of the same layout.
- Design system is governed by V12 Core (133 principles) and Guides/Appendices, not by screenshot artifacts. Apply Guide 2/4 and relevant Appendix C/D learning/read/operate workflows. Select actual relevant IDs at implementation using §5.3; baseline accessibility, engineering and motion contracts remain mandatory. Keep a route-specific decision log (design dial, evidence and motion intent), not a speculative rating.
- Editorial emphasis is permitted in headings, callouts and concise chapter transitions. Body prose, diagram labels, controls, code and assessment remain highly legible. Use monospace for code/index/quantities where helpful; never set long explanatory paragraphs in stylized italic. Main heading rhythm scales with screen and reading task. Accent is sparing and semantic: visible active state, current focus, important result and primary action; never the only signal. 
- Target comfortable reading width (approximately 65–78 characters, actual type-dependent), meaningful whitespace and readable 16–18px body text as starting calibration; 14–16px for secondary metadata where contrast permits, no tiny mockup-derived text. Mobile controls and diagram interactions have sufficient touch area (see §14). Do not enlarge decorative headline at the cost of problem context or Start learning.
- The central product message: “Learn to solve unfamiliar DSA problems.” Pattern recognition means noticing structural features and constraints, testing candidate approaches and building logic—not matching isolated keywords or memorizing names. Topic-first and clue-first are complementary; independence and transfer must be assessable. 
- Keep the first action immediately visible. A learner should know what is being solved, why an example matters, what changes, what stays true, how to move next and when the method is inappropriate. Define a technical term just before first genuine need, keep formal vocabulary and proof at the appropriate point. No forced reading of every section before proceeding.

### 9.5 V3 — Page-by-page design and interaction contracts

#### 9.5.1 Homepage — recognizable purpose and one first learning moment

1. **Shell / hierarchy:** existing navigation and DSA module nav, no nested redundant page labels. Main two-line editorial title “Recognize the pattern. Build the logic.” with plain goal “Learn to solve unfamiliar DSA problems, one idea at a time.” Prefer the visible intent from §9.1 if user research finds that title insufficient. Primary Start learning (or true Resume with available, authorized, relevant state), secondary Browse topics anchor. Do not fake progress or imply no prerequisites.
2. **Unified learning field:** rather than a disconnected right panel, show a single wide, integrated interactive example beneath the introductory copy. A short “Try it yourself” or “See how it works” label, question “Find the largest sum of 3 consecutive numbers.” Explain consecutive (“next to each other”). Use the existing homepage sample `[2,5,1,3,4]` and size 3. At initial render select first group `[2,5,1]`, sum 8, best 8; Previous disabled. Step 2 selects `[5,1,3]`, removes 2, adds 3, new sum 9, best 9. Step 3 selects `[1,3,4]`, removes 5, adds 4, sum 8, best stays 9; show final maximum 9 and next action. Subtract/add explanation appears only after the learner understands moving one position. Make clear why 9 is the *largest* only after all groups are considered. The preview image captures step 2, not an initial state or final answer. Label the actual active range; avoid color-only interpretation. Prev/Next/Reset, keyboard operation, immediate step state and no compulsory auto-play. Provide meaningful text equivalent; decorative drafting marks are not extra mathematical information.
3. **Lesson name reveal:** introduce “fixed-size sliding window” after the observation; optional Learn this pattern route. Do not imply every use of “consecutive” requires this technique. The homepage demonstration and §10.1 full guide intentionally use different small datasets; link explicitly (“Now try a different example using the same idea”) rather than pretend they are one uninterrupted trace. The guided entry uses a neutral illustration or the homepage sample, not an accidental third reordered sequence.
4. **Journey:** slim type-led flow “Understand the problem → Spot the clues → Build an approach → Try it alone”. Each phrase may have a useful action or accessible description where supported; no misleading decorative buttons or progress state.
5. **Catalogue:** “Learn by topic” with actual search field retaining existing query/alias behavior, initial six topic areas and access to all 15 from actual data; clear entry to “By problem clues” in same index. Short descriptions demonstrate a useful reason to enter (e.g., “Arrays — work with neighboring values, counts and positions”; “Stacks & queues — choose which item to use next”), not “simple tricks”, unexplained LIFO/FIFO, or broad promises. Link contextual mixed practice and practice history without competing with start. Preserve any existing prerequisites and support links.
6. **States:** first visit, signed-out/authenticated, valid resume, no resume, search result/empty/cleared, expanded topics, network failure where relevant, both themes and mobile. Existing accessible URL/anchors and Back restoration remain. Mobile: headline/CTA, question, number track/step description, controls, topic rows, then additional text. No invisible offscreen secondary affordance.

#### 9.5.2 Guided start — short choice, not a gate

One centred reading form with three plain-language options: new to DSA; know basics but struggle choosing approaches; ready for interview practice. Use existing progression basis and diagnostic contract; preference is not measured competency. After selection show the supported recommended next action, one explanation of why, relevant prerequisites and optional refreshers. For a beginner who can follow loops and arrays the fixed-size sliding-window example is a possible starting lesson *if supported by current recommendations and prerequisites*, not a compulsory universal starting point; for a total beginner offer basics/refreshers before the trace where needed. For experienced learners recommend supported lesson/independent practice or mixed mode. No fabricated progress. “Browse all topics” and optional “Check my basics” remain clear alternatives; an assessment is never forced. Include loading/error when required, unknown prior state and returning resume. Do not introduce an unsupported profile inference, mandatory new data collection or route. On phone radio rows remain full-width, recommendation follows selection inline and CTA remains reachable without sticky overlays.

#### 9.5.3 Topic / clue explorer — field guide to candidate approaches

Keep one catalogue/index. Preserve current topic list all 15, all 35 guides, search/aliases and query/area state; existing similarity comparisons and property explorer. Desktop topic index or compact selector at left, content rows with one small meaningful diagram, clue, conditions/alternative and link to actual supported guide. The mockup's four Arrays rows demonstrate presentation, not the entire inventory or new guide names: exact route/slug from catalog. On mobile replace wide sidebar with labelled topic selector and searchable row list; do not force horizontal table scrolling. Keep “By topic / By problem clues” switch and its relevant filter/search state, with query/back compatibility. If clue view is requested show actual structural properties (neighboring values, exact size, sorted order, repeated work, range queries, etc.) and reasoned candidate matches with caveats and alternative—not a magical output or keyword classifier.

Examples for wording and nuance:
- “Exactly 3 numbers next to each other” → generalized fixed-size windows (explain k = number of items), if the required aggregate can be updated efficiently; a sum can, median needs another structure.
- “Need two values that add to a target?” → two pointers when sorted/monotonic; otherwise hashing may be better, sort cost and original index constraints matter. Pair search is not automatically two pointers.
- “Many requests for the sum between two positions” → prefix sums when data is static; point updates may call for a Fenwick/tree structure based on actual operations.
- “Need to remember values you already saw?” → hashing for equality/membership if suitable; compare ordering, space, identity and collision caveats.

Do not introduce notation `k`, `a[l..r]`, “subarray”, “invariant”, or “LIFO” before their clear definition in context. Retain formal names and equations in guides, optional exact terminology in expanded comparison. Diagrams must match examples (prefix array includes leading zero, hash lookup shows a meaningful complement rather than decorative arrows). Use real counts and filters. No card wall, clipped labels, fake results, hidden no-match states or second compulsory hierarchy.

#### 9.5.4 Pattern guide — the flagship interactive teaching surface

Use the same full worked example and technical requirements in §10.1 for the fixed-size window pilot. Desktop: optional compact outline with anchor targets, primary reading column, meaningful central interactive scene, next teaching action; no constant second/third tool panel. Mobile: optional labelled collapsible outline, single reading flow, visual then nearby controls and explanation, no competing floating controls. The mockup is specifically group 3 of 4 during “Find the shortcut”, not a complete guide or an instruction to omit the prior/later chapters. Replace accidental “V2 =” array label with “Numbers” or “Array” and duplicate/ambiguous “middle two numbers” wording with “The values 5 and 1 stay in both groups.” Correct labels distinguish current sum versus best so far and positions from values.

Canonical teaching progression (flexible by pattern, not a compulsory 15-step wizard):
| Stage | Learner sees / does | Technical contract |
|---|---|---|
| Problem first | One concrete question, input, output and definitions | State assumptions/ranges; no unintroduced jargon |
| Simple way | Calculate a tiny answer, examine repeated work | Correct baseline, reference solution and complexity |
| Clues and candidates | Inspect what input structure permits; compare plausible approaches | Conditions, near-miss, why not each alternative |
| Discover shortcut | Predict change, step through one exact worked trace, explain observation | Correct deterministic state, consistent input/objective, no answer leakage before prediction |
| Why it works | Explain what must stay true after each step | Introduce invariant naturally, proof/reasoning, termination/complexity |
| Implementation | Readable Java tied to same example; code and trace correspond | Bounds, overflow, initialization, valid input, baseline and optimized trade-offs, actual execution only when existing support allows |
| When it fails | Counterexample, changed constraints, edge cases and appropriate alternatives | Preserve current advanced variants (including negative values/invalid size and other §10.1 cases) |
| Try it yourself | Fresh guided/independent/transfer opportunity, recall in own words | Help semantics, actual scoring/attempt contracts, no compulsory test to navigate |

Show optional prerequisites, variations, original references, Ask PrepStack, recall/assessment and supported practice links in sensible positions; preserve all existing guide functions including visible technical reasoning, self-review and accessible source references. Keep core proof and conditions in reading flow; optional details can expand, never delete or isolate necessary knowledge behind inaccessible tabs. Code block: readable syntax, horizontal code-only scroll when appropriate, copy confirmation, matching Java labels and no fictitious runner. Preserve deep anchors, source/knowledge links, reading and actual available resume. For other algorithm families use the visualization and golden trace requirements in §10.2; never impose sliding-window layouts on graphs, recursion or dynamic programming. Example continuity and visual checks are required family-by-family through all 35 guides.

#### 9.5.5 Practice catalogue — deliberate practice library

Use a clear “Practice how you think” message. One dominant mixed-practice invitation with actual 3/5/8 question options, current chosen size and Start mixed practice, describing uncued reasoning, skip/resume/recap behavior as actually supported. Small schematic motif (array/tree/linked nodes) is optional and must not cue subsequent questions. Distinct pattern-specific search/filter and rows; each row links to available guided and independent practice only where current data supports them, not invented parity or identical tasks. Preserve all 17 legacy sets, original manual/self-review tasks and structured activities, current access, filter/search, task routes and set information. Surface guided (“learn with hints”) vs independent (“try without pattern labels”) vs mixed/transfer (“different problem types; decide for yourself”) in short language. Explicitly distinguish selecting a named pattern from genuinely uncued mixed practice; do not falsely claim full independence of approach selection when user just picked the pattern. Empty/filter no results, invalid size, session start pending/retry, existing resume, auth and network states; no accidental duplicate session creation. 

#### 9.5.6 Practice task — let the learner reason before explanation

Focused problem-reading workspace, honest session position (e.g., “Question 2 of 5” with progress derived from actual session state), exit with existing safe confirmation/resume behavior. Problem title and input do not give away the pattern; visual is neutral and never contains solution hints in uncued mode (including alt text or hidden labels). Show appropriate existing response kind, objective and primary Check/Continue; optional scratchpad, show hint on explicit request, keep actual skip and previous behavior (do not add navigation that invalidates current mixed-session attempts). 

The mockup's daily-deliveries scenario is a proposed illustrative question, **not an assertion it exists as a released item**: `[4,2,7,1,5,3]`, largest total across exactly three consecutive days. Valid group totals: 13, 10, 13, 9; largest 13 (tie occurs). A brute-force solution is valid; reuse of the sum reduces repeated addition. Replace ambiguous “Which approach would you try first?” if single-correct grading is intended with “Which approach can find a correct answer while doing the least repeated work?” and explain trade-off. If assessing open reasoning, permit baseline as a valid solution and differentiate efficiency from correctness. Sorting/keeping globally largest items loses original adjacency. Any new/changed task follows canonical IDs/versioning, independent answer validation, correct-choice rationale and distractor/edge-case review. An original reasoning textbox is optional or self-reviewed unless an existing structured answer kind supports it; no automatic grading of free prose, hidden AI judge, or new mandatory answer gate. Reconcile displayed fields with real schema before implementation. 

Design task states (same surface, not additional routes):
- **Unanswered:** no revealed clue/answer, understandable input, action enabled according to existing validity contract; no layout shift on selection.
- **Hint requested:** smallest useful observation; record help without overwriting answer, offer further hint only if available. Don't disclose answer through animation.
- **Submitted correct:** immediate checked status only after actual result; concise why it works and closest alternative; fresh transfer action.
- **Submitted incorrect/partially supported:** explain the specific misconception, preserve answer, offer next smallest hint and reattempt if supported; no shaming, no generic “Wrong” alone.
- **Cannot check / pending / network retry:** accessible status, preserve draft and avoid duplicate submission; no success animation before persisted outcome.
- **Independent recap:** actual evidence and help use; review/skip/resume/next target; no fabricated mastery.
- **Self-review:** clearly distinguish from an automatically checked task and disclose what is not assessed.
Existing rates, answer-hint schema/versioning, scratchpad and mobile typing/focus, isolation/resume, and mixed session constraints in §§11, 13–15 are mandatory. No timed mode added unless separately authorized; preserve supported optional timers.

#### 9.5.7 Progress — evidence journal, not a vanity dashboard

Purpose: show evidence of what a learner has actually done and a next useful step; never pretend that reading equals mastery. Header “See how your thinking is improving” or neutral “Your learning evidence” for an empty history. One recommendation band if valid: next action plus evidence-supported explanation. Skills/evidence/next step rows with consistent label set: not assessed, attempted, checked with help, checked independently, self-reviewed, and other existing supported states. Only derive recognition, explanation, tracing, implementation and transfer evidence where actually assessed; do not infer a broad skill from one question. Show source attempt/date/version when applicable and multiple evidence dimensions without inventing a global percentage. A real “trace checked with help” recommendation must not contradict a “checked independently” row unless those distinct attempts are explicitly identified. The screenshot contains illustrative history; never seed those values into real user accounts. Use existing version-aware, owner-scoped lifecycle; older versions labelled, invalid/retired records preserved and interpretable. Preserve existing practice history list/filter, detail, session recap and supported plan actions; do not silently change My Plan. Signed-out/empty/error/loading/resume state has honest wording and one appropriate action. Mobile reflows table to accessible label/value groups, with no removed evidence or horizontal page scroll. Broader adaptive scheduler stays in §§11, 13 and 9.6/10.

### 9.6 V3 — Continuous choreography: narrative, timing, spring and micro-interaction

Motion is the teaching system where it shows algorithm state, and editorial craft where it directs attention. Shared §6 remains the engineering authority and homepage §7 remains separate marketing choreography. DSA Thinking must feel immersive yet calm: **cinema between learning moments; precision during learning moments**. A total beginner should never have to wait for a cinematic sequence to read, click, or solve. Native scroll and stable reading positions; no scroll-jacking, global cursor takeovers, pinning reading/assessment, hidden content or auto-scrolling after every state. One motion owner per element (existing CSS/shared Motion where suitable); no dependency expansion solely for these mockups. Choose existing library capabilities before adding anything, document bundle/performance implications and seek approval for a new dependency.

Treat timings below as tuning baselines, not contractual latency or evidence of implemented animation. Reuse existing named motion tokens when possible; change only documented/approved values. Suggested visual spring for selection: stiffness ~260–350, damping ~26–34, mass 0.8–1.0; settle around 150–300ms on representative device, avoid overshoot in data labels. Section entry approximately 180–320ms (small 8–14px translation, no blank page), short stagger 35–55ms if not on essential text; buttons and focus/selection 90–160ms; panel disclosure ~180–240ms with immediately available contents. Theme 160–240ms non-essential paint, semantic contrast applied immediately. Prefer measured spring behavior and reduced variants over copying numeric values. Avoid long animation chains, number count-up on exact algorithm totals, or motion that implies a different discrete logical state.

| View / event | User-facing choreography (cause → visual effect) | Reversal and reduced motion |
|---|---|---|
| Home first load | First paint exposes question/headline/CTA and text; short editorial heading/illustration settling accent; one thin rule/drafting line can trace in around learning field; user sees first example state immediately. Optional bounded theme-aware background parallax only on home, low amplitude 6–12px, nonessential, disabled on mobile/low capability/reduced. | Deep link: no forced intro; back restores scroll. Reduced: static motif/no reveal, same content. |
| Home example Next / Previous / Reset | Atomic semantic update → boundary springs to actual range; outgoing and incoming values labelled and softly emphasized → equation/result updates at same logical step, small opacity emphasis; final max/lesson option announced after actual final step. | Rapid taps retarget from current visual state, never skip logical trace or produce stale sum; Reset resets data and focus meaningfully. Reduced: instant highlights and text. |
| Guided entry selection | Native radio state updates immediately; selected marker responds with short spring; recommended next action and why transition in place, no rerouting until chosen. | Selecting another option cancels previous visual. No content hiding, reduced instant. |
| Explorer filter/topic | Current topic indicator moves/changes; matching results render immediately; small stagger or FLIP only for already accessible rows; focused diagram may demonstrate a tiny concept on explicit interaction only. | Back/query restored; no delayed input, no hover-dependent access, no autoplay answer. Reduced instant. |
| Guide stage/anchor | Native scroll to named section when user requests (respect fixed nav offset and focus), active outline follows real reading position; restrained decorative rule reveal; only one central trace. | Do not move reading position on passive entry, no pinned scroll, no deep-link animation reset. |
| Guide trace controls | Ask learner to predict where appropriate; input/choice is available instantly. On step, pure reducer sets actual step, range/highlights spring to correct position, labels show removed/added, equation and best update atomically; visual emphasis follows. | Previous/Reset use exact saved/golden state; keyboard repeats safe; no auto-advance by default. Reduced instant; screen reader announces short meaningful step. |
| Guide other families | Node/edge highlights follow actual traversal; stack/queue push/pop or list relink animates actual state, recursion frames expand in correct order, DP cells fill according to dependencies. | Cancellation, deterministic state, no animation-derived correctness, text trace equivalent, no decorative fake graph/algorithm. |
| Guide disclosure/code | Expand optional details with restrained height/opacity transition; copy shows brief accessible confirmation; preserve reading offset and focus. | Open/close reversible, no hidden required proof or label; reduced no animated height. |
| Practice catalogue | Selected size updates immediately with spring pill/radio; filter transitions preserve focus, selected value and scroll; Start shows honest pending state. | No double creation; error restores ability to act. Reduced instantaneous. |
| Practice task selection/hint | Neutral selected radio/keyboard focus; hint opens inline after real request, subtle border emphasis; scratchpad optional disclosure. | Draft preserved; no correct-color response before check; reduced no unnecessary scaling. |
| Feedback and recap | Checked response immediately announces result; gentle icon/check emphasis for valid success, non-distracting misconception callout and reattempt on error. Session indicator follows actual attempts. | No shake, fireworks, fake success, or result timing dictated by animation. Reduced static status. |
| Journal | One recommendation appears when evidence available; filter selection updates actual row list; changed evidence row can briefly receive subtle highlight after successful record. | No animated fake mastery gauge/count-up, no conflicting results or empty shimmer forever. Reduced instant. |
| Global micro-interactions | Focus ring immediate, underline active nav, button press subtle transform (no text wobble), hover ink/amber emphasis, touch parity, consistent theme. | Focus remains visible regardless of motion, coarse pointer no hover trap, reduced transforms suppressed. |

**Choreography storyboards required before build approval:** (A) first visit → read question → step 1→2→3 → reveal pattern → Start/Browse; (B) choose level → recommendation → actual lesson; (C) topic/clue lookup → identify candidate → check alternative → guide anchor; (D) worked example prediction → forward/back/reset → code/proof → fresh attempt; (E) 3/5/8 mixed selection → unanswered → hint → checked → skip/recap/resume; (F) checked evidence → journal recommendation → fresh task. Produce a motion storyboard/animatic or real interaction prototype one route at a time, then recorded desktop/mobile/reduced-motion proof. Static pictures alone do not satisfy motion acceptance.

### 9.7 V3 — Content depth and intervention validation

Carry forward all 35 guides, 15 areas, 125 variations, 105 manual tasks, 17 sets, 73 activities/132 structured questions and existing hint/feedback/unfamiliar follow-up inventory (re-derive at actual HEAD; no silent loss). Every guide receives a disposition (unchanged with reason or corrected with technical review); preserve all released IDs, source provenance, version semantics, Java, complexity, proof, edge cases, comparable strategies, negative examples and interview follow-ups. Advanced readers may skip directly to code/conditions/transfer; novice readers receive just-in-time definitions and a continuous example. Do not flatten technical content to match a screenshot, fragment every guide into a new route or hide evidence categories behind a progress badge.

Apply §10.3 and §11 across content, not only fixed window:
1. Explain the task using input/output before terminology; define plain words; use a concrete small example and consistent variables.
2. Show why a simple solution works and where it repeats work. Ask “What changes? What stays the same?” or equally relevant pattern-specific question.
3. Show conditions, a plausible alternative, and why it fits/doesn't fit. Name the technical pattern after understanding (or earlier for advanced direct guide entry while still explaining it).
4. Derive the algorithm, prove or justify correctness, analyze time/space, connect code to the same reasoning, test boundary cases and compare trade-offs.
5. Check through prediction, guided task, independent unfamiliar question and transfer where the current activity model supports it. A wrong response triggers specific feedback and the smallest helpful hint, optional reattempt, then fresh question if available. Avoid blanket correctness claims, generic encouragement, answer leakage or mandatory AI evaluation. 
6. Preserve source citations, current validated content schema, Knowledge Engine IDs/anchors, search, accessibility and mobile reading. Verify every changed technical assertion with credible primary or canonical references as appropriate; previous research register still applies.

**Comprehension tests beyond reading:** without tutorial prompting, can a beginner tell the problem in their own words, identify the relevant constraints, explain one candidate and why a competing candidate is wrong, predict a trace, trace a different input and recognize the pattern in a new problem? Can an advanced learner implement in Java, analyze trade-offs/complexity, justify correctness and address boundary conditions where actually assessed? Use supported evidence not fake percentages. Preserve proof depth and independent checking from §10. Do not require free-text grading or a new runner to attain this objective.

### 9.8 V3 — Implementation ownership, migration and route-specific acceptance

At R0 inspect actual HEAD paths; reuse current layout/index/guide/practice/scene/catalogue/evidence components and motion system where supported. Split changes by responsibility instead of replacing all DSA modules: existing shell/tokens; index + topic/clue states; start recommendation; lesson structure and deterministic trace view; catalogue and session UI; task/feedback/hints; progress journal; family/content and regression. No duplicate algorithm implementations for styling, no duplicated static data tables, no route renaming, no altered auth/SEO behavior or schema migration without approval. Derive counts and links from the canonical catalogue, not the visual reference. Treat existing source and server as authoritative. Use adapter/pure selector only where needed and test against actual canonical state. New or changed released question requires content version review. Fix critical issues without extending later-phase features.

| Acceptance slice | Required evidence before G4/G5 |
|---|---|
| Visual consistency | Actual same logo/nav/tokens/type/controls across all seven views, unique compositions; compare side-by-side light/dark/mobile, no decorative or generic filler; normalize screenshot font/nav differences. |
| Homepage | Initial/final steps correct; all three totals 8, 9, 8 and maximum 9; step controls bounded; problem visible first; Start/Resume and topic/search/clue URLs valid; no fake personalization. |
| Start | All choices lead to appropriate existing routes; prerequisites/optional skip and no forced diagnostic; no fake recommendations, no broken deep link. |
| Explorer | All topics/guides reachable; searches aliases/deep links/back state; real diagrams/conditions; compare candidates, no keyword determinism, mobile selector. |
| Lesson | V2 example 8,7,9,6; third window 5,1,3, 7−1+3=9; best so far consistent; preview label corrected; baseline, proof, Java, edge cases, variants and references accessible; all family golden traces and state independent of motion. |
| Catalogue | Existing practice IDs/sets and supported modes preserved; 3/5/8 start/resume, search, valid and empty states; no invented guided/independent availability. |
| Task | No cue leakage before appropriate state; real valid/invalid/pending/feedback/hint/skip and resume; answer capture and help-only persistence intact; mixed recap, self-review distinct, no fabricated auto-grading. Revised daily-deliveries example only if validated and versioned. |
| History | Evidence actually derived and dated/versioned; distinguish assisted, independent and unassessed; real recommendation rationale; empty/auth/error/filters/links; no contradictions or fake progress. |
| Motion | Record each event and rapid reversal, reduced-motion and phone path; essential content visible immediately; no gratuitous parallax/scroll locks/idle RAF; no wrong logical results at any animation frame. |
| Preservation | Baseline vs after diff every ID/route/content/attempt semantic and links; verify relevant unit/integration/E2E tests, build, SEO, cross-module smoke; no hidden depth, no unintended protected file changes. |
| Accessibility & performance | §14 target matrices, measured budgets, keyboard/focus/announcements, zoom/reflow, contrast, touch, slow-device/network and recovery; document unavailable device/field measurements. |
| Learner pilot | §15 tasks with novices and experienced learners; actual feedback, comprehension and independence; resolve P0/P1, repeat failed walkthroughs; never invent learning outcomes. |

### 9.9 V3 — DSA-specific sign-off, not an expansion of Phase 9

All seven preview concepts are now documented as the reference direction requested for the plan. The homepage still needs correct initial/final demo states, the explorer needs beginner-first copy, the lesson needs the exact array label and overlap explanation, the guided-entry diagram needs consistent data, the practice question needs unambiguous efficiency criteria and actual grading contract, and the journal must use real consistent evidence. Normalize typography and global navigation across mockups. Confirm corresponding dark and mobile variants from shared tokens and verify full choreography rather than treating this desktop light set as an executable design. Obtain actual owner approval for the prototype and final implementation separately.

Integrate this work within R6/R7 and G4, with shared R1 and §§14–15 regression gates; re-estimate from the baseline and pilot rather than assume 6–10 + 10–18 days is newly guaranteed. Do not weaken V2 homepage, CS Notes, DSA Sheets or other scope. Do not proceed to 9.4+ until the entire 9.0–9.3 closure gate is passed and recorded. This planning revision does not change source code, publish a build, add a dependency, or approve an out-of-scope feature.


### 9.10 Current 9.3 delivery plan — Thinking and Sheets

**Status:** implementation subsequently authorized and delivered locally; see the current implementation checkpoint above. No deployment, migration or paid call was performed. Keep numbering: 9.3 includes DSA Thinking **and** DSA Sheets; 9.4 and later remain paused. This section makes §§9–15 executable; it does not replace their depth, preservation or release requirements. Source baseline: `bd78520de18b928e8692cbbd05f6c7bd7518d99a`. [Local planning inventory](../content/checks/phase93-refinement-plan-output.json) records counts, IDs, source hashes and the ten unchanged image hashes. Pin the implementation HEAD again before edits.

**Latest Notes decision:** the owner confirms all CS Notes are reviewed and verified by them, with no further Notes content/UI review required. The owner also confirms the embedding refresh is done. These decisions supersede pending owner-review and ingestion wording for the delivered Notes scope. Preserve the approved Notes result; no repeat review or embedding run. This is owner confirmation, not a new agent database inspection or a confirmation of client/server deployment.

#### What stays protected

- Geist/Geist Mono, PrepStack colours, soothing charcoal dark mode, approved floating navbar and its existing shrink/expansion/swing, homepage hero and landing choreography. Work inside the DSA surface; do not restyle shared chrome to match screenshot serif/nav differences.
- All 15 topic areas, 35 guides, 125 variations, 105 self-review tasks, 17 legacy sets, 73 checked activities / 132 questions, ten basics refreshers and two diagnostics. Current activity modes: 45 guided, 13 independent, 13 transfer, two diagnostic. The ten refreshers are included in guided, not extra activities. Keep every original reference, Java example, condition, proof, edge case and variation reachable.
- Existing routes, canonical IDs, query/variation anchors, legacy aliases, SEO and Knowledge citations. Explorer is a state of the existing directory, notebook a state of sheet detail: neither needs a duplicate route.
- Saved sheet solves, per-problem notes, attempts, old content versions, help/exposure labels, account boundaries and supported draft/resume behavior. Sheet progress uses sheet + normalized problem identity; personal notes use the current account + problem-link identity. Do not change these keys to fit a visual layout.
- Guest reading remains open. Guest tab state, authenticated saving and local-only scratchpad stay distinct. Thinking never silently solves a sheet problem or completes Today/My Plan. Planning remains the existing optional preview → confirmation → apply flow.

#### All ten references and corrections

Images live in [the saved reference directory](phase9-inspiration/dsa-v5/references.json); all ten SHA256 values match. Seven Thinking states and three Sheets states guide six Thinking route surfaces and two Sheets page types, not ten new pages.

| Reference | Build on the existing surface | Correction / acceptance |
|---|---|---|
| 01 Thinking home | Problem-led welcome, Start/Browse, one manually stepped example, topic discovery | `[2,5,1,3,4]`, exactly three: totals 8, 9, 8. Show current sum and best separately; final maximum 9 only after the final group. No preloaded personal progress. |
| 02 History | Evidence, useful next action, recent attempts and version-aware review | Only show skills actually assessed. “Checked with help” and “checked independently” refer to real attempts and recorded in-app help, with existing exposure caveats. Reading is not mastery; free prose is not automatically graded. |
| 03 Start | Optional choice of starting point, basics check or actual supported next lesson | Preference is not a diagnosis. Do not send every beginner straight to fixed-window reasoning. Use the chosen lesson's real sample or neutral artwork; avoid a third reordered array presented as the same trace. |
| 04 Guide | Continuous teaching, outline, central scene, proof, Java and fresh practice | Screenshot trace `[2,1,5,1,3,2]`, k=3: 8,7,9,6; third group is 5,1,3 and 7−1+3=9. Replace “V2” and ambiguous overlap wording. Keep existing negative-value examples and tasks; do not overwrite released questions to match the picture. |
| 05 Explorer | By topic / problem clues within the existing catalogue | Conditions and alternatives accompany each clue. Exactly k does not guarantee a simple constant-time aggregate; sorted-pair reasoning needs its stated conditions. Prefix example `[3,1,4,1,5]` has leading-zero prefix `[0,3,4,8,9,14]`. All 15 areas remain reachable. |
| 06 Practice catalogue | Existing 3/5/8 mixed sessions, search/filter and available practice modes | Show guided/independent actions only where supported. Retain all 17 self-review sets. A learner choosing a named pattern has already received a clue; distinguish that from uncued mixed practice. |
| 07 Mixed task | Neutral question, valid response controls, optional hint/scratchpad, check/skip/recap | Proposed deliveries example has totals 13,10,13,9: maximum 13 with a tie. Brute force is correct; ask about less repeated work if testing efficiency. No pattern leaks through breadcrumbs, artwork, labels or alt text. Preserve current schema and navigation; no hidden AI grading of prose. |
| 08 Sheet directory | Comparative Foundations / Interview preparation / Rapid revision bands | All five sheets, actual source attribution, overlap wording and honest guest/loading/error/fallback states. Counts come from real records; no decorative dots implying personal progress. |
| 09 Personal notes | Inline optional approach notebook, supported fields/options and autosave | Saved means server acknowledged. Preserve the existing account-specific recovery queue and limits, pending/error/retry, row/account switch behavior. One Close action. No default sample answer and no solve tick from writing notes. |
| 10 Sheet detail | Compact header, true progress, filters, grouped rows, resources and continuation | Preserve every row/resource, topic deep links and optimistic rollback. Start/Continue means first actual unsolved target where supported, not invented last-read tracking. My Plan still requires confirmation. |

**Count correction:** local seed definitions contain 1,302 topic entries and 1,276 unique problem links counted separately within each sheet. Love Babbar has 445 entries / 419 unique links; the other sheets have 453 / 179 / 150 / 75 respectively. These are local seed counts, not a fresh live Atlas result and not globally deduplicated across sheets. Preserve duplicates and order; label the chosen denominator. Blind 75 locally has 19 Easy / 49 Medium / 7 Hard. Recheck the actual API at implementation rather than copying screenshot or fallback counts.

#### Delivery order: eight work packages inside 9.3

| Order | What we will do and why | Required exit evidence |
|---|---|---|
| 1. Freeze the baseline | Capture current routes, guide/variation/task IDs, aliases, source links, sheet rows/link identities, notes schema/options, attempts/help/version contracts and actual scripts. Inspect each current state before editing. | Reproducible parity inventory; existing failures separated from regressions. All A1–A18 dispositions retained from §13 and the original 42-section audit. |
| 2. Build a small complete teaching path | Use home → optional Start → Arrays/clue lookup → fixed-window guide → one guided and one unfamiliar checked task → history. Also prototype one contrasting graph/DP/pointer family to prove the design is not array-only. | Responsive light/dark composition and working interaction/motion reviewed one surface at a time. Exact traces, clear next action and no lost depth. No unsolicited full image set or rewrite of the approved navbar/hero. |
| 3. Refine discovery and navigation | Complete home, optional entry and the existing topic/clue explorer. Give beginners a clear start and experienced learners direct access to conditions, Java and practice. Keep existing search/context/back behavior. | Every topic/guide/alias reachable, meaningful comparisons, valid no-results/loading/error states, mobile navigation and fixed-nav offsets. |
| 4. Review every guide and visual | Give all 35 guides and 125 variations a Keep/Restructure/Correct/Deepen disposition with a reason. Review all 105 self-review tasks. Use the teaching contract below and family-specific meaningful scenes/text alternatives. | Full per-unit ledger, source-verified changed claims, retained advanced depth and provenance, deterministic golden traces tested against independent reference computations. No claim that a static sketch is an interactive simulation. |
| 5. Refine checked practice | Review all 73 activities / 132 questions, 219 progressive coaching hints and 88 answer-specific feedback entries. Improve measured gaps, not arbitrary exercise counts. Keep existing family-balanced 3/5/8 sessions, repetition disclosure, diagnostics, unfamiliar follow-ups and opt-in help. | No cue leakage, valid grading/distractors, hint-only persistence, refresh/retry/account-switch correctness, no answer loss or duplicate submission, honest skip/resume/recap. Version changed released definitions; preserve old records. |
| 6. Refine evidence and next steps | Build the history journal using real question/skill mappings, actual dated/versioned attempts and existing multi-attempt recommendation rules. Show what is missing and why a next task helps. | Guest/empty/loading/error states, conflicting or insufficient evidence handled honestly, older version labels, no fabricated mastery/implementation/explanation scores. My Plan confirmation and Today unchanged. |
| 7. Deliver the Practice Ledger | Refine sheet directory → sheet detail → inline notebook using existing services. Keep five sheets, full rows/resources, counts, filters, solve behavior, notes/recovery and verified topic links. | Source/ID/progress parity; account-safe loading and mutations; rapid toggle/error rollback; real saved/error state on notes; refresh, navigation and cross-sheet behavior verified. Current toggle catch logs to console: explicitly check visible recovery/error feedback rather than assuming it exists. |
| 8. Verify, document and prepare release | Run focused behavior/content checks during each slice; finish the repository-required client/server suites, lint, build/SEO, applicable governance, cross-module smoke and protected diff. Capture actual motion and device evidence. Update docs last. | Both themes, desktop/mobile/reduced-motion proof; no unresolved major regressions; owner preview/release decision and rollback instructions. Human observations/device gaps explicitly recorded, never fabricated. No release or embedding call during planning. |

#### Teaching depth and motion

Use **problem → simple correct solution → repeated work/clues → candidate approaches → shortcut → why it works → Java → limits/edge cases → fresh practice**. Adapt this sequence to the actual algorithm; it is not a compulsory wizard. Explain terms at first use: “consecutive means next to each other”; “an invariant is what must stay true after each step.” Use short paragraphs with one idea each; do not force visual line breaks that fail on phones. Keep proofs, initialization, overflow, complexity assumptions and near-miss alternatives. Advanced readers can jump directly to them.

Family coverage includes arrays/hashing, both pointer forms, fixed/variable windows, prefix/difference/range structures, sorting/intervals/greedy, binary search, lists, stacks/queues/deques, heaps, recursion/backtracking, trees/BSTs, graph traversal/dependencies/connectivity/weighted paths/MST/structure, DP, tries/string matching, matrices/grids and bits/maths. Each of the 35 canonical guides must have an explicit disposition; this family list is not a substitute for the ledger. Expand meaningful interactions where they teach a decision; use a clear static/text trace where that is stronger. No return of the removed standalone simulation phase.

Follow §9.6 and §12.5: first-paint content and controls available; optional entry 180–320ms with 8–14px travel, selection/press 90–160ms, disclosure roughly 180–260ms, bounded trace emphasis around 150–300ms. These are proposed tuning ranges, not measured performance. Exact logical state updates immediately; movement follows and reverses safely on rapid input. No marketing-length cinematic wait during reading or checking, no autoplay answer, no moving paragraphs or idle animation. Preserve shared theme/nav timing. Reduced motion shows the same content and result instantly. Record real clips of step/back/reset, filter, hint, submit/retry, notebook and rollback; screenshots alone do not prove motion.

#### Scope, verification and handoff

- Reuse current components, catalogues, deterministic checkers, source ledgers and save services. No new dependency, code runner, paid judge, extra language, new scheduler or broad backend rewrite. Read primary documentation for each changed technical assertion before authoring; this planning inventory is not a fresh technical/source audit of all lessons.
- A1–A9 and A11–A16: revalidate existing behavior and close current-scope defects through the work packages above. A10 broad due-review/Dashboard scheduling stays in its approved later scope. Full offline/guest merge and historical-content platform extensions under A11/A12 need separate scope approval; preservation and honest current recovery are required now. A17 real learner observations remain unperformed until people actually participate; A18 requires a separate actual release record. Keep all 18 rows and the 42-section traceability; no stale gap is silently marked complete.
- Test what changes: trace invariants and bounds; structured answers and content versions; monotonic help after hint/reload/retry; guest/account isolation; mixed-session size/diversity/skip/recap; notes race/failure/recovery; unique-link statistics and solve rollback; My Plan confirmation. Include keyboard/focus/screen-reader samples, 200% zoom, 320px reflow, theme contrast, slow network and representative phones/browser checks as §14. Record unavailable hardware and field metrics without claiming a pass.
- UI-only changes need no embeddings. If public guide explanations change, run the existing local DSA export/manifest/SEO tools, check stable chunk IDs and public-only content, then report the incremental embedding need. Do not export active assessment answers, private notes/attempts or scratchpads. The completed Notes refresh is separate and is not to be repeated.
- No arbitrary deadline is promised before baseline/pilot findings. Execute one complete path, expand across the full inventory, then Sheets and closure. Preserve the original R6/R7 estimates as provisional; counts alone are not proof of teaching quality. Final report separates implemented, locally verified, owner accepted, learner observed and deployed.

## 10. 9.3 — DSA reasoning, content and visual learning contracts

### 10.1 Complete worked example (fixed-size sliding window)

Problem: Given `[2,1,5,1,3,2]`, find the largest sum of exactly three consecutive numbers. Begin with “consecutive means next to each other” and “exactly three” before naming the pattern.

1. Calculate the first group `2+1+5=8`. Ask: what is the next group? Show `1+5+1=7` and highlight which numbers stayed.
2. Baseline: calculate each group from scratch; all sums 8, 7, 9, 6. Largest 9. With n numbers and k fixed window size, O(nk) worst-case for naive recomputation, O(1) extra state.
3. Observation: adjacent groups share k−1 elements. Subtract outgoing, add incoming; show 8−2+1=7; next 7−1+3=9; next 9−5+2=6.
4. Ask the learner to predict third window; one central array/selected window and simple expression are enough. After response, explain why. Move only the highlight + outgoing/incoming markers; semantic state immediate, spring follows. Static step text for assistive technology and reduced motion. Previous/Next/Reset and optional valid input change; no autoplay by default.
5. Name the idea “fixed-size sliding window.” Conditions: contiguous group of known size, aggregate update must be supported; sum works with negative numbers too. Initialize max from first valid window, not zero; validate 1 ≤ k ≤ n. Contrast variable-length threshold windows: negative values break many monotonic shrink/expand assumptions, not every window technique. Explain when prefix sums or a frequency structure may help; don't switch to a frequency count example without explaining changed objective.
6. Java implementation: readable loop and initialized long sum as needed for bounds; validate inputs against stated contract, no fabricated execution. Include independent brute-force reference for correctness; explain invariant (stored sum equals current window), O(n) time and O(1) extra space. Show edge cases k=1, k=n, all negative, repeated values, invalid k and overflow. Keep advanced variants and existing source references.
7. Transfer: ask a new scenario without the phrase “sliding window”; compare a fixed-size maximum sum with a sorted-pair target or noncontiguous subsequence, explain why candidates differ. Do not disclose answer in heading, component or hidden accessible label.

### 10.2 Meaningful visual-interaction catalogue, not ornament

Use existing scene/renderer and activity definitions; add or refine bounded visual affordances family by family. Inventory all 35 current guides, assign each to a suitable scene or text/diagram alternative, validate its actual invariant and technical limits. No fake playground, random input sequence or code runner.

| Family / educational visual | Learner action and concept | Guard / failure condition |
|---|---|---|
| Array/hash/counts | Change input, predict count/lookup; map after each update | duplicates, key identity, collision complexity caveat |
| Two pointers | Move one pointer after comparing actual sum/condition | sortedness or monotone property required for specific algorithm |
| Fixed/variable windows | Predict add/remove, trace active range, shrink when valid | exact vs varying size; counterexample with negatives |
| Prefix sum | Select interval and compute difference; optional indexing | off-by-one, overflow, empty range convention |
| Sorting/intervals | Predict next merge/choice, compare endpoints | endpoint inclusion, stable/unstable where relevant |
| Binary search | Predict next bound, visual discard, compare target | invariants, duplicates, no monotonic predicate |
| Linked list | Relink one edge via explicit allowed action; trace prev/current/next | null/single node/cycle, preserve reachability |
| Stack/queue/deque | Push/pop/enqueue step, predict next element | empty operations, ordering, monotonic condition |
| Heap / top k | Insert/replace root; inspect candidate frontier | comparator direction, k bounds, duplicates |
| Recursion/backtracking | Expand a call, choose/undo; track path and base case | stack depth, pruning validity, restore state |
| Trees | Trace traversal, ask next visit or return value | missing child, height, non-BST condition |
| Graph BFS/DFS | Choose next node, show frontier/visited/edge | disconnected graph, cycles, DFS not shortest-path general |
| Weighted graphs | Choose frontier min, relax edge with visible distances | Dijkstra needs nonnegative weights; unreachable nodes |
| Dynamic programming | Predict state from dependency, compare recomputation | base cases, invalid states, traversal order, overlapping subproblems + optimal substructure as appropriate |
| Greedy | Choose next candidate, demonstrate exchange/counterexample | local choice not always globally optimal |
| Bit techniques | Toggle/check bits on bounded example | signed values, language shifts/word width |
| Other guide families | Use actual structure and requirement, document why interactivity helps | if static explanation is stronger, no forced animation |

Implementation contract for each simulation: typed or validated finite inputs, pure reducer/stepper separates algorithm state from visual rendering, explicit START/STEP/BACK/RESET/SET_INPUT transitions, deterministic step trace independent of animation completion, bounded complexity and clear invalid-input handling. Logical state can update repeatedly while motion retargets; no timeout drives correctness. No arbitrary code evaluation, unsafe HTML or hidden remote service. Golden fixtures and independent reference computation; compare final result and every important intermediate invariant. Buttons and focusable nodes usable without animation; color + label and text trace. For drag, offer tap/keyboard equivalence, safe pointer cancel; graph panning only if real size requires it. Add meaningful learner prediction to scene where supported, preserve current question version semantics.

### 10.3 Wording and content QA, every guide and question

Review every guide, variation, hint, explanation and assessment at current canonical versions. Maintain all 35 guides, 125 variations, 105 self-review tasks, 73 existing structured activities/132 questions and actual current counts. Avoid making users read every detail before starting. Read aloud; distinguish ordinary English from required technical precision. Replace “identify the invariant under constrained transition” with “What must stay true after each step? (This is the invariant.)” Replace “select strategy based on signal taxonomy” with “Which approach fits these clues, and why?”; retain technical definitions and proofs. All answer explanations must say why correct, why the closest alternative fails, and when the advice changes. Hints progress from observation to relevant constraint to approach (not immediate answer) and retain existing honest help evidence. Code connected to the exact worked example and Java behavior, then alternate optimized solution and interview trade-offs. All edits reviewed for accuracy, original sources/rights and discoverability; no paid bank cloning. Track unreviewed content explicitly and finish scope-relevant issues before closure.

## 11. 9.3 — Assessment, practice, progress and teaching interventions

- Guided mode: small steps, cue allowed, timely feedback and targeted hints, worked example after attempt or deliberate reveal. Independent mode: same skill in unfamiliar context with no pattern cue and optional help tracked. Transfer/mixed mode: varied candidate approaches and spaced practice, compare why, require reasoning evidence; no title or DOM/accessible label leaking answer.
- Preserve all 17 legacy sets, 105 manual/self-review tasks, five sheets, 73 structured activities and 132 existing structured questions; keep supported kinds, correct choices, inference, explanations, existing controlled mixed 3/5/8 sessions and checked task state. No server judge, remote code execution or changed grading without approval.
- Existing 219 hints, 88 wrong-answer explanations and 18 unfamiliar follow-ups are a baseline, rederive current inventory. Increase coverage selectively (measure gaps) and add by validated schema, not generic hints. Help-only API/hint history must not overwrite submitted answers. Persist help disclosure appropriately across refresh; anonymous tab scope and authenticated owner scope; clear without cross-account leak. Idempotent submission, pending/error/retry, no duplicated attempts, respect current authentication/access and content revision semantics.
- Scratchpad/code thinking workspace optional, not an editor gate. Make unsaved/local state explicit; no hidden data transmission. Keyboard, mobile keyboard, copy, clear confirmation if destructive. Keep original self-review separate from automatically checked results. State change first, animation follows; no delayed “correct” indicator.
- Teaching intervention ladder: incorrect prediction → identify misconception (“You removed the wrong number because left edge moved”) → next smallest hint → reattempt similar input → fade help → uncued variation → delayed revisit. For conceptual errors explain reason, not generic “review topic.” If unsure or repeatedly stuck, point to prerequisite and offer smaller worked example, never lock user out. Make interventions opt-in and contextual, no AI claims or compulsory long flow.
- Evidence categories: recognition of candidate from clues, reasoned choice vs near-miss, correct trace/invariant, independent solution/implementation where actually assessed, transfer to unfamiliar task, review stability if measured. Distinguish read, attempted, checked with help, checked independently, self-reported and unobserved. Do not infer mastery from opening page, animation or single correct guess. Show evidence and date/content version, plain-language confidence, missing dimensions, route to relevant next task. No fake percentages, overprecise predicted outcomes or rank.
- Recommendations: derive from available evidence and explain in simple terms (“You found the window but missed what to remove → try this smaller practice question”). No data means “start here” not personalized certainty. Keep existing versioned/attempt-aware rules; do not expand scheduling outside approved phase. Link My Plan opt-in existing supported schedule, never silently modify. Global Dashboard due review/adaptive scheduling remain 9.6/10.
- Practice completion: concise recap actual attempts and why, wrong answer correction and one next action; no theatrical fireworks. Small spring on completed indicator only after actual record succeeds, failure state visible and retryable.

## 12. 9.3 — DSA Sheets refinement

Keep `/dsa`, existing sheet-detail canonical routes and five collections (Blind 75, NeetCode 150, Striver SDE, Striver A2Z, Love Babbar; verify labels/slugs at HEAD). No new problem bank or external fetch of protected solutions. Canonical IDs, grouping, external links, status semantics, filters, search, difficulty, notes and progress stay exactly compatible. Compute counts from actual records; label unique vs sheet-entry counts truthfully. Directory uses clear comparative outcomes and prerequisites rather than nested generic cards. Detail uses legible dense list/table, meaningful filters, stable header, immediate checkbox/status and rollback/error; local mobile table alternatives; never remove reachable data. Link “Understand the approach” only from verified question-to-guide mapping, no guessed pattern and avoid spoilers in uncued mode. Independent DSA Sheets remain usable without Thinking. Preserve signed-out behavior and auth boundaries. Test old links, query filters, empty states, practice handoff, progress persistence and back scroll.


### 12.1 V5 — DSA Sheets: The Practice Ledger / design decision

The owner requested updating the plan after seeing the three DSA Sheets visual concepts (1 January 2027). Adopt the Practice Ledger direction as a proposed implementation baseline: an editorial comparative catalogue, an efficient problem-solving tracker, and an integrated approach notebook. These specifications clarify older visual alternatives only; the original §12 and all V4 technical, educational, security, release, and preservation requirements remain mandatory.

| Visual reference | Stable Library ID | Actual surface |
|---|---|---|
| Choose your practice track.png | `libfile_8edd6f640b18819194a5814e19c12e39` | Catalogue, `/dsa` |
| Blind 75 DSA Practice Tracker.png | `libfile_9a13d1772f7881918c5e77c488dcfa0e` | Sheet detail, `/dsa/:slug`; signed-out illustrative initial state |
| Blind 75 Two Sum Notes.png | `libfile_965e3d2d519881918c8f2c63e04bee0f` | Same sheet detail, personal approach notes expanded; illustrative signed-in state |

Two page types and three visual states, not three new routes. The existing public sheet catalogue and individual canonical routes remain; maintain all five slugs, actual section/problem identities, progress keys, topic query links, external URLs, metadata, author resources, personal notes, protected/private access, My Plan and DSA Thinking integrations. All mockups are static light-theme desktop concepts; actual responsive/dark variants, corrected typography, animation recordings, source parity and learner testing are required before release. Do not treat illustrative personal content as user data.

**Observed baseline:** public `/dsa` rendered 1,276 listed entries across five curated sheets; public `/dsa/blind-75` rendered 75 problems, 19 Easy, 49 Medium, 7 Hard. The sampled catalogue and detail used a large header, flat grouped rows, repeated metadata and accordion topics (all initially closed in the sampled view); the detail takes substantial viewport height before the first actionable problem. Relevant default-branch source inspected: `client/src/pages/DsaSheets/Sheets.jsx`, `SheetsDetail.jsx`, `components/SheetHeader.jsx`, `components/ProblemRow.jsx`, `components/ProblemNoteDrawer.jsx`, and route definitions. Source shows actual sheet API with fallback catalogue, user-scoped progress, unique-link progress counts, difficulty/search/hide-solved filters, topic links, first-unsolved jump, optimistic toggle, note autosave status and personal note options, optional original article/video resources and auth notice. Public UI does not verify authenticated progress mutations or saves; pin current HEAD and actually test at R0. No new test results are claimed.

### 12.2 V5 — Catalogue: choose the right practice track

**Purpose:** help beginner-to-advanced users choose a sheet based on prior knowledge, goal and available preparation time, not just an impressive problem count. DSA Thinking teaches approaches and reasoning; DSA Sheets organizes deliberate practice. Neither becomes a mandatory gate to the other.

- Preserve global brand and nav from §§5–7; V12 (133 principles and guides) governs design. Directory intent Find/Choose, detail Operate, notes Write/Review. Premium is achieved through editorial type, purposeful alignment, modest spacing, material contrast and fast decisions, not animation over every row, generic marketing cards or oversized dashboards. Match actual Geist/Geist Mono and shared tokens. Restrained licensed editorial display serif only if separately approved. Normalize logo, type, search and nav across all mockups; both amber/ivory light and charcoal/amber dark retain contrast.
- Compact service label “DSA Sheets”, clear heading “Choose your practice track.” Supporting copy “Build your foundations, prepare for interviews, or revise the essentials.” Preserve actual search and category filters, but label categories in beginner-understandable terms (Foundations, Interview preparation, Rapid revision; retain internal category IDs and aliases). Two scopes remain clear: global search and sheet search. Sheet search matches actual supported names/tags; don't promise full individual-question search on catalogue unless existing search supports it.
- Editorial comparative surface: three horizontal goal bands rather than nested generic cards. A brief goal and readiness explanation left, sheet/why/size/available progress and open action in aligned rows on right. Use a single set of accessible column headers where appropriate; do not repeat redundant heading copies. Remove decorative track-dot motifs if mistaken for personal progress. Useful progress only real authenticated data; signed-out page does not show fake bars. Use actual category recommendation metadata transparently; no generic “top pick” without rationale. Difficulty/prerequisite descriptions remain accessible.
- Live sampled counts (not immutable targets):

| Existing category / user goal | Sheet | Existing slug | Sampled list entries | Interpretive description |
|---|---|---|---:|---|
| Foundations — build basics | Love Babbar DSA Sheet | `love-babbar` | 419 | Broad topic coverage; suitable for deliberate learning with prerequisites as needed. |
| Foundations — build basics | Striver A2Z DSA Sheet | `striver-a2z` | 453 | Structured progression from basics to advanced; choose when depth/time permit. |
| Interview preparation — practice patterns | Striver SDE Sheet | `striver-sde` | 179 | Focused interview-oriented practice; best with basic DS/algorithm familiarity. |
| Interview preparation — practice patterns | NeetCode 150 | `neetcode-150` | 150 | Pattern-organized interview preparation; practice after understanding fundamentals. |
| Rapid revision — review essentials | Blind 75 | `blind-75` | 75 | Concise review when fundamentals are already known; not a promise of readiness in a fixed number of days. |

The displayed sum is 419+453+179+150+75=1,276 sheet entries, **not** 1,276 unique problems across collections. Recompute live counts at HEAD. Clearly label any within-sheet deduplication vs entry counts and cross-sheet overlap. Existing fallback source list contains different Love Babbar nominal count (450) than sampled live result (419); do not present fallback estimates as live verified counts. If fallback metadata is used, preserve actual browse links and label overview as unavailable/estimated as appropriate rather than silently claim current totals. No arbitrary data edits purely to match imagery.

- Signed-in progress remains sourced from current dashboard summary and scoped to current user; no unauthenticated private fetch. Show a real resume action only if current data supports it; missing or failed progress is “Progress unavailable”, not zero solved. New-to-DSA link leads to actual DSA Thinking entry, not a second course within catalogue. All five sheets remain visible/reachable and compare on current data, search, category filter/no matches, loading/error/fallback, guest/account and phone layouts. Preserve back state within current routing; don't create invented URL filter scheme without compatibility review.
- Mobile: concise heading/search, a labelled category control, vertically grouped sheet rows with goal, name, reason, size, actual progress and action; no horizontal comparison required to discover all sheets. Fully reachable links with adequate touch targets; no hover-only resources.

### 12.3 V5 — Sheet detail: a focused, durable practice workspace

#### Header and progress

Use the existing `/dsa/:slug` route and real sheet metadata. Compact breadcrumb/back link, title, one useful description, primary “Start the first problem” or “Continue to next unsolved problem” when the selected next target is actually known, secondary My Plan action and source link where supported. Avoid claiming exact last-read position when the current algorithm selects first unsolved. Keep previous source attribution, externally opened resources, keyboard focus and user access. If all current problems are solved, truthful completion message after actual persisted state, no fake interview readiness. The guest state invites signing in to save progress; actual sheet reading/opening problems remains public. Guest progress is not personal zero; never treat unauthorized or failed progress request as known 0. For authenticated confirmed progress, retain true aggregate count/percent and difficulty breakdown (Easy, Medium, Hard totals and solved), compact single strip rather than large competing cards. Current Blind 75 totals 75=19+49+7 based on unique problem links reported by detail. Re-derive canonical totals, count labels, empty state, duplicate handling and fallback-level interpretation; preserve source IDs/link semantics.

#### Filters, grouping and rows

- Immediately after compact header, persistent filter row: All, Easy, Medium, Hard with actual totals, Hide solved and search problems/title/tags. Labels and selected state explicit; do not imply count reflects current filters if it is whole-sheet count. Keep combined filtering, clear state, automatic expansion for matching topics, no results and reset filters. Sticky controls only where useful and not obstructive; preserve navbar offsets, focus, native scroll. Phone wraps or provides accessible disclosure for filters, search visible, no horizontal page overflow.
- Topic groups remain accordion sections in canonical order with title and current topic solved/total counts. Preserve topic-specific link behavior `?topic=`, exact old topic IDs/anchor matching, missing-topic fallback and focus on linked section once rendered. Indicate whether topic count is visible entries or total; duplicates in overall unique-link stats vs per-topic entry counts must be explicit. Allow direct open/close when not filtering and explain forced-open matches. Default open first topic or real current target only if verified user benefit, existing state and no deep-link conflict; do not rely on animation delay to locate next row.
- Table-like desktop alignment: Solved, Problem, Difficulty, Notes, Resources/Open. Keep actual problem text titles, original per-topic order and links, difficulty label (not only color), status tick with accessible name/keyboard, note state, platform link and author video/article if available; no fake icons or dead placeholders as links. Retain all actual rows, including eight Arrays & Hashing items in sampled Blind 75; the screenshot displays six merely as a crop/concept. The selected preview labels and difficulties may be illustrative; verify original records and exact names at HEAD. No truncation of problem title, omission of source resources, fabricated difficulty change, problem-bank fetch, or copied solutions. External link semantics (new tab and accessible label) remain intact.
- Contextual “Understand this topic” is shown only if existing validated `ThinkingLinks` topic mapping is supported; question-specific guide only after verified mapping and appropriate learner choice, never guess from a problem title or reveal answer cues in DSA Thinking's uncued mode. Keep DSA Sheets usable independently and source links visible. User-provided pattern notes are personal and not algorithm recommendations.
- Mobile alternative: accessible labelled stacked rows with problem name and difficulty, visible solved control, Open problem, Notes, and available video/article (meaningfully labelled, no inaccessible overflow). Keep visible all existing controls, optionally consolidate only if accessible and with no data loss. Tables can use semantic markup where appropriate; multiple independent interactive controls must not nest inside clickable row/link. Adequate touch hit areas, stable focus after filters and update, no sticky overlays covering rows.

#### Completion, consistency and recovery

Current code performs optimistic toggle then rollback on failure; preserve immediate feedback and actual authenticated ownership. Use existing service and stable sheet/link identity; ensure rapid repeated toggles, pending updates, duplicate links within sheet, switching sheet/account and stale responses cannot corrupt state. Resolve concurrency via existing semantics and minimal compatible request sequencing/locking where needed, not destructive backend schema changes. On success confirm persisted result as supported; failure restores correct last confirmed state, gives accessible retry/error and avoids silent unsolved/zero progress. Disable or serialize conflicting row actions when necessary while preserving a fast UI; no delayed semantic state bound to spring. Counts (overall, by difficulty, topic, next target and visible results) derive from one authoritative state/unique-link calculation, not independent animation counts. Completion celebration only after confirmed actual completion and newly completed state, not optimistic failure or page reload. Hide-solved interaction does not strand focus or visually remove row before semantic state; announce meaningful change. Preserve notes and problem links on status toggle. Recheck current auth/error and rollback behavior, record known gaps rather than claiming existing behavior has been fixed.

Next-unsolved jump uses current visible/expand state and supported filters. When existing continuation intentionally clears filters, explain that behavior and retain if compatibility requires it; expansion/DOM readiness and accessible focus drive jump rather than hardcoded timeout. Reduced motion scroll is immediate; no scroll-jacking. Back from external links/details preserves supported list state; deep links work under loading.

### 12.4 V5 — Personal approach notebook (inline expanded state)

The third mockup is not a new page or generated solution. Use current `ProblemNoteDrawer`, `useProblemNotes`, existing note schema and supported options; preserve notes keyed and scoped according to current service/session, authorization and save status. A deliberate inline notebook belongs directly beneath the selected problem. Only one open panel when existing behavior dictates; show exact problem title and context (e.g. Your approach · Two Sum), personal nature, actual saved/saving/error status, one Clear and one Close action. Remove the duplicated Close/Close notes in the mockup. Use quiet amber rule and active row, sufficient editing area, no generic modal, forced input, answer generator or new grade. Signed-out user is offered existing sign-in notice before any private note editor or mutation; no fake saved state.

| Existing data | Presentation |
|---|---|
| Pattern | Accessible compact selector or filtered chip group with all existing supported options; optional/unset state, no default fabricated pattern. |
| Time complexity | Same supported options, readable notation with exact original meaning. |
| Space complexity | Same supported options, separate from time. |
| Approach, edge cases and things to remember | Accessible personal text area, current character limit/validation; plain helper “What clue did you notice? Why does your approach work? What will you watch for next time?”; preserve personal text and exact data field. |
| Saved / Saving / Error | Real per-note/active-request status; accessible live update on actual result, retry/recovery and no claim of saved before acknowledgement. |

Sample note illustrates a hash map approach to Two Sum: check for the complementary value before inserting current value, retaining distinct indices; average O(n) time under appropriate hash assumptions, O(n) extra space. It is an illustrative personal note and does not become a default saved value, automatic answer or pattern hint. The signed-in mockup's checked row and saved note are explicitly not real account data; actual signed-in shell replaces Get Started appropriately. Never mark solved for editing a note. Clear action uses existing behavior and protects against accidental destructive loss with compatible confirmation/undo where appropriate; no server deletion without actual user request. Autosave remains as current service supports (no mandatory new Save button); preserve debounce, drafts, save status, error retry, switching rows/account, refresh and navigation. Prevent old async responses from labelling another problem saved, and don't discard newer edits when save fails. Respect existing limits, CSRF/auth/owner scope and avoid new local caching of private data without approved security review. Test race/failure/rapid edits against real service. Phone uses full-width stacked labelled controls with keyboard, textarea, status, one close action and clear action; no 20-chip wall or hidden required field. Accessible focus moves to editor on explicit open when appropriate, returns to row on close, and preserves other controls. Never require notes to solve or progress.

### 12.5 V5 — DSA Sheets motion and interaction score

**Motion applies to every page in Phase 9.0–9.3, including frequently used utility pages, but its intensity adapts to intent.** Every page has an explicit choreography, transition, micro-interaction and reduced-motion contract; not every component needs to move. All shared §6 and §14 contracts apply. DSA Sheets is the busy workshop of PrepStack: fluid and satisfying, never theatrical at the user's expense. No new motion dependency without review; choose existing shared Motion/CSS/native scroll, one owner per element. No idle looping, forced parallax over content, scroll-lock, hidden above-fold controls, fake number animations, or keyboard-blocking transitions. Use measured timing and existing springs, e.g. entry 180–300ms with subtle 6–12px travel for optional artwork only; responsive button/radio 90–160ms; spring selection 260–350 stiffness / 26–34 damping / 0.8–1 mass (tune actual tokens); accordion 180–260ms responsive layout disclosure; theme 160–240ms with immediate semantic contrast. No proposed timing is a guaranteed performance measurement.

| Event | Full motion sequence | Safety / reduced variant |
|---|---|---|
| Catalogue entry | Heading/search/links available first paint, fine editorial rule settles, goal bands enter subtly only as needed; optional nonessential artwork reveal. | No content delayed, no unbounded parallax; instant static reduced. |
| Category/search | Immediate controlled input/selected state; underline or indicator springs; actual filtered records update, small FLIP/fade for retained accessible rows if no focus disruption. | Cancel/re-target rapid updates, no stale result or fake waiting; instant reduced. |
| Sheet header / continuation | Action press responds; native route/loading, correct actual metadata available; next-unsolved action expands and navigates when target exists. | No waiting for decorative animation; preserve anchor focus and history. |
| Topic accordion | Open state instantaneous; caret rotates and height/opacity gently settles; real content, focusable controls and state consistent. | Rapid open/close retarget, no focus inside hidden content, filtering rules clear; reduced instant. |
| Check/uncheck problem | Semantic optimistic intent + visible pending status immediately; small check spring, confirmed state updates derived aggregate; failure rollback with clear status. | No celebratory success before backend confirmation; no count interpolation implying wrong state; reduced instant. |
| Hide solved / filter | Matches update, stable remaining rows, accessible focus moves predictably if clicked row no longer visible. | Minimize layout shift, no click target jump; reduced static. |
| Notebook | Inline editor becomes semantically available, subtle opening layout spring, active row border; focus only when intended; typing immediate. | No scroll hijacking; close reverses safely, retains saved/pending data; reduced no animation. |
| Autosave | “Saving…” immediately when appropriate; “Saved to your account” only on real acknowledgement; error visible with retry. | Short opacity/icon emphasis, no false success or perpetual spinner; reduced static status. |
| Resource links | Subtle underline/arrow shift on hover/focus and press. | Native external link, touch/keyboard parity, no forced page transition. |
| Sheet completed | Gentle check/summary emphasis after confirmed newly completed state only. | No fireworks, no fake accomplishment, no repeat on reload; reduced static. |

Record storyboard and working prototype sequence: compare tracks -> open sheet -> expand topic / search/filter -> start or continue -> mark/check/uncheck -> failure recovery -> optionally open/edit notes -> navigate/switch account -> correct saved state -> My Plan/DSA Thinking handoff. Check actual status, rapid reversals, keyboard, touch, low-capability and reduced motion, both themes and phone widths, not screenshots alone.

### 12.6 V5 — Implementation ownership and acceptance

At R0 collect pinned current HEAD, actual route/inventory, source URLs, sheet IDs/topic IDs/problem link keys, attribution/resources, counts/duplicates, user progress and notes contracts (no private data leakage), query/hash and My Plan/Thinking mapping. Compare before and after by IDs/keys, not visual order alone. Reuse existing components and service paths; no new data import, unauthorized external fetch of protected solutions, ranking/removal of problem sets, backend rewrite or paid dependency. Small work slices within R7: catalogue layout/search; detail header/filters/rows; note UI and persistence/recovery; motion/accessibility; parity and actual test suite. No code or deployment authorized by planning revision.

| Acceptance | Required proof |
|---|---|
| Catalogue | All five canonical sheets reachable; live counts, overlap wording, real category/tag filtering, signed-out/in progress, loading/error/fallback and no-results states. Correct actual comparison metadata. |
| Detail | Every original topic/problem entry and source/video/article link accessible, no omitted rows, correct counts and difficulty/Hide solved/search combination; exact deep link and missing-topic behavior, Start/Continue and My Plan unchanged in meaning. |
| Progress | Guest blocks personal API/mutations; authenticated real toggle/rollback/failure/rapid repeat and unique-link stats; no ownership/stale state leakage; completion confirmed, refresh and cross-sheet parity. |
| Notebook | All existing options/fields/limits, actual keyboard/touch and accessible labels, clear/close, real autosave and recovery, no fake saved status, user scoping, no new automatic answers, error/switch/refresh/rapid typing preservation. |
| Integrations | Existing verified topic mappings, contextual guide links only when supported, no uncued-pattern spoilers, correct external source/attribution and independent public reading. |
| Visual | Same brand and chrome as other modules, distinct Practice Ledger form, normalized screenshot corrections, all resources and active states readable, no decorative progress dots mistaken for evidence. |
| Motion & UX | Real recordings of entrance/filter/expand/check/retry/note/continue, responsive/reversible spring and semantic state never driven by animation; no race, layout shift or scroll trap. |
| Responsive & accessibility | §14 matrix both themes, reduced motion/high zoom/keyboard/screen reader/touch/low capability; 320px widths, exposed resources, no document horizontal scrolling. |
| Technical QA | Current actual unit/integration/e2e/build/SEO scripts; baseline-vs-after protected diff, authenticated test fixtures and failure scenarios; no fabricated test or production results. |

Re-estimate R7 effort using implementation baseline. All V4 DSA Thinking and CS Notes content/technical requirements remain fully binding. The owner requested including these concepts in the plan; final implementation and interaction proof still separately reviewed.


## 13. Reconcile existing DSA gap audit (A1–A18)

Reference original audit and 42-section DSA plan; do not substitute this corrective plan for full curriculum, contracts or future phase work. Revalidate exact status and dependency at latest HEAD. Items marked later remain tracked with owner-approved disposition, not silently marked completed.

| Gap | Required disposition before 9.4 |
|---|---|
| A1 Navigation/start | Already substantially addressed; verify all mobile/desktop access, simplify first action and actual mixed links. |
| A2 Property/clue explorer | Refine approachable labels, actual candidate/why-not comparisons; no parallel catalogue. |
| A3 Active learning | Predict, explain, attempt, fade help in appropriate topics, preserve existing structure. |
| A4 Meaningful scenes | Family-level interaction inventory and validated traces; no purely visual claim of interactivity. |
| A5 Checked mixed practice | Verify delivered 3/5/8 flows, no answer leakage, recap and resume. |
| A6 Hints/misconception feedback | Delivered baseline; audit gaps and expansion in current scope, persisted help and refresh correctness. |
| A7 Diagnostics | Current broadened diagnostic review, calibrate with actual observations; no invented psychometric validity. |
| A8 Recommendations | Multi-attempt/version-aware existing baseline; make rationale accessible, test conditions. Wider prerequisites/time adaptation later where not yet supported. |
| A9 Competency evidence | Recount actual coverage, clarify observed/missing dimensions; no fake mastery. |
| A10 Due review/Dashboard | Contextual next steps now; complete adaptive scheduler/Dashboard integration in approved 9.6/10 scope. |
| A11 Resume/offline/guest lifecycle | Fix current flow blockers, restore supported state, explicitly show pending/unsaved status; separate any broader backend migration and guest merge for approved later work. |
| A12 Content versions | Stable IDs, version changed released questions, old attempt access/interpretation reviewed; no destructive migration. |
| A13 Unit-level content | Complete inventory, teaching clarity, technical review and dispositions, validate all changes. |
| A14 Sources/rights | Verify source registers and content provenance; remove/replace unlicensed assets through approved parity process. |
| A15 CI checks | Wire or verify actual check scripts into existing pipeline, regression on relevant fixtures, no claimed test without run. |
| A16 Accessibility/performance/devices | Explicit QA matrix and measured budgets (§14). |
| A17 Learner pilot | Conduct and record actual tasks, observations and fixes; no fictitious reviews. |
| A18 Deployment | Prior owner-confirmed release preserved; new refinement preview, separate release approval and verification. |

Resolve critical/major defects on existing 9.0–9.3 behavior before 9.4. If a broader architecture task is necessary, stop and seek explicit scope approval; document remaining issue, dependency and milestone. Do not reclassify unresolved defects as cosmetic to pass gate.

## 14. Responsive, accessibility, performance and resilience

| Dimension | Blocking test and target |
|---|---|
| Layout | 320, 360, 390, 430, 768, 1024, 1280, 1440 width; short 720px desktop, landscape, real Android phone and iOS/Safari if available. 200% zoom and reflow at 320 CSS px; document untested hardware honestly. No horizontal page scroll, clipped controls or hidden content. |
| WCAG 2.2 AA | Keyboard path, visible unobscured focus, logical heading/landmark/label/order, skip link, contrast 4.5:1 normal/3:1 large and relevant UI components; aim 44px touch targets when practical (minimum WCAG 2.2 target criteria with applicable exceptions); never color-only meaning; test actual combinations. No certification claim. |
| Motion accessibility | OS prefers-reduced-motion respected live; all essential states, static text/diagram equivalents, no scroll parallax/pinning/scale in reduced tier, pause any opted-in continuous animation; no flashing hazards, focus always visible. |
| Field performance target | p75 LCP ≤2.5s, INP ≤200ms, CLS ≤0.1 separately mobile/desktop when real field data available; laboratory evidence separate, not pretend field percentiles. |
| Delivery | Record actual baseline per route JS/CSS/asset transfer, chunk warning and load waterfall. Proposed budget: no >10% regression without approval; target ≤200KB compressed JS for isolated new marketing-critical code path where feasible, lazy noncritical enhancement; avoid hero video or >2MB assets total; investigate real baseline before setting migration. |
| Animation | 60fps goal on representative 60Hz device; 16.7ms frame budget, trace realistic foreground scroll, springs and simulation. No repeated long tasks on click/scroll, avoid layout thrashing; no continuous idle RAF, cancel on visibility change/unmount; quantify dropped frames not theoretical fps. |
| Capability tiers | Full desktop approved story; mobile/low capability simplified transform/opacity and no heavy parallax/3D; reduced/no JS static, meaningful fallback. Do not use UA alone. |
| Resilience | Slow 4G/CPU throttle, image failure/font fallback, data-fetch loading/retry/offline, network interrupt, rapid clicks, auth expired, wrong or missing route/hash, duplicate submissions, browser history; no unsafe automatic retry of mutation. |
| Cross-module | Smoke all existing protected routes and signed-in/signed-out behavior; verify theme, nav, search, auth, public reading, progress, data ownership, Knowledge citations, original SEO. Record inaccessible authentication states rather than claim passed. |

Measure with devtools traces, existing test tools, Lighthouse lab snapshots and actual browser matrix. Use free tools; if actual field evidence unavailable record “not measured” and set post-release observation separate from sign-off. Motion quality requires screenshots and clips, not Lighthouse alone.

## 15. Execution, acceptance and release gates

### 15.1 Sequence and realistic planning ranges

Estimates assume focused individual implementation days, overlapping only where safe, scope verified first; no guarantee. Large content review depends on actual defect count. Do not start 9.4 until closure.

| Work package | Indicative focused effort | Exit evidence |
|---|---:|---|
| R0 baseline and parity | 1–2 days | HEAD, inventory, protected IDs/routes, actual tests, screenshot/video performance baselines, V12 selection |
| R1 9.0 foundation | 3–5 | Tokens, shared states, input/reduced-motion/refined nav compatibility, motion fixtures |
| R2 9.1 art direction + animatic | 2–4 | Owner approves one concept/storyboard; no rejected visual reuse; proof of motion before production |
| R3 9.1 landing build | 3–6 | Hero, scroll choreography, parallax and spring interactions, sections, responsive recordings, actual routes |
| R4 9.2 pilot and inventory | 5–8 | Six teaching pilots, full topic audit and reading contract, learner feedback |
| R5 9.2 remaining reviewed edits | 9–15 | Every topic disposition, preserved data/links/content, reviewed changes and Notes quiz tests |
| R6 9.3 DSA pilot | 6–10 | Home/guide/practice path, sliding window and representative family pilot, progress semantics |
| R7 9.3 remaining family/content + Sheets | 10–18 | Full guide/task dispositions, correct visuals/hints/transfer, checked flows, sheet parity |
| R8 QA and regression | 3–5 | All current scoped acceptance, mobile + accessibility + performance tests, issues resolved |
| R9 learner observation/closure | 7–14 calendar days including recruitment and revision | Recorded real pilot, owner review, release evidence; not a forced waiting period |

Total indicative implementation range 42–73 focused days excluding separate pilot calendar time; re-estimate after R0 and pilots rather than inflate or understate. Prioritize highest-risk misunderstanding first, keep bounded scope. Work per small pull request; no unrelated rewrite. Any narrowing of existing scope, data migration, new dependency or approval divergence documented and explicitly accepted.

### 15.2 Quality gates and evidence

- **G0 before changes:** baseline and protected inventory, V12 read/selection, inspect actual package scripts and repository test documentation. Run relevant existing lint/build/test/check scripts as defined at HEAD; do not invent script names. Record results/exit status, fixture date and commit. Preserve previous known tests and add focused tests rather than replace.
- **G1 foundation/design:** each state visible, theme + mobile + keyboard/reduced, contrast measured, source-of-truth token and one motion owner. Owner accepts art direction not yet implementation.
- **G2 homepage motion:** full composition, live content first render, animatic and actual scroll recordings, microinteraction checks and reversal, click navigation while midflight, no generic AI-sourced visual or unapproved split, correct public facts/CTA. Owner approves updated look and motion independently.
- **G3 Notes:** all audited units dispositions and technical reviewer, six pilot examples coherent, source register, correct code/diagrams/quizzes and old route/hash/Knowledge checks. Learner can articulate concept, not just read.
- **G4 DSA:** all guide/task families reviewed, baseline counts retained with versioned diffs, structured answer/feedback/hint tests, simulation golden traces, no cue leakage, route/canonical/access parity, clear learning path and exact evidence state. Practice and Sheets work independently.
- **G5 regression:** run existing unit/integration/E2E suites plus cross-site smoke; old/new inventory diff, production build/report and timings, mobile actual device logs, accessibility manual + automated checks, responsive screenshots and video evidence. Zero unresolved critical/major defects in existing scope; minor exceptions documented with owner/date. No failures waived silently.
- **G6 owner approval:** independently review actual preview, data parity, learner results, risks and rollback. Only owner-approved deployment. Prior production remains intact. No changes to 9.4+ execution before closure; update checklist/status with evidence, not only completion ticks.

Learner pilots (directional, not statistical certification): invite 5–8 beginner Notes users and 8–15 DSA learners including total beginners and some 0–4 YOE; if fewer, report sample. Before/after or matched comparable tasks: discover DSA Thinking without guidance, start a relevant lesson, explain a concept in own words, predict next step, identify candidate approach on a new example, state why nearest alternative fails, find and complete guided/independent practice, resume after interruption, mobile path. Record task completion, first-action time, confusion points, errors/hint reliance, correct reasoning, delayed revisit if available; distinguish self-report from correctness. Provisional targets 80% unaided discovery under 30s, 80% pilot core-task completion, demonstrably improved comprehension vs baseline without lower correctness, no systematic navigation blockage. Treat small sample as directional; fix and repeat major patterns. No forced user tracking or identifying data beyond consent; manual observation possible free of cost. If recruitment fails, clearly flag unverified learning effectiveness and request owner decision; never invent pilot.

Rollback: preserve commit/build and prior production configuration; no destructive migration; flag new nonessential motion if needed, route back to tested prior build with compatible data; test compatibility with new versioned records. Document known regressions and restore procedure before publish. Record selected V12 IDs (including 133 motion review), actions, before/after evidence and explicit disposition. No silent scope creep.

### 15.3 V2 targeted approval gates and preservation proof

Additional gate evidence is integrated into R2/R3 and G2 for homepage (§§7.11–7.15), R4/G3 and R6/G4 for teaching clarity (§§8.4, 9.3). The V1 effort estimate is retained as a starting range; re-estimate after the baseline and theme/art/animation pilot rather than promise that this extra refinement is free. Scope stays exactly 9.0–9.3. If a page test fails, fix the smallest relevant dimension, rerender, re-observe and compare rather than replace unrelated working components.

Maintain one decision log keyed by section or route, with status Existing/Planned/Implemented/Verified, approved/rejected preferences, V12 selected IDs (e.g. 4,5,22,25,46–53,64–66,69–70,92,94,95,97,98–100,104,111,113–120,124,129–133 for selected homepage uses only), design dial, observed defect and severity, acceptance test, asset/state impact, owner review and evidence. No 133-row audit per screen. Preserve original content and feature inventory, including the original six FAQ questions, complete footer, all previews and current plan behavior, route and technical contracts. Distinguish proposal from current real functionality.

### 15.4 V3 DSA proof addendum

R6/R7 and G4 must collect the state and route-specific acceptance evidence in §§9.4–9.9. G5/G6 include all seven views in light and dark, phone/desktop, real motion recordings including reduced-motion, evidence parity, actual learner observations and final owner sign-off. Retain every V2 gate and effort assumption pending re-estimation. The approved plan direction is not proof of implemented functionality or final design acceptance.

### 15.5 V4 CS Notes proof addendum

R4/R5 and G3 require the catalogue, reader, and interview/knowledge-check specifications and route/content/interaction acceptance evidence in §§8.5–8.10. G5/G6 must include both themes, phone/desktop, supported loading/error and quiz states, reduced motion, real motion recordings for all six pilot topics where meaningful, content and Knowledge parity, actual learner observations and owner sign-off. All previous gates and estimates remain binding pending re-estimation. The approved planning direction is not proof of implementation, current live reader behavior, animation or comprehension.

### 15.6 V5 DSA Sheets and complete 9.0–9.3 motion sign-off

R7/G4 require the DSA Sheets proof specified in §§12.1–12.6. The complete design set now covers the shared 9.0 foundation, homepage, CS Notes, DSA Thinking and DSA Sheets, including their relevant expanded and feedback states. The owner's request for full motion across all pages is a cross-surface acceptance condition, **not** a license to add distracting animation everywhere or skip reduced-motion support.

| Surface | Required choreography and proof |
|---|---|
| 9.0 shared foundation / all existing pages | Consistent theme, navigation/search, buttons, focus, form/disclosure, loading/error/success and route transitions; apply compatible shared primitives only to later-phase modules, without unauthorized redesign. |
| 9.1 homepage, nav and footer | Full cinematic scene/scroll story, layered theme-responsive assets, bounded parallax, scroll reveals, spring interactions, transitions and CTA hierarchy as §§7.5–7.15; actual motion clip before approval. |
| 9.2 CS Notes catalogue, reader, interview/quiz states | Editorial entrance, illustration emphasis, subject/anchor/drawer transitions, interactive lesson diagrams and code emphasis where meaningful, answer reveal and responsive feedback (§8.9). |
| 9.3 DSA Thinking home, start, explorer, guide, catalogue, task, progress | Guided narrative, spring-driven algorithm traces, stage/selection transitions, input and feedback, adaptive evidence presentation with real data (§9.6). |
| 9.3 DSA Sheets catalogue, detail, notebook | Editorial track reveal, filter/accordion, immediate checkmark/progress, autosave/rollback, responsive notebook and confirmed completion (§12.5). |

Suggested motion intensity: homepage high editorial/cinematic, discovery moderate, reader/guide precise instructional, practice/assessment and frequently used tracking minimal ambient but rich responsive feedback. Each surface needs a purposeful entrance or deliberate static-first arrival, next-action transition, relevant micro-interactions, loading/empty/error/pending/success handling, reversal and reduced-motion equivalence rather than a forced animation count. Apply springs, parallax and scroll reveals where they help; never parallax paragraphs or delay assessment. Preserve shared budget and actual state independence. No exclusive hover interactions. For G5/G6 deliver a single cross-surface motion matrix and recordings across desktop + mobile, light/dark and reduced motion, plus per-page before/after parity, performance traces, learner observations and owner approval. A static mockup set is not an animation proof or production-readiness claim. Retain all existing gates and re-estimate R0–R9 after baseline. Phase 9.4 begins only after actual 9.0–9.3 verification and closure.

## 16. Owner visual approval and source register

**No additional UI pictures are to be generated during this planning revision.** Seven DSA Thinking, three CS Notes and three DSA Sheets previews have already been requested and generated; their stable references and precise disposition are in §§9.4, 8.5 and 12.1, with corrections in §§9.5–9.9, 8.6–8.10 and 12.2–12.6. Owner decides when and which further Phase 9.3 screenshot(s) or new landing concept to generate. Earlier generic generated landing pages are rejected as final design specifications; the current descending hero direction is owner-requested. Latest light/dark concepts establish the proposed transparent motif and chapter intent but are not fully approved. Review one surface at a time. Do not spend tokens generating a full set proactively. Later when explicitly requested, use actual current data and approved story, start with a single targeted view; review and refine independently before displaying. A still image cannot prove choreography; seek approval of real motion prototype separately when the implementation is requested.

Current-source register:
- [PrepStack repository](https://github.com/SahilSameer18/prepstack), [inspected commit](https://github.com/SahilSameer18/prepstack/tree/57266f28d0f4e4826caad0cb71a994682c6850d5), project status, build checklist, full DSA Thinking reference plan and gap audit, CS Notes refinement plan, source data and existing tests. Pin actual current HEAD again at implementation; don't assume no later commits.
- [Public PrepStack](https://prepstack-ss.vercel.app/) — prior representative audit; [DSA Thinking](https://prepstack-ss.vercel.app/dsa/thinking) reviewed with current representative UI and relevant repository code before the V3 concepts; authenticated flows and all tests require independent current verification.
- V3 DSA visual references: seven saved Library images listed in §9.4, created 1 January 2027; static illustrations, not proof of deployed UI or motion.
- V4 CS Notes visual references: three saved Library images in §8.5, created 1 January 2027; actual public [Notes catalogue](https://prepstack-ss.vercel.app/notes) and [DBMS reader route](https://prepstack-ss.vercel.app/notes/dbms) inspected (reader remained loading during sampled inspection), relevant default-branch Notes.jsx and NotesDetail.jsx and route code consulted. Recheck loaded reader and pin current HEAD before editing. No new test results or independent learner evidence claimed.
- V5 DSA Sheets visual references: three saved Library images listed in §12.1, created 1 January 2027; sampled public [DSA Sheets catalogue](https://prepstack-ss.vercel.app/dsa) and [Blind 75](https://prepstack-ss.vercel.app/dsa/blind-75) and relevant default-branch Sheets, SheetsDetail, SheetHeader, ProblemRow, ProblemNoteDrawer and route source inspected. Authenticated progress/notes and tests were not independently executed. Re-pin HEAD at R0.
- Design authority: FRONTEND_DESIGN_ENGINEERING_MASTER_LIST_V12.md (Library version 5, 133 principles) and FRONTEND_DESIGN_ENGINEERING_GUIDES_V12.md (version 2). Both are authoritative; sparse page-level application does not waive mandatory baseline. Read current versions before implementation.
- Research references with applicable reasoning in §§3, 7.5, 7.9, 14: Locomotive, Obys/Communication Arts/Codrops, Adobe film editing, Apple HIG, NN/g, Motion, GSAP, IES WWC, NeetCode, VisuAlgo, Brilliant, Ciechanowski, Taste, Emil Kowalski, W3C and web.dev. Research date January 1, 2027. These are technique and pedagogy references, not a claim of empirically proven ranking or guaranteed interview outcomes.

**Definition of success:** an unmistakably PrepStack homepage with cinematic composition and carefully choreographed motion; a study product whose next action and explanations are easy to understand; real interactive reasoning and technical depth, not stripped-down content; measured and tested changes, no lost functionality or silent data change. Phase 9.4 begins only after this scope is approved and independently verified.

