// Compile the actual lesson excerpts in explicit, documented contexts. No application
// database, network, classpath secrets or preview language features are needed.
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const crypto = require('node:crypto');
const { spawnSync } = require('node:child_process');

const root = path.resolve(__dirname, '../../..');
const cases = require('./oops-cases.json');
// An optional zero-based start index keeps fixture debugging inexpensive. A full
// invocation without an index is required for complete excerpt coverage.
const startIndex = Number(process.argv[2] || 0);
assert.ok(Number.isInteger(startIndex) && startIndex >= 0 && startIndex < cases.length);
const scratch = fs.mkdtempSync(path.join(root, '.tmp', 'oop-check-'));
const imports = 'import java.util.*;\nimport java.io.*;\nimport java.util.function.*;\n';
const hash = value => crypto.createHash('sha256').update(value).digest('hex');
const normalize = value => value.replace(/\r\n/g, '\n').trim();
const snippets = new Map();
for (const file of fs.readdirSync(path.join(root, 'server/src/modules/notes/content/oops'))) {
  if (!file.endsWith('.md')) continue;
  const section = file.slice(0, -3);
  const text = fs.readFileSync(path.join(root, 'server/src/modules/notes/content/oops', file), 'utf8').replace(/\r\n/g, '\n');
  for (const block of text.split('## Topic: ').slice(1)) {
    const topic = block.split('\n')[0];
    let index = 0;
    for (const match of block.matchAll(/```java\n([\s\S]*?)```/g)) {
      snippets.set(`${section}/${topic}/${index++}`, match[1]);
    }
  }
}

function command(binary, args, cwd) {
  const result = spawnSync(binary, args, { cwd, encoding: 'utf8', timeout: 30000, windowsHide: true });
  if (result.error) throw result.error;
  return result;
}

function sourceFor(test, snippet) {
  if (test.prefix !== undefined) return test.prefix + snippet + (test.suffix || '');
  let declarations = '', body = '', members = '';
  if (test.splitAt) {
    const position = snippet.indexOf(test.splitAt);
    assert.ok(position >= 0, `Missing context split: ${test.id}`);
    declarations = snippet.slice(0, position);
    body = snippet.slice(position);
    if (test.placement === 'members') { members = declarations; declarations = ''; }
  } else if (test.placement === 'body') body = snippet;
  else if (test.placement === 'members') members = snippet;
  else declarations = snippet;
  const name = test.container || 'Check';
  return `${imports}${test.support || ''}\n${declarations}\nclass ${name} {\n${members}\n${test.memberSupport || ''}\nvoid run() throws Exception {\n${body}\n${test.driver || ''}\n}\npublic static void main(String[] args) throws Exception { new ${name}().run(); }\n}\n`;
}

console.log('Runtime: ' + command('java', ['-version'], root).stderr.split(/\r?\n/)[0]);
console.log('Compiler: ' + normalize(command('javac', ['-version'], root).stdout));
console.log('Flags: --release 21 normally; explicitly marked 25, 9 or 8 cases; -g -Xlint:all; no preview.');
console.log('Scope: exact Java fences plus declared wrappers/dependencies, focused failures and retained fixtures.');
let checked = 0;
const covered = new Set();
for (const test of cases.slice(startIndex)) {
  const folder = path.join(scratch, String(checked).padStart(3, '0'));
  fs.mkdirSync(folder);
  let snippet = test.code || '';
  if (test.snippet) {
    assert.ok(snippets.has(test.snippet), `Removed or renamed snippet: ${test.snippet}`);
    snippet = snippets.get(test.snippet);
    assert.equal(hash(snippet), test.sha256, `Lesson code changed; review its test context: ${test.snippet}`);
    covered.add(test.snippet);
  }
  const files = [];
  for (const [name, dependency] of Object.entries(test.files || {})) {
    const filename = path.join(folder, name);
    fs.mkdirSync(path.dirname(filename), { recursive: true });
    const contents = dependency.snippet ? snippets.get(dependency.snippet)
      : dependency.fixture ? fs.readFileSync(path.join(root, dependency.fixture), 'utf8') : dependency;
    assert.equal(typeof contents, 'string', `Missing dependency: ${test.id}/${name}`);
    fs.writeFileSync(filename, contents);
    files.push(filename);
  }
  let source;
  if (test.fixture) source = fs.readFileSync(path.join(root, test.fixture), 'utf8');
  else if (test.verbatim) source = snippet;
  else source = sourceFor(test, snippet);
  const filename = path.join(folder, test.filename || 'Check.java');
  fs.mkdirSync(path.dirname(filename), { recursive: true });
  fs.writeFileSync(filename, source);
  files.push(filename);
  const out = path.join(folder, 'classes');
  fs.mkdirSync(out);
  const result = command('javac', ['--release', String(test.release || 21), '-g', '-Xlint:all', '-d', out, ...files], folder);
  if (test.compileError) {
    assert.notEqual(result.status, 0, `Expected compiler rejection: ${test.id}`);
    assert.match(result.stderr, new RegExp(test.compileError), test.id);
  } else {
    assert.equal(result.status, 0, `${test.id}\n${result.stderr}`);
    if (!test.compileOnly) {
      const run = command('java', ['-ea', '-cp', out, test.main || test.container || 'Check'], folder);
      if (test.runtimeError) {
        assert.notEqual(run.status, 0, `Expected runtime rejection: ${test.id}`);
        assert.match(run.stderr, new RegExp(test.runtimeError), test.id);
      } else assert.equal(run.status, 0, `${test.id}\n${run.stderr}`);
      if (test.stdout !== undefined) assert.equal(normalize(run.stdout), normalize(test.stdout), test.id);
      for (const expected of test.contains || []) assert.ok(run.stdout.includes(expected), `${test.id}: missing ${expected}`);
    }
  }
  checked++;
  console.log(`PASS ${checked}: ${test.id} [release ${test.release || 21}; ${test.compileError ? 'compiler rejection' : test.runtimeError ? 'runtime rejection' : test.compileOnly ? 'compiled' : 'compiled and ran'}]`);
}
if (startIndex === 0) assert.equal(covered.size, snippets.size, 'Every current Java fence needs a reviewed context');
console.log(`PASS: ${checked} cases, ${startIndex === 0 ? 'all' : 'partial run;'} ${covered.size} current Java fences covered; exit 0.`);
console.log('Compiler diagnostics are matched by relevant fragments, not full version-dependent text.');
console.log('No GC timing, race frequency, JMM proof, native Java 21/25 runtime or production behavior is inferred.');
console.log('Generated compiler artifacts are retained only in ignored .tmp/ for inspection.');
