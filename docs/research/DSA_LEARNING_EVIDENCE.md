# DSA learning: primary evidence and learner traps

Research-only input to Phase 4 planning. No curriculum, feature or success claim is approved by this record. Ten primary empirical papers were inspected through their papers or publisher records; access limits are stated below. A paper hosted on another site remains an original paper, not evidence from that site's commentary. This is a focused evidence map, not a systematic review or an exhaustive bibliography.

**Main finding:** pattern lessons are a plausible starting scaffold. The evidence does not establish that learning named patterns produces independent DSA problem solving or interview success. The important product questions are whether learners can explain a choice, recognize when it fails, and solve a delayed, unfamiliar, unlabeled problem. These are proposed evaluation targets, not established product effects.

## Evidence register

### E1 — Worked examples, fading and principle prompts: probability

[Atkinson, Renkl & Merrill (2003), *Transitioning From Studying Examples to Solving Problems*](https://mrbartonmaths.com/resourcesnew/8.%20Research/Making%20the%20most%20of%20examples/Fading%20out%20and%20Prompts.pdf), *Journal of Educational Psychology*, 95, 774–783; DOI 10.1037/0022-0663.95.4.774. Read original paper, especially methods/results of both experiments.

Two randomized experiments used probability tasks: 78 university students, then 40 high-school algebra students. Fading progressively removed solution steps; prompts asked learners to identify the principle behind shown steps. The combined approach supported near and far transfer within these tasks. The paper explicitly notes that fading alone had not reliably supported far transfer in earlier work. Its transfer labels concern bounded probability problems, not unseen coding interviews. Prompts included selecting a rule, not unrestricted explanation essays. **Design hypothesis:** move from explanation to partial completion to independent work; test applicability separately.

### E2 — Self-explanation: mechanics, observational evidence

[Chi et al. (1989), *Self-explanations: How students study and use examples in learning to solve problems*](https://www.sciencedirect.com/science/article/pii/0364021389900025), *Cognitive Science*, 13, 145–182. Read publisher abstract and the [authors' earlier technical report](https://files.eric.ed.gov/fulltext/ED296291.pdf), particularly method and protocol analysis; the report is an earlier version, not a second independent study.

Eight learners studied mechanics examples while talking aloud. Researchers grouped learners by later problem-solving performance. Better performers connected steps to principles and conditions; weaker performers relied more heavily on example details. This small, post-hoc comparison cannot show that adding a generic “explain” box causes improvement. **Design hypothesis:** elicit why a step is valid and what assumption it needs; assess explanation correctness, not word count.

### E3 — Retrieval versus rereading: prose memory

[Roediger & Karpicke (2006), *Test-Enhanced Learning*](https://journals.sagepub.com/doi/abs/10.1111/j.1467-9280.2006.01693.x), *Psychological Science*, 17, 249–255; DOI 10.1111/j.1467-9280.2006.01693.x. Publisher abstract read; full experimental paper was not available through that publisher view.

In two experiments, students read prose and either restudied or took free-recall tests without feedback. Restudy performed better after five minutes; retrieval performed better after two days or a week. Repeated study also raised confidence. This supports distinguishing immediate fluency from delayed retention, within prose learning. It does not establish a DSA review interval or show that recalling code yields novel solutions. **Design hypothesis:** add delayed closed-resource checks, and compare confidence with observed performance.

### E4 — Retrieval and transfer: explicitly cued prose inference

[Butler (2010), *Repeated Testing Produces Superior Transfer of Learning Relative to Repeated Studying*](https://andymatuschak.org/files/papers/Butler%20-%202010%20-%20Repeated%20Testing%20Produces%20Superior%20Transfer%20of%20Learning%20Relative%20to%20Repeated.pdf), *JEP: Learning, Memory, and Cognition*, 36, 1118–1133; DOI 10.1037/a0019902. Read methods and general discussion, especially the recognition/recall/execution distinction.

Four university experiments compared repeated testing with restudy of prose, followed by delayed inference questions. Testing improved measured transfer. Crucially, participants were told the final questions related to prior learning, and cross-domain questions mentioned relevant concepts. Spontaneously recognizing relevance was therefore not tested. **Design hypothesis:** measure recall separately from selecting a useful approach without a topic label; do not treat this paper as proof that flashcards teach pattern recognition.

### E5 — Mixed practice: mathematics

[Rohrer & Taylor (2007), *The shuffling of mathematics problems improves learning*](https://scispace.com/pdf/the-shuffling-of-mathematics-problems-improves-learning-25hfx6b6ra.pdf), *Instructional Science*, 35, 481–498; DOI 10.1007/s11251-007-9015-8. Read both experimental methods and results.

Experiment 1 varied spacing of one procedure; Experiment 2 mixed versus blocked practice on four solid-volume procedures. Delayed tests favored spacing and mixing respectively. The mixed-practice experiment had only 18 completers, with substantial attrition. Its problems required choosing the appropriate procedure, which blocked practice can bypass. This is mathematics evidence, not a direct trial of DSA pattern sheets; mixing also changes temporal spacing between repetitions. **Design hypothesis:** after supported introduction, mix confusable problem types and ask for selection reasons. Do not assume maximum randomness is best for complete beginners.

### E6 — Subgoal labels across a Java introductory course

[Margulieux, Morrison & Decker (2020), *Reducing withdrawal and failure rates in introductory programming with subgoal labeled worked examples*](https://link.springer.com/article/10.1186/s40594-020-00222-7), *International Journal of STEM Education*, 7, 19. Read methods, outcomes and limitations.

A semester-long quasi-experiment compared 265 students in course sections using labeled versus conventional examples. Labels named the purpose of groups of steps. Quiz performance shortly after new procedures improved; average exam performance was not statistically higher. Students selected sections, weakening causal inference. Despite its title, withdrawal/failure conclusions relied on missing exams and exam-score thresholds; do not report these as verified registrar withdrawal or final-course failure effects. This concerns basic Java procedures, not advanced DSA transfer. **Design hypothesis:** expose reusable subgoals, then check whether learners can work without labels.

### E7 — Novice programming process and knowledge prerequisites

[Loksa & Ko (2016), *The Role of Self-Regulation in Programming Problem Solving Process and Success*](https://faculty.washington.edu/ajko/papers/Loksa2016SelfRegulation.pdf), ICER, 83–91; DOI 10.1145/2960310.2960334. Read framework, think-aloud method and limitations.

Researchers observed 37 CS1/CS2 learners solving programming problems, including context-shifted tasks. Their framework separates understanding a prompt, analogy/solution search, evaluating an idea, implementation and evaluation of code. Self-regulation was useful only alongside sufficient programming knowledge; more reflection cannot simply replace missing knowledge. Small-sample correlations and think-aloud observations do not demonstrate a causal intervention or an obligatory linear workflow. **Design hypothesis:** locate the specific obstacle before prescribing more problems or more reflection.

### E8 — Teaching help-seeking: important null result

[Roll et al. (2007), *Can Help Seeking Be Tutored? Searching for the Secret Sauce of Metacognitive Tutoring*](https://pact.cs.cmu.edu/pubs/Roll%2C%20Aleven%2C%20McLaren%20%26%20Koedinger%202007.pdf), AIED. Read intervention, classroom assignment and results.

A geometry-tutor study included 67 students across four classes. Classroom instruction, self-assessment and tutor feedback improved knowledge about help-seeking, but did not improve domain learning or paper-test help behavior. Classes were assigned with teachers rather than individually randomized; absences reduced assessment samples. It therefore cautions against equating knowledge of good study behavior with learning gains. **Design hypothesis:** offer graduated help and ask learners to use it in a next step; evaluate later independent performance. This paper establishes neither a universal hint delay nor that fewer hints mean better learning.

### E9 — Productive failure has conditions: physics

[Kapur (2008), *Productive Failure*](https://arch.kuleuven.be/studeren/tall/artikels/productive-failure-kapur.pdf/%40%40download/file/Productive%20Failure%20Kapur.pdf), *Cognition and Instruction*, 26, 379–424; DOI 10.1080/07370000802212669. Read intervention sequence and limitations.

Eleventh-grade science students worked in computer-supported groups on Newtonian kinematics. Ill-structured group problems followed by well-structured individual problems produced better subsequent transfer than the well-structured comparison sequence, despite poorer initial group solutions. The study is an existence proof in a specific instructional sequence, not support for indefinite solitary struggle. Age, domain, collaboration and chat medium limit generalization. **Design hypothesis:** if exploratory attempts are used, connect them to structured comparison and explanation afterward; measure learning after that sequence rather than celebrating failure itself.

### E10 — Interview observation changes measured performance

[Behroozi et al. (2020), *Does Stress Impact Technical Interview Performance?*](https://static.barik.net/barik/publications/fse2020/behroozi_fse2020.pdf), ESEC/FSE. Read participant/condition design and limitations.

A randomized study of 48 CS students compared private whiteboard solving with observed think-aloud solving. The observed condition had lower correctness and higher stress/cognitive-load measures. This is directly relevant to interview-like assessment, but involved one task and one university; observers did not help with the solution. Privacy, observation and concurrent verbalization changed together, so the result does not isolate stress as the only mechanism. It does not test whether mock-interview training improves hiring outcomes. **Design hypothesis:** keep private learning and observed rehearsal results distinct, and let learners report pressure-related difficulty.

## Learner traps to validate with actual users

These are interview/prototype hypotheses inferred from the evidence above, not measured prevalence claims about PrepStack learners. Start with the owner's stated pain and learners' own recent examples; use the literature to ask better questions rather than override their account.

| Candidate trap | Observable sign to investigate | Useful diagnostic prompt | Evidence basis |
| --- | --- | --- | --- |
| Familiarity mistaken for capability | Recognizes an editorial but cannot reconstruct the reason later | “Close the explanation. What can you now explain or do?” | E2–E4 |
| A heading supplies the decision | Solves inside a named topic but stalls in an unlabeled mix | “What made this approach fit before you saw its name?” | E4–E5 |
| Memorizes surface details | Handles the original story but fails a changed setting | “Which parts matter to the method, and which can change?” | E2, E6–E7 |
| Repeats a name without conditions | Names an approach but cannot explain when it is invalid | “What changed input or condition would break your idea?” | E1–E2; proposed DSA diagnostic |
| Starts implementation before understanding | Writes plausible code for a different interpretation | “Restate the input, required output and one uncertain assumption.” | E7 |
| A knowledge gap is called a thinking gap | Can describe a plan but cannot trace the needed language behavior | “Where does your prediction first differ from execution?” | E6–E7 |
| Removes support too quickly | Complete examples feel clear; blank-page attempts collapse | “Which missing step is the first one you cannot supply?” | E1, E6 |
| Uses hints without processing them, or avoids needed help | Repeated reveal clicks or repeated attempts with no revised reason | “What did the hint change about your next step?” | E8; behavior requires user validation |
| Treats time spent stuck as progress | No new representation, test or explanation emerges | “What have you learned since your previous attempt?” | E7, E9; no universal time cutoff established |
| Treats pressured failure as total inability | Private performance differs sharply from observed explanation | “Could you solve or explain this privately afterward?” | E10; individual causes remain open |

## Implications to test, not promises to ship

Test a small learning sequence: a plain-language problem interpretation; a worked example with reasons; selective missing steps; an independent attempt; feedback; a delayed attempt on an unfamiliar unlabeled problem. Record assistance and prior exposure so “solved” has an interpretable meaning. Compare this proposal with the learners' current method before expanding it.

Ask learners to bring a recent problem where they knew the topic but could not proceed. Capture the first obstacle in their own words, what they tried, the exact help that changed their understanding, and whether they later solved a different problem alone. Include learners with different Java foundations and practice histories. Treat frustration, repeated reveals and abandonment as signals to discuss, not automatic proof of laziness or misunderstanding.

Proposed outcomes should distinguish understanding the prompt, selecting and justifying an approach, explaining its limits, implementing, checking correctness, delayed retention and unprompted transfer. Self-reported clarity and completion counts can supplement those outcomes; they cannot substitute for them. No source here establishes an ideal pattern taxonomy, problem quota, fixed struggle duration, review schedule, adaptive policy, or improved offer rate.

Verification: source methods/results/limitations inspected as described; Markdown reviewed for claim scope and links. No code changed. Application tests, build and lint were not run for this research-only record.
