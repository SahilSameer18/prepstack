// Original teaching material. Source scopes and fictional-example checks live in
// docs/refinement-plans/RESUME_GUIDE_V2_FIX_PLAN.md and docs/content/SOURCES.md.
export const destinations = [
  ['basics', 'Fundamentals'], ['sections', 'Resume sections'], ['bullets', 'Write better bullets'],
  ['engineering', 'Show engineering work'], ['roles', 'Role guides'], ['examples', 'Examples'],
  ['templates', 'Templates'], ['checklist', 'Final checklist'],
].map(([id, label]) => ({ id, label }));

export const stages = [
  { value: 'all', label: 'All experience levels' }, { value: 'student', label: 'Student / no experience' },
  { value: '0-1', label: '0–1 YOE' }, { value: '1-3', label: '1–3 YOE' },
  { value: '3-4', label: '3–4 YOE guidance' },
];
export const roleOptions = [
  { value: 'all', label: 'All software roles' }, { value: 'intern', label: 'SDE intern' },
  { value: 'backend', label: 'Backend' }, { value: 'frontend', label: 'Frontend' },
  { value: 'full-stack', label: 'Full-stack' },
];
export const stageGuidance = {
  all: 'Start with the work you have. Coursework, personal projects and paid work can all show relevant skills.',
  student: 'No internship? Lead with your education and projects. Explain what you built yourself and how you checked it.',
  '0-1': 'Use relevant internships and projects. Name your own contribution and the tools you can explain.',
  '1-3': 'Lead with relevant work. Show delivered changes, testing and collaboration without claiming the whole team’s results.',
  '3-4': 'Focus on actual ownership, decisions, reliability and trade-offs. Adapt a nearby example; do not copy its dates or assume you need management experience.',
};
export const templates = [
  { id: 'classic', name: 'Classic', audience: 'Students and freshers', example: 'aarav-student', stages: ['student', '0-1'], roles: ['intern', 'frontend', 'backend', 'full-stack'], description: 'Education and projects first. Remove sections you do not need.' },
  { id: 'engineering', name: 'Engineering', audience: 'Technical experience', example: 'meera-backend', stages: ['1-3', '3-4'], roles: ['backend', 'full-stack'], description: 'Experience first, with room for methods, testing and technical decisions.' },
  { id: 'professional', name: 'Professional', audience: 'Ownership and delivery, up to 4 YOE', example: 'riya-frontend', stages: ['1-3', '3-4'], roles: ['frontend', 'backend', 'full-stack'], description: 'A compact experience-led layout. Add a summary only when it says something useful.' },
];

export const engineeringAreas = [
  { id: 'performance', title: 'Performance', meaning: 'Make a specific operation faster. Explain the starting point and the test conditions.', collect: 'Before/after timings, the same data and request mix, sample count and cache state. Report percentiles if you measured them.', weak: 'Improved performance by a lot.', strong: 'Added an index to the order-list query and compared query plans on the same local fixture.', alternative: 'Replaced repeated database calls with a batch query; documented how the query count changes.', question: 'What happens with a cold cache or a larger dataset?', mistake: 'Do not label one local timing as production impact.' },
  { id: 'reliability', title: 'Reliability and recovery', meaning: 'Keep work correct when a request fails or gets retried.', collect: 'Failure tests, retry limits, recovery steps and incident notes you are allowed to share.', weak: 'Made the service reliable.', strong: 'Added a duplicate-request check so retrying an order does not create another order.', alternative: 'Documented how to retry failed updates safely.', question: 'What if the first request succeeded but its response was lost?', mistake: 'Retrying forever can make a failure worse.' },
  { id: 'testing', title: 'Testing', meaning: 'Show which behavior your tests check, not just a coverage number.', collect: 'Tests for normal input, invalid input, permission failures and a reproduced bug.', weak: 'Wrote many tests.', strong: 'Added API tests that reject missing login, the wrong role and invalid order data.', alternative: 'Turned a reported bug into a repeatable regression test.', question: 'Which important behavior is still untested?', mistake: 'A passing test suite does not prove there are no bugs.' },
  { id: 'scale', title: 'Scalability', meaning: 'Explain how work changes as data or traffic grows.', collect: 'Workload, concurrency, machine limits, dataset size and resource use. Use only measurements you ran.', weak: 'Built a highly scalable app.', strong: 'Added cursor pagination to avoid returning the whole task history in one response.', alternative: 'Documented the result-size limit and a way to request the next page.', question: 'What happens when new records arrive between pages?', mistake: 'Do not claim millions of users from a small local test.' },
  { id: 'security', title: 'Security', meaning: 'Name the access rule or input boundary you protected.', collect: 'Access checks and tests for a different user, expired login and invalid input. Never include secrets.', weak: 'Added secure authentication.', strong: 'Checked record ownership on the server before allowing a task update.', alternative: 'Added tests that reject a logged-in user changing another user’s record.', question: 'Why is hiding the edit button not enough?', mistake: 'Do not describe a feature as unhackable or expose private data.' },
  { id: 'architecture', title: 'Design decisions', meaning: 'Explain a choice and the cost you accepted.', collect: 'Alternatives, constraints and a short decision note.', weak: 'Used microservices architecture.', strong: 'Kept order creation in one service so the database transaction has a clear boundary.', alternative: 'Documented why a modular monolith met the current team and traffic needs.', question: 'What change would make you reconsider that choice?', mistake: 'A fashionable tool is not an explanation.' },
  { id: 'databases', title: 'Databases', meaning: 'Explain how data stays valid and how the query is served.', collect: 'Schema, constraints, transaction boundaries and query plans on safe sample data.', weak: 'Worked with SQL.', strong: 'Added a unique reservation constraint and handled its conflict response in the booking API.', alternative: 'Documented the difference between an empty result and a failed query.', question: 'Can two requests pass an application-only availability check?', mistake: 'Do not claim a transaction solves every concurrency issue.' },
  { id: 'concurrency', title: 'Concurrent work', meaning: 'Two operations can overlap. Show the wrong result you prevented.', collect: 'A repeatable test that controls request order or runs conflicting operations together.', weak: 'Fixed race conditions.', strong: 'Ignored stale search responses so an older request cannot replace the latest results.', alternative: 'Added a test where requests finish in the opposite order.', question: 'How does the code decide which response is current?', mistake: 'A delay in a test alone may not reproduce the race reliably.' },
  { id: 'devops', title: 'Delivery and monitoring', meaning: 'Explain how a change is checked, released or investigated.', collect: 'Build workflow, deployment checks, safe logs and recovery notes.', weak: 'Did DevOps.', strong: 'Ran API tests in CI and blocked the merge when the checks failed.', alternative: 'Added a release checklist and a rollback procedure for the team.', question: 'Which failure would make you stop a release?', mistake: 'A green build is not proof of production health.' },
  { id: 'maintainability', title: 'Maintainability', meaning: 'Make a change easier to understand or safely extend.', collect: 'A concrete duplication or coupling problem, the change and preserved behavior checks.', weak: 'Cleaned the code.', strong: 'Moved duplicated validation into one boundary helper and retained the existing API error shapes.', alternative: 'Added setup instructions after reproducing a new teammate’s environment issue.', question: 'What stayed the same after the refactor?', mistake: 'Fewer lines alone do not prove better code.' },
  { id: 'business', title: 'Business rules', meaning: 'Show the real rule the code enforces, including edge cases.', collect: 'Agreed rule, boundary cases and tests using fictional records.', weak: 'Implemented business logic.', strong: 'Rejected cancellations after dispatch and returned an explanation the UI can show.', alternative: 'Added tests for cancellation before, during and after dispatch.', question: 'What if cancellation and dispatch happen together?', mistake: 'Do not invent revenue or savings to make the rule sound valuable.' },
  { id: 'ownership', title: 'Ownership and teamwork', meaning: 'Say which decisions and delivery work were yours.', collect: 'Your scope, collaborators, review notes and what you handed over.', weak: 'Owned the entire platform.', strong: 'Delivered the settings flow with backend and QA colleagues; agreed error formats and wrote the release checklist.', alternative: 'Investigated a bug, proposed a fix and followed it through review and release.', question: 'Which decision was yours and which belonged to someone else?', mistake: 'Do not turn team ownership into personal ownership.' },
];

export const bulletExercises = [
  { title: 'Personal project', weak: 'Made a secure task app.', facts: 'You added a server-side ownership check and a test for another user’s task. No security audit was run.', rewrite: 'Added server-side ownership checks and API tests that reject another user changing a task.', why: 'Names the rule and test without claiming the whole app is secure.' },
  { title: 'Internship', weak: 'Helped on backend.', facts: 'You added request validation to an existing endpoint. The team shipped the endpoint.', rewrite: 'Added request validation to an existing order endpoint and tested missing and invalid fields before the team’s release.', why: 'Separates your contribution from the team’s work.' },
  { title: 'Professional work', weak: 'Improved query speed by 90%.', facts: 'You inspected a query plan and added an index. No repeatable benchmark was recorded.', rewrite: 'Investigated the order-list query with a query plan and added a matching index.', why: 'Removes an unsupported percentage while keeping the real technical work.' },
  { title: 'Team contribution', weak: 'Built the whole checkout.', facts: 'You built the confirmation screen and agreed its failure responses with a backend colleague.', rewrite: 'Built the checkout confirmation screen and agreed error responses with a backend colleague so failed payments show a clear next step.', why: 'Explains the part you owned and its purpose.' },
];

export const externalResources = [
  { name: "Jake’s Resume", audience: 'Suggested for 0–2 YOE; LaTeX template', url: 'https://www.overleaf.com/latex/templates/jakes-resume/syzfjbzwjncs' },
  { name: 'Pragmatic Engineer template', audience: 'Suggested for 2–4 YOE; original Docs/Word links', url: 'https://blog.pragmaticengineer.com/the-pragmatic-engineers-resume-template/' },
  { name: 'MIT: writing about your skills', audience: 'Guidance on explaining your contribution', url: 'https://capd.mit.edu/resources/resumes-writing-about-your-skills/' },
  { name: 'Greenhouse: resume parsing', audience: 'Why extraction can fail; not an ATS score', url: 'https://support.greenhouse.io/hc/en-us/articles/200989175-Unsuccessful-resume-parse' },
];

// Each explanation points to an exact authored line; the quote is never invented.
export const bulletNotes = {
  'rahul-fresher': [
    { section: 'Experience', line: 1, contribution: 'Names the two endpoints Rahul added, without claiming the whole team’s release.', method: 'Names Express.js, input validation and tests.', evidence: 'Keep endpoint changes, invalid-input tests and the release record.', limit: 'Only say a change shipped when it actually did.' },
    { section: 'Experience', line: 3, contribution: 'Describes a specific report endpoint change.', method: 'Names Redis caching and a local repeated-request test.', evidence: 'Keep the dataset, request count, cache state and timing method.', limit: 'A warm-cache local result does not establish production performance.' },
    { section: 'Projects', line: 2, contribution: 'Explains that classmates tried the task manager.', method: 'Names JWT login and per-user tasks.', evidence: 'Keep the access-check tests and the class-pilot record.', limit: 'Trying an app is different from being a regular active user.' },
  ],
  'aarav-student': [
    { section: 'Projects', line: 2, contribution: 'Explains the teacher and student permissions Aarav added.', method: 'Names server-side checks before a notice changes.', evidence: 'Keep the permission rules and tests for the wrong role.', limit: 'Hiding a button alone would not enforce this rule.' },
    { section: 'Projects', line: 7, contribution: 'Names specific improvements to the task-list interface.', method: 'Names labels, keyboard controls and a narrow-screen layout.', evidence: 'Keep the changed screens and keyboard/narrow-screen check steps.', limit: 'These checks are not a full accessibility certification.' },
    { section: 'Projects', line: 8, contribution: 'Explains how tasks remain available between visits.', method: 'Names browser storage and its clearing behavior.', evidence: 'Demonstrate saving, refreshing and clearing site data.', limit: 'This does not imply device-to-device synchronisation.' },
  ],
  'meera-backend': [
    { section: 'Experience', line: 1, contribution: 'Says Meera implemented order APIs.', method: 'Names Java, Spring Boot, request validation and integration tests.', evidence: 'Keep the API contract, relevant changes and tests for valid and invalid requests.', limit: 'No unmeasured speed or business result is claimed.' },
    { section: 'Experience', line: 2, contribution: 'Names the duplicate-order problem she handled.', method: 'Names a database uniqueness rule and transaction handling.', evidence: 'Keep the constraint, transaction boundary and retry tests.', limit: 'Be ready to explain the response when the earlier request already succeeded.' },
    { section: 'Experience', line: 3, contribution: 'Explains a query investigation and the index change.', method: 'Names query plans and a matching PostgreSQL index.', evidence: 'Keep before/after plans on the same safe fixture and workload.', limit: 'It describes investigation, not an invented speedup percentage.' },
  ],
  'riya-frontend': [
    { section: 'Experience', line: 1, contribution: 'Names the account-settings journey Riya built.', method: 'Names React, validation, and loading, success and error states.', evidence: 'Keep the feature changes and tests for failed updates.', limit: 'Do not add a conversion improvement without supporting data.' },
    { section: 'Experience', line: 3, contribution: 'Explains the older-response problem she prevented.', method: 'Names cancellation of stale search requests.', evidence: 'Keep a test where requests finish in the opposite order.', limit: 'Be ready to explain what happens when cancellation arrives too late.' },
    { section: 'Projects', line: 2, contribution: 'Explains the board access rule she added.', method: 'Names server-side ownership checks on reads and changes.', evidence: 'Keep the access checks and tests using another user’s board.', limit: 'Do not present one access rule as proof that the entire app is secure.' },
  ],
};
