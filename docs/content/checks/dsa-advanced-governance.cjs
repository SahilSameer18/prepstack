const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { sourceVersion } = require('./dsa-advanced-check.cjs');
const root = path.resolve(__dirname,'../../..');
function checkAdvancedBatch(batch) {
  assert.equal(batch.phase,'4.3–4.4');
  assert.equal(batch.status,'development-only');
  assert.deepEqual(batch.sources,sourceVersion(),'Advanced source checks are stale');
  assert.ok(fs.existsSync(path.join(root,batch.sourceNotes)));
  const report=JSON.parse(fs.readFileSync(path.join(root,batch.executionReport),'utf8'));
  assert.deepEqual(report.sources,batch.sources);
  assert.deepEqual(batch.guides,report.guides);
  assert.equal(report.workedResults,66);
  assert.equal(batch.guides.length,20);
  assert.equal(new Set(batch.guides.flatMap(guide=>guide.tasks)).size,60);
  assert.deepEqual(batch.checks,{execution:'passed',selfReview:'passed',independentReview:'pending',release:'hold'});
}
module.exports={checkAdvancedBatch};
