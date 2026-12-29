// Documentation-only proposal. Static teaching examples; no app APIs or Java execution.
const params = new URLSearchParams(location.search);
const screen = params.get('screen') || 'overview';
const theme = params.get('theme') === 'dark' ? 'dark' : 'light';
const mode = params.get('mode') === 'independent' ? 'independent' : 'guided';
const guides = ['Requirements', 'Entities, value objects & invariants', 'Responsibilities', 'Contracts', 'Validation & errors', 'Dependency injection & testability', 'State machines', 'SOLID', 'Patterns & trade-offs', 'Concurrency', 'Refactoring', 'Interview delivery'];
const outcomes = ['Turn a vague request into testable behavior.', 'Distinguish identity, values and rules that must stay true.', 'Give each behavior a clear owner.', 'Define inputs, results, failures and state changes.', 'Reject invalid work without partial changes.', 'Control time, randomness and output in tests.', 'Make valid and invalid transitions explicit.', 'Improve a design in response to a real change.', 'Choose an appropriate pattern or a simpler alternative.', 'Protect a rule when operations overlap.', 'Change structure while preserving behavior.', 'Deliver working behavior and explain your decisions.'];
const cases = ['Tic-Tac-Toe', 'Parking Lot', 'Splitwise', 'LRU Cache', 'Logging', 'Elevator', 'Rate Limiter', 'BookMyShow'];
const caseSkills = ['Game state and rules', 'Allocation and invariants', 'Money and balances', 'Eviction and data structures', 'Extensibility and outputs', 'State transitions', 'Time and concurrency', 'Reservations and consistency'];
const tasks = ['Snake and Ladder', 'Expense Tracker', 'Parking Lot', 'Splitwise', 'KV/TTL Store', 'Logging', 'Inventory Reservation', 'Rate Limiter', 'Job Scheduler', 'Pub/Sub'];
const taskDetails = ['Turns, jumps and a deterministic finish rule.', 'Expense edits and totals with exact money.', 'Eligibility, allocation and tickets.', 'Splits, rounding and balance conservation.', 'Declared expiry boundaries and safe overwrite.', 'Filters, sinks and failure isolation.', 'Reserve, confirm, release and expire safely.', 'One specified algorithm with per-key limits.', 'Local ordering, cancellation and shutdown.', 'Declared delivery and subscriber failure policy.'];
function url(next, extra = {}) {
  const query = new URLSearchParams({ screen: next, theme, mode, ...extra });
  return '?' + query;
}
function link(next, label, cls = '') { return `<a class="${cls}" href="${url(next)}">${label}</a>`; }
function action(next, label) { return link(next, label, 'btn primary'); }
function number(i) { return String(i + 1).padStart(2, '0'); }
function shell(content) {
  const section = ['learn', 'lesson'].includes(screen) ? 'learn' : ['design', 'case'].includes(screen) ? 'design' : ['build', 'assignment', 'review', 'reference'].includes(screen) ? 'build' : 'overview';
  return `<div class="prototype-status">V3 responsive design proposal · ${screen === 'reference' ? 'Pseudocode only; no published Java reference' : 'Sample content; not a published lesson or working download'}</div>
    <header class="topbar"><a class="logo" href="${url('overview')}"><img src="../../../../client/public/favicon.svg" alt="">Prep<span style="color:var(--amber);margin-left:-8px">Stack</span></a><nav class="nav"><span>My Plan</span><span>DSA ⌄</span><span class="active">Learn ⌄</span><span>Practice ⌄</span><span>Career ⌄</span></nav><div class="header-actions"><span class="search">Search &nbsp; <small>Ctrl K</small></span><span>Guest</span><span class="mobile-only">☰</span></div></header>
    <div class="modulebar"><div class="modulebar-inner"><strong>LLD & Machine Coding</strong><nav aria-label="Module sections">${[['overview', 'Overview'], ['learn', 'Learn'], ['design', 'Design'], ['build', 'Build']].map(([key, title]) => `<a href="${url(key)}" ${key === section ? 'aria-current="page"' : ''}>${title}</a>`).join('')}</nav></div></div>
    <main class="layout">${content}<footer class="page-foot">Original design proposal · No account, API, grading, scheduler or Java runner connected. Real content and executable projects ship only after their own checks.</footer></main>`;
}
function contentMenu(items, active, next) {
  return `<aside class="sidebar"><p class="eyebrow">${next === 'lesson' ? 'Foundations' : 'Worked cases'}</p>${items.map((title, i) => `<a href="${url(next)}" class="${i === active ? 'active' : ''}">${number(i)} &nbsp; ${title}</a>`).join('')}</aside><label class="mobile-picker">${next === 'lesson' ? 'Guide' : 'Case'}<select class="mobile-menu" aria-label="${next === 'lesson' ? 'Guide' : 'Case'} menu">${items.map((title, i) => `<option ${i === active ? 'selected' : ''}>${number(i)} · ${title}</option>`).join('')}</select></label>`;
}
const parkingStates = [
  { event: 'Initial state', available: 1, spots: ['Occupied', 'Occupied', 'Available'], result: 'P1 and P2 are occupied. P3 is available.' },
  { event: 'Gate A accepted', available: 0, spots: ['Occupied', 'Occupied', 'Occupied'], result: 'Car A receives P3 and a ticket. Available is now 0.' },
  { event: 'Gate B rejected', available: 0, spots: ['Occupied', 'Occupied', 'Occupied'], result: 'No space remains. The rejected request changes nothing.' },
];
const inventoryStates = [
  { operation: 'addStock(5)', result: 'OK', available: 5, held: 0, confirmed: 0 },
  { operation: 'reserve(3) → R1', result: 'HELD', available: 2, held: 3, confirmed: 0 },
  { operation: 'reserve(3)', result: 'Rejected', available: 2, held: 3, confirmed: 0 },
  { operation: 'confirm(R1)', result: 'CONFIRMED', available: 2, held: 0, confirmed: 3 },
];
const pages = {
  overview() {
    return `<div class="hero"><p class="eyebrow">From a small requirement to tested behavior</p><h1>Learn to <em style="color:var(--amber)">design</em> software.</h1><p>Understand each part, make the program work, then explain the decisions. Interview preparation for 0–4 years of experience.</p><div class="actions">${action('lesson', 'Start learning →')}${link('learn', 'Browse curriculum', 'btn')}</div></div>
    <div class="intro-flow"><section class="panel"><h3>A real situation</h3><p>One parking spot is empty. Car A arrives, followed by Car B.</p><span class="tag">ONE SPOT · TWO REQUESTS</span></section><span class="connector">→</span><section class="panel"><h3>An object and its rule</h3><p>ParkingSpot owns its occupied state. At most one car can occupy it.</p><span class="tag">STATE + BEHAVIOR</span></section><span class="connector">→</span><section class="panel"><h3>A behavior to test</h3><p>Accept Car A. Reject Car B while leaving the accepted entry unchanged.</p><span class="tag">OBSERVABLE RESULT</span></section></div>
    <div class="pathlinks"><div><h2>01 &nbsp; Learn</h2><p>Understand design concepts through small examples.</p>${link('learn', 'Explore the 12 guides →', 'link')}</div><div><h2>02 &nbsp; Design</h2><p>Follow complete worked cases and their trade-offs.</p>${link('design', 'Explore eight cases →', 'link')}</div><div><h2>03 &nbsp; Build</h2><p>Implement a bounded task, test it and defend your choices.</p>${link('build', 'Explore ten assignments →', 'link')}</div></div><h2>Your first steps</h2><div class="grid-two"><div>${link('lesson', 'Requirements: make the behavior clear →', 'link')}<p class="muted">A concrete example comes before the terminology.</p></div><div>${link('design', 'Already comfortable? Start with Tic-Tac-Toe →', 'link')}<p class="muted">There is no mandatory twelve-guide gate.</p></div></div>`;
  },
  learn() {
    return `<p class="eyebrow">Learn · 12 canonical guides</p><h1>Foundations.</h1><p>Understand the principles behind reliable programs, one idea at a time. Use these guides in order or open one when a case needs it.</p><div class="filters-row"><input type="search" id="catalog-search" aria-label="Find a guide" placeholder="Find a concept"><span class="muted">Java/OOP prerequisites stay in existing CS Notes.</span></div><div class="course-index">${[['Model the problem', 0, 4], ['Make the design work', 4, 9], ['Reason about reliability and delivery', 9, 12]].map(([title, start, end]) => `<section><h2>${title}</h2>${guides.slice(start, end).map((item, i) => `<a class="chapter catalogue-row" href="${url('lesson')}"><span class="num">${number(start + i)}</span><strong>${item}</strong><p class="outcome">${outcomes[start + i]}</p><span class="arrow">→</span></a>`).join('')}</section>`).join('')}</div><p id="empty-results" hidden>No guide matches. Clear the search to show all guides.</p>`;
  },
  lesson() {
    const requirements = params.get('guide') !== 'invariants';
    return `<div class="workspace">${contentMenu(guides, requirements ? 0 : 1, 'lesson')}<article class="reading"><p class="eyebrow">Foundations / Guide ${requirements ? '01' : '02'}</p><h1>${requirements ? 'Turn a request into clear rules.' : 'What must always be true?'}</h1><p class="lead">${requirements ? 'Before deciding on classes, agree on what the program must do.' : 'An <strong>invariant</strong> is a rule that must hold whenever an operation finishes and its result becomes visible.'}</p><div class="normal-example"><div><h3>Start with one car</h3><p>Spot P1 is empty. Car A parks. A later request from Car B is rejected.</p><p>The rule: one spot must never belong to two cars at once.</p></div><div class="panel"><span class="tag">BEFORE → AFTER</span><p style="margin-top:15px">P1: Empty → Occupied by A</p><p>Car B rejected → still occupied by A</p></div></div><p>Keep the state and the operation that changes it together. A caller should not be able to mark the spot free while another car still owns it.</p><details class="details"><summary>What changes when two requests arrive together?</summary><p>Both may see the spot as free before either claims it. The check and claim must share a coordination boundary. A thread-safe collection alone cannot make a multi-object workflow atomic.</p>${link('case', 'Follow the controlled request trace →', 'link')}</details><div class="lesson-check"><h3>Checkpoint</h3><label for="rule-answer">After a rejected parking request, what should remain unchanged?</label><input id="rule-answer" type="text" placeholder="Explain in your own words"><button id="show-explanation">Show explanation</button><p id="rule-explanation" hidden>The accepted occupant and ticket must remain consistent. The rejected request must not take or free the spot.</p></div><div class="actions">${action('lesson', 'Next: Responsibilities →')}${link('case', 'See it in a worked case', 'link')}</div><small>${requirements ? 'The full guide will also cover scope, assumptions and failure examples.' : 'The full guide will also cover identity, values and equality.'} This is a layout sample, not the complete guide.</small></article></div>`;
  },
  design() {
    return `<p class="eyebrow">Design · eight worked cases</p><h1>Design real systems.</h1><p>Follow a bounded problem from requirements to tested design. Each case includes implementation, alternatives and a changed requirement.</p><div class="filters-row"><input type="search" id="catalog-search" aria-label="Find a case" placeholder="Search cases: parking, cache, booking"></div><section class="featured"><div class="game-grid" aria-hidden="true">${['X', 'O', '', '', 'X', 'O', 'O', '', 'X'].map(v => `<span>${v || '&nbsp;'}</span>`).join('')}</div><div><h2>Tic-Tac-Toe</h2><p>Recommended first case: model a game, its turns and valid moves.</p></div>${action('case', 'Start case →')}</section><div class="case-list">${cases.slice(1).map((title, i) => `<a class="chapter catalogue-row" href="${url('case')}"><span class="num">${number(i + 1)}</span><strong>${title}</strong><p class="outcome">${caseSkills[i + 1]}</p><span class="arrow">→</span></a>`).join('')}</div><p id="empty-results" hidden>No case matches. Clear the search to reset.</p><small>Catalogue links demonstrate the layout using the Parking Lot sample; other case readers are not implemented by this prototype.</small>`;
  },
  case() {
    return `<div class="catalogue-title"><div><p class="eyebrow">Design / Worked case</p><h1>Parking Lot</h1><p>Two gates. One remaining spot. Follow one valid order of events.</p></div><div class="stage-links"><span>Understand</span><a class="selected">Model</a><span>Implement & test</span><span>Defend</span></div></div><div class="content-stage"><section><h2>Give each rule an owner.</h2><p>Allocation and ticket creation must agree. Start with a local, single-process model; a distributed booking system is outside this example.</p><div class="model-boxes"><div class="node"><strong>ParkingLot</strong><div class="uml-members">spots · tickets
allocateSpot(vehicle)
releaseSpot(ticketId)</div><small>Coordinates allocation and tickets.</small></div><div class="node"><strong>ParkingSpot</strong><div class="uml-members">id · occupant
tryOccupy(vehicle)
releaseFor(ticket)</div><small>Occupancy is not publicly mutable.</small></div><div class="node"><strong>Vehicle</strong><div class="uml-members">id · vehicleType</div><small>Stable identity and eligibility.</small></div><div class="node"><strong>ParkingTicket</strong><div class="uml-members">id · entryTime
vehicleId · spotId</div><small>Exactly one vehicle and one spot per entry.</small></div></div><p class="note">A vehicle may have multiple historical tickets. That does not mean one ticket belongs to multiple vehicles.</p></section><section><h2>Follow the state.</h2><p>Authored trace: A wins this attempt. B could win in a different valid ordering; the invariant is the same.</p><div class="spotrow" id="parking-spots"></div><p class="state-result" id="parking-result" aria-live="polite"></p><div class="actions"><button id="parking-previous">Previous</button><button id="parking-next" class="primary">Next step →</button><button id="parking-reset">Reset</button></div><table class="state-table"><thead><tr><th>Event</th><th>Available</th><th>Expected result</th></tr></thead><tbody>${parkingStates.map((s, i) => `<tr data-trace-row="${i}"><td>${s.event}</td><td>${s.available}</td><td>${i === 0 ? 'P3 free' : 'P3 occupied'}</td></tr>`).join('')}</tbody></table><p class="note"><strong>Invariant:</strong> one vehicle per spot; the accepted ticket and occupant stay consistent.</p><details class="details"><summary>Compare lock scope and failure handling</summary><p>Explain the atomic operation, every state it touches and what happens on failure. A lock on an unrelated object cannot protect the rule.</p></details></section></div>`;
  },
  build() {
    return `<p class="eyebrow">Build · ten original assignments</p><h1>Build working software.</h1><p>Implement a clear contract, run checks locally and explain your decisions. No hosted runner or paid AI is required.</p><fieldset class="mode"><legend>Practice mode</legend><label><input type="radio" name="mode" value="guided" ${mode === 'guided' ? 'checked' : ''}> Guided practice — support when you need it</label><label><input type="radio" name="mode" value="independent" ${mode === 'independent' ? 'checked' : ''}> Independent rehearsal — deliberate hint/reference exposure</label></fieldset><small>Changing the mode never makes a previously viewed answer unseen.</small><div class="filters-row"><input type="search" id="catalog-search" aria-label="Find an assignment" placeholder="Search assignments"></div><div class="build-table">${tasks.map((title, i) => `<a class="chapter catalogue-row" href="${url('assignment')}"><span class="num">${number(i)}</span><strong>${title}</strong><p class="outcome">${taskDetails[i]}</p><small class="meta">${i < 5 ? 'Rules & state' : 'Boundaries & coordination'}</small><span class="arrow">→</span></a>`).join('')}</div><p id="empty-results" hidden>No assignment matches. Clear the search to reset.</p>`;
  },
  assignment() {
    return `<div class="practice-brief"><article><p class="eyebrow">Build / Assignment 07 · v1 proposed contract</p><h1>Inventory reservation</h1><p>Reserve stock, confirm a hold, release it or expire it safely.</p><a class="btn primary mobile-jump" href="#local-setup">Local setup & starter ↓</a><div class="contract-grid"><section><h3>Contract</h3><p><strong>Add stock:</strong> increase the available quantity.</p><p><strong>Reserve:</strong> hold a positive quantity if enough remains.</p><p><strong>Confirm:</strong> consume the held quantity for a reservation ID.</p><p><strong>Release / expireDue:</strong> return an active hold once.</p></section><section><h3>Rules that must stay true</h3><ul><li>Availability never becomes negative.</li><li>Active holds and confirmed consumption reconcile with added stock.</li><li>A terminal hold cannot return stock twice.</li></ul></section></div><div class="trace-summary"><div class="node">Available: 5<br>Active held: 0</div><span>Reserve 3 →</span><div class="node selected">Available: 2<br>Active held: 3</div></div><table class="state-table"><thead><tr><th>Operation</th><th>Result</th><th>Available</th><th>Active held</th><th>Confirmed</th></tr></thead><tbody>${inventoryStates.map(s => `<tr><td>${s.operation}</td><td>${s.result}</td><td>${s.available}</td><td>${s.held}</td><td>${s.confirmed}</td></tr>`).join('')}</tbody></table><p class="note">Expiry uses an explicit operation and injected time. No background expiry scheduler is promised. A repeated release must never return extra stock; exact replay behavior belongs in the versioned task contract.</p><details class="details"><summary>Hints — reveal when needed</summary><p>Which operation owns the stock and reservation changes? Draw the valid terminal transitions before choosing a lock.</p></details><details class="details"><summary>Tests & edge cases</summary><p>Normal operations, invalid quantities, exact expiry instant, last-unit conflict, and confirm-versus-expiry ordering.</p></details><div class="details">${link('review', 'Review & defend — open full view →', 'link')}</div><div class="details"><button data-show-reference>Reference implementation — reveal after your attempt →</button></div><section class="draft-box"><h2>Your working notes</h2><label class="label" for="practice-notes">Plan, observations and local test evidence</label><textarea class="textarea" id="practice-notes" maxlength="12000" placeholder="Keep personal or workplace secrets out of practice notes."></textarea><p id="draft-status" class="status-msg" role="status"></p><div class="actions"><button id="copy-notes">Copy notes</button><button id="clear-notes">Clear notes</button></div><p>Stored in this browser tab, not an account. Browser session restoration can retain it. Use Clear to remove it; no automatic AI sharing.</p></section></article><aside class="practice-aside" id="local-setup"><h3>Mode</h3><p>${mode === 'guided' ? 'Guided practice' : 'Independent rehearsal'}</p><p class="muted">Untimed by default.</p><span class="preset">Optional 90-minute rehearsal</span><h3 class="section-title">Work locally</h3><button class="primary download-disabled" disabled>Java starter — preview only</button><p style="margin-top:15px;font-size:13px">The supported JDK, Maven wrapper and JUnit versions will be validated before the bundle is published.</p><h3 class="section-title">Check your own results</h3><ul class="checks">${['Normal reserve / confirm / release', 'Exact availability boundary', 'No double stock return', 'Competing reservations', 'Expiry versus confirmation'].map(x => `<li><input type="checkbox" aria-label="${x}"><span>${x}</span></li>`).join('')}</ul><small>Self-reported checklist. This page has not run or verified your Java code.</small></aside></div>`;
  },
  review() {
    const criteria = [['Correctness', 30], ['Requirements', 15], ['Structure', 15], ['Tests', 15], ['Extensibility', 10], ['Trade-offs', 10], ['Communication', 5]];
    return `<p class="eyebrow">Build / Inventory reservation / Full review</p><h1>Review the work.<br>Defend the decisions.</h1><p>Use actual code and local output. These practice weights guide a review; they do not produce an automatic score or hiring prediction.</p><div class="note">Evaluation: <strong>not reviewed</strong>. Any checks you record are self-reported. No trusted runner or human reviewer is connected.</div><div>${criteria.map(([name, weight]) => `<div class="rubric-row"><strong>${name}</strong><span>${weight}</span><select aria-label="${name} review"><option>Not reviewed</option><option>Self-checked</option><option>Needs more work</option></select></div>`).join('')}</div><h2 class="section-title">Explain one difficult decision</h2><p>What state must change atomically? What happens when confirmation and expiry overlap? Which alternative did you reject, and why?</p><p>Show a changed requirement working without breaking old behavior. Setup failure remains unevaluated, not an incorrect solution.</p><div class="actions">${action('assignment', 'Return to this task →')}<button data-show-reference>Compare the reference</button></div>`;
  },
  reference() {
    return `<p class="eyebrow">Build / Inventory reservation / Reference view</p><h1>One possible design.<br>Understand its boundaries.</h1><div class="revealed">Reference shown in this proposal. A reveal gate prevents accidental spoilers, not direct access to public files or proof of independent work.</div><div class="state-chain"><span class="tag">HELD</span><span>→</span><span class="tag">CONFIRMED</span><span>or</span><span class="tag">RELEASED</span><span>or</span><span class="tag">EXPIRED</span></div><div class="reference-layout"><nav class="filelist" aria-label="Reference files"><a class="active">ReservationService</a><a>Inventory</a><a>Reservation</a><a>Clock</a><a>Contract tests</a></nav><article><h2>Confirming a hold</h2><div class="code">Pseudocode — layout illustration, not published Java\n\nfind reservation by its ID\ncheck current state and expiry policy\ncoordinate stock + reservation mutation\nmove HELD quantity to CONFIRMED consumption\nreturn the declared result</div><p>Confirmed stock is no longer actively held. It must not be returned by a later release or expiry operation.</p><h3>Compare an alternative</h3><p>A single coordination boundary is easier to reason about initially. Finer-grained locking needs a clear ownership model and ordering policy; it is not automatically better.</p><details class="details"><summary>Try a changed requirement</summary><p>How would partial reservation affect the conservation rule? Define a new contract and checks first. Viewing this reference does not make the next task unseen automatically.</p></details><button class="download-disabled" disabled>Verified Java reference — not yet published</button></article></div><div class="actions">${action('assignment', 'Return to the task →')}${link('review', 'Open full review', 'link')}</div>`;
  },
};
if (theme === 'dark') document.body.classList.add('dark');
document.getElementById('app').innerHTML = shell((pages[screen] || pages.overview)());
const search = document.getElementById('catalog-search');
search?.addEventListener('input', () => {
  let count = 0;
  for (const row of document.querySelectorAll('.catalogue-row')) {
    row.hidden = !row.textContent.toLowerCase().includes(search.value.trim().toLowerCase());
    if (!row.hidden) count++;
  }
  document.getElementById('empty-results').hidden = count > 0;
});
document.getElementById('show-explanation')?.addEventListener('click', () => { document.getElementById('rule-explanation').hidden = false; });
let parkingStep = 0;
function showParkingStep() {
  const current = parkingStates[parkingStep];
  document.getElementById('parking-spots').innerHTML = current.spots.map((state, i) => `<div class="spot ${state === 'Available' ? 'free' : ''}"><b>P${i + 1}</b>${state}</div>`).join('');
  document.getElementById('parking-result').textContent = current.result;
  document.getElementById('parking-previous').disabled = parkingStep === 0;
  document.getElementById('parking-next').disabled = parkingStep === parkingStates.length - 1;
  document.querySelectorAll('[data-trace-row]').forEach(row => row.classList.toggle('selected-row', Number(row.dataset.traceRow) === parkingStep));
}
if (screen === 'case') {
  showParkingStep();
  document.getElementById('parking-previous').onclick = () => { parkingStep--; showParkingStep(); };
  document.getElementById('parking-next').onclick = () => { parkingStep++; showParkingStep(); };
  document.getElementById('parking-reset').onclick = () => { parkingStep = 0; showParkingStep(); };
}
const dialog = document.getElementById('reference-dialog');
let referenceTrigger;
document.querySelectorAll('[data-show-reference]').forEach(button => button.addEventListener('click', () => { referenceTrigger = button; dialog.showModal(); }));
document.getElementById('cancel-reference').onclick = () => dialog.close();
dialog.addEventListener('close', () => referenceTrigger?.focus());
document.getElementById('confirm-reference').href = url('reference');
const notes = document.getElementById('practice-notes');
if (notes) {
  const key = 'prepstack:lld:proposal:inventory-reservation:v1:notes';
  const status = document.getElementById('draft-status');
  let stored = true;
  try { notes.value = (sessionStorage.getItem(key) || '').slice(0, 12000); } catch { stored = false; }
  function updateStatus() { status.textContent = stored ? 'Draft is kept in this browser tab. Not account-synced.' : 'Browser storage unavailable. Draft is in memory only; copy before leaving.'; }
  updateStatus();
  notes.addEventListener('input', () => {
    try { sessionStorage.setItem(key, notes.value.slice(0, 12000)); stored = true; } catch { stored = false; }
    updateStatus();
  });
  document.getElementById('clear-notes').onclick = () => {
    notes.value = '';
    try { sessionStorage.removeItem(key); status.textContent = 'Notes cleared from this tab storage.'; } catch { status.textContent = 'Visible notes cleared. Browser copy could not be cleared; use browser site-data controls.'; }
  };
  document.getElementById('copy-notes').onclick = async () => {
    try { await navigator.clipboard.writeText(notes.value); status.textContent = 'Notes copied. Keep the copy somewhere you control.'; } catch { status.textContent = 'Copy unavailable. Select the notes and copy them manually.'; }
  };
}

document.querySelectorAll('input[name="mode"]').forEach(input => input.addEventListener('change', () => { location.href = url(screen, { mode: input.value }); }));
