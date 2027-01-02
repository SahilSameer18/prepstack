import { useState } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import { useAuth } from '../../hooks/useAuth';
import { thinkingService } from '../../api/services/thinkingService';
import { activityById, reasoningActivities } from './activities';
import { helpForTask } from './previewSession';
import { buildMixedSession, mixedQuestionPath, readMixedSession, saveMixedSession } from './mixedSessions';

export default function MixedPractice() {
  const { user, loading } = useAuth();
  const owner = user?._id || user?.id || 'guest';
  return loading ? null : <MixedPracticeBody key={owner} owner={owner} signedIn={!!user} />;
}

function MixedPracticeBody({ owner, signedIn }) {
  const navigate = useNavigate();
  const [params] = useSearchParams();
  const [mode, setMode] = useState('own');
  const [size, setSize] = useState(5);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const [stored] = useState(() => readMixedSession(owner));
  const recap = params.get('recap') === stored?.id ? stored : null;

  async function start() {
    setBusy(true); setError('');
    try {
      const seen = new Set(reasoningActivities.filter(item => helpForTask(item.id, owner) !== 'none').map(item => item.id));
      let historyAvailable = true;
      if (signedIn) {
        try {
          const response = await thinkingService.progress();
          for (const attempt of response.data.attempts) if (attempt.status === 'completed' || attempt.help !== 'none') seen.add(attempt.activityId);
          historyAvailable = response.data.totalAttempts <= response.data.attempts.length;
        } catch { historyAvailable = false; }
      }
      const session = { ...buildMixedSession({ mode, size, seenIds: [...seen] }), historyAvailable };
      saveMixedSession(owner, session);
      navigate(mixedQuestionPath(session));
    } catch (err) { setError(err.message || 'We could not start the set. Try again.'); }
    finally { setBusy(false); }
  }

  return <section className="dt-mixed-launcher" aria-labelledby="mixed-practice-heading">
    <div className="dt-mixed-art" aria-hidden="true"><svg viewBox="0 0 360 170" fill="none"><g stroke="currentColor" strokeWidth="1.5"><path d="M15 25h150v34H15zM45 25v34m30-34v34m30-34v34m30-34v34" /><circle cx="36" cy="125" r="17" /><circle cx="98" cy="125" r="17" /><circle cx="160" cy="125" r="17" /><path d="M53 125h28m-7-6 7 6-7 6m41-6h28m-7-6 7 6-7 6M270 37l-42 48m42-48 43 48m0 0-23 48m23-48 25 48" /><circle cx="270" cy="25" r="13" /><circle cx="220" cy="96" r="13" /><circle cx="315" cy="96" r="13" /><circle cx="282" cy="145" r="13" /><circle cx="342" cy="145" r="13" /></g></svg></div>
    <p className="dt-small-label">A short set, with different kinds of questions</p>
    <h2 id="mixed-practice-heading">Mixed practice</h2>
    <p>Work on one question at a time. The set mixes different topics and prefers questions you have not checked here. You can skip or leave whenever you need.</p>
    {recap && <div className="dt-mixed-recap" role="region" aria-label="Mixed practice recap">
      <h3>Your set so far</h3>
      <p>{recap.entries.filter(entry => entry.status === 'checked').length} checked · {recap.entries.filter(entry => entry.status === 'skipped').length} skipped · {recap.entries.filter(entry => entry.status === 'ready').length} left to try</p>
      <ul>{recap.entries.map(entry => <li key={entry.activityId}><span>{activityById(entry.activityId).title}</span><span>{entry.status === 'checked' ? `${entry.correct} of ${entry.total} answers correct` : entry.status === 'skipped' ? 'Skipped for now' : 'Not checked'}</span></li>)}</ul>
      <p>This recap stays in this tab. It checks these answers, not your code or interview readiness. Account attempts remain separate.</p>
    </div>}
    {stored && stored.currentIndex < stored.entries.length && <Link className="dt-inline-action" to={mixedQuestionPath(stored)}>Continue this tab’s set →</Link>}
    <fieldset disabled={busy}><legend>How would you like to practise?</legend>
      <label><input type="radio" name="mixed-mode" value="own" checked={mode === 'own'} onChange={() => setMode('own')} />Choose my own approach</label>
      <label><input type="radio" name="mixed-mode" value="guided" checked={mode === 'guided'} onChange={() => setMode('guided')} />With guidance</label>
    </fieldset>
    <div className="dt-mixed-size" role="group" aria-label="Set length">{[3,5,8].map(value => <button key={value} type="button" aria-pressed={size === value} disabled={busy} onClick={() => setSize(value)}>{value} questions</button>)}</div>
    <button type="button" disabled={busy} onClick={start} className="dt-primary amber-specular-button">{busy ? 'Preparing your set…' : 'Start mixed practice →'}</button>
    {error && <p role="alert">{error}</p>}
    <p className="dt-scene-note">No timer. Help stays recorded. One bounded set is kept per account in this tab; creating a new set replaces its local recap. Scratchpads are never saved.</p>
  </section>;
}
