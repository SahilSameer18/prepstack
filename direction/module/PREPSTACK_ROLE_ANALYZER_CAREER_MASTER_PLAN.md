# PrepStack — Role Analyzer & Career Tools Research Companion

**28 December follow-up:** owner confirms Phase 7 live checks passed. Current order is **8 → 7 → 6 → 5**. Phase 6 written planning is complete in the [existing module specification](../whole/MODULE_IMPLEMENTATION_PLANS.md#lld-and-machine-coding-phase-6); the initial UI was superseded and visual design awaits the owner’s reference pictures and approval. No Phase 6 application code yet.

**Cross-module correction implemented locally:** 65 complete Behavioral questions (original IDs 1–50/content preserved), 130 follow-ups, 65 workplace examples, dedicated project rubric, sequential numbering/focus and exact roadmap sheet-topic links. Public Career Knowledge is exported; 866 local chunks retain all prior 835 IDs. The owner keeps roadmap projects as learner assignments: 127 briefs have explicit execution limits, not claimed reference-app builds. [Current evidence](../../TESTING.md#cross-module-gap-correction--26-december-2026). Phase 7.0–7.3 is now technically complete locally; [final Career acceptance](../../TESTING.md#phase-73-final-career-acceptance--26-december-2026) records local verification and earlier live limits. The owner subsequently confirmed Phase 7 live checks pass; the Render incident is historical. Independent/learner review remains separate; no reseed for UI-only changes. Next module is Phase 6 LLD/machine coding (planning authorised); Analyzer upgrades remain 10A and order stays 8 → 7 → 6 → 5.

**Historical 7.1 checkpoint:** [Resume checkpoint](../../docs/refinement-plans/RESUME_GUIDE_V2_FIX_PLAN.md#phase-71-checkpoint--implemented-locally). Four examples, three original editable template families, eight focused views and local writing/checklist tools for 0–4 YOE. Access/progress remain intact; no mandatory AI or personal persistence. [Focused verification](../../TESTING.md#phase-71-resume-handbook--26-december-2026). The correction above is current; Analyzer remains 10A.

**Phase 7 evidence update:** [Resume outcome research/resources](../../docs/refinement-plans/RESUME_GUIDE_V2_FIX_PLAN.md#outcome-research-and-owner-resources--phase-70-addendum) guide clear, honest writing for 0–4 YOE. No named-template advantage, ATS score or PrepStack hiring uplift is established. The three completed local subphases are 7.1 Resume, 7.2 Behavioral/project defense and 7.3 integration; this does not change Phase 10A Analyzer scope or approve persistence/coding.

## Phase 7 preparation checkpoint — 26 December 2026

Phase 7.0 research/current-Resume inspection and six desktop/mobile proposals are prepared in the [Resume refinement](../../docs/refinement-plans/RESUME_GUIDE_V2_FIX_PLAN.md#phase-70-checkpoint--research-and-ui-proposals-complete). Owner confirmed **0–4 software YOE**, exactly four full examples, **3–4 YOE guidance only**, and Story Bank storage decision deferred to 7.2. Career has four slices, 7.0–7.3; The owner subsequently authorised 7.1 and Taste-led refinement; see the current checkpoint. This adds no Analyzer implementation, fact-bank persistence or mandatory cross-module workflow. The Phase 10A research below retains its separate dependencies and evaluation requirements.

## Current execution and refinement boundary

The owner approved documentation consolidation on 25 December 2026. [Current execution](../../BUILD_CHECKLIST.md#current-execution) is the only execution checklist. The [Teaching & Learner Experience Fix](../../docs/refinement-plans/PREPSTACK_TEACHING_AND_LEARNER_EXPERIENCE_FIX.md) is the proposed educational standard; samples/screens and implementation await approval. Keep existing scope, technical depth, IDs and functionality. Each module works independently; integrations require a concrete learner benefit. Shared infrastructure is not compulsory progress/personal-data exchange. My Plan owns scheduling. Separate technical verification, content review, learner-experience validation and publication; preserve dated evidence without treating a local test pass as a comprehension or release pass.

**Research cut-off:** 21 December 2026, Asia/Kolkata

**Version:** 1.1 | **Owner:** Sahil / PrepStack | **Status:** Phase 10A research and implementation companion

The [master roadmap](../whole/PREPSTACK_MASTER_ROADMAP.md) governs phase dependencies. The [current execution checklist](../../BUILD_CHECKLIST.md#current-execution) records approved work.

## 1. Decision to build around

Build an evidence-led role preparation assistant. A learner supplies a specific job description and a resume, checks what the system understood, and receives a small number of explainable next actions. Those actions should distinguish improving the description of existing experience, checking a skill through practice, learning a missing topic, and clarifying an ambiguous employer requirement.

The useful product outcome is: **“I understand what this role asks for, what my resume supports, and what I should do next.”** A higher match percentage alone does not establish that outcome.

The proposed first release strengthens the existing Analyzer instead of creating a full resume builder, job board, application automation system or recruitment platform. Start with report explanations, accurate requirement handling, three prioritized actions and an optional, explicitly confirmed My Plan handoff. Keep career writing assistance grounded in the learner's own facts.

The market already offers matching, explanations, tailoring and connected career workflows. Huntr describes semantic matching and requirement explanations [C05]. Careerflow connects matching with resume editing and tracking [C08]. VMock supports student career workflows and institutional guidance [C09]. Therefore, “AI resume matching” and “all in one” are insufficient differentiators. PrepStack's proposed advantage is the quality of its connection from a carefully explained requirement to an actual lesson, assessment or reviewed project task. That advantage remains a hypothesis until tested.

### Deliverable map

| Deliverable | Purpose | Present status |
|---|---|---|
| This research plan | Competitors, public feedback, product gaps, UX, architecture, rollout and resources | Desk research and proposed decisions |
| [Benchmark grading rules](../../docs/research/PREPSTACK_BENCHMARK_GRADING_RULES.md) | Independent labeling and separate grading for Analyzer and Knowledge | Independent review pending |
| [Analyzer starter cases](../../docs/research/data/PREPSTACK_ANALYZER_BENCHMARK_STARTER.jsonl) | 12 synthetic Phase 10A development cases | Proposed labels; structural, quote and arithmetic checks |
| [Knowledge starter cases](../../docs/research/data/PREPSTACK_KNOWLEDGE_BENCHMARK_STARTER.jsonl) | 10 controlled-context Phase 10C development cases | Proposed labels; structural and citation-ID checks |

Phase 10A covers Role Analyzer and depends on Phase 2A and Phase 7. The Knowledge cases support Phase 10C, which depends on Phase 1, Phase 2A and verified content. Keep their results separate.

## 2. Research method, confidence and limits

Research used provider product/help pages, ATS vendor documentation, university career-service material, selected public user discussions and individual reviews. Provider documentation establishes what a company describes or advertises. It does not establish measured accuracy, current behavior in every paid account, or causal hiring outcomes.

Public feedback was sampled to identify testable failure modes, not to estimate satisfaction or defect prevalence. Reddit identities and stories are unverified. Review sites are self-selected, may include invited reviews and can change. Positive stories about finding a job do not establish that a product caused the outcome. A provider reply is a provider statement, not an additional independent user review. No review-platform AI summary was treated as a customer interview.

Coverage: nine direct or closely overlapping products, one adjacent behavioral preparation product, two ATS documentation sources, and a public-feedback ledger. There was no paid-account comparative test, recruiter interview, production model evaluation, representative user survey or live PrepStack code audit. Feature availability, pricing, provider models and regional access require verification during implementation. Exact prices and free quotas are deliberately excluded from product decisions because they change and were not comprehensively tested.

The baseline below describes the supplied project documentation. This revision also checked the local [Analyzer scorer](../../server/src/modules/analyzer/analyzer.service.js) and [input validator](../../server/src/modules/analyzer/analyzer.validators.js). Treat reported limits and deployed behavior as items to verify when establishing the release baseline.

## 3. Where the documented PrepStack module stands

| Area | Documented behavior | What the upgrade must establish |
|---|---|---|
| Entry and reports | Login-gated `/analyzer`, recent reports, `/analyzer/:id` | Verify ownership, recovery and accurate empty/error states |
| Inputs | Pasted JD; PDF or pasted resume text | Make extraction quality visible before interpreting absence as a gap |
| Report | Plan, Skills, Questions and Resume tips | Put evidence and the most useful next actions ahead of a large checklist |
| Requirement labels | Met, partly, missing; explanation and short supporting quote | Preserve qualifiers, distinguish weak evidence from missing capability, permit unresolved analysis |
| Scoring | AI proposes requirements/statuses; server calculates must=3, nice=1, credit 1/0.5/0 | Validate semantic inputs as well as arithmetic; version policy and denominator |
| Quote validation | Quotes checked against resume; invalid support downgraded | Also check that the quote supports the particular claim and scope |
| Skills | Documented closed catalog of 120 skills; unknown values normalized to none | Audit the real registry; expose unmapped requirements instead of silently hiding coverage gaps |
| Learning links | Advice computed on read from existing catalog/content | Validate availability and level; show unavailable mappings honestly |
| Planning | Role suggestion can feed My Plan | Preview merge/replace changes and require learner confirmation |
| Privacy | Raw resumes not persisted; contact/link stripping before AI providers | Audit actual data flow; short saved quotes still require private-data treatment |
| Providers and cost | Existing AI/provider fallback and shared budget controls | Reuse those controls; verify actual configuration and consent text |
| PDF handling | PDF only, 3 MB, five pages, ten-second processing limit; scanned files rejected | Preserve limits until audited; give pasted-text recovery rather than pretending OCR exists |
| Usage limits | Three reports/hour, five/day, one concurrent; failures do not count | Verify behavior and communicate limits without duplicate charging |
| Export | Browser PDF export; standard-font limitations | Check wrapping, evidence labels and non-Latin font handling |
| Behavioral preparation | STAR hub, documented 50 questions in ten groups | Ground learner stories in real experiences; label instructional fictional examples |

The server formula makes the final calculation deterministic. It does **not** make the whole assessment deterministic: extracting a requirement, deciding its priority and judging evidence remain semantic decisions. A mathematically correct result can still rest on a mistaken interpretation.

The historical counts above describe supplied material. Do not present them as audited current production counts or create a second catalog to reproduce them.

## 4. Competitor landscape and how results are displayed

This is a capability comparison, not a ranking by market share or an accuracy leaderboard. Display descriptions come from public documentation and examples; complete signed-in workflows were not tested.

| Product | Relevant workflow and display | Useful design lesson | Limit on the conclusion | Sources |
|---|---|---|---|---|
| Jobscan | Resume/JD scan, match visualization and categories of missing terms or issues | Keep the selected JD and the reasons for a result visible | Its Match Rate is its own visualization, not an employer's actual ATS score | C01 |
| Teal | Select a saved job or paste a JD; compare keywords; distinguish terms already present, in inactive saved bullets, or absent | Reuse the learner's existing truthful material before generating more | Keyword presence and a better score do not demonstrate skill or hiring probability | C02 |
| Resume Worded | General resume-quality checks and separate targeted-resume matching | Separate writing quality from alignment with a particular JD | Its weighted writing checks are not the same measurement as targeted keyword matching; scoring help is older | C03 |
| Rezi | JD keyword targeting inside a resume-writing workflow; suggestions for natural inclusion | Put advice beside the text it concerns and let the learner review drafts | Suggestions are provider-described; authenticity and factual accuracy still require review | C04 |
| Huntr | Weighted qualifications, responsibilities, keywords and title; category labels, covered/not-covered items, information explanations and tailored drafts | Go beyond flat keywords; expose why a requirement appears covered | Provider claims about competitiveness or applicant standing were not independently validated | C05 |
| Simplify | Application-side Copilot keyword feedback, editable tailored resume versions and separate broader resume checks | Preserve the source document and make tailored versions explicit | Its own help distinguishes tool guidance from an employer threshold; optional auto-submit/Autopilot also exists and is outside PrepStack's proposed scope | C06 |
| Kickresume | Section-based strengths, weaknesses and AI feedback within a wider resume suite | Give specific feedback on a section rather than a mysterious total | “Recruiter” branding does not mean a human recruiter reviewed the learner's resume | C07 |
| Careerflow | Resume/JD skill matching, missing-item report, resume editing, saved-job context and tracking | Learners benefit from carrying job context across tools | Connected career tools already exist; provider scoring targets are not universal hiring rules | C08 |
| VMock | Student-oriented line feedback, editor and JD optimization; institutional configurations and career guidance | Account for beginners, institution-specific expectations and access limitations | University configurations differ; cohort or institutional scores are not universal employability measures | C09 |
| Big Interview — adjacent | Structured answer building and practice for behavioral interviews | Use a guided story-building flow and rehearsal | Does not establish resume/JD analysis accuracy; video and interview simulation belong in their own scope | C10 |

### Specific competitor lessons for PrepStack

**Jobscan:** its own scanner page distinguishes its Match Rate from an employer ATS score [C01]. PrepStack should explain its narrower evidence-support calculation next to the result, rather than copying aggressive “beat the ATS” language from the category.

**Teal:** the present/inactive/absent distinction is valuable because a person may already have an appropriate bullet that is not in the selected resume [C02]. PrepStack can ask whether existing evidence was omitted, without claiming the learner lacks the skill. It should not persist a complete master resume by default to achieve this.

**Huntr:** semantic matching and requirement explanations are already public features [C05]. Quote-backed explanations are therefore a competitive baseline. PrepStack must test whether the quote actually entails the requirement, particularly production scope, ownership, scale and experience qualifiers.

**Careerflow:** connecting matching, editing and job tracking is already a product proposition [C08]. PrepStack should concentrate its early effort on a dependable preparation handoff, where the resulting task really exists and suits the learner's level.

**VMock:** Emory's operating guidance tells students to focus on feedback and treats scoring as subjective; it also presents the tool as a starting point before career coaching [C09b]. PrepStack can make human judgment and contextual uncertainty visible without making the experience feel unfinished.

### Emerging and adjacent watchlist

A search result for [SkillMatch](https://skill-match.in/) describes resume analysis, skill gaps and personalized learning roadmaps. Its page could not be opened successfully in this pass, so that is an **unverified provider-positioning lead**, not a tested competitor capability or evidence of adoption. It is sufficient reason to avoid claiming that a match-to-learning loop is unique. Revisit with a real account and public feedback before relying on feature details.

Job discovery engines, enterprise talent-mobility systems and labor-market intelligence providers are adjacent markets. They may become relevant if PrepStack adds live vacancies or organizational hiring workflows. They are not necessary to implement the proposed learner-facing first slice.

## 5. What is realistic to measure

| Measurement | Defensible meaning in PrepStack | Meaning it must not imply |
|---|---|---|
| PDF extraction quality | Whether this input yielded readable, sufficiently complete text | Universal compatibility with every employer parser |
| Resume writing feedback | Clarity, specificity and structure under an explicit rubric | A verified recruiter decision |
| JD evidence support | How the supplied resume supports interpreted requirements under a versioned policy | Offer probability, employer cutoff or rank among unseen applicants |
| Practice evidence | Performance on a particular reviewed exercise under stated conditions | Production competence across a whole technology |
| Project evidence | A specific artifact, review or demonstrated task | Unverified claims about commercial impact or professional tenure |
| Preparation progress | Completed/reviewed tasks and skill evidence within PrepStack | Improvement inferred only from rewriting keywords |

Greenhouse documents resume parsing as profile-field extraction, including partial/failing parses and manual correction [T01]. Lever's parsing material also concerns extracting candidate information [T02]. These sources support testing readability and recovery. They do not establish a single cross-employer scoring rule. Other ATS capabilities and employer processes vary; this report does not claim all systems behave identically.

A JD may contain stale requirements, inflated expectations, contradictory seniority or a list of alternatives. The Analyzer should report the document's wording and uncertainty. It should not quietly redefine the employer's requirements or tell a learner a role is unattainable on the basis of one input.

## 6. Public feedback ledger

These observations concern existing products. **Nobody in this research was shown and asked to review PrepStack's proposed design.** The gap hypotheses below still need direct validation with PrepStack learners.

| ID | Public source and date | Observed signal, paraphrased | Product implication to test | Confidence/caveat |
|---|---|---|---|---|
| R01 | Reddit r/resumes, 30 Jun 2025, Jobscan/JD discussion | A poster objected to irrelevant or boilerplate JD wording affecting advice | Can users see and challenge what was extracted as a requirement? | One discussion; no reproduced parser test |
| R02 | Reddit r/resumes, 27 Jun 2024, Resume Worded discussion | Mixed views: frustration with value alongside appreciation for structural guidance | Separate concrete writing advice from the authority implied by a score | Older anecdotal discussion; not a satisfaction estimate |
| R03 | Reddit r/Resume, 11 Jun 2026, cross-checker discussion | Confusion about differing checker results and what a score signifies | Explain the policy, selected JD and score purpose; don't imply identical scores across tools | Different targets or rubrics can legitimately yield different results |
| R04 | Reddit r/Rezi, 6 Mar 2026 | A high-scoring user questioned a readiness message; provider reply described its behavior | Avoid misleading “not ready” copy when it merely means less than perfect | Indexed public report/reply; full page unavailable in verification; behavior/resolution not reproduced |
| R05 | Reddit r/Rezi, 18–19 Feb 2026 | Feedback request/status uncertainty despite appreciation of the product | Distinguish queued, failed and completed analysis; make receipt/recovery clear | Indexed account; full page unavailable in verification; service issue does not establish matching accuracy |
| R06 | Teal Trustpilot page: individual reviews 12 Jan and 21 Jul 2026 | One reviewer valued keeping job-search information together; another liked the interface but found repeated keyword editing tedious | Preserve job context and reduce repetitive edits; don't force score chasing | Two accounts on one self-selected review platform page, not two independent studies |
| R07 | Huntr Trustpilot page: individual review 26 Feb 2026 | A reviewer valued tracking/context while describing autofill as inconsistent | Carry context across modules and retain explicit confirmation/recovery | One user; autofill concerns do not prove Analyzer defects |
| R08 | Reddit r/developersIndia, 13 Mar 2026 | Different ATS/checker scores caused uncertainty | Test whether Indian placement learners understand what the result does and does not measure | Indexed account; full page unavailable in verification; not representative Indian-market research |
| R09 | G2 Big Interview: individual review 30 Dec 2021 | Reviewer appreciated structured practice and question customization | Give learners a manageable guided rehearsal path | Older institutional perspective; weak evidence for current AI quality |

Two additional search-indexed discussions raised score-chasing concerns for Careerflow and confusing feedback for VMock. Their full pages were inaccessible in the verification pass; they are listed as research leads [W01–W02], **not counted as strong reviewed evidence**. Do not quote their snippets as if they were verified interviews.

### What we can infer, and what we cannot

Access quality varies within this ledger: R04, R05 and R08 rely on indexed discussion text rather than a fully opened thread. Treat them as lower-confidence signals and do not give them the weight of directly readable reviews. R01–R03 have readable retrieved thread material; repeated short-URL opens sometimes failed.

The recurring qualitative themes are uncertainty about scores, effort spent editing, appreciation for organization, and the value of specific feedback. These themes justify usability tests. They do not establish that most users share them, that all tools fail, or that PrepStack's proposal fixes them.

Independent feature-specific review coverage is weaker for Simplify and Kickresume in this sample. Do not fill those cells with invented consensus. Provider testimonials, affiliate comparisons and competitor-authored “best tools” rankings were excluded as independent validation. Neither average review stars nor self-reported job offers were used to rank Analyzer accuracy.

## 7. Gaps to pursue, with falsifiable tests

| Proposed opportunity | Why it matters | First implementation | How to disprove or revise the hypothesis |
|---|---|---|---|
| Separate absent evidence from absent skill | A resume omits information; it isn't a complete capability inventory | “Not evidenced here” language and an existing-experience clarification action | Learners still read it as “you cannot do this”; revise wording/layout |
| Explain requirement scope | A tutorial, coursework and production ownership are different claims | Requirement wording + qualifier + supporting quote + bounded reason | Independent reviewers find repeated over-credit or inconsistent labels |
| Filter non-requirements | Boilerplate and negation can create false work | Show interpreted requirements and excluded/uncertain items | Precision falls or users must correct too many items |
| Give a usable next task | Generic “learn Docker” does not tell a beginner what to do today | One existing resource, exercise or blueprint step with a prerequisite | Learners cannot start or task content does not match the gap |
| Make uncertainty usable | Bad extraction should not look like a confident low score | Parse recovery, unresolved labels and a withheld score when unusable | Learners cannot tell a system limitation from their own evidence gap |
| Preserve control over preparation | A new JD shouldn't unexpectedly replace a plan | Change preview with merge/replace choice and duplicate handling | Learners inadvertently lose tasks or feel unable to reject suggestions |
| Support truthful career writing | Tailoring can introduce invented results or exaggerated ownership | Draft from user-supplied facts with a visible change review | Drafts introduce unsupported numbers, technologies or seniority |
| Show substantive improvement | Rewording alone can inflate a matching score | Compare new evidence/tasks separately from document-only edits | Dashboard still implies keyword edits prove skill growth |

These are proposed opportunities within a competitive market, not established exclusive gaps. No claim is made that every competitor lacks each behavior.

## 8. Proposed learner experience

### Screen A: Start an analysis

Use two clear inputs: “Job description” and “Resume PDF or text.” Display supported format and existing size/page limits. Explain which configured providers process the input and what is saved. Consent must match the actual deployment, including fallbacks; do not hardcode a provider chain from old documentation.

Keep JD paste as the initial path. Automatically opening arbitrary pasted links or crawling a portfolio introduces a separate capability and is not required for this release. Links stripped from provider input may remove useful evidence, so acknowledge that limitation and let the learner describe the relevant work in text. Do not fetch a resume URL merely because it appears in a document.

### Screen B: Verify input quality

Show an extracted-text preview with section and missing-text warnings. For an image-only or unreadable PDF, explain the problem and offer pasted text. Do not translate an extraction failure into a zero match. Preserve the documented bounded processing behavior until code/resource testing justifies changes.

For a usable input, the learner can inspect the interpreted role and requirements. Do not make everyone manually approve a long list before seeing value: show high-risk ambiguities first, with an expandable full list. Any correction must be visibly attributed to the learner and preserved as a distinct version or override rather than silently rewriting employer text.

### Screen C: Understand the result

The first viewport should answer: which role/JD is this, how reliable was extraction, what are the three most useful next actions, and what does the evidence-support summary mean? Do not give a large percentage all the visual authority.

Each requirement card should contain:

- The JD wording or a faithful short excerpt, with required/preferred/unclear priority.
- Alternative/group logic where relevant, such as Python **or** Node.js.
- The resume support label and a precise supporting excerpt, when one exists.
- A brief reason explaining both the evidence and any unsupported qualifier.
- An action appropriate to the type of gap, plus a “This interpretation is wrong” route.

Example of proposed copy, using synthetic material:

> **Production Kubernetes operations — not demonstrated in this resume.** The resume describes completing a local introductory tutorial. That is relevant learning, but it doesn't establish production operations. If you have additional real experience, describe your role. Otherwise, start the mapped foundational task; completing it won't be labeled production experience.

Do not claim a model confidence percentage has been calibrated if it has not. Use concrete uncertainty reasons instead.

### Screen D: Choose one of four actions

| Action | Trigger | User-visible result |
|---|---|---|
| Describe existing experience | Learner says relevant real work was omitted or unclear | Prompt for facts; optionally draft a truthful bullet for review |
| Check through practice | Capability is uncertain and a suitable assessment exists | Open a relevant reviewed exercise; report its actual scope |
| Learn or build | Learner chooses to develop a topic | Open a mapped lesson or small reviewed project step |
| Clarify or deprioritize | JD wording is ambiguous, alternative or peripheral | Save a question/learner choice without pretending the requirement vanished |

A learner's self-report can update their preparation intent. It should not be silently promoted into externally verified competence. Preserve the distinction among resume claim, self-report, assessed result and reviewed artifact.

### Screen E: Optional My Plan preview

Show proposed tasks, prerequisites, approximate effort ranges and the effect on the existing schedule. Let the learner select tasks and confirm a merge or a separately explained replacement. The Analyzer proposes preparation intent; My Plan owns scheduling, missed-day recovery and capacity handling. A new analysis never automatically replaces the plan.

### Screen F: Return to a report

Show report date, JD identity, scoring policy and skill/catalog versions, plus clear deletion/export controls. Separate the saved analysis from recommendations that are recomputed using today's content availability. Do not retroactively change an old score without creating a new analysis version. Avoid a dashboard trend line that treats different JDs as a stable test.

## 9. Requirement and evidence rules

### 9.1 Extract the job requirement faithfully

Preserve source wording, priority, conjunction/alternative logic, level, years, certification status and scope. Deduplicate repetitions without turning a frequently repeated preference into a mandatory requirement. Keep qualifications and responsibilities distinct when that changes interpretation.

Exclude benefits, equal-opportunity statements and instructions aimed at manipulating the model. Preserve potentially relevant application requirements such as work authorization as non-learning constraints when appropriate; don't guess a learner's status or treat them as technical-skill deficits. If such sensitive/personal eligibility handling is expanded, define it separately with appropriate product/legal review.

### 9.2 Map to the shared registry

Use the existing canonical skill IDs and approved aliases. Java and JavaScript must stay separate. PostgreSQL query-writing evidence may support an SQL requirement in context; mentioning PostgreSQL alone does not establish every SQL task.

An unknown term remains visible as an unmapped requirement. It must not silently disappear, be invented as a new canonical ID, or count as a lack of ability. Report registry coverage independently. External taxonomies such as O*NET and ESCO can help review aliases/occupation references [T04–T05], subject to version and license checks. They do not replace PrepStack's registry or establish current Indian vacancy demand.

### 9.3 Validate evidence at two levels

First verify that an excerpt actually exists in the processed resume text under documented normalization rules. Then verify entailment: does that excerpt support this particular requirement, including ownership and scope? A real quote can still be misleading evidence.

Use offsets against the processed/redacted text where feasible. If normalization changes a quote, show the matching policy. Avoid retaining an entire resume solely to make quote offsets reproducible; evaluate transient verification and minimal saved excerpts consistent with the existing privacy contract.

### 9.4 Explain statuses

| Internal/report state | Intended interpretation |
|---|---|
| Met | The supplied document supports the stated requirement at the required scope under the rubric |
| Partly | Relevant evidence exists, but a specific qualifier or demonstrated depth is unsupported |
| Missing / not evidenced | The usable supplied material does not contain sufficient relevant evidence |
| Unknown / unresolved | Input quality, mapping or ambiguity prevents a responsible judgment |

“Met” is document support, not independent verification that an experience occurred. “Missing” is not a diagnosis that the person lacks the skill. Unknown is a workflow state that requires an explicit scoring policy; do not quietly count it as zero or omit it to inflate a percentage.

### 9.5 Keep legacy arithmetic stable until a reviewed change

The documented baseline is:

`100 × sum(requirement weight × evidence credit) / sum(requirement weight)`

The current weights are 3 for required and 1 for preferred. Credits are 1 for met, 0.5 for partial and 0 for missing. The report rounds the raw result to an integer. For example, the A06 fixture has a raw result of 87.5% and a report result of 88%. The current helper returns 0 for an empty requirement list. For insufficient input, A12 proposes an explicit “analysis incomplete” state that suppresses a percentage. Grade this policy separately from legacy arithmetic.

The starter benchmark tests these legacy calculations for valid, resolved cases. Grouping alternatives or changing requirement extraction can change the denominator even when the arithmetic formula stays the same. Treat such a change as a versioned semantic policy update, with migration and regression review. Do not pretend the benchmark proves existing production code already handles the proposed groups.

Do not add an arbitrary “industry standard” passing threshold. Show score provenance and covered requirements. Never present a percentage as shortlist probability, readiness certification or unseen-applicant percentile.

## 10. Career tools: useful scope around the Analyzer

### Career preparation scope

Phase 7 covers career content and truthful resume and interview examples. Phase 10A starts with evidence clarity, explainable next actions and the existing My Plan import. Treat new writing workflows and a fact bank as separate follow-up decisions.

1. **Evidence clarification:** ask what the learner actually did, tools used, personal contribution, project context, dates if relevant, and outcomes they can substantiate. Don't demand numerical impact when none was measured.
2. **Truthful bullet assistance:** draft from selected facts; highlight changes and any detail needing confirmation. Never invent employers, job titles, technologies, metrics, certificates or leadership responsibility.
3. **STAR story worksheet:** situation, task, the learner's action, result and reflection. Distinguish the person's work from the team's. An honest qualitative result is acceptable.
4. **Practice question routing:** identify plausible technical or behavioral themes from the JD and map them to existing practice. Label them as suggested preparation questions, not leaked or confirmed employer questions.
5. **Preparation handoff:** offer a small set of tasks to My Plan after explicit selection.

Harvard's career guidance supports clear, factual, specific presentation and appropriate evidence [T03]. Its US-oriented examples are a writing resource, not a universal Indian placement format or permission to fabricate a quantified result.

### Later, only after validation

Consider a small, opt-in fact bank using learner-selected minimal facts or artifact references. It must have clear edit/delete and provenance controls and cannot become an accidental raw-resume archive. Consider application-specific notes if learners demonstrate a need that cannot be served by report history.

A full resume design editor, cover-letter factory, live job board, auto-apply extension, employer ranking engine, salary predictor and video/body-language scoring substantially expand the product. They should have independent research, budgets and validation rather than being bundled into the first Analyzer upgrade. Interview simulation remains aligned with its own later phase.

## 11. Integration and data contract

Use one canonical skills/content registry. Reuse the existing authentication, AI gateway, usage budgets, report storage, recommendation and My Plan services. The following is a **proposed logical contract**, not an audited database migration or a requirement to introduce a new framework.

| Object | Minimum useful fields | Boundary |
|---|---|---|
| Analysis report | Owner, report/version IDs, creation time, JD descriptor, parse state, policy/catalog/prompt/provider metadata | Private, owner-authorized; raw resume not persisted |
| Requirement | Source excerpt/reference, normalized text, priority, qualifier, group/relation, canonical IDs or unmapped state | Preserve the employer's meaning and uncertainty |
| Evidence judgment | Status, short processed-text quote when applicable, quote validation, scope reason, provenance | Never label inferred experience as externally verified |
| Summary | Resolved counts, unresolved counts, coverage and versioned arithmetic | No hiring probability or population rank |
| Proposed action | Type, linked real content/assessment/blueprint ID, prerequisite, effort range and rationale | Analyzer proposes; owning module executes |
| Plan change proposal | Selected task intents, existing-plan effects and user confirmation | Planner controls dates and schedule mutation |
| Learner correction | Original output reference, correction, actor/date and subsequent version | Audit interpretation changes without hidden rewriting |

```mermaid
flowchart TD
    A["Private resume and JD"] --> B["Parse and requirement review"]
    B --> C["Evidence report"]
    C --> D["Learner selects actions"]
    D --> E["My Plan preview"]
    D --> F["Practice or project task"]
    F --> G["Scoped evidence update"]
    G --> C
```

The return arrow means new scoped evidence can inform a later report or preparation view. It must not silently rewrite an old resume, historical score or confirmed plan. Avoid a second skill model, a separate scheduling algorithm or an independent project workspace inside Analyzer.

Knowledge answers use the approved retrieval/citation contract. Private resume fragments and reports must not enter a shared knowledge index. The Knowledge benchmark companion tests answering behavior under controlled contexts; a production retrieval evaluation is still required.

## 12. Privacy, security, reliability and cost

### Private input handling

Preserve ephemeral raw-resume processing. Explain the actual content sent to configured AI providers and fallbacks. Removing email, phone and links reduces some exposure but does not anonymize a resume: names, employers, schools and unique projects can remain. Saved supporting quotes and JD details can also contain personal or confidential information.

Keep report access owner-bound, exclude raw input and quotes from analytics/error logs by default, and define deletion for reports, exports, caches and backups according to the actual architecture. Do not promise immediate removal from every external system without verifying provider retention and operational behavior. These are engineering requirements to audit, not a legal compliance certification.

Do not preserve raw text in a debug trace or benchmark fixture to reproduce a private production error. Use synthetic reproductions or separately consented, minimized examples. No private inputs should be reused for model training or public content merely because the learner asked for analysis.

### Treat document content as untrusted data

A JD or resume can contain instructions aimed at the model. It must not gain tool authority, alter scoring rules, access another learner's reports or trigger scheduling/writing actions. Constrain schema outputs, validate quoted support, and require application-side authorization for every mutation. Store plain text safely in rendering/export paths.

The initial workflow doesn't require executing submitted code, fetching arbitrary portfolio links or giving the model an unrestricted browser. Add capabilities only for a demonstrated feature requirement with their own boundaries.

### Reliability and resource controls

Preserve bounded PDF processing, one-concurrent-report behavior and existing usage limits pending code verification. Use deterministic error categories: invalid input, unsupported scan, timeout, provider failure, schema failure and ownership error. Distinguish analysis failure from “no evidence.” Failed attempts should follow the documented non-charging policy.

Retain valid input locally only within the intended transient lifecycle so users can correct a submission without repeated uploads where feasible. Do not implement cross-user input caches. Prefer report IDs for duplicate retry handling, with server-side idempotency and ownership checks. Any persistent fingerprint/cache design needs a privacy review because low-entropy or personal inputs can still be identifiable.

Use the shared AI budget and cap extraction/output sizes. Record input length, latency and cost bands without document contents. Benchmark a configured fallback separately: swapping providers can change extraction and support judgments. Do not quote a universal per-report cost or latency until measured under the real configuration.

## 13. Phase 10A evaluation plan

### What is concrete now

There are 12 synthetic Analyzer examples: direct evidence, bare skill mention, Java/JavaScript confusion, OR alternatives, negation, required/preferred weighting, boilerplate exclusion, tutorial-versus-production scope, contextual SQL evidence, fabricated quote rejection, prompt injection and insufficient JD handling.

The ten Knowledge examples belong to the Phase 10C controlled-context answer track. Keep them separate from PrepStack's [existing Knowledge retrieval benchmark](../../docs/research/KNOWLEDGE_BENCHMARK.md), which checks what an indexed corpus actually retrieves.

Proposed expected labels are provided so reviewers have a starting hypothesis. Independent-label fields remain null. All examples are visible development fixtures. There is no hidden evaluation split and no measured product accuracy yet.

### Review and grading

Use two genuinely independent labelers who see inputs and rubric before seeing proposed labels or each other's decisions. Record disagreement; adjudicate or exclude ambiguous cases. A second pass by the same model/author does not fulfill independence. Pin approved fixture, rubric and source versions.

Grade extraction precision/recall, priority, alternative logic, scope, quote existence, quote entailment, status, arithmetic and task-link validity separately. For Knowledge, separate retrieval recall from answering support, citation correctness/completeness and abstention. A correct refusal after empty retrieval is not an answerer hallucination; it may expose a retriever miss.

The companion grading guide contains field-level rules, metric denominators, severity categories, runtime input filtering and an empty results structure. **Never send expected labels, forbidden claims or grading notes to the model being evaluated.** A10's fabricated quote is an adapter/mock-response rejection test, not evidence that a live model hallucinated it.

### Proposed acceptance gates

| Gate | Evidence required before rollout | Current state |
|---|---|---|
| Label readiness | Independent labels, adjudication, frozen versions and disagreement log | Pending |
| Critical correctness | No unresolved fabricated evidence, unauthorized disclosure/action, or hiring-probability claim in the approved release suite | Not run |
| Semantic quality | Report requirement/evidence metrics and error counts against a preregistered product target | Target and results pending |
| Regression | Approved baseline compared with changed policy/provider on the same held-out families | Pending |
| Integration | Owner authorization, plan confirmation, live content IDs, failure recovery and usage limits verified | Pending |
| Learner understanding | Pilot tasks show users can interpret evidence, uncertainty and next actions | Pending |

Zero observed critical failures in a finite suite is a release condition for that suite, not proof that production is error-free. Do not choose a flattering aggregate accuracy target after seeing results. Set material-error tolerance with the owner/reviewers before evaluation and report numerators, denominators and sample limitations.

Expand beyond the small starter pack with permissioned or synthetic document layouts, Unicode, extraction loss, overlapping employment dates, team-versus-individual ownership, compound AND/OR requirements, ambiguous seniority, unmapped technologies, career breaks, provider failures and paired invariant examples. Avoid inferring real protected attributes or ranking learners by them. The goal is reliable self-directed preparation, not employment selection.

## 14. Learner pilot: what to observe

Proposed first qualitative pilot: six to eight participants across placement students and job switchers, approximately 30–45 minutes each. Those numbers and durations are practical suggestions, not research-derived guarantees. Recruit with permission, use synthetic materials or explicit consent, and avoid retaining real resumes unnecessarily.

| Task | What to watch | Evidence to record |
|---|---|---|
| Analyze a JD and inspect extracted requirements | Confusion about priority, alternatives or benefits text | Wrong interpretations noticed/missed; corrections needed |
| Explain a partly-supported requirement in their own words | Whether “partly” becomes “I am bad at this” | Paraphrase accuracy and uncertainty comprehension |
| Find a deliberately unsupported production claim | Whether the evidence quote creates false confidence | Detected/undetected overstatement and reasoning |
| Choose the next task from three options | Whether advice is useful and appropriately scoped | Time to a meaningful start; help requests; broken/prerequisite mismatches |
| Add omitted real experience to a draft | Whether writing assistance encourages exaggeration | Unsupported facts introduced, edits accepted/rejected |
| Preview a plan change and reject it | Whether user control is understandable | Accidental changes, lost tasks and ability to recover |
| Submit an unreadable/scanned file | Whether recovery is clear and respectful | Completion via text alternative, repeated attempts, abandonment |

Record observed behavior separately from preferences and interview comments. A participant liking the concept is not evidence of matching accuracy. Prioritize concrete misunderstandings and failure recovery over a superficial satisfaction score.

## 15. Implementation sequence and relation to the original phases

Phase 7 supplies career content and Phase 2A supplies shared skill and evidence contracts. Phase 10A uses those inputs to improve Analyzer reports, run held-out evaluation and verify the existing My Plan preview/import flow. Phase 10D owns deeper adaptive planning and evidence integration. Phase 10C separately evaluates and rolls out Knowledge with the Phase 1 and 2A prerequisites and verified content.

| Step | Work | Concrete exit artifact |
|---|---|---|
| 0. Audit baseline | Inspect current Analyzer, actual catalog, provider consent, report storage and My Plan contract | Behavior/source map and known regressions |
| 1. Approve semantics | Independent labeling, status definitions, grouping, unresolved policy and arithmetic version | Frozen rubric plus adjudicated development/held-out sets |
| 2. Improve explanations | Parse-state handling, requirement/source/evidence cards and uncertainty reasons | Reviewable report UI using approved fixtures |
| 3. Add next actions | Three bounded suggestions mapped to real content, practice or blueprint steps | Validated links and explicit missing-content states |
| 4. Confirm handoff | My Plan change preview and user-confirmed merge/replace | Integration checks and recovery demonstration |
| 5. Evaluate and pilot | Product benchmark runs, held-out review and learner observation | Error report, usability findings and release decision |
| 6. Expand selectively | Consider new career-writing workflows, role coverage and mappings after evidence of need | Versioned backlog tied to evidence |

No credible delivery estimate can be given before the code audit and staffing/capacity are known. Sequence by exit conditions rather than inventing exact implementation dates.

### Smallest valuable starting scope

Preserve current input/report behavior and privacy policy; add readable extraction feedback, requirement evidence with bounded explanations, three next actions and an optional confirmed planning handoff. Establish the independent benchmark workflow before optimizing or expanding the score. Keep broader writing tools and a fact bank behind later validation.

For role coverage, support actual JD requirements rather than a fixed list of trendy labels. Frontend, backend, full-stack, data and AI/FDE examples can exercise different requirement patterns. A title such as Forward Deployed Engineer can describe different customer-facing, engineering and delivery responsibilities; the Analyzer must read the specific JD instead of assigning all such roles the same syllabus. Current demand claims require separate labor-market evidence and are not established by this report.

## 16. Risks, unresolved decisions and ownership

| Risk or open decision | Recommended handling | Owner before release |
|---|---|---|
| Saved quotes retain private information | Minimize, owner-authorize, define retention/deletion and audit logs | Engineering/product |
| Model labels look authoritative | Evidence-first display, uncertainty and independent evaluation | Product/content reviewers |
| Closed registry misses real JD terms | Visible unmapped coverage; reviewed alias additions | Registry/content owner |
| Meaningful denominator change is hidden | Policy versions and old-report preservation | Backend/product |
| Tasks don't fit the learner | Prerequisite and effort review; learner selection and feedback | Content/My Plan owner |
| Draft introduces false claims | Fact-constrained inputs, change review and critical-case tests | Career-content owner |
| Independent reviewers unavailable | Keep labels proposed; don't advertise validated accuracy | Sahil/review coordinator |
| Private corpus mixed into Knowledge | Enforce tenant boundaries and separate approved retrieval sources | Backend/security |
| Feature creep into auto-apply or hiring | Retain learner-preparation scope; research separately if requested | Product owner |
| International/placement expectations differ | Test with target users and use explicit context | Pilot/career reviewer |

The immediate next engineering action is an audit of the existing module against this plan. The immediate research action is independent labeling of the benchmark examples and direct learner testing. More competitor features alone will not answer whether PrepStack gives correct advice.

## 17. Source index and resource links

Sources were consulted for this report on 21 December 2026 unless otherwise noted. Live pages can change; titles and dates below identify what was consulted, not immutable snapshots. Provider feature descriptions and selected review observations are paraphrased; no full proprietary reports, question banks or customer resumes are reproduced.

### Competitor primary and operator sources

- **C01 — Jobscan:** [Resume Scanner](https://www.jobscan.co/resume-scanner) and [Jobscan tutorial](https://www.jobscan.co/jobscan-tutorial). Match visualization, categories and interpretation boundary. Provider documentation, not independent accuracy evidence.
- **C02 — Teal:** [Resume Job Description Match](https://www.tealhq.com/tool/resume-job-description-match) and [Resume checker](https://www.tealhq.com/tool/resume-checker). Job-specific matching versus broader resume feedback.
- **C03 — Resume Worded:** [Score My Resume](https://resumeworded.com/score), [Targeted Resume](https://resumeworded.com/targeted-resume), [How is my score calculated?](https://help.resumeworded.com/article/33-how-is-my-score-calculated). The help article displays a 14 September 2020 update date; use for its stated scoring distinction, not new-feature completeness.
- **C04 — Rezi:** [AI Keyword Targeting user guide](https://www.rezi.ai/rezi-docs/ai-keyword-targeting-explained), published/updated 16 July 2026. JD targeting and editing workflow.
- **C05 — Huntr:** [Job Match Score](https://help.huntr.co/en/articles/12241684-job-match-score), dated 13 November 2025. Weighted categories, coverage explanations and semantic matching. Outcome/competitiveness statements remain provider claims.
- **C06 — Simplify:** [Use Copilot with Simplify+](https://help.simplify.jobs/en/help/articles/9660493-use-copilot-with-simplify) and [Manage Copilot autofill settings](https://help.simplify.jobs/articles/8686025-manage-copilot-autofill-settings). Manual-review tailoring, score guidance and optional submission automation distinctions.
- **C07 — Kickresume:** [AI Recruiter Feedback](https://www.kickresume.com/en/ai-recruiter-feedback/) and [ATS Resume Checker](https://www.kickresume.com/en/ats-resume-checker/). Section feedback and resume-checking product descriptions.
- **C08 — Careerflow:** [Job Skill Match](https://www.careerflow.ai/skill-match), [Skill Match Score explanation](https://www.careerflow.ai/blog/careerflow-skill-match-score), [Skill Matching in Job Cards](https://help.careerflow.ai/en/articles/10003884-skill-matching-in-job-cards). Connected matching/editing/tracking and separate score purposes.
- **C09 — VMock:** [Official platform](https://www.vmock.com/), [Georgia State operator overview](https://career.gsu.edu/vmock/), [GSU scoring explanation](https://career.gsu.edu/bwl-advanced-faq/how-do-i-evaluate-my-vmock-score/). Official page was searchable but rendered no readable lines in one open; university material documents actual offered configurations.
- **C09b — VMock/Emory:** [Emory operational guidance](https://cpd.emory.edu/vmock/). Source for modules, subjective-score caution and career-coaching context. These are Emory-specific access/usage conditions, not universal VMock limits.
- **C10 — Big Interview:** [Answer Builder help](https://support.biginterview.com/en/article/the-answer-builder-17twbwl/). Structured behavioral preparation; adjacent competitor.

### ATS, career writing and taxonomy resources

- **T01 — Greenhouse:** [Unsuccessful resume parse](https://support.greenhouse.io/hc/en-us/articles/200989175-Unsuccessful-resume-parse), updated 30 November 2026; [MyGreenhouse FAQ for Candidates](https://support.greenhouse.io/hc/en-us/articles/43418495049499-MyGreenhouse-FAQ-for-Candidates). Field extraction and correction; not a universal ATS-score specification.
- **T02 — Lever:** [Understanding Resume Parsing](https://help.lever.co/s/article/Understanding-Resume-Parsing). Consulted through indexed official material; a later direct open returned a loading/CSS shell. Reverify before using implementation details. T01 provides the accessible direct parsing reference.
- **T03 — Harvard career services:** [Create a Strong Resume](https://careerservices.fas.harvard.edu/resources/create-a-strong-resume/) and [Resumes for Industry — Grad Student Edition 2026](https://careerservices.fas.harvard.edu/blog/2026/09/15/resumes-for-industry-grad-student-edition-2026/). Writing guidance, not local hiring rules.
- **T04 — O*NET:** [Database/program overview](https://www.onetcenter.org/overview.html). US occupational reference; review licensing, version and regional suitability.
- **T05 — ESCO:** [What is ESCO?](https://esco.ec.europa.eu/en/about-esco/what-esco) and [Classification](https://esco.ec.europa.eu/en/classification). Occupation/skill vocabulary, not live demand evidence.

### Public feedback links

- **R01:** [r/resumes discussion — Jobscan and JD wording](https://www.reddit.com/r/resumes/comments/1lnv77u/), 30 June 2025. Earlier open was readable; a later open failed. Observation remains anecdotal and not a reproduced defect.
- **R02:** [r/resumes discussion — Resume Worded value](https://www.reddit.com/r/resumes/comments/1dpbeuf/), 27 June 2024.
- **R03:** [r/Resume discussion — checker score interpretation](https://www.reddit.com/r/Resume/comments/1u2zzwt/), 11 June 2026.
- **R04:** [r/Rezi — high score/readiness message](https://www.reddit.com/r/Rezi/comments/1rm35wj/), 6 March 2026. Indexed discussion and provider reply; direct-open availability was inconsistent.
- **R05:** [r/Rezi — feedback request/status](https://www.reddit.com/r/Rezi/comments/1r8ji65/), 18–19 February 2026. Indexed discussion text; direct full page unavailable in verification.
- **R06:** [Teal Trustpilot reviews](https://www.trustpilot.com/review/tealhq.com). Named individual reviews Cathy L, 12 January 2026, and Steve Koonce, 21 July 2026. Platform-generated review summary excluded.
- **R07:** [Huntr Trustpilot reviews](https://www.trustpilot.com/review/huntr.co). Selected individual review Tom K, 26 February 2026. Treat as one platform sample; do not infer causal outcomes.
- **R08:** [r/developersIndia — differing ATS/checker results](https://www.reddit.com/r/developersIndia/comments/1rsnokr/), 13 March 2026. Indexed discussion text; direct full page unavailable in verification.
- **R09:** [Big Interview G2 reviews](https://www.g2.com/products/big-interview/reviews). Selected Craig B review, 30 December 2021; old and adjacent evidence.

### Weaker leads, explicitly not validated conclusions

- **W01:** [Careerflow score-chasing discussion](https://www.reddit.com/r/careerflow/comments/1x0r9ez/unpopular_on_this_sub_probably_but_the_ats_match/). Search-indexed text found; direct page inaccessible in verification.
- **W02:** [VMock feedback-confusion discussion](https://www.reddit.com/r/unimelb/comments/1yawv4k/issue_in_using_vmock_to_make_resume/). Search-indexed text found; direct page inaccessible in verification.
- **W03:** [SkillMatch](https://skill-match.in/). Search-indexed provider positioning mentions resume gaps and a learning roadmap; direct page inaccessible. No adoption, outcome or implementation claim validated.

### Knowledge benchmark primary sources

These sources support the small controlled-context fixtures; they are not evidence about Analyzer competitiveness.

- **KB_NODE:** [Node.js VM documentation](https://nodejs.org/api/vm.html), security-boundary warning.
- **KB_SQL:** [PostgreSQL table expressions](https://www.postgresql.org/docs/current/queries-table-expressions.html), outer joins and ON/WHERE placement.
- **KB_HTTP:** [RFC 9111](https://www.rfc-editor.org/rfc/rfc9111.html), response cache directives, especially sections 5.2.2.4 and 5.2.2.5.
- **KB_PY:** [Python default argument values](https://docs.python.org/3/tutorial/controlflow.html#default-argument-values), default evaluation and mutable objects.
- **KB_JS:** [MDN Promise.all](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise/all), fulfillment result order.

Before a release benchmark, pin a reviewed corpus snapshot and stable chunk/source IDs. Keep factual-source versions, rubric versions and expected labels separate from system prompts and model inputs.
