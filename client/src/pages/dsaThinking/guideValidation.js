// Authoring format checks, kept separate from loading and rendering.
// Source reading and executable checks establish truth; a schema alone cannot.
const text = (value) => typeof value === 'string' && value.trim().length > 0;
const list = (value) => Array.isArray(value) && value.length > 0;
const https = (value) => {
  try { return new URL(value).protocol === 'https:'; } catch { return false; }
};
function check(condition, message) {
  if (!condition) throw new Error(`Invalid thinking guide: ${message}`);
}
function checkExample(example) {
  check(example && text(example.title) && text(example.prompt) && text(example.code) && text(example.codeNote), 'worked example');
  check(list(example.values) && example.values.every((value) => Number.isFinite(value) || text(value)), 'trace values');
  const trace = example.trace;
  check(list(trace?.columns) && trace.columns.every(text) && list(trace.steps), 'trace');
  check(trace.steps.every((step) => step.cells?.length === trace.columns.length
    && step.cells.every(text) && text(step.explanation) && Array.isArray(step.focus)
    && step.focus.every((index) => Number.isInteger(index) && index >= 0 && index < example.values.length)), 'trace steps');
}
export function assertGuide(guide, pattern) {
  check(guide?.id === pattern.guide && guide.patternId === pattern.id, 'identity');
  for (const field of ['version', 'title', 'goal', 'baseline']) check(text(guide[field]), field);
  // This is the saved authoring format, not the publication gate. Keep source
  // versions stable; release approval is recorded separately in the register.
  check(guide.status === 'development', 'unexpected authored guide format');
  check(Array.isArray(guide.prerequisites) && guide.prerequisites.length === pattern.prerequisites.length
    && new Set(guide.prerequisites).size === guide.prerequisites.length
    && guide.prerequisites.every((id) => pattern.prerequisites.includes(id)), 'prerequisites');
  check(list(guide.terms) && guide.terms.every((entry) => text(entry.term) && text(entry.meaning)), 'terms');
  check(new Set(guide.terms.map((entry) => entry.term)).size === guide.terms.length, 'duplicate terms');
  const titles = ['When to use it', 'How to think', 'Why it works', 'When it fails'];
  check(guide.reasoning?.length === titles.length
    && guide.reasoning.every((entry, index) => entry.title === titles[index] && text(entry.text)), 'reasoning');
  checkExample(guide.example);
  if (guide.supportCode !== undefined) check([guide.supportCode].flat().every(text), 'Java support');
  if (guide.scope !== undefined) check(text(guide.scope), 'scope');
  if (guide.subpatterns) {
    check(list(guide.subpatterns), 'subpatterns');
    const ids = new Set();
    for (const unit of guide.subpatterns) {
      check(text(unit.id) && !ids.has(unit.id), 'subpattern identity');
      ids.add(unit.id);
      if (unit.depth !== undefined) check(unit.depth === 'reference', 'subpattern depth');
      for (const field of ['title', 'when', 'think', 'why', 'fails', 'costs']) check(text(unit[field]), `subpattern ${field}`);
      checkExample(unit.example);
      check(text(unit.example.expected), 'subpattern expected result');
    }
  }
  const partial = guide.partial;
  check(text(partial?.question) && list(partial.options) && partial.options.every(text)
    && Number.isInteger(partial.answer) && partial.answer >= 0 && partial.answer < partial.options.length
    && text(partial.explanation), 'partial check');
  check(list(guide.sources) && guide.sources.every((source) => text(source.title) && https(source.url)), 'sources');
  check(list(guide.practice) && guide.practice.every((entry) => entry.ref?.kind === 'problem'
    && https(entry.ref.id) && text(entry.label) && text(entry.sheet) && text(entry.topic)), 'practice references');
  check(list(guide.tasks), 'tasks');
  const ids = new Set();
  for (const task of guide.tasks) {
    check(text(task.id) && !ids.has(task.id) && text(task.version) && text(task.title) && text(task.prompt), 'task identity');
    ids.add(task.id);
    check(list(task.constraints) && task.constraints.every(text), 'task conditions');
    check(list(task.hints) && task.hints.every((hint) => text(hint.title) && text(hint.text)), 'hints');
    check(text(task.answer?.explanation) && list(task.answer.rubric)
      && task.answer.rubric.every(text) && text(task.answer.next), 'self-review rubric');
  }
  return guide;
}
