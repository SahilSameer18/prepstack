// Read-only content/identity review plus finite contract checks. This does not
// substitute for independent human review of every technical claim.
const fs = require('node:fs');
const path = require('node:path');
const assert = require('node:assert/strict');
const { pathToFileURL } = require('node:url');
const { createHash } = require('node:crypto');
const root = path.resolve(__dirname, '../../..');
const read = file => JSON.parse(fs.readFileSync(path.join(root,file),'utf8'));
const hash = file => createHash('sha256').update(fs.readFileSync(path.join(root,file))).digest('hex');

(async () => {
  const baseline=read('docs/content/checks/phase93-refinement-plan-output.json');
  const data=read('server/src/shared/content/dsaThinkingActivities.json');
  assert.equal(hash('client/src/data/dsaThinkingActivities.json'),hash('server/src/shared/content/dsaThinkingActivities.json'));
  const guides=[];
  for(const previous of baseline.guides){
    const guide=(await import(pathToFileURL(path.join(root,previous.source)))).default;
    assert.equal(hash(previous.source),previous.sha256,'Released guide content changed: '+previous.id);
    assert.deepEqual(guide.tasks.map(task=>task.id),previous.taskIds);
    assert.deepEqual(guide.subpatterns.map(unit=>unit.id),previous.variationIds);
    for(const key of ['title','goal','baseline'])assert.ok(guide[key],previous.id+' '+key);
    assert.ok(guide.reasoning.length && guide.terms.length && guide.sources.length);
    const units=guide.subpatterns.map(unit=>{
      for(const field of ['when','think','why','fails','costs'])assert.ok(unit[field],previous.id+'/'+unit.id+' '+field);
      assert.ok(unit.example.code && unit.example.trace.steps.length);
      for(const step of unit.example.trace.steps){assert.equal(step.cells.length,unit.example.trace.columns.length);assert.ok(step.focus.every(index=>index>=0&&index<unit.example.values.length));}
      return {id:unit.id,disposition:'Keep',reason:'Conditions, reasoning, failure cases, costs, Java and finite trace retained; shared presentation/reset/copy improvements apply.',traceSteps:unit.example.trace.steps.length,technicalEvidence:'Exact authored Java and independent finite reference checkers; not exhaustive proof or human learner review'};
    });
    guides.push({id:previous.id,source:previous.source,sha256:previous.sha256,disposition:'Restructure',reason:'Keep authored depth and source identity; clearer guide navigation, prose rendering, Java copy and reset.',scene:previous.id==='graph-traversal'?'Existing trace plus added queue/component walkthrough':'Authored manually stepped values/text trace; no claim of full structure simulation',variations:units,tasks:guide.tasks.map(task=>({id:task.id,disposition:'Keep',assessment:'Original self-review; not automatically graded'}))});
  }
  const activities=data.activities.map(item=>{
    const old=baseline.activities.find(entry=>entry.id===item.id);
    assert.ok(old);assert.equal(item.version,old.version);assert.deepEqual(item.questions.map(q=>q.id),old.questionIds);
    assert.ok(data.coaching[item.id+'@'+item.version].hints.length);
    return {id:item.id,version:item.version,disposition:'Keep',mode:item.mode,questions:item.questions.map(q=>({id:q.id,kind:q.kind,skills:q.skills||item.skills.slice(0,1),disposition:'Keep',feedback:!!q.feedback.correct&&!!q.feedback.incorrect})),hints:data.coaching[item.id+'@'+item.version].hints.length};
  });
  const report={status:'All retained units inventoried; finite contracts verified. Independent technical and learner review not claimed.',guides:guides.length,variations:guides.reduce((n,g)=>n+g.variations.length,0),selfReviewTasks:guides.reduce((n,g)=>n+g.tasks.length,0),checkedActivities:activities.length,questions:activities.reduce((n,a)=>n+a.questions.length,0),checks:['Stable source hashes/IDs/versions','Conditions/proof/limits/costs/code and finite trace fields','Client and canonical server activity mirror','Existing Java reference check outputs recorded separately'],guideLedger:guides,activityLedger:activities,limits:['Sources retained; no claim of fresh primary-source review of all old claims.','Static/value trace alternatives remain where no full structural simulation exists.','No human learning outcomes, physical-device or production check asserted.']};
  assert.equal(report.guides,35);assert.equal(report.variations,125);assert.equal(report.selfReviewTasks,105);assert.equal(report.checkedActivities,73);assert.equal(report.questions,132);
  fs.writeFileSync(path.join(__dirname,'phase93-content-audit.json'),JSON.stringify(report,null,2)+'\n');
  console.log(JSON.stringify({guides:report.guides,variations:report.variations,selfReviewTasks:report.selfReviewTasks,activities:report.checkedActivities,questions:report.questions,sourceIdentity:'Preserved'}));
})().catch(error=>{console.error(error);process.exitCode=1;});
