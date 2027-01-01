// Finite authored fixtures, independent small references and schema checks.
// No network, database, Java execution or learner-code evaluation.
const fs = require('node:fs');
const path = require('node:path');
const assert = require('node:assert/strict');
const crypto = require('node:crypto');
const { pathToFileURL } = require('node:url');
const root = path.resolve(__dirname, '../../..');
const canonicalPath = path.join(root, 'server/src/shared/content/dsaThinkingActivities.json');
const mirrorPath = path.join(root, 'client/src/data/dsaThinkingActivities.json');
const raw = fs.readFileSync(canonicalPath, 'utf8');
assert.equal(raw, fs.readFileSync(mirrorPath, 'utf8'), 'client mirror must match canonical content');
const data = JSON.parse(raw);
const catalog = JSON.parse(fs.readFileSync(path.join(root, 'client/src/data/dsaThinkingCatalog.json'), 'utf8'));
const knownGuides = new Set(catalog.patterns.map(item => item.id));
const activities = new Map(data.activities.map(item => [item.id, item]));
assert.equal(data.schemaVersion, 1);
assert.equal(activities.size, data.activities.length);
assert.equal(data.activities.length, 55);
assert.equal(new Set(data.activities.map(item => item.guideId)).size, 35);
let questions = 0;
const kindCounts = {};
const sceneCounts = {};
function scene(value) {
  assert(value && typeof value.kind === 'string');
  sceneCounts[value.kind] = (sceneCounts[value.kind] || 0) + 1;
  if (value.kind === 'sequence' || value.kind === 'stack') {
    assert(Array.isArray(value.values) && value.values.length <= 24);
    assert(value.values.every(item => typeof item === 'string' || Number.isFinite(item)));
    if (value.range) {
      assert(value.range.length === 2 && value.range.every(Number.isInteger));
      assert(value.range[0] >= 0 && value.range[0] < value.range[1] && value.range[1] <= value.values.length);
    }
    for (const marker of value.markers || []) assert(Number.isInteger(marker.index) && marker.index >= 0 && marker.index < value.values.length && marker.label);
  } else if (['graph', 'tree', 'list'].includes(value.kind)) {
    assert(value.nodes.length <= 20 && value.edges.length <= 50);
    const ids = new Set(value.nodes.map(node => node.id));
    assert.equal(ids.size, value.nodes.length);
    for (const edge of value.edges) assert(ids.has(edge.from) && ids.has(edge.to));
  } else if (value.kind === 'grid') {
    assert(value.cells.length > 0 && value.cells.length <= 16);
    assert(value.cells.every(row => row.length === value.cells[0].length && row.length <= 16));
  } else if (value.kind === 'table') {
    assert(value.columns.length > 0 && value.columns.length <= 16);
    assert(value.rows.length <= 24 && value.rows.every(row => row.length === value.columns.length));
  } else if (value.kind === 'intervals') {
    assert(value.items.length <= 16);
    for (const interval of value.items) assert(Number.isFinite(interval.start) && Number.isFinite(interval.end) && interval.start <= interval.end);
  } else throw new Error(`Unknown scene ${value.kind}`);
}
for (const item of data.activities) {
  assert(/^reasoning-\d{3}$/.test(item.id));
  assert(knownGuides.has(item.guideId));
  assert(Number.isInteger(item.version) && item.version >= 1);
  assert(['guided', 'independent', 'transfer', 'diagnostic'].includes(item.mode));
  assert(['activity', 'bridge', 'diagnostic'].includes(item.kind));
  assert(item.title && item.prompt && item.explanation && item.next);
  assert(item.constraints.length > 0 && item.hints.length > 0 && item.questions.length > 0);
  assert(item.skills.every(skill => /^T(?:0[1-9]|1[0-3])$/.test(skill)));
  assert.equal(new Set(item.questions.map(question => question.id)).size, item.questions.length);
  scene(item.scene);
  for (const frame of item.frames || []) { assert(frame.explanation); scene(frame.scene); }
  if (item.mode === 'independent' || item.mode === 'transfer') {
    assert(!item.scene.range && !item.scene.markers, `${item.id}: no preselected answer range/pointer`);
  }
  for (const source of item.sources) assert(source.title && new URL(source.url).protocol === 'https:');
  if (item.transferOf) assert(activities.has(item.transferOf));
  for (const question of item.questions) {
    questions++;
    kindCounts[question.kind] = (kindCounts[question.kind] || 0) + 1;
    assert(question.id && question.prompt && question.feedback.correct && question.feedback.incorrect);
    if (question.skills) assert(question.skills.every(skill => item.skills.includes(skill)));
    if (question.kind === 'number') assert(Number.isFinite(question.expected));
    else {
      assert(['select', 'multi', 'order'].includes(question.kind));
      const ids = new Set(question.options.map(option => option.id));
      assert.equal(ids.size, question.options.length);
      assert(question.options.every(option => option.label));
      if (question.kind === 'select') assert(ids.has(question.expected));
      else {
        assert(Array.isArray(question.expected) && new Set(question.expected).size === question.expected.length);
        assert(question.expected.every(id => ids.has(id)));
      }
    }
  }
}
function q(id, question) { return activities.get(`reasoning-${String(id).padStart(3, '0')}`).questions.find(item => item.id === question).expected; }
function s(id) { return activities.get(`reasoning-${String(id).padStart(3, '0')}`).scene; }
function sum(values) { return values.reduce((a,b) => a+b, 0); }
function windows(values, length) { return Array.from({ length: values.length-length+1 }, (_, i) => sum(values.slice(i,i+length))); }
function shortest(values, target) {
  let best = Infinity;
  for (let start=0;start<values.length;start++) for (let end=start+1;end<=values.length;end++) if (sum(values.slice(start,end))>=target) best=Math.min(best,end-start);
  return best;
}
function componentCount(graph, excluded = -1) {
  const seen=new Set(); let count=0;
  for (const node of graph.nodes) {
    if(seen.has(node.id)) continue; count++; const stack=[node.id]; seen.add(node.id);
    while(stack.length) { const current=stack.pop(); graph.edges.forEach((edge,i) => { if(i===excluded)return; const next=edge.from===current?edge.to:edge.to===current?edge.from:null; if(next!==null&&!seen.has(next)){seen.add(next);stack.push(next);} }); }
  }
  return count;
}
function cheapest(graph, start, target) {
  let best=Infinity;
  function visit(node,cost,seen) { if(node===target){best=Math.min(best,cost);return;} for(const edge of graph.edges)if(edge.from===node&&!seen.has(edge.to)){visit(edge.to,cost+Number(edge.label),new Set([...seen,edge.to]));} }
  visit(start,0,new Set([start])); return best;
}
function minimumCoins(coins, amount) {
  let frontier=new Set([0]); const seen=new Set([0]);
  for(let depth=0;frontier.size;depth++) { if(frontier.has(amount))return depth;const next=new Set();for(const value of frontier)for(const coin of coins){const candidate=value+coin;if(candidate<=amount&&!seen.has(candidate)){seen.add(candidate);next.add(candidate);}}frontier=next; }
  return -1;
}
let referenceChecks=0;
function eq(actual, expected, name) { assert.deepEqual(actual,expected,name);referenceChecks++; }
eq(q(1,'position'),s(1).values.indexOf(7),'first match');
eq(q(2,'needed'),8-s(2).values[0],'complement');
eq(q(3,'total'),sum([3,1,4,2].slice(1,4)),'range total');
eq(q(4,'sum'),s(4).values[0]+s(4).values.at(-1),'endpoint sum');
eq(q(5,'length'),s(5).values.filter(Boolean).length,'stable filter length');
eq(q(6,'next'),windows(s(6).values,3)[1],'next window');
eq(q(6,'best'),Math.max(...windows(s(6).values,3)),'best fixed window');
for(const [index,frame]of activities.get('reasoning-006').frames.entries())eq(sum(frame.scene.values.slice(...frame.scene.range)),[7,12,11,15][index],'authored frame total');
eq(q(7,'length'),shortest(s(7).values,5),'shortest nonnegative range');
eq(q(8,'rank'),[...s(8).values].sort((a,b)=>a-b)[2],'third value');
eq(q(9,'first'),s(9).values.findIndex(value=>value>=4),'lower boundary');
eq(q(9,'last'),s(9).values.findLastIndex(value=>value<=4),'upper boundary');
eq(q(11,'wait'),s(11).values.slice(2).findIndex(value=>value>s(11).values[1])+1,'warmer wait');
eq(q(12,'count'),2,'closed interval union count');
const schedule=s(13).items;let maximumActivities=0;
for(let bits=0;bits<(1<<schedule.length);bits++){const chosen=schedule.filter((_,i)=>bits&(1<<i)).sort((a,b)=>a.start-b.start);if(chosen.every((item,i)=>i===0||chosen[i-1].end<=item.start))maximumActivities=Math.max(maximumActivities,chosen.length);}
eq(q(13,'count'),maximumActivities,'independent schedule enumeration');
let greatest=-Infinity;for(let i=0;i<s(14).values.length;i++)for(let j=i+1;j<=s(14).values.length;j++)greatest=Math.max(greatest,sum(s(14).values.slice(i,j)));
eq(q(14,'best'),greatest,'nonempty max segment');
eq(q(15,'order'),['1','2','3','6','5','4'],'clockwise boundary');
eq(q(16,'head'),Number(s(16).nodes.at(-1).label),'reversed head');
eq(q(17,'suffix'),sum(s(17).rows.slice(1).map(row=>row[1])),'suffix sum');
eq(q(17,'base'),0,'empty suffix');
eq(q(18,'count'),2**2,'all subsets');
const tree=s(19);const height=node=>1+Math.max(0,...tree.edges.filter(edge=>edge.from===node).map(edge=>height(edge.to)));
eq(q(19,'height'),height('5'),'tree height');eq(q(19,'sum'),sum(tree.nodes.map(node=>Number(node.label))),'tree sum');
eq(q(20,'level'),['D','E'],'second depth');eq(q(21,'path'),['eight','three','six'],'BST path');
eq([...q(22,'largest')].sort(),[...s(22).values].sort((a,b)=>b-a).slice(0,2).map(String).sort(),'retained top two');
eq(q(24,'groups'),componentCount(s(24)),'all components');
const incoming=new Set(s(25).edges.map(edge=>edge.to));eq(q(25,'ready'),s(25).nodes.filter(node=>!incoming.has(node.id)).map(node=>node.id),'ready tasks');
eq(q(26,'cost'),cheapest(s(26),'A','C'),'weighted path');
eq(q(27,'groups'),componentCount(s(27)),'groups after unions');
const triangle=s(28);let minTree=Infinity;
for(let bits=0;bits<(1<<triangle.edges.length);bits++){const edges=triangle.edges.filter((_,i)=>bits&(1<<i));if(edges.length===triangle.nodes.length-1&&componentCount({...triangle,edges})===1)minTree=Math.min(minTree,sum(edges.map(edge=>Number(edge.label))));}
eq(q(28,'total'),minTree,'spanning tree subset enumeration');
const bridgeIds=['ab','bc','ca','cd'];eq(q(29,'bridge'),s(29).edges.flatMap((_,i)=>componentCount(s(29),i)>componentCount(s(29))?[bridgeIds[i]]:[]),'remove-edge bridge oracle');
eq(q(30,'count'),minimumCoins(s(30).values,6),'coin count BFS');
const items=s(31).rows;let bestValue=0;for(let bits=0;bits<(1<<items.length);bits++){const selected=items.filter((_,i)=>bits&(1<<i));if(sum(selected.map(row=>row[1]))<=3)bestValue=Math.max(bestValue,sum(selected.map(row=>row[2])));}
eq(q(31,'best'),bestValue,'0/1 subset oracle');eq(q(32,'xor'),5^3,'xor');eq(q(32,'ones'),[...Number(5).toString(2)].filter(bit=>bit==='1').length,'set bits');
let gcd=1;for(let d=1;d<=18;d++)if(18%d===0&&30%d===0)gcd=d;eq(q(33,'gcd'),gcd,'divisor enumeration');
const text=s(34).values.join('');eq(q(34,'starts'),Array.from({length:text.length},(_,i)=>i).filter(i=>text.slice(i,i+3)==='aba').map(String),'overlapping exact search');
const updated=[...s(35).values];updated[1]+=4;eq(q(35,'changed'),updated[1],'point update');eq(q(35,'range'),sum(updated.slice(1,3)),'updated range');
for(const [id,key,expected]of [[36,'value',3+2],[38,'total',2*3],[39,'value',s(39).values[1]],[41,'result',3*2],[42,'total',sum(s(42).values.slice(0,2))],[43,'visits',s(43).values.length],[44,'count',s(44).values.filter(x=>x===7).length]])eq(q(id,key),expected,'foundation arithmetic');
eq(q(46,'best'),Math.max(...windows(s(46).values,2)),'negative fixed range');eq(q(47,'length'),shortest(s(47).values,5),'negative shortest range');
eq(q(48,'count'),s(48).values.reduce((count,x,i)=>count+s(48).values.slice(i+1).filter(y=>x+y===8).length,0),'distinct position pairs');
eq(q(50,'total'),sum(s(50).values.slice(1,4)),'unlabelled range');eq(q(51,'position'),s(51).values.indexOf(1),'original unsorted position');
eq(q(52,'coins'),minimumCoins(s(52).values,8),'changed coin system');eq(q(53,'cost'),cheapest(s(53),'A','D'),'weighted transfer');
eq(q(54,'trace'),2+3*2,'diagnostic A trace');eq(q(54,'boundary'),Math.max(-3,-1),'diagnostic A boundary');eq(q(55,'trace'),3+2*2,'diagnostic B trace');eq(q(55,'boundary'),Math.max(-4,-2),'diagnostic B boundary');
const now = new Date();
const localDate = [now.getFullYear(), String(now.getMonth() + 1).padStart(2, '0'), String(now.getDate()).padStart(2, '0')].join('-');
const output={date:localDate,status:'finite-reference-and-schema-checks-passed',activities:data.activities.length,guideCoverage:knownGuides.size,questions,questionKinds:kindCounts,scenes:sceneCounts,referenceChecks,sha256:crypto.createHash('sha256').update(raw).digest('hex'),limits:['Authored finite structured checks, not a full coding judge or proof of independent strategy generation.','Some state/choice answers are explicit contract checks; numerical examples use small independent references.','Source links are reused from the current guide ledgers; no fresh network link audit or new Java execution.','Eight independent/transfer activities have no preselected answer scene. Prior exposure remains unknown/self-reported.','Two five-item diagnostics sample a few behaviours; no causal efficacy, mastery or interview-readiness claim.','No learner pilot, physical-device test, live data write or publication is claimed.']};
async function finish() {
  const sourcesByGuide = new Map();
  for (const guideId of new Set(data.activities.map(item => item.guideId))) {
    const candidates = ['linear', 'advanced'].map(folder => path.join(root, `client/src/pages/dsaThinking/content/${folder}/${guideId}.js`));
    const file = candidates.find(candidate => fs.existsSync(candidate));
    assert(file, `missing source guide ${guideId}`);
    const { default: guide } = await import(pathToFileURL(file).href);
    sourcesByGuide.set(guideId, new Set(guide.sources.map(source => `${source.title}|${source.url}`)));
  }
  for (const activity of data.activities) for (const source of activity.sources) assert(sourcesByGuide.get(activity.guideId).has(`${source.title}|${source.url}`), `unrecorded source in ${activity.id}`);
  output.sourceBindingCheck = 'Every activity reference matches its existing canonical guide; URLs were not freshly fetched.';
  fs.writeFileSync(path.join(__dirname,'dsa-thinking-activities-output.json'),JSON.stringify(output,null,2)+'\n');
  console.log(`Activities OK: ${data.activities.length}, ${questions} questions, ${referenceChecks} finite independent/reference checks; all 35 guides covered.`);
}
finish().catch(error => { console.error(error); process.exitCode = 1; });
