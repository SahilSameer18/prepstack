# My Plan learner pilot

**Status:** Researched protocol. No participants recruited or observed.

**Decision:** Determine whether learners need clearer existing controls, a way to change what the plan covers, or both.

**When:** Run on the current product after the [Phase 0 live release check](../../BUILD_CHECKLIST.md#current-execution). Repeat the same core tasks in Phase 10D after making changes. [Master roadmap](../../direction/whole/PREPSTACK_MASTER_ROADMAP.md)

## 1. Research basis

- Moderated testing reveals where people get stuck by watching them attempt realistic tasks. Describe their goal without naming the controls. Ask them to think aloud, observe first, and log any help you give. [GOV.UK moderated usability testing](https://www.gov.uk/service-manual/user-research/using-moderated-usability-testing)
- A small round is suitable for finding problems and revising the product. GOV.UK suggests 4–8 participants for a typical qualitative round. Use observed counts and examples to guide decisions. [GOV.UK research planning](https://www.gov.uk/service-manual/user-research/plan-user-research-for-your-service)
- Include people who rely on accessibility features and let them use their usual devices and tools. Report which devices and assistive technologies were covered, and continue separate accessibility checks. [W3C accessibility evaluation with users](https://www.w3.org/WAI/test-evaluate/involving-users/)
- Obtain consent for the session, notes and any optional follow-up or recording. Tell participants what you will keep, why, who can see it, when it will be deleted and how to withdraw. [GOV.UK informed consent guidance](https://www.gov.uk/service-manual/user-research/getting-users-consent-for-research)

## 2. Set up the baseline

- Recruit **six people** for the first round, three campus placement students and three working job switchers, with comparable attention given to both groups. Prefer people preparing for a real software role in the next few months. Include phone and laptop users and, where possible, someone who regularly uses keyboard navigation, zoom or a screen reader. Record gaps in coverage.
- Record the deployed client and server revisions and check live sign-in, preview, save and Today using an authorized test account. Confirm that a restricted-time preview exposes a coverage trade-off and that the account can open the recovery flow. If a core flow fails, record the release blocker before beginning the live pilot.
- Prepare disposable plans for the edit and recovery scenarios so participants can try changes without touching their real preparation. Keep completed work visible in both. The recovery fixture should have a missed week, outstanding reviews and limited time today. Record the dates, timezone, expected first action and starting state. Reset equivalent fixtures between sessions.
- For the edit fixture, select an existing DSA task and a relevant topic the preview left out. In the timing case, ask the learner to move the existing task to a day they have room. In the scope case, ask them to include the omitted topic while keeping their deadline and available time. Choose a fixture where the scope trade-off is visible and record whether the current controls can express it.
- The local product has plan previews, change and recovery previews, per-task skips and DSA substitutes. Use the current live build to check which controls solve each test scenario. Keep that map for the moderator. [Planner routes](../../server/src/modules/plan/plan.routes.js) · [Schedule controls](../../client/src/components/plan/StudySchedule.jsx) · [Recovery controls](../../client/src/components/plan/StudyRecovery.jsx)
- Run one dry session with a disposable account to check setup and wording. Keep its notes separate from participant results.

## 3. Run the session

Allow about 40 minutes including introduction and debrief. Use the same task order and starting conditions across participants while allowing their own realistic role and availability for the first task.

> We’re checking how My Plan works for your preparation. Please say what you expect to happen as you go. You can stop or skip a task at any time. I’ll let you try each task before I step in.

| Task | Read to the participant | What to observe |
| --- | --- | --- |
| 1. Preview and save | “Set up preparation for your next role using the time you realistically have. Show me what you would take on and what you would leave out. Save the plan if it fits.” | Can they find the preview, explain what fits and what is omitted, and save? If their real plan has no omissions, use the same constrained preview for everyone after this task. Record a deliberate choice to decline separately from failure to save. |
| 2. Start | “You have a study session now. Get to the first thing you would actually work on.” | Can they find Today, explain the next task and open its real starting point? Record starting separately from completing. |
| 3. Change the study plan | “Look at the next week. Pick something you would genuinely change and show me what you would do.” | Ask what they want to change before discussing controls. Then give each participant the same two short cases in alternating order, moving an existing task and adding or replacing a topic while keeping the same study time. On the disposable plan, have them predict what changes and what stays before confirming. |
| 4. Return after missed days | “You missed a week and have 30 minutes today. Show me how you would get going again. Before applying a change, tell me what would happen to unfinished work and work you already completed.” | Can they find a manageable next task or a recovery option? Can they explain the effect on overdue work, reviews, coverage and completed progress with the preview in front of them? |

Start with neutral prompts such as “What are you looking for?” and “What do you think will happen?” Set a consistent limit of about seven minutes per core task, adjusting for declared access needs and documenting the change. When somebody is blocked, record the unassisted outcome, then give one neutral prompt. Show an existing control only after logging that attempt and record whether it actually solves the stated goal. An access or environment problem that prevents testing is a separate outcome. After any destructive-looking decision, ask for the participant’s expectation before they act on the disposable plan.

## 4. Decide what the evidence supports

Classify the **learner’s intent** separately from the **reason for failure**.

| Observed intent or failure | Decision if repeated |
| --- | --- |
| Change when or how much to study. A current control works after it is found. | Improve its label, location or explanation. Retest the task without guidance. |
| Change which topic, depth or resource is covered. An existing skip, substitution or learning choice achieves the desired result. | Improve discoverability or explain the existing choice and its limits. |
| Change which topic, depth or resource is covered. Even after finding the available controls, the learner cannot achieve the goal without an unacceptable workaround. | Prototype the smallest supported scope edit. Show its impact on prerequisites, daily time, coverage, reviews and saved progress before confirmation. |
| Learner finds the feature and mispredicts the outcome, or the actual result contradicts the preview. | Clarify the preview or fix the behavior. Record which outcome differed. |
| Some cases need clearer actions and others need new scope choices. | Test the clearer controls first for the cases they cover. Prototype a bounded edit for the remaining concrete cases. |

Flag serious data, access or protected-progress failures when one reproducible case is enough. For ordinary wording or scope changes, use two independent observations as an initial triage rule. If only one person asks for a particular edit, capture the exact example and retest it before increasing scope. This is a product decision rule for this pilot. Keep Today limited to the next work and one Start action, and use Plan for scope and recovery. [Module specification](../../direction/module/MY_PLAN_MODULE.md)

## 5. Follow up for two weeks

- **Day 1 or 2:** Ask what they started and what stopped them. Record their answer before giving support.
- **Day 7:** Ask them to show one actual study session, a change they made and any work they put off. Record actual use separately from moderated tasks.
- **Day 14:** Ask what brought them back, whether they still needed a spreadsheet or another tool, and what happened after real missed days if they had any. Ask for one concrete example of a study change they tried and what they expected.
- Log withdrawals, unreachable participants and people who never encountered a particular situation separately. Report natural recovery only among participants who actually missed days and have a recorded outcome. Keep the synthetic missed-week results separate.

Use participant reports and observed sessions first. The optional [read-only report script](../../server/scripts/student-check-report.js) prints usernames, session dates and aggregate counts across saved plans. If the owner is authorized to use it and participants have consented, keep raw output private and transfer only the minimum counts with participant codes. The script's lifetime study-day count cannot show study days in week two, and the aggregate planned/done counts cannot grade one week's completion. Use dated observations or session diaries for those questions. Keep raw notes, identities, credentials and recordings out of the repository. Put only de-identified findings and decisions in the project research record.

## 6. Record findings and repeat in Phase 10D

Use one row per participant and task. Keep observations separate from interpretation and proposed fixes. [GOV.UK research analysis](https://www.gov.uk/service-manual/user-research/analyse-a-research-session)

| Participant code / group / device | Task and fixture | Result | First wrong turn or quote | Expected vs actual | Help given | Intent and likely cause |
| --- | --- | --- | --- | --- | --- | --- |
| | | Unassisted / assisted / blocked / declined / not tested | | | | |

Report each task as a count with a denominator, including how many needed help and how many could not be tested. For scope requests, record the exact desired change, the existing controls tried, the outcome after assistance and any workaround. Summarize placements and switchers with their counts and examples. A small pilot can identify concrete problems to fix and retest. Broader adoption, learning outcomes and group differences require additional evidence.

For each proposed fix, keep the observed evidence, priority, decision and a repeatable check. In Phase 10D, use equivalent fixtures, neutral wording and the same result categories. Record the new build, who is returning and who is new, and any setup differences. Look for learners achieving the same goals with less help and accurately explaining what the plan will change.
