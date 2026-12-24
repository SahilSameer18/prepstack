// Keep the development batch separate from reviewed Notes and its old fixture.
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { sourceVersion } = require('./dsa-linear-check.cjs');
const root = path.resolve(__dirname, '../../..');

function checkLinearBatch(batch) {
  assert.equal(batch.phase, '4.2');
  assert.equal(batch.status, 'development-only');
  assert.ok(fs.existsSync(path.join(root, batch.sourceNotes)));
  assert.deepEqual(batch.sources, sourceVersion(), 'Linear-guide source checks are stale');
  const report = JSON.parse(fs.readFileSync(path.join(root, batch.executionReport), 'utf8'));
  assert.deepEqual(report.sources, batch.sources, 'Linear Java report is stale');
  assert.equal(report.workedResults, 59);
  assert.equal(batch.guides.length, 15);
  assert.equal(new Set(batch.guides.map(guide => guide.id)).size, 15);
  assert.deepEqual(batch.guides.map(({ id, version, sha256, subpatterns, tasks }) => ({ id, version, sha256, subpatterns, tasks })), report.guides, 'Guide versions do not match execution');
  for (const guide of batch.guides) {
    assert.ok(guide.claims.length && guide.sources.length, 'Missing scoped source review');
    for (const source of guide.sources) assert.equal(new URL(source.url).protocol, 'https:');
    assert.deepEqual(guide.checks, {
      execution: 'passed', selfReview: 'passed', independentReview: 'pending', release: 'hold',
    }, 'Development checks cannot grant publication');
  }
  assert.equal(batch.guides.flatMap(guide => guide.subpatterns).length, 59);
  assert.equal(new Set(batch.guides.flatMap(guide => guide.tasks)).size, 45);
}

module.exports = { checkLinearBatch };
