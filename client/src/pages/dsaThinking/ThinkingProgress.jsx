import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../../hooks/useAuth';
import { thinkingService } from '../../api/services/thinkingService';
import { activityById } from './activities';
import { attemptLabel, learningEvidence } from './learningEvidence';

export default function ThinkingProgress() {
  const { user, loading } = useAuth();
  const owner = user?._id || user?.id;
  const [retry, setRetry] = useState(0);
  const [filter, setFilter] = useState('all');
  const [state, setState] = useState({ owner: null, status: 'loading', attempts: [], recommendations: [] });
  useEffect(() => {
    if (!owner || loading) return undefined;
    let current = true;
    Promise.allSettled([thinkingService.progress(), thinkingService.recommendations()]).then(([history, ideas]) => {
      if (!current) return;
      setState({ owner, status: history.status === 'fulfilled' ? 'ready' : 'error', attempts: history.status === 'fulfilled' ? history.value.data.attempts : [], recommendations: ideas.status === 'fulfilled' ? ideas.value.data.recommendations : [], note: history.status === 'fulfilled' ? history.value.data.note : '' });
    });
    return () => { current = false; };
  }, [owner, loading, retry]);
  const ready = !loading && state.owner === owner && state.status === 'ready';
  const evidence = ready ? learningEvidence(state.attempts) : [];
  const attempts = ready ? state.attempts.filter(attempt => filter === 'all' || (filter === 'unfinished' ? attempt.status !== 'completed' : filter === 'independent' ? attempt.result?.assistance === 'independent' : ['hinted','solution-seen'].includes(attempt.result?.assistance))) : [];
  return <article className="dt-progress-page">
    <Link className="dt-back" to="/dsa/thinking">← DSA Thinking</Link><h1>Your learning evidence.</h1>
    <p className="dt-intro">See what was checked and choose what to try next. These results stay separate from sheet solves and coding tests.</p>
    {!owner && !loading ? <section className="dt-empty"><h2>Try an activity first.</h2><p>Reading and practice are open. Sign in when you want checked answers saved to your account.</p><Link to="/dsa/practice" className="dt-primary amber-specular-button">Choose an activity →</Link><Link to="/login?returnTo=%2Fdsa%2Fthinking%2Fprogress" className="dt-inline-action">Sign in to see saved attempts</Link></section> : !ready && (state.owner !== owner || state.status === 'loading') ? <p role="status" className="py-8 text-muted">Loading your saved practice…</p> : !ready ? <div role="alert" className="dt-empty"><p>We could not load your saved practice. Your earlier work has not been removed.</p><button className="dt-secondary" onClick={() => { setState(previous => ({ ...previous, status: 'loading' })); setRetry(value => value + 1); }}>Try again</button></div> : <>
      {state.recommendations.map(item => <section key={item.activityId} className="dt-next-practice"><div><h2>A useful next step</h2><p>{item.reason}</p></div><Link to={item.url} className="dt-secondary">{item.title} →</Link></section>)}
      {state.attempts.length > 0 && <section className="dt-evidence"><h2>What your checked answers show</h2><p className="dt-subtle">The latest matching question check is shown for each skill. One answer does not prove mastery.</p><div className="dt-evidence-rows">{evidence.map(row => <div key={row.skill}><h3>{row.title}</h3><span>{row.label}</span>{row.attempt ? <Link to={`/dsa/practice/${row.attempt.activityId}?attempt=${encodeURIComponent(row.attempt.attemptId)}`}>Review the evidence →</Link> : <Link to="/dsa/practice">Try a question →</Link>}</div>)}</div><p className="dt-subtle">Writing a complete explanation, implementing code and long-term recall are not measured by these rows. Outside help and prior knowledge are not independently verified.</p></section>}
      <div className="dt-history-heading"><h2>Recent attempts</h2><label><span className="sr-only">Filter attempts</span><select value={filter} onChange={event => setFilter(event.target.value)}><option value="all">All attempts</option><option value="independent">Checked independently</option><option value="helped">Checked with help</option><option value="unfinished">Not checked yet</option></select></label></div>
      {!state.attempts.length ? <div className="dt-empty"><h2>No saved attempts yet.</h2><p>Choose a short activity. Your result will say exactly what was checked.</p><Link className="dt-secondary" to="/dsa/practice">Choose an activity →</Link></div> : <ul className="dt-attempt-list">{attempts.map(attempt => {
        const activity = activityById(attempt.activityId);
        return <li key={attempt.attemptId}><div><h2>{activity?.title || 'Earlier activity'}</h2><p>{attempt.status === 'completed' ? `${attempt.result.correct} of ${attempt.result.total} structured answers correct` : 'Saved before checking'} · {attempt.mode === 'guided' ? 'Guided practice' : 'Own-approach practice'}</p><p className="dt-evidence-label">{attemptLabel(attempt)} · Version {attempt.contentVersion}{(attempt.completedAt || attempt.updatedAt) && <time dateTime={attempt.completedAt || attempt.updatedAt}> · {new Date(attempt.completedAt || attempt.updatedAt).toLocaleDateString(undefined, { year: 'numeric', month: 'short', day: 'numeric' })}</time>}</p><p>{attempt.result?.assistance === 'independent' ? 'No recorded in-app help; first exposure was self-reported.' : 'Prior knowledge and outside help are not independently verified.'}</p></div>{activity && activity.version === attempt.contentVersion ? <Link className="dt-secondary" to={`/dsa/practice/${attempt.activityId}?attempt=${encodeURIComponent(attempt.attemptId)}`}>{attempt.status === 'completed' ? 'Review answers' : 'Continue'} →</Link> : <span className="dt-subtle">Earlier version retained</span>}</li>;
      })}</ul>}
      {state.attempts.length > 0 && !attempts.length && <p role="status" className="dt-empty">No attempts match this filter. Choose All attempts to see your history.</p>}
      <p className="dt-subtle">{state.note} Suggestions are optional. They do not change your saved study plan.</p>
      <Link className="dt-secondary mt-5" to="/my-plan/study?tab=plan">Review suggestions in My Plan →</Link>
      <p className="dt-subtle">My Plan shows a preview first. Your schedule changes only when you confirm it there.</p>
    </>}
  </article>;
}
