# Phase 9 — interface and learning-experience audit

31 December 2026 · Baseline `b2f8244` · Audit and recommendations only

The owner authorises careful auditing and is considering redesigning **most of the website**. The three supplied images are **inspiration, not an approved implementation**. Preserve content, technical depth, IDs, progress, working behaviour and liked animations. No application code, theme token, planner, live database or embedding changes were made for this audit. This report supports the existing Phase 9; it is not another master plan or execution checklist. [BUILD_CHECKLIST](../../BUILD_CHECKLIST.md#current-execution) remains authoritative.

## Conclusion

PrepStack has a recognisable cream/near-black/amber identity, one shared main navbar and substantial learning material. The weakest part is coherence between discovery, entering a lesson and moving through it. Some problems are actual navigation defects; others are presentation decisions that should wait for the owner's redesign. Adding more decoration will not fix detached diagrams, hidden headings or missing search entries.

**Recommended first corrective scope:** SQL heading visibility; DSA guide discovery; inline Notes diagrams and readable content blocks; mobile lesson navigation and prerequisites; shared navigation/footer/stat accuracy. Show proposed desktop/mobile screens before implementing the redesign. Do not turn this list into permission to change the website.

## What was checked

- Read the current checklist, status/handoff, project rules, canonical Phase 9 scope, existing Notes/teaching/navigation refinements and actual source files.
- Inspected the local Vite frontend using Browser Use, with an isolated existing browser-test API containing the repository's real Notes and sheets. A disposable local account allowed signed-in inspection. No real accounts, Atlas writes, email, Google login or paid AI generations were used.
- Observed homepage, Backend overview/lesson/practice catalogue, SQL overview/curriculum/lesson, LLD overview/curriculum, DSA Thinking index/fixed-window guide, Notes catalogue and all five subject entries, roadmap catalogue/Java map/Java reader, Behavioral entry, DSA catalogue/NeetCode sheet, My Plan setup, login, Dashboard, Resume, Analyzer, Project Ideas inputs and Profile. Some observations were DOM/source inspection rather than settled visual screenshots; they are not equivalent to reviewing every subpage.
- Viewport samples: 320×780, 390×844, 768×1024, 1440×900 and the initial approximately 1274-pixel viewport. Light and dark samples; these were browser viewport overrides, **not physical phones or synthesized touch tests**.
- Exercised the Notes section drawer and nested subject dropdown while scrolled; global search, Escape and focus return; shared mobile navigation and Learn expansion; roadmap map-to-reader navigation. No saved plan/progress was changed.
- Inspected the shared Notes data for all **66 sections / 467 topics / 127 diagrams**. **58 sections have diagrams.** This is structural coverage, not a fresh technical fact-check of every topic.
- The bounded Impeccable detector returned `[]` for six selected source targets. It did not catch the manually verified issues below and is not a WCAG certificate.
- No app test suites, build, embedding seed or production deployment were needed or run for this documentation-only audit. Saved measurements and source hashes: [audit evidence](../content/checks/phase9-ui-audit-output.json).

## Confirmed findings

P1 means a substantial learning/navigation barrier; P2 means a smaller but repeatable usability or consistency issue. No P0 outage was reproduced in the local audited flows. Priorities describe recommended work, not approved implementation.

| ID | Priority | Finding and evidence | Recommended correction |
|---|---|---|---|
| UX-01 | P1 | **Notes diagrams are detached from their explanations.** `ReviewedSection` renders every topic before a separate Diagrams block. In DBMS Introduction, that block started around document y=5,683 on the initial desktop viewport and y=10,832 at 320 px. At 390 px, CN Network Basics diagrams started around y=7,299 and HLD introduction around y=8,379. These are sampled layout coordinates, not fixed product constants. | Associate each existing diagram with the correct concept and place it where it explains the mechanism. Preserve useful overview diagrams and all existing IDs/links; do not blindly move every diagram to the top or guess placement from array indexes. |
| UX-02 | P1 | **The Notes reader treats explanations, examples, code and checks as plain text.** `TopicCard` sends the example through one whitespace-preserving paragraph. The inventory found 132 definition/example/failure fields longer than 700 characters, including code and worked cases; the largest sampled example is 3,572 characters. Length alone is not an error, but the renderer cannot give these distinct structures their appropriate treatment. | Preserve the material; introduce clear paragraphs, readable code blocks, tables/traces and expected results where the existing content needs them. Use explicit content bindings and a legacy fallback, not a regex that guesses Java/SQL from prose. |
| UX-03 | P1 | **Mobile/tablet Notes have no within-section topic navigation.** The section drawer selects a section, while `OnThisPage` is hidden below the `xl` breakpoint. A long section remains one substantial scroll. At 768 px the topic outline was absent. | Offer a compact, optional “In this section” disclosure near the title. Keep the section drawer separate and preserve exact topic anchors. Do not add another permanent navigation bar. |
| UX-04 | P1 | **SQL lesson titles can open underneath the fixed navbar.** On the hashless query-foundations URL at 390 px, h1 top was approximately −2 px while the navbar ended at 64.8 px. `SqlLesson` scrolls the h1 into view; the 110 px scroll margin is on its parent header and lesson sections, not the h1. | Apply the offset to the actual scroll target and coordinate initial focus/scroll. Opening a lesson must reveal the title; exact section links should still reach their section. Recheck mouse, keyboard and back navigation. |
| UX-05 | P1 | **Global search omits individual DSA Thinking guides.** “sliding” returned no match while the fixed-window guide was open. `DESTINATIONS` enumerates SQL, LLD and Backend lessons but not Thinking guide titles. Semantic fallback behaviour in production is not asserted by this local fixture. | Add safe public guide titles/aliases to instant page search. Exclude independent task answers and concealed pattern labels. Do not spend embedding quota to fix a missing static destination. |
| UX-06 | P1 | **Backend's mobile outline delays the lesson itself.** At 390 px, object-storage's title began around document y=640 after module navigation, lesson-view navigation and the full topic outline. CSS explicitly moves the outline to grid row 1 below 1150 px. | Put the title, purpose and prerequisites before an optional compact outline. Retain advanced depth and full navigation; avoid replacing this flagship reader with the SQL/LLD layout. |
| UX-07 | P2 | **Helpful Backend prerequisites disappear on phones.** The reader's foundation links live in `.be-reader-side`, which is `display:none` below 800 px. There is no equivalent prerequisite list in the ordinary `BackendTopic` article. | Surface those same optional links in the reader on narrow screens, preferably a short disclosure near the lesson introduction. No duplicate curriculum or mandatory completion gates. |
| UX-08 | P2 | **Navbar dropdown items use inconsistent icon treatment.** CS Notes/Roadmaps have framed icons; SQL, LLD and Backend do not, because they are absent from `LINK_ICONS`. This is visible in the mobile Learn dropdown. The main navbar itself is a shared component, not several independent implementations. | Choose one icon/description/alignment rule for all live destinations. Preserve existing hover/active motion and avoid recreating the navbar per module. |
| UX-09 | P2 | **Footer discovery lags behind the navbar.** SQL, LLD and Backend are absent from the footer's Learn column. | Use the shared destination registry with a deliberate footer grouping. Keep it scannable and do not add unbuilt destinations as live links. |
| UX-10 | P2 | **Roadmap counts conflict across screens.** Login, homepage stats and feature copy derive their count from the legacy nine-roadmap collection; the actual public directory shows 16. | Use the public directory for public counts. Preserve legacy planner/catalogue identities; do not merge or delete the two data sources merely to change a displayed number. |
| UX-11 | P2 | **The main Practice menu contains only Upcoming DebugLab despite existing practice.** SQL exercises, LLD Build and Backend service cases are reachable elsewhere, but the main label can suggest no practice is available. The placeholder was previously owner-approved. | Present the owner with a menu proposal using one-way links to existing practice, or an alternative label/grouping. Keep DebugLab's honest availability state. This is an information-architecture decision, not permission to relocate modules. |
| UX-12 | P2 | **Backend practice has no selected module destination.** On `/backend/practice`, Overview, Curriculum and Lesson all have no `aria-current`; none names the investigation area. | Give practice a clear location/back path without silently adding several more tabs. Review the three-item module header as part of the redesign proposal. |
| UX-13 | P2 | **Keyboard bypass is inconsistent.** Resume includes a skip link; the shared main shell does not. The shared navbar and long learning navigation otherwise repeat before content. Landmarks exist, so this is not a claim that every keyboard/screen-reader route is inaccessible. | Add one shared focus-visible “Skip to content” destination with sensible route focus. Preserve existing visible focus rings and working Escape/focus restoration. |
| UX-14 | P2 | **CS Notes provenance is not learner-accessible from the article.** Notes display “Last checked” but do not expose technical source links in this renderer or section payload; provenance exists in repository governance/source records. Backend and SQL expose sources much more directly. | Offer a concise verified-source/review disclosure using the existing provenance. Do not imply owner review is independent review or change dates just to appear fresh. |
| UX-15 | P2 | **Some Notes practice instructions and answers are displayed together inside examples.** DBMS Introduction's final topic includes “Practice ladder”, “Prompt”, “Check” and the answer within the same example paragraph. Ordinary worked examples can show their answers; these particular passages explicitly ask the learner to try first. | Separate optional try-first checks from worked explanations and reveal the check after an attempt or deliberate action. Preserve normal visible teaching examples and the existing quiz. |

Implementation references: [Notes reader](../../client/src/pages/csNotes/NotesDetail.jsx), [Notes diagram](../../client/src/components/notes/Diagram.jsx), [SQL lesson](../../client/src/pages/sql/SqlLesson.jsx), [SQL CSS](../../client/src/pages/sql/sql.css), [Backend reader](../../client/src/pages/backend/BackendReaderLayout.jsx), [Backend article](../../client/src/pages/backend/BackendTopic.jsx), [Backend CSS](../../client/src/pages/backend/backend.css), [navigation groups](../../client/src/components/NavigationGroup.jsx), [destinations](../../client/src/data/destinations.js), [footer](../../client/src/components/Footer.jsx), [login](../../client/src/pages/auth/Login.jsx), [homepage stats](../../client/src/components/homePage/StatsRow.jsx), [homepage features](../../client/src/components/homePage/SuiteSection.jsx), [main layout](../../client/src/layout/MainLayout.jsx).

## Design decisions to settle with the owner

These are observations and recommendations, not additional confirmed functional bugs.

1. **Shared rhythm, distinct modules.** SQL/LLD use editorial serif headings; Backend and several other modules use Geist. Page widths, title sizes, upper spacing, local navigation and reading tools vary. This may be intentional, but the current experience lacks a clearly documented shared rule. Agree typography roles, content widths, spacing, button hierarchy and navigation offsets while allowing module-specific teaching layouts.
2. **Lead with learning, not storage disclaimers.** DSA Thinking starts with “Answers are not saved. Your saved progress stays unchanged.” Put accurate storage notices beside actual practice inputs. Keep the first screen focused on what the learner can do and where to begin.
3. **Homepage positioning must reflect the broader product.** Placement-focused copy and the old feature inventory undersell Backend/SQL/LLD and experienced learners. The proposed editorial direction can address this without adding a feature directory to the hero or claiming guaranteed jobs.

## Owner's new inspiration: recommendation

Preserved references: [hero](../../docs/refinement-plans/phase9-inspiration/hero-reference.png), [landing page](../../docs/refinement-plans/phase9-inspiration/landing-reference.png), [palette](../../docs/refinement-plans/phase9-inspiration/palette-reference.png). Words such as “finalized” inside a reference image do not override the owner's explicit “inspiration only” instruction.

**Keep:** warm ivory, warm near-black, restrained amber; strong editorial hierarchy; asymmetric but intentional alignment; thin rules; generous purposeful spacing; a real learning demonstration. “Learn. Think. Adapt.” is a promising brand statement. Visual polish alone cannot establish whether a page was AI-generated.

**Improve before approval:**

- Pair the brand line with one concrete promise, for example: “Understand the ideas. Practise the decisions. Build a study plan around your time.” Treat this as proposed copy, not approved product text.
- Keep the main study-plan CTA obvious in the first screen; a small arrow or a link at the end of a long horizontal strip is insufficient as the only action.
- Show Backend Engineering prominently as a real differentiator. The supplied feature list omits it. Do not rely on large content counts as proof of quality; verify all counts before using them.
- Replace “Everything connected” if it implies mandatory integration. Modules should work independently; useful links and My Plan's optional scheduling remain separate responsibilities.
- Replace claims that a plan automatically rebuilds next week with accurate preview/confirmation language. Do not imply an adaptive tutor or automatic personalisation beyond the implemented behaviour.
- Keep the learning demo correct and concrete. The sample selected block `[5,1,3]` sums to 9, but a finished interactive demo also needs the actual question, chosen window size and explainable controls. Avoid a decorative pseudo-interface.
- Keep any invented behavioral/example outcome clearly illustrative. Do not present the mock resume's latency improvement as a real learner testimonial.
- On mobile, stack the three words in natural reading order; do not scale the desktop poster until the explanatory copy/CTA falls several screens down. Verify 320/390 widths, laptop heights, zoom and reduced motion before approval.
- Preserve meaningful hover, selection, theme and diagram motion. Use restraint in text-entry/reading flows; do not remove animations wholesale or layer multiple entrances before content is usable.

### Palette check

Computed sRGB contrast ratios for the supplied flat colours, rounded to two decimals; these do not certify gradients, transparency, hover states or the actual site.

| Pair | Ratio | Recommendation |
|---|---:|---|
| `#171610` on `#F5F0E6` | 15.96:1 | Strong primary reading pair. |
| `#F59E0B` on `#F5F0E6` | 1.89:1 | Reserve for decoration/fills; use a deeper amber for readable text/links. |
| `#776F63` on `#F5F0E6` | 4.36:1 | Darken before selecting it as a normal small-text colour. |
| `#171610` on `#F59E0B` | 8.44:1 | Good basis for dark-labelled amber buttons. |

The current light theme already separates readable deep-amber text (`--brand: #945400`) from brighter button fills. Keep that distinction if the owner approves a new palette. No tokens were changed.

### Dark mode — explicit owner requirement

The owner explicitly requests a soothing dark appearance **without a pitch-black page background**. This is a firm design requirement. Exact dark hue, text colours and surface values are **not yet approved**. The current `--canvas: #060608` is very close to black, so changing only amber will not meet the request.

Recommendations, pending a visual comparison:

- Use a dark neutral/charcoal base, visibly distinct reading/card surfaces, and a slightly lighter elevated menu/dialog surface. Avoid bright border outlines on every container.
- Use soft off-white primary text while retaining legible secondary text, code, diagrams, focus indicators, selections and feedback. “Relaxed” must not mean washed-out grey-on-grey.
- Limit bright amber to meaningful accents and actions; choose theme-specific text/link colours instead of copying the light palette or inverting the screen.
- Keep both appearances complete: navbar/dropdowns, hero, Notes diagrams, code/tables, quizzes, practice states, forms, dialogs, error/empty/loading states and footer. Preserve system preference until a user chooses a theme.
- Show the same actual lesson and a dense form in both themes before approval, as well as the hero. A palette card alone cannot establish reading comfort. Do not claim one dark theme prevents eyestrain for everyone.

Primary references actually read on 31 December 2026:

| Source | Relevant guidance and limit |
|---|---|
| [Google Design: Into the Dark](https://design.google/library/material-design-dark-theme) | Describes product-specific dark treatments, deep-grey surfaces, adapted colour saturation and light-grey text for reading. This is design guidance, not a clinical guarantee. |
| [Apple HIG: Dark Mode](https://developer.apple.com/design/human-interface-guidelines/dark-mode) ([readable Markdown](https://developer.apple.com/design/human-interface-guidelines/dark-mode.md)) | Test both appearances; use semantic colours, distinguish base/elevated surfaces and check increased-contrast/reduced-transparency states. Native platform recommendations inform the web treatment; they do not require removing PrepStack's theme switch. |
| [W3C: Understanding Contrast (Minimum)](https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html) | Normal text needs at least 4.5:1 and qualifying large text 3:1, with defined exceptions. The supplied amber/ivory pair fails both text thresholds; the muted/ivory pair falls below the normal-text threshold. Actual rendered states still need checking. |

The Material M2 page itself returned a JavaScript-only shell; it is not represented as a fully read page. The Google article above and Apple's Markdown were readable. Do not mistake search snippets for a full review.

Owner responses: choose the dark treatment **after seeing it**, show **both** quiet editorial and expressive lesson approaches, and decide the homepage action **from the visual proposals**. These are answered preferences for the decision process, not missing answers to repeat. Next show comparable real desktop/mobile previews with identical content; no final palette, CTA hierarchy or lesson treatment is approved yet.

## What is working and should survive

- One shared navbar and destination registry; active route grouping; labelled theme/search controls; useful restrained hover/selection motion.
- Working Notes drawer and nested dropdown in this scrolled browser sample. Search Escape restored focus to its opener.
- No page-level horizontal overflow in the measured narrow Notes, DSA guide, SQL lesson, roadmap reader and Backend samples. Intentional internal code/table/diagram scrolling is not a page-overflow defect.
- Clearer roadmap starting point, concrete topic sequence and optional map/read projections of the same content. The two projections are not duplicate independent curricula.
- Backend causal diagrams, scoped source references, explicit entry prerequisite and real-service case framing; SQL's visible tables/results; DSA's worked trace; Resume's experience selector.
- Properly gated personal tools; public learning can be read without creating an account. Existing signed-in empty states offer a useful next action.

## Proposed execution after design approval

1. **Foundation and discovery:** fix UX-04/05/08/09/10/13 and agree the shared navigation/typography/spacing/button rules. Review the Practice menu before changing its grouping.
2. **Notes reading pilot:** one complete representative section with inline diagrams, readable examples, optional topic navigation, source disclosure and try-first checks. Show the full proposed learner experience, not a few isolated cards. Preserve all existing content; extend safely across five subjects after approval.
3. **Module adaptation:** fix Backend mobile outline/prerequisites/practice location and bring the shared interaction rules into DSA, SQL, LLD, Roadmaps and Career without rebuilding their content or forcing identical layouts.
4. **Homepage and final consistency pass:** implement the separately approved editorial concept; verify the actual claims, responsive flow and meaningful motion. This homepage expansion was previously deferred and needs explicit owner approval before implementation.

Use focused UI checks for changed behaviour. Do not run the full backend/planner suite for documentation or cosmetic changes. Keep complete content/progress protection and test relevant state changes when they actually ship.

## Limits and follow-up checks

This is a broad first audit with shared-renderer/data coverage and sampled screens, not “every possible scenario passed”. No physical-device, all-browser, screen-reader, full contrast, real-network performance or comprehension study was completed. No overall WCAG/performance score is justified by these samples. Settled screenshots were distinguished from intentional entrance/theme transitions; partially faded captures are not evidence of low-contrast defects.

Further focused verification when fixes are implemented: global route-error fallback versus React Router's own error handling; reading-position/back restoration; lengthy translated content and zoom; all 16 roadmap branches; full Resume templates/downloads; saved-plan recovery and populated dashboard states; reduced-motion/contrast/transparency modes; production semantic search and signed-in Ask. Existing technical completion and owner content review are preserved; this audit does not reopen completed curriculum phases.

## Subsequent owner decision and first correction

31 December 2026: the owner selects **C homepage structure + A hero + expressive D2 lessons**, then explicitly cancels additional preview rounds. Follow the [eight-subphase Phase 9 plan](../../direction/whole/MODULE_IMPLEMENTATION_PLANS.md#phase-9--eight-subphases-90-through-97); the proposed four groups above are superseded by that delivery breakdown, not another phase numbering system.

**UX-08 resolved locally:** the separately requested navbar update gives all twelve dropdown entries an icon/title/short explanation, preserving routes, non-clickable Upcoming status and animations. Six existing destination tests and changed-file lint passed; desktop groups and 390 px mobile Learn were inspected, with Space/Escape interaction verified. Original audit source hashes remain a historical baseline; only NavigationGroup.jsx and destinations.js intentionally differ. At that checkpoint fourteen findings remained open; the subsequent 9.0 delivery below updates this count.


## Phase 9.0 delivery — 31 December 2026

UX-05 (individual DSA guide discovery), UX-09 (footer destinations), UX-10 (public roadmap counts) and UX-13 (shared keyboard bypass) are now resolved locally. Together with UX-08, **five of fifteen baseline findings are resolved; ten remain** in their assigned module/IA subphases. The soft-dark theme and shared foundation are implemented; homepage and lesson compositions remain later work. Original audit source hashes remain historical; [new implementation evidence](../content/checks/phase90-foundation-output.json) records current sources and verification limits.


## Phase 9.1 follow-up

UX-04 (SQL focused lesson title under the fixed navbar) is resolved locally by applying the shared navbar-aware scroll margin to the actual focused h1 target. Its position was inspected after correction; lesson content is unchanged. With the previous five closures, **six of fifteen baseline findings are resolved; nine remain** in their assigned subphases. The owner approves 9.1 navbar/hero appearance. [Evidence and verification limits](../content/checks/phase91-homepage-output.json).


## Notes and DSA presentation follow-up — 31 December 2026

UX-01/02/03/14/15 are addressed locally: explicit inline diagram associations, readable prose/authored code/tables, compact mobile outline, subject-source/review disclosure and deliberate try-first answer reveals. Source disclosure is subject-level, not a per-claim citation interface. Sidebar/outline ordering, anchor offsets and cross-directory alignment were corrected after the owner's screenshots. **Eleven of fifteen baseline findings are addressed; four remain** (Backend UX-06/07/12 and Practice menu UX-11) for their own approved subphases. No navbar or hero change. [Verification and limitations](../content/checks/phase9293-reading-output.json). The new five-image DSA visual teaching direction remains a proposal and does not count as shipped or owner-approved redesign.
