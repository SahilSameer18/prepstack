// Authoring boundary: fail clearly instead of rendering an incomplete guide.
// This validates the format, not the truth of an explanation or a learner's code.
const text = (value) => typeof value === 'string' && value.trim().length > 0;
const list = (value) => Array.isArray(value) && value.length > 0;
const https = (value) => {
  try { return new URL(value).protocol === 'https:'; } catch { return false; }
};

export function assertGuide(guide, pattern) {
  const check = (condition, message) => {
    if (!condition) throw new Error(`Invalid thinking guide: ${message}`);
  };
  check(guide?.id === pattern.guide && guide.patternId === pattern.id, 'identity');
  for (const field of ['version', 'title', 'goal', 'baseline']) check(text(guide[field]), field);
  check(guide.status === 'development', 'unreviewed release status');
  check(Array.isArray(guide.prerequisites) && guide.prerequisites.length === pattern.prerequisites.length
    && new Set(guide.prerequisites).size === guide.prerequisites.length
    && guide.prerequisites.every((id) => pattern.prerequisites.includes(id)), 'prerequisites');
  check(list(guide.terms) && guide.terms.every((entry) => text(entry.term) && text(entry.meaning)), 'terms');
  check(guide.reasoning?.length === 4 && guide.reasoning.every((entry) => text(entry.title) && text(entry.text)), 'reasoning');
  const example = guide.example;
  check(example && text(example.title) && text(example.prompt) && text(example.code) && text(example.codeNote), 'worked example');
  check(list(example.values) && example.values.every(Number.isFinite), 'trace values');
  const trace = example.trace;
  check(list(trace?.columns) && trace.columns.every(text) && list(trace.steps), 'trace');
  check(trace.steps.every((step) => step.cells?.length === trace.columns.length
    && step.cells.every(text) && text(step.explanation) && Array.isArray(step.focus)
    && step.focus.every((index) => Number.isInteger(index) && index >= 0 && index < example.values.length)), 'trace steps');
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
