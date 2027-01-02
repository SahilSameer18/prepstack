import '../../components/learning/learning.css';
import './sheets.css';
import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { dsaSheet } from '../../api/services/sheetService';
import { getDashboardSummary } from '../../api/services/userService';
import { useAuth } from '../../hooks/useAuth';

const groups = [
  { id: 'foundation', label: 'Foundations', title: 'Build your basics.', text: 'Broad topic coverage. Take time to understand each approach before adding more problems.', slugs: ['love-babbar','striver-a2z'] },
  { id: 'product', label: 'Interview preparation', title: 'Practise interview patterns.', text: 'Build on basic data structures and algorithms with focused problem solving.', slugs: ['striver-sde','neetcode-150'] },
  { id: 'revision', label: 'Rapid revision', title: 'Review the essentials.', text: 'Revisit familiar ideas. A shorter list is not a promise of interview readiness.', slugs: ['blind-75'] },
];
const descriptions = {
  'love-babbar': 'Broad practice across core data structures and algorithms.',
  'striver-a2z': 'A structured progression from basics to advanced problems.',
  'striver-sde': 'A focused collection for interview preparation.',
  'neetcode-150': 'Problems organized around common approaches.',
  'blind-75': 'A compact collection for focused revision.',
};
const fallback = [
  ['love-babbar','Love Babbar DSA Sheet'], ['striver-a2z','Striver A2Z Sheet'],
  ['striver-sde','Striver SDE Sheet'], ['neetcode-150','NeetCode 150'], ['blind-75','Blind 75'],
].map(([slug,name])=>({slug,name}));

export default function Sheets() {
  const {user,loading:authLoading}=useAuth();
  const owner=user?._id||user?.id;
  const [query,setQuery]=useState('');
  const [category,setCategory]=useState('all');
  const [retry,setRetry]=useState(0);
  const [state,setState]=useState({status:'loading',sheets:[]});
  const [progress,setProgress]=useState({owner:null,status:'loading',sheets:{}});
  useEffect(()=>{
    let current=true;
    dsaSheet().then(reply=>{if(current)setState({status:'ready',sheets:reply.data||[]});})
      .catch(()=>{if(current)setState({status:'error',sheets:fallback});});
    return ()=>{current=false;};
  },[retry]);
  useEffect(()=>{
    if(!owner||authLoading)return undefined;
    let current=true;
    getDashboardSummary().then(reply=>{if(current)setProgress({owner,status:'ready',sheets:Object.fromEntries((reply.data?.dsaSheets||[]).map(row=>[row.sheet.slug,{solved:row.solved,total:row.total}]))});})
      .catch(()=>{if(current)setProgress({owner,status:'error',sheets:{}});});
    return ()=>{current=false;};
  },[owner,authLoading]);
  const matches=state.sheets.filter(sheet=>`${sheet.name} ${(sheet.tags||[]).join(' ')}`.toLowerCase().includes(query.trim().toLowerCase()));
  const progressReady=!authLoading&&owner&&progress.owner===owner&&progress.status==='ready';
  const entries=state.sheets.reduce((n,sheet)=>n+(sheet.totalProblems||0),0);
  function row(sheet){
    const saved=progressReady?progress.sheets[sheet.slug]:null;
    return <Link key={sheet.slug} to={`/dsa/${sheet.slug}`} className="ds-sheet-row"><h3>{sheet.name}</h3><p className="ds-sheet-reason">{descriptions[sheet.slug]||sheet.description}</p><span>{state.status==='ready'&&Number.isFinite(sheet.totalProblems)?`${sheet.totalProblems} problems`:'Count unavailable'}</span>{owner&&<span className="ds-row-progress">{saved?`${saved.solved} of ${saved.total} solved`:progressReady?'No progress summary':progress.owner===owner&&progress.status==='error'?'Progress unavailable':'Loading progress…'}</span>}<span className="ds-row-open">Open sheet →</span></Link>;
  }
  const known=new Set(groups.flatMap(group=>group.slugs));
  return <main className="learning-surface ds-ledger mx-auto max-w-7xl"><header className="ds-directory-header"><p className="learning-eyebrow">DSA Sheets</p><h1>Choose your practice track.</h1><p>Build your foundations, prepare for interviews, or revise the essentials.</p></header>
    <div className="ds-directory-tools"><label><span className="sr-only">Search sheets or patterns</span><input type="search" placeholder="Search sheets" value={query} onChange={event=>setQuery(event.target.value)} /></label><div role="group" aria-label="Filter sheets">{[{id:'all',label:'All sheets'},...groups].map(group=><button type="button" key={group.id} aria-pressed={category===group.id} onClick={()=>setCategory(group.id)}>{group.label}</button>)}</div></div>
    {state.status==='loading'?<p role="status" className="ds-message">Loading the sheet library…</p>:<>
      {state.status==='error'&&<div role="alert" className="ds-message"><p>Live sheet details are unavailable. You can still open a sheet; counts and progress are not estimated.</p><button type="button" onClick={()=>{setState(previous=>({...previous,status:'loading'}));setRetry(value=>value+1);}}>Try again</button></div>}
      {groups.filter(group=>category==='all'||group.id===category).map(group=>{
        const sheets=group.slugs.flatMap(slug=>matches.filter(sheet=>sheet.slug===slug));
        if(!sheets.length)return null;
        return <section key={group.id} className="ds-track"><div className="ds-track-intro"><p className="learning-eyebrow">{group.label}</p><h2>{group.title}</h2><svg className="ds-track-route" aria-hidden="true" viewBox="0 0 160 24"><path d="M10 12h140" /><circle cx="10" cy="12" r="5" /><circle cx="56" cy="12" r="5" /><circle cx="103" cy="12" r="5" /><circle cx="150" cy="12" r="5" /></svg><p>{group.text}</p></div><div className="ds-track-sheets"><div className="ds-sheet-columns" aria-hidden="true"><span>Sheet</span><span>Why this sheet</span><span>Size</span><span /></div>{sheets.map(row)}</div></section>;
      })}
      {category==='all'&&matches.filter(sheet=>!known.has(sheet.slug)).map(row)}
      {!matches.some(sheet=>category==='all'||groups.find(group=>group.id===category)?.slugs.includes(sheet.slug))&&<p role="status" className="ds-message">No sheets match. Try another search or choose All sheets.</p>}
      <footer className="ds-directory-footer"><p>{state.status==='ready'?`${entries.toLocaleString('en-IN')} listed problems across ${state.sheets.length} sheets. `:''}The same problem can appear in more than one sheet.</p><p>Want help choosing an approach? <Link to="/dsa/thinking">Explore DSA Thinking →</Link></p></footer>
    </>}
  </main>;
}
