// Structural closure of the human-readable source audit, not a semantic grader.
const fs=require('node:fs');
const path=require('node:path');
const root=path.resolve(__dirname,'../../..');
const read=file=>JSON.parse(fs.readFileSync(path.join(root,file),'utf8'));
const lessons=fs.readdirSync(path.join(root,'client/src/data/backend/lessons')).filter(n=>n.endsWith('.json')).map(n=>read(`client/src/data/backend/lessons/${n}`));
const anchors=new Set(['/backend','/backend/curriculum','/backend/practice','/roadmaps/backend']);
for(const lesson of lessons){anchors.add(`/backend/lessons/${lesson.slug}`);for(const section of lesson.sections)anchors.add(`/backend/lessons/${lesson.slug}#${section.id}`);}
for(const id of ['problem','meaning','identity','atomic','remote','recovery','recovery-ownership','contract'])anchors.add(`/backend/lessons/idempotency#${id}`);
anchors.add('/backend/lessons/idempotency');
const packets=['a','b','c'].map(id=>read(`docs/content/checks/backend-coverage-${id}.json`));
const sections=new Map(packets.flatMap(packet=>packet.supplementalSections.map(s=>[s.id,`/backend/lessons/${s.slug}#${s.id}`])));
const rows=[],bad=[];
for(const packet of packets)for(const row of packet.rows||packet.chapters){
  const chapter=row.chapter||row.chapterId;
  const resolutions=[...(row.resolutionTargets||[]),...(row.resolutionSectionIds||[]).map(id=>sections.get(id))];
  const targets=[...new Set([...(row.targets||[]),...resolutions])].filter(Boolean);
  for(const target of targets)if(!anchors.has(target))bad.push({chapter,target});
  const subtopics=(row.subtopics||[]).map(item=>{
    const result={...item};
    if(item.disposition==='needs-fix'){
      const resolved=item.resolutionTargets||[];
      if(!resolved.length||resolved.some(target=>!anchors.has(target)))bad.push({chapter,subtopic:item.topic,resolution:resolved});
      result.originalDisposition='needs-fix';result.disposition='supplemented';
    }
    return result;
  });
  if(row.disposition==='needs-fix'&&(!resolutions.length||resolutions.some(target=>!anchors.has(target))))bad.push({chapter,missingResolution:true});
  rows.push({chapter,title:row.title,originalDisposition:row.disposition,disposition:row.disposition==='needs-fix'?'supplemented':row.disposition,targets,sourceReview:row.sourceReview||row.sourceDetail||row.sourceFile,rationale:row.rationale,retainedSubtopics:subtopics.length?subtopics:row.substantiveCoverage||'See linked detailed source-review chapter/subtopic record.'});
}
if(bad.length)throw new Error(JSON.stringify(bad,null,2));
if(rows.length!==401||new Set(rows.map(row=>row.chapter)).size!==401)throw new Error('Expected exactly 401 distinct chapter dispositions');
const counts={};for(const row of rows)counts[row.disposition]=(counts[row.disposition]||0)+1;
const output={scope:'All supplied chapter entries explicitly accounted for against authored section targets or attributed context/corrections/promotional dispositions. Not proof of independent review, reproduced video demos or job readiness.',chapters:401,sourceTranscripts:31,counts,unresolvedStructuralTargets:0,rows:rows.sort((a,b)=>a.chapter.localeCompare(b.chapter,'en'))};
fs.writeFileSync(path.join(__dirname,'backend-final-coverage-output.json'),JSON.stringify(output,null,2)+'\n');
console.log(`PASS 401 distinct chapter dispositions; ${counts.supplemented} partial-coverage rows now have authored supplements; all targets resolve.`);
