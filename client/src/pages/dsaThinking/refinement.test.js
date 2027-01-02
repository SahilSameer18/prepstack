import { describe, expect, it } from 'vitest';
import { windowTrace, componentTrace } from './discoveryModel';
import { learningEvidence, attemptLabel } from './learningEvidence';
import { activityById } from './activities';

describe('finite teaching traces', () => {
  it('matches independent window sums, including negative totals and every valid size', () => {
    for (let n=1; n<=10; n++) for (let seed=0; seed<20; seed++) {
      const values = Array.from({length:n},(_,i)=>(seed*7+i*11)%19-9);
      for (let k=1; k<=n; k++) {
        const trace=windowTrace(values,k);
        const sums=Array.from({length:n-k+1},(_,start)=>values.slice(start,start+k).reduce((a,b)=>a+b,0));
        expect(trace.map(step=>step.sum)).toEqual(sums);
        expect(trace.map(step=>step.best)).toEqual(sums.map((_,i)=>Math.max(...sums.slice(0,i+1))));
      }
    }
    expect(windowTrace([2,5,1,3,4],3).map(step=>step.sum)).toEqual([8,9,8]);
    expect(()=>windowTrace([1],0)).toThrow();
    expect(()=>windowTrace([Number.MAX_SAFE_INTEGER,1],2)).toThrow();
  });
  it('keeps queue entries discovered exactly once and counts disconnected components', () => {
    for(let mask=0;mask<64;mask++) {
      const graph=Array.from({length:4},()=>[]); let bit=0;
      for(let a=0;a<4;a++)for(let b=a+1;b<4;b++,bit++)if(mask & (1<<bit)){graph[a].push(b);graph[b].push(a);}
      const groups=new Set(); const labels=Array.from({length:4},(_,i)=>i);
      for(let pass=0;pass<4;pass++)for(let a=0;a<4;a++)for(const b of graph[a]){const min=Math.min(labels[a],labels[b]);const old=Math.max(labels[a],labels[b]);for(let i=0;i<4;i++)if(labels[i]===old)labels[i]=min;}
      labels.forEach(label=>groups.add(label));
      const trace=componentTrace(graph);
      expect(trace.at(-1).count).toBe(groups.size);
      expect(trace.at(-1).seen).toHaveLength(4);
      for(const step of trace){expect(new Set(step.queue).size).toBe(step.queue.length);expect(step.queue.every(node=>step.seen.includes(node))).toBe(true);}
    }
    expect(()=>componentTrace([[1],[]])).toThrow();
    expect(componentTrace([]).at(-1).count).toBe(0);
  });
});

describe('honest learning evidence',()=>{
  const activity=activityById('reasoning-001');
  const attempt=(overrides={})=>({attemptId:'one',activityId:activity.id,contentVersion:activity.version,status:'completed',completedAt:'2027-01-01',result:{assistance:'independent',checks:[{questionId:'position',correct:true}]},...overrides});
  it('uses only matching question/version evidence and does not infer broad activity skills',()=>{
    const rows=learningEvidence([attempt()]);
    expect(rows.find(row=>row.skill==='T02').label).toBe('Checked independently');
    expect(rows.find(row=>row.skill==='T01').label).toBe('Not assessed yet');
    expect(learningEvidence([attempt({contentVersion:999})]).every(row=>!row.attempt)).toBe(true);
  });
  it('does not let a prior correct answer hide a newer missed check or invent help status',()=>{
    const later=attempt({attemptId:'two',completedAt:'2027-01-02',result:{assistance:'hinted',checks:[{questionId:'position',correct:false}]}});
    expect(learningEvidence([attempt(),later]).find(row=>row.skill==='T02').label).toBe('Attempted; revisit this step');
    expect(attemptLabel(attempt({result:{assistance:'hinted'}}))).toBe('Checked with help');
    expect(attemptLabel(attempt({result:{}}))).toBe('Checked; help status unavailable');
  });
});
