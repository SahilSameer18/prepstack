import { Link } from 'react-router-dom';

export default function SheetHeader({meta,name,totalProblems,totalSolvedCount,progressPercentage,byLevel,hasNext,onContinue,progressStatus='guest',pending=false}) {
  const known=progressStatus==='ready';
  const finished=known&&!pending&&totalProblems>0&&totalSolvedCount===totalProblems;
  return <header className="ds-detail-header"><h1>{name}</h1><p className="ds-description">{meta.description}</p><div className="ds-header-actions">
    {hasNext&&<button type="button" onClick={onContinue} className="dt-primary amber-specular-button">{known&&totalSolvedCount>0?'Continue to next unsolved problem':'Start the first problem'} →</button>}
    <Link to="/my-plan" className="ds-secondary">Plan in My Plan</Link>
    {meta.sourceUrl&&meta.sourceUrl!=='#'&&<a href={meta.sourceUrl} target="_blank" rel="noopener noreferrer">Source: {meta.sourceName} ↗</a>}
  </div><div className="ds-progress-strip"><div><p>{finished?'Sheet complete':known?'Your progress':progressStatus==='guest'?'Your progress · Sign in to save progress':progressStatus==='error'?'Progress unavailable':'Loading your progress…'}</p>{!known&&<div className="ds-progress-empty" aria-hidden="true" />}{known&&<><progress aria-label="Sheet progress" max={totalProblems||1} value={totalSolvedCount} /><span>{totalSolvedCount} of {totalProblems} solved · {progressPercentage}%{pending?' · Saving…':''}</span></>}</div><span>{totalProblems} problems</span><dl>{['Easy','Medium','Hard'].map(level=><div key={level} data-level={level}><dt>{level}</dt><dd>{known?`${byLevel[level].solved} / `:''}{byLevel[level].total}</dd></div>)}</dl></div>
  </header>;
}
