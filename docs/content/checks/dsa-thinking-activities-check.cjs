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
assert.equal(data.activities.length, 73);
const published55Hash = crypto.createHash('sha256').update(JSON.stringify(data.activities.slice(0,55))).digest('hex');
assert.equal(published55Hash, 'b7485c97c4c439c81d98643fd7e639e5e092d1b1f926e6f149edbe48f6ac0715', 'published first 55 v1 grading objects must not change');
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
assert.equal(Object.keys(data.coaching).length, 73);
assert.equal(Object.keys(data.pathways).length, 73);
let wrongAnswerMessages = 0;
for (const item of data.activities) {
  const key = `${item.id}@${item.version}`;
  const coaching = data.coaching[key];
  assert(coaching && coaching.hints.length >= 2 && coaching.hints.length <= 3, `${key}: progressive coaching hints`);
  assert(new Set(coaching.hints).size === coaching.hints.length);
  assert(coaching.hints.every(hint => typeof hint === 'string' && hint.trim().length > 10));
  for (const [id, feedback] of Object.entries(coaching.feedback)) {
    const question = item.questions.find(candidate => candidate.id === id);
    assert(question && typeof feedback.incorrect === 'string' && feedback.incorrect.length > 20);
    for (const [answer,message] of Object.entries(feedback.byAnswer || {})) {
      assert(['number','select'].includes(question.kind));
      assert.notEqual(answer,String(question.expected), `${key}: wrong-answer feedback cannot key the correct answer`);
      if (question.kind === 'number') assert(Number.isFinite(Number(answer)) && String(Number(answer)) === answer);
      else assert(question.options.some(option => option.id === answer));
      assert(typeof message === 'string' && message.length > 20);
      wrongAnswerMessages++;
    }
  }
  assert.equal(Object.keys(coaching.feedback).length,item.questions.length);
  const pathway = data.pathways[key];
  assert(pathway && typeof pathway.family === 'string' && pathway.family.length);
  for (const id of pathway.followups || []) assert(activities.get(id)?.transferOf === item.id);
  for (const [skill, ids] of Object.entries(pathway.remediation || {})) {
    assert(item.skills.includes(skill) && ids.length);
    for (const id of ids) assert(activities.has(id) && activities.get(id).guideId === item.guideId);
  }
}
assert.equal(data.sourceBinding.status,'inherited-guide-ledger');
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
const priorReferenceChecks = referenceChecks;
// New fixtures use direct enumeration/simulation, independent of the methods
// named by their linked guides. Choice checks below are explicit contract checks.
const visitedChain = new Set(); let current = 'A';
while (!visitedChain.has(current)) { visitedChain.add(current); current = s(56).edges.find(edge => edge.from === current).to; }
eq(q(56,'distinct'),visitedChain.size,'cycle first visits');eq(q(56,'memory'),'linear','visited identity storage contract');
const unmatched=[];
for (const symbol of s(57).values.slice(0,-1)) { if ('(['.includes(symbol)) unmatched.push(symbol); else assert.equal(unmatched.pop(),symbol===')'?'(':'['); }
eq(q(57,'open'),unmatched.at(-1)==='['?'square':'round','unmatched opening simulation');
function balanced(symbols) { const stack=[];for(const symbol of symbols) {if('(['.includes(symbol))stack.push(symbol);else if(stack.pop()!==(symbol===')'?'(':'['))return false;}return stack.length===0; }
eq(q(57,'change'),balanced(['[','(',']',')'])?'yes':'no','changed nesting counterexample');
function leafPaths(graph,node) { const children=graph.edges.filter(edge=>edge.from===node).map(edge=>edge.to);return children.length?children.flatMap(child=>leafPaths(graph,child).map(route=>[node,...route])):[[node]]; }
eq(q(58,'height'),Math.max(...leafPaths(s(58),'A').map(route=>route.length)),'tree route enumeration');eq(q(58,'parts'),'maximum','height composition contract');
const undirected59={...s(59),edges:s(59).edges.flatMap(edge=>[{...edge,label:'1'},{from:edge.to,to:edge.from,label:'1'}])};
eq(q(59,'moves'),cheapest(undirected59,'A','E'),'unweighted simple-route enumeration');eq(q(59,'repeat'),'enqueue','single-enqueue policy');eq(q(59,'work'),'linear','stated per-node per-edge work contract');
const ready=graph=>graph.nodes.filter(node=>!graph.edges.some(edge=>edge.to===node.id)).map(node=>node.id);
eq(q(60,'start'),ready(s(60)).length===0?'none':ready(s(60))[0].toLowerCase(),'cycle ready set');
const changed60={...s(60),edges:s(60).edges.filter(edge=>!(edge.from==='C'&&edge.to==='A'))};
const ordering=['A','B','C'];
eq(q(60,'remove'),changed60.edges.every(edge=>ordering.indexOf(edge.from)<ordering.indexOf(edge.to))?'yes':'no','changed dependency ordering');
const [left61,right61]=s(61).items;
eq(q(61,'half'),Math.max(left61.start,right61.start)<Math.min(left61.end,right61.end)?'yes':'no','half-open overlap');
eq(q(61,'closed'),Math.max(left61.start,right61.start)<=Math.min(left61.end,right61.end)?'yes':'no','closed overlap');
const weightedJobs=s(62).items.map((item,index)=>({...item,pay:[2,2,7][index]}));
let maximumPay=0;
for(let mask=0;mask<1<<weightedJobs.length;mask++) {
 const selected=weightedJobs.filter((_,index)=>mask&(1<<index)).sort((a,b)=>a.start-b.start);
 if(selected.every((item,index)=>index===0||selected[index-1].end<=item.start)) maximumPay=Math.max(maximumPay,sum(selected.map(item=>item.pay)));
}
eq(q(62,'payment'),maximumPay,'weighted subset enumeration');eq(q(62,'rule'),2+2<maximumPay?'no':'yes','count-to-value counterexample');
let matchingSubsets=0;for(let mask=0;mask<1<<s(63).values.length;mask++) if(sum(s(63).values.filter((_,index)=>mask&(1<<index)))===3)matchingSubsets++;
eq(q(63,'count'),matchingSubsets,'signed subset enumeration');eq(q(63,'stop'),4+(-1)===3?'no':'yes','overshoot stop counterexample');
eq(q(64,'total'),sum([...s(64).values].sort((a,b)=>b-a).slice(0,2)),'top values reference sort');eq(q(64,'change'),'replace','retained candidate replacement contract');
function gridRoutes(cells,r=0,c=0) { if(r>=cells.length||c>=cells[0].length||cells[r][c]==='#')return 0;if(r===cells.length-1&&c===cells[0].length-1)return 1;return gridRoutes(cells,r+1,c)+gridRoutes(cells,r,c+1); }
eq(q(65,'routes'),gridRoutes(s(65).cells),'complete grid route enumeration');eq(q(65,'parts'),'add','disjoint final-move composition');
eq(q(66,'once'),Math.max(0,...s(66).rows.filter(row=>row[0]<=4).map(row=>row[1])),'single-copy subset');eq(q(66,'reuse'),Math.floor(4/s(66).rows[0][0])*s(66).rows[0][1],'repeated identical item');eq(q(66,'changed'),'copies','changed reuse contract');
eq(q(67,'first'),s(67).values.findIndex(value=>value>=2),'earliest qualifying scan');eq(q(67,'baseline'),'scan','original-order baseline');eq(q(67,'keep'),'left','earlier boundary condition');
let matches68=0, comparisons68=0;
for(let start=0;start+2<=s(68).values.length;start++){let match=true;for(let offset=0;offset<2;offset++){comparisons68++;if(s(68).values[start+offset]!=='a')match=false;}if(match)matches68++;}
eq(q(68,'matches'),matches68,'overlap enumeration');eq(q(68,'comparisons'),comparisons68,'explicit direct comparison count');eq(q(68,'baseline'),'each','all required starts contract');
const divisors69=Array.from({length:Math.abs(s(69).values[0])},(_,index)=>index+1).filter(divisor=>s(69).values.every(value=>value%divisor===0));
eq(q(69,'size'),Math.max(...divisors69),'common divisor enumeration');eq(q(69,'signed'),Math.max(...divisors69)===6?'same':'none','absolute value contract');
const changed70=[...s(70).values];changed70[2]+=5;
eq(q(70,'total'),sum(changed70.slice(2,4)),'updated inclusive range');eq(q(70,'reads'),changed70.slice(2,4).length,'direct inspected-value count');eq(q(70,'cached'),sum(changed70)!==sum(s(70).values)?'no':'yes','stale prefix counterexample');
const returns71=[1];for(let n=1;n<=3;n++)returns71.push(2*returns71.at(-1));
eq(q(71,'result'),returns71.at(-1),'iterative recurrence reference');eq(q(71,'returns'),returns71.map(value=>({1:'one',2:'two',4:'four',8:'eight'})[value]),'return order reference');eq(q(71,'smaller'),'two','direct dependency contract');
const waiting72=['A','B'];waiting72.shift();waiting72.push('C');eq(q(72,'next'),waiting72[0].toLowerCase(),'queue operation simulation');eq(q(72,'policy'),'no','changed selection contract');
eq(q(73,'cost'),cheapest(s(73),'A','B'),'signed acyclic simple routes');eq(q(73,'final'),5+(-4)<2?'no':'yes','negative-edge finalisation counterexample');
const addedReferenceChecks = referenceChecks - priorReferenceChecks;
// Plausible numeric mistakes must differ from the independently checked answer.
const numericMistakes={56:{distinct:[2,4]},58:{height:[3,5]},59:{moves:[2,4]},62:{payment:[4,11]},63:{count:[0,2]},64:{total:[13,23]},65:{routes:[0,6]},66:{once:[0,6],reuse:[3,9]},67:{first:[2,3]},68:{matches:[2,4],comparisons:[3,8]},69:{size:[3,12]},70:{total:[6,9],reads:[3,4]},71:{result:[6,16]},73:{cost:[2,7]}};
for(const [id,questions]of Object.entries(numericMistakes))for(const [question,wrongs]of Object.entries(questions))for(const wrong of wrongs) assert.notEqual(q(Number(id),question),wrong,`${id}/${question}: wrong candidate`);
const now = new Date();
const localDate = [now.getFullYear(), String(now.getMonth() + 1).padStart(2, '0'), String(now.getDate()).padStart(2, '0')].join('-');
const output={date:localDate,status:'finite-reference-and-schema-checks-passed',activities:data.activities.length,guideCoverage:knownGuides.size,questions,questionKinds:kindCounts,scenes:sceneCounts,referenceChecks,addedReferenceChecks,published55Hash,coachingOverlays:Object.keys(data.coaching).length,progressiveHints:Object.values(data.coaching).reduce((count,item)=>count+item.hints.length,0),wrongAnswerMessages,pathwayFamilies:new Set(Object.values(data.pathways).map(item=>item.family)).size,modeCounts:data.activities.reduce((counts,item)=>({...counts,[item.mode]:(counts[item.mode]||0)+1}),{}),sha256:crypto.createHash('sha256').update(raw).digest('hex'),limits:['Authored finite structured checks, not a full coding judge or proof of independent strategy generation.','Some state/choice answers are explicit contract checks; numerical examples use small independent references.','Source links are reused from the current guide ledgers; no fresh network link audit or new Java execution.','Independent/transfer activities have no preselected answer scene. Prior exposure remains unknown/self-reported.','Two five-item diagnostics sample a few behaviours; no causal efficacy, mastery or interview-readiness claim.','Original 55 version-1 grading objects are frozen; coaching and pathways are non-grading overlays outside their hashes.','No learner pilot, physical-device test, live data write or publication is claimed.']};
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
