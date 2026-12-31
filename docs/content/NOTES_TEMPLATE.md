# Notes template

**Reader display metadata:** after changing authored Notes, run `node client/scripts/build-notes-presentation.cjs` from the repository root. The script reads existing Markdown fences/tables and explicit `client/src/data/notesDiagramPlacement.json` caption-to-topic associations without changing the API, source text, IDs, quizzes or reading estimates. Add/review named bindings for new diagrams; do not map by array position. Commit the generated client display metadata with the source change. Stale fields retain the published API text as a fallback. This display build does not replace normal content verification, Knowledge export or release checks.

## Teaching and presentation boundary

This file defines the current supported storage/parser shape, not a compulsory reading order or a mandate for repeated visible labels. Use the [proposed educational standard](../refinement-plans/PREPSTACK_TEACHING_AND_LEARNER_EXPERIENCE_FIX.md#2-shared-teaching-contract-author-and-reviewer-not-a-screen-template): coherent examples, explained terms, nearby relevant diagrams, optional deeper detail and visible essential assumptions. Preserve current parser/schema/quiz contracts until an additive change is separately approved. Do not impose historical word-count/layout targets as proof of readability. Existing heading-derived anchors need preserved aliases if headings change. Extend the current register rather than creating a competing topic ledger.

Every notes section (one topic area, for example "Deadlocks" in OS) follows this shape. The same shape every time means the page can be built from data, the reading time is computed, and the analyzer, the roadmaps and the DSA sheets can link to a section by its id.

This file describes the **data format that exists since stage 2**. The rules are enforced by `server/src/modules/notes/notes.validators.js` (tests: `server/test/content-ids.test.js`); a notes data file that breaks them stops the seed before it touches the database.

## Where the data lives

Five subject loaders live in `server/src/modules/notes/content/`: `os.js`, `dbms.js`, `cn.js`, `oops.js` and `hld.js`, each returning `{ subject, sections: [...] }`. Section Markdown lives in the corresponding subject directory. After Phase 3.5, the current inventory is 66 sections and 467 topics: all 426 original topics plus eight DBMS, eight OS, nine CN, ten Java OOP and six HLD foundation approved additions. The two new OOP lessons are recorded in sectionAdditions; adding a section never replaces a baseline section or bypasses review. Preserve section IDs and progress links while upgrading content.

Each section is one Markdown file named after its section ID, for example `dbms/dbms-normalization.md`. The shared loader is `server/src/modules/notes/content/markdownSections.js`; subject modules order sections using their `next` links. Files starting with `_` are ignored. Do not follow historical instructions to merge or delete a `dbms.legacy.js` file; that migration is complete.

Validate without a database using `node docs/content/checks/governance-check.cjs` from the repository root. Publishing is a separate owner-approved action after the [review checklist](REVIEW_CHECKLIST.md). `npm run seed:notes` from `server/` validates first, then replaces notes inside a MongoDB transaction. It requires a replica set or Atlas and refuses a destructive standalone fallback. It changes the database; never run it merely to check a draft.

```markdown
---
id: dbms-normalization            (must equal the file name)
title: Normalization
lastChecked: 2026-11-10          (leave out while the section is a draft)
next: dbms-transactions          (or "none")
sheetTopics: blind-75:arrays-hashing, striver-sde:arrays-i
roadmapSteps: backend:database-design
---
## Overview               paragraphs separated by a blank line
## Topic: Second normal form      then **Definition:** **Why:** **Example:** **Failure:** (each runs until the next)
## Questions              ### the question, then the answer
## Mistakes               - one per bullet
## Quiz                   ### the question, "- [ ] option" lines, one "- [x] right option", then "Explanation: ..."
## Diagram                a fenced json block (kinds below); repeat the heading for more diagrams
```

**All five subjects now load Markdown lessons.** Their small JS modules arrange the files using `orderByNext`; they are not a second content source. A broken chain stops loading instead of dropping a lesson. Earlier November 2026 drafts were published without an outside reader; inherited `lastChecked` dates remain historical display metadata, not independent review or release approval.

For an upgrade, edit the existing lesson in the authorized working branch, preserve IDs/aliases/quiz answer positions, update version-bound claims and source evidence, execute applicable examples and verify compatibility. Technical draft checks and local artifact generation do not publish content. Independent review and explicit owner approval still gate transactional Notes publication and matching Knowledge ingestion; follow `REVIEW_CHECKLIST.md`. Do not run a seed merely to validate a draft or follow the obsolete JS-to-Markdown migration process.

A mistake in the format (an unknown heading, two right answers, broken diagram JSON, an id that is not the file name) stops the seed with the file name and line. Windows line endings are fine. Code fence lines are dropped from an example but the code stays, and a heading or field line inside a code fence is just text. `<!-- comments -->` are ignored.

## A section

```js
{
  id: "os-deadlocks",            // permanent: <subject>-<words>; never changed, links use it (never the title)
  title: "Deadlocks",
  lastChecked: "2026-11-09",     // historical layout/display metadata; current checks/review live in the register
  overview: ["paragraph one", "paragraph two"],   // 60 to 120 words in total
  topics: [ { name, definition, why, example, failure } ],            // 4 to 8
  questions: [ { question, answer } ],                                // 3 to 5
  mistakes: [ "..." ],                                                // 2 to 3
  quiz: [ { question, options: [a, b, c, d], answer: 1, explanation } ],   // exactly 5; answer is the index 0 to 3
  links: { sheetTopics: ["blind-75:graph"], roadmapSteps: ["backend:database-design"], next: "os-memory-management" },
  diagrams: [ ... ],             // optional, at most 3 (6 for hld)
}
```

**`lastChecked` is the switch.** Every section must have a unique `id` and a `title`. The full template is enforced only for a section that has `lastChecked`, and the page shows such a section in the new layout. Older sections (no `lastChecked`) keep their old topic blocks until they are rewritten; the old display is removed when the last section is rewritten.

| Part | Rule |
|---|---|
| Overview | 60 to 120 words in total: what it is, why an interviewer asks about it, what the reader can do after this section. |
| Reading time | **Computed** from the text (200 words a minute, rounded up). Never typed. |
| Topics | 4 to 8. Each has the four parts below. |
| Questions | 3 to 5, each with a short answer a student could say aloud. |
| Mistakes | 2 to 3 wrong beliefs or wrong answers interviewers hear often. |
| Quiz | Exactly 5 multiple-choice questions, 4 different options, one correct (`answer`, an index), and a one or two sentence `explanation`. |
| Links | `sheetTopics`: `"<sheetSlug>:<topicId>"`; `roadmapSteps`: `"<roadmapSlug>:<stepId>"`; `next`: a section id of the same subject, or `null` for the last. At least one sheet topic or roadmap step. `server/test/internal-links.test.js` fails if any of them does not exist. |
| `lastChecked` | Date `YYYY-MM-DD` of the last accuracy review (see `REVIEW_CHECKLIST.md`). |

### One topic inside a section

Worked cases and short practice ladders can extend the existing example field without changing topic IDs or adding parser fields. Put the key case reasoning there so the current Knowledge chunker retrieves it; interview Q&A is not currently chunked. Label fictional inputs, chosen contracts, measured output and limits. Give a prompt, expected reasoning and a changed requirement; keep complete LLD/machine-coding work in its module. The [applied-depth record](source-notes/phase3-applied-depth.md) is the current example.

1. **definition:** one or two sentences. No jargon that is not explained in the same section.
2. **why:** what goes wrong, or gets slow, without it.
3. **example:** a small concrete one: numbers, a table, a few lines of code, or a step-by-step trace. Never only a description.
4. **failure:** how it fails or what interviewers probe: the edge case, the trade-off, the follow-up question.

## Diagrams

Only where a picture explains faster than text, not on every topic. A diagram is plain data (never raw SVG); one component draws it with the site's colours. Every diagram has a `caption`, which is shown under it and read by screen readers.

| kind | data | limits |
|---|---|---|
| `flow` | `{ kind: "flow", caption, steps: [{ label }] }` | 2 to 8 steps, drawn in a row (or stacked if too wide) with arrows |
| `layers` | `{ kind: "layers", caption, layers: [{ label }] }` | 2 to 8 layers, stacked top to bottom |
| `graph` | `{ kind: "graph", caption, nodes: [{ id, label, x, y, shape?, group? }], edges: [{ from, to, label?, step?, dashed? }], groups?: [{ id, label }] }` | 2 to 14 nodes (a graph with more than 8 nodes is drawn taller); `x` and `y` are 0 to 100 (percent of the drawing area); node ids unique; every edge between existing, different nodes. `shape` is `box` (default), `database` (cylinder), `queue`, `cache`, `client` (rounded) or `external` (dashed outline). `group` names a zone box (up to 3 `groups`, each with at least one node) drawn around its nodes, for example "Data centre". `step` (1 to 20) puts a number on an arrow to show the order of a request path; `dashed: true` marks an asynchronous or optional path |
| `sequence` | `{ kind: "sequence", caption, actors: [{ id, label }], messages: [{ from, to, label, dashed? }] }` | 2 to 5 actors; 1 to 12 messages drawn top to bottom in the order given and numbered automatically; a message goes between two different actors; label 40 characters or fewer; `dashed: true` for a reply or an asynchronous message. Use it for things that happen over time (an election, a retry, a cache read) |

How many diagrams: **at most 3 per section, except the System Design (`hld`) notes, which may have up to 6** (a design needs the main picture, the read path, the write path and a failure case). Place nodes so no arrow crosses another box; the layout draws straight arrows and does not route around boxes.

## Writing rules

- Begin with a concise answer the learner can explain aloud, then provide the mechanism, limitations, application and follow-ups appropriate to the concept. The short answer does not replace technical depth.
- Prioritize prerequisites and engineering relevance. Do not attach interview-frequency percentages without applicable evidence. Keep minor concepts proportionate without omitting required understanding.
- Java is the first DSA teaching language, approved by the owner on 22 December 2026. Pin the actual Java version and compilation flags for each executable batch; other languages can follow later.
- Plain words. A sentence a second-year student can read once and understand.
- Every claim that someone could dispute (a number, a default value, a version, "always" or "never") has a source in `SOURCES.md` before it is published.
- No filler ("In today's world...", "It is important to note...").
- One idea per paragraph. Lists only for real lists.
- Code samples are run before they are published.
- Do not copy text from books or sites. Explain it in your own words; the source is a reference, not a script.

## Plain wording (owner rule, 11 Nov 2026)

Everything a learner reads (notes, roadmap steps, guides) is written in easy, simple words that a person with no technical background can follow. When a technical word is needed, say what it means next to it, for example "idempotent (doing it twice has the same result as once)". Reviewers flag any sentence a non-technical person could not follow.

## Roadmap steps

Roadmaps are in `client/src/data/roadmaps.js`. A step is `{ id, title, desc, resources }` (2 to 3 https resources, free, prefer official documentation), with permanent ids unique inside the roadmap. A step that has started the full template must finish it (`client/src/data/roadmaps.test.js`):

| Field | Rule |
|---|---|
| `goal` | One sentence that starts "After this step you can " |
| `time` | An honest range written as "N to M hours" (or days, weeks, months), for example "20 to 30 hours" |
| `topics` | 4 to 8 concrete topics |
| `practice` | At least one `{ kind: "notes" \| "sheet", target, label }`; target `"os:os-deadlocks"` or `"blind-75:graph"` |
| `checkpoint` | 2 to 3 things you should be able to do or explain |
| `project` | `{ brief, stack }`; the page links to the AI project generator with the stack filled in |

A step that has started the template also may not repeat a topic, checkpoint item or resource link, may not use a resource on Udemy, DataCamp, Towards Data Science or Coursera, and its project brief is at most 300 characters. Before writing a roadmap, copy `docs/content/source-notes/_roadmap-template.md` to `roadmap-<slug>.md` and fill it in.

A step is linkable as `/roadmaps/<slug>#<stepId>`.

## Before publishing a rewritten section

Follow [REVIEW_CHECKLIST.md](REVIEW_CHECKLIST.md) and the [governance standard](../../direction/whole/CONTENT_GOVERNANCE_STANDARD.md). Record claims, checksums and corrections in [CONTENT_REGISTER.json](CONTENT_REGISTER.json), with sources in `SOURCES.md`. Independent human review is currently pending by owner decision; continue drafting and self-checking, keeping new or materially changed technical content on release hold. After required checks, review and explicit owner approval, publish with backup/rollback and progress checks, then verify the rendered release. Existing `lastChecked` values do not certify independent review.
