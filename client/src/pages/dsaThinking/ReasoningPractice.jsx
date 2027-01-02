import PracticeNextStep from './PracticeNextStep';
import { useCallback, useEffect, useRef, useState } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import { useAuth } from '../../hooks/useAuth';
import { thinkingService } from '../../api/services/thinkingService';
import ReadingText from '../../components/learning/ReadingText';
import ThinkingScene from './ThinkingScene';
import { answersComplete, checkLocalAnswers, readDraft, saveDraft, reasoningActivities, activityHints } from './activities';
import { mixedQuestionPath, readMixedSession, recordMixedResult, saveMixedSession } from './mixedSessions';
import { helpForTask, rememberHelp } from './previewSession';
import { strongerHelp } from './practiceAttempt';
import { STUDY_HELP_OPENED_EVENT } from '../../utils/studyHelp';

function ActivityVisual({ activity }) {
  const [step, setStep] = useState(0);
  const frames = activity.mode === 'guided' ? activity.frames : null;
  if (!frames?.length) return <ThinkingScene scene={activity.scene} />;
  return <section aria-label="Follow the example">
    <ThinkingScene scene={frames[step].scene} />
    <p className="dt-scene-note" aria-live="polite">Step {step + 1} of {frames.length}. {frames[step].explanation}</p>
    <div className="dt-trace-nav"><button type="button" disabled={step === 0} onClick={() => setStep(value => value - 1)}>← Previous example step</button><button type="button" disabled={step === frames.length - 1} onClick={() => setStep(value => value + 1)}>Next example step →</button></div>
  </section>;
}

function ResponseField({ question, value, onChange, disabled }) {
  if (question.kind === 'number') return <input type="number" step="any" inputMode="decimal" value={value ?? ''} onChange={event => onChange(event.target.value === '' ? undefined : Number(event.target.value))} disabled={disabled} aria-label={question.prompt} className="dt-number-answer" />;
  if (question.kind === 'order') {
    const order = value || question.options.map(option => option.id);
    function move(index, delta) {
      const next = [...order];
      [next[index], next[index + delta]] = [next[index + delta], next[index]];
      onChange(next);
    }
    return <><ol className="dt-order">{order.map((id, index) => <li key={id}><span>{question.options.find(option => option.id === id)?.label}</span><button type="button" disabled={disabled || index === 0} onClick={() => move(index, -1)} aria-label={`Move step ${index + 1} up`}>↑</button><button type="button" disabled={disabled || index === order.length - 1} onClick={() => move(index, 1)} aria-label={`Move step ${index + 1} down`}>↓</button></li>)}</ol><button type="button" disabled={disabled} className="dt-inline-action" onClick={() => onChange([...order])}>Use this order</button></>;
  }
  return <div className="dt-answer-options">{question.options.map(option => <label key={option.id} data-selected={Array.isArray(value) ? value.includes(option.id) : value === option.id}>
    <input type={question.kind === 'multi' ? 'checkbox' : 'radio'} name={question.id} disabled={disabled} checked={question.kind === 'multi' ? (value || []).includes(option.id) : value === option.id} onChange={() => onChange(question.kind === 'multi' ? (value || []).includes(option.id) ? value.filter(id => id !== option.id) : [...(value || []), option.id] : option.id)} />
    <span>{option.label}</span>
  </label>)}{question.kind === 'multi' && <button type="button" disabled={disabled} className="dt-inline-action" onClick={() => onChange([])}>Select none</button>}</div>;
}

function PracticeSession({ activity, onChecked, onBusy, inMixedSession }) {
  const { user, loading: authLoading } = useAuth();
  const owner = user?._id || user?.id || 'guest';
  const hints = activityHints(activity);
  const [params, setParams] = useSearchParams();
  const [draft] = useState(() => user || params.has('retry') ? null : readDraft(activity));
  const [eventId] = useState(() => globalThis.crypto.randomUUID());
  const attemptId = params.get('attempt') || eventId;
  const [answers, setAnswers] = useState(draft?.answers || {});
  const [help, setHelp] = useState(() => helpForTask(activity.id, owner) !== 'none' ? helpForTask(activity.id, owner) : draft?.help || 'none');
  const [hintCount, setHintCount] = useState(draft?.hintCount || 0);
  const [prior, setPrior] = useState('unknown');
  const [attempt, setAttempt] = useState(null);
  const [localOnly, setLocalOnly] = useState(false);
  const [result, setResult] = useState(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const [saveMessage, setSaveMessage] = useState('');
  const [scratchpad, setScratchpad] = useState('');
  const feedbackRef = useRef(null);
  const helpRef = useRef(help);
  const savedMode = Boolean(user && !localOnly);
  const resuming = Boolean(user && params.get('attempt') && !attempt && !error && !localOnly);

  useEffect(() => {
    if (authLoading || !user || localOnly || !params.get('attempt')) return undefined;
    let current = true;
    const load = thinkingService.read(attemptId);
    load.then(response => {
      if (!current) return;
      const record = response.data.attempt;
      if (record.activityId !== activity.id || record.contentVersion !== activity.version) throw new Error('This saved attempt belongs to a different activity version.');
      setAttempt(record); setAnswers(record.answers || {});
      helpRef.current = strongerHelp(helpRef.current, record.help);
      setHelp(helpRef.current);
      setPrior(record.priorExposure || 'unknown');
      if (record.result) { setResult(record.result); onChecked(record.result, record.attemptId); }
      setSaveMessage(record.status === 'completed' ? 'Showing your saved attempt.' : 'Account attempt started. Check or save your answers to keep them.');
    }).catch(err => { if (current) setError(err.response?.data?.message || err.message || 'Account saving is unavailable. You can continue in this tab.'); });
    return () => { current = false; };
    // URL receives the same id after start; do not start a second attempt.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [owner, authLoading, activity.id, activity.version, attemptId, localOnly]);

  const syncRecordedHelp = useCallback(current => {
    if (!savedMode || !current || current.status === 'completed') return;
    setBusy(true); onBusy(true);
    thinkingService.patch(attemptId, { revision: current.revision, help: helpRef.current })
      .then(response => setAttempt(response.data.attempt))
      .catch(() => setSaveMessage('Help is kept in this tab. We could not sync it yet; Save or Check will try again.'))
      .finally(() => { setBusy(false); onBusy(false); });
  }, [savedMode, attemptId, onBusy]);

  useEffect(() => {
    const usedSearch = () => {
      helpRef.current = strongerHelp(helpRef.current, 'hinted');
      setHelp(helpRef.current);
      rememberHelp([activity.id], 'hinted', owner);
      if (!busy) syncRecordedHelp(attempt);
    };
    window.addEventListener(STUDY_HELP_OPENED_EVENT, usedSearch);
    return () => window.removeEventListener(STUDY_HELP_OPENED_EVENT, usedSearch);
  }, [activity.id, owner, attempt, busy, syncRecordedHelp]);

  function edit(id, value) {
    const next = { ...answers };
    if (value === undefined) delete next[id]; else next[id] = value;
    setAnswers(next);
    if (!savedMode) {
      const stored = saveDraft(activity, { answers: next, help, hintCount });
      setSaveMessage(stored ? 'Answers stay in this tab. Scratchpad text is not saved.' : 'Browser storage is unavailable. Keep this page open to retain your answers.');
    }
  }
  async function save(check = false) {
    setError(''); setBusy(true); onBusy(true);
    try {
      if (savedMode) {
        const current = attempt || (await thinkingService.start({ attemptId, activityId: activity.id, contentVersion: activity.version, mode: activity.mode, priorExposure: prior })).data.attempt;
        setAttempt(current);
        const response = await (check ? thinkingService.complete : thinkingService.patch)(attemptId, { revision: current.revision, answers, help: helpRef.current });
        setAttempt(response.data.attempt);
        setSaveMessage('Saved to your account.');
        if (check) { setResult(response.data.attempt.result); onChecked(response.data.attempt.result, attemptId); }
        if (!params.get('attempt')) setParams(previous => { const next = new URLSearchParams(previous); next.set('attempt', attemptId); next.delete('retry'); return next; }, { replace: true });
      } else if (check) {
        const checked = checkLocalAnswers(activity, answers);
        setResult(checked); onChecked(checked);
        saveDraft(activity, { answers, help: 'solution-seen', hintCount });
      }
      if (check) { rememberHelp([activity.id], 'solution-seen', owner); requestAnimationFrame(() => feedbackRef.current?.focus()); }
    } catch (err) { setError(err.response?.status === 503 ? 'Account saving is unavailable right now. Your answers are still here; you can continue in this tab.' : err.response?.data?.message || 'Could not save right now. Your answers are still on this screen.'); }
    finally { setBusy(false); onBusy(false); }
  }
  function hint() {
    setHintCount(count => Math.min(count + 1, hints.length));
    helpRef.current = strongerHelp(helpRef.current, 'hinted');
    setHelp(helpRef.current);
    rememberHelp([activity.id], 'hinted', owner);
    if (!savedMode) saveDraft(activity, { answers, help: help === 'solution-seen' ? help : 'hinted', hintCount: hintCount + 1 });
    syncRecordedHelp(attempt);
  }
  const next = !inMixedSession && reasoningActivities.find(item => item.id !== activity.id && item.guideId === activity.guideId && item.mode !== 'guided');
  return <div className="dt-practice-page">
    <Link to="/dsa/practice" className="dt-back">← DSA Thinking / Practice</Link>
    <div className="dt-practice-grid">
      <aside className="dt-problem"><p className="dt-small-label">{activity.mode === 'guided' ? 'Guided practice' : activity.mode === 'diagnostic' ? 'Optional starting check' : 'Choose your own approach'}</p><h1>{activity.title}</h1><ReadingText text={activity.prompt} className="mt-4" /><ActivityVisual activity={activity} /><h2>Keep these rules in mind</h2><ul>{activity.constraints.map(rule => <li key={rule}>{rule}</li>)}</ul></aside>
      <article className="dt-reasoning-work">
        <h2>Reason it out</h2><p className="dt-subtle">Work through the question. Check your answers when you are ready.</p>
        <details className="dt-familiarity"><summary>Have you seen this question before?</summary>{[['unknown', 'Not sure'], ['first-time', 'First time, as far as I remember'], ['seen-before', 'I have seen it before']].map(([value, label]) => <label key={value}><input type="radio" name="prior" value={value} disabled={!!attempt || !!result || busy || resuming} checked={prior === value} onChange={() => setPrior(value)} />{label}</label>)}<p className="dt-scene-note">Prior exposure is self-reported. No score here proves independent coding skill.</p></details>
        {resuming && <p role="status" className="dt-save-note">Loading your saved answers…</p>}
        {activity.questions.map((question, index) => <fieldset key={question.id} className="dt-question" disabled={!!result || busy || resuming}><legend><span>{index + 1}</span>{question.prompt}</legend><ResponseField question={question} value={answers[question.id]} onChange={value => edit(question.id, value)} disabled={!!result || busy || resuming} />{result && <p className="dt-question-feedback" data-correct={result.checks.find(check => check.questionId === question.id)?.correct}>{result.checks.find(check => check.questionId === question.id)?.feedback}</p>}</fieldset>)}
        {!result && <div className="dt-actions"><button type="button" className="amber-specular-button dt-primary" disabled={busy || resuming || !answersComplete(activity, answers)} onClick={() => save(true)}>{busy ? 'Checking…' : 'Check my answers'}</button><button type="button" className="dt-secondary" disabled={busy || resuming || hintCount >= hints.length} onClick={hint}>Need a hint?</button>{savedMode && <button type="button" className="dt-inline-action" disabled={busy || resuming} onClick={() => save(false)}>Save this attempt</button>}</div>}
        {hintCount > 0 && <section className="dt-hints" aria-live="polite"><h3>A nudge</h3>{hints.slice(0, hintCount).map((text, i) => <ReadingText key={i} text={typeof text === 'string' ? text : text.text} />)}</section>}
        {error && <div role="alert" className="dt-save-error"><p>{error}</p>{!localOnly && <button type="button" onClick={() => { setLocalOnly(true); setError(''); }}>Continue with checks in this tab</button>}</div>}
        {result && <section className="dt-feedback" ref={feedbackRef} tabIndex={-1}><h2>{result.correct === result.total ? 'You checked every step.' : 'Let’s look at the missed steps.'}</h2><ReadingText text={activity.explanation} /><p>{result.note}</p><ReadingText text={activity.next} /><details className="mt-4"><summary className="font-semibold">Sources for this activity</summary><ul>{(activity.sources || []).map(source => <li key={source.url}><a className="dt-inline-action" href={source.url} target="_blank" rel="noopener noreferrer">{source.title} ↗</a></li>)}</ul></details><div className="dt-actions"><button type="button" className="dt-secondary" onClick={() => { rememberHelp([activity.id], 'solution-seen', owner); setParams(previous => { const next = new URLSearchParams(previous); next.delete('attempt'); next.set('retry', globalThis.crypto.randomUUID()); return next; }, { replace: true }); }}>Try this question again</button>{next && <Link className="dt-secondary" to={`/dsa/practice/${next.id}`}>Try a changed question →</Link>}<Link to="/dsa/practice" className="dt-inline-action">Choose another activity</Link></div></section>}
        {result && user && !localOnly && !inMixedSession && <PracticeNextStep owner={owner} activityId={activity.id} />}
        <p role="status" className="dt-save-note">{saveMessage || (savedMode ? 'Check or save your answers to keep this attempt in your account. Scratchpad text is never saved.' : 'Up to 20 recent structured answers can stay in this tab. Scratchpad text is never saved.')}</p><p className="dt-save-note">{result ? 'Answers are now shown. A retry keeps that help history.' : help !== 'none' ? 'Help is recorded for this question.' : 'No in-app help recorded. Outside help is not tracked.'}</p>
      </article>
      <aside className="dt-scratchpad"><h2>Your workspace</h2><p>{result ? 'Answers checked' : `${Object.keys(answers).length} of ${activity.questions.length} questions answered`}</p><details open={false} className="dt-scratchpad-disclosure"><summary>Scratchpad (optional)</summary><label htmlFor="reasoning-scratchpad">Scratchpad <span>(optional)</span></label><textarea id="reasoning-scratchpad" maxLength={6000} rows={10} value={scratchpad} onChange={event => setScratchpad(event.target.value)} placeholder="Try a small example or jot down your reasoning." /><p>This text stays on this screen. It is not sent or saved.</p></details>{user && <Link to="/dsa/thinking/progress">Your saved practice →</Link>}</aside>
    </div>
  </div>;
}

export default function ReasoningPractice({ activity }) {
  const { user, loading } = useAuth();
  const [params] = useSearchParams();
  if (loading) return <p role="status" className="py-8 text-muted">Opening your practice space…</p>;
  return <PracticeWithSession key={`${activity.id}:${user?._id || user?.id || 'guest'}:${params.get('retry') || ''}:${params.get('session') || ''}`} activity={activity} owner={user?._id || user?.id || 'guest'} />;
}

function PracticeWithSession({ activity, owner }) {
  const [params] = useSearchParams();
  const navigate = useNavigate();
  const requestedId = params.get('session');
  const [stored, setStored] = useState(() => readMixedSession(owner, requestedId));
  const [working, setWorking] = useState(false);
  const [storageAvailable, setStorageAvailable] = useState(true);
  const session = requestedId && stored?.id === requestedId ? stored : null;
  const index = session?.entries.findIndex(entry => entry.activityId === activity.id) ?? -1;
  const active = index >= 0;

  function checked(result, attemptId) {
    if (!active) return;
    const latest = readMixedSession(owner, session.id) || session;
    const updated = recordMixedResult(latest, activity.id, result, attemptId);
    setStorageAvailable(saveMixedSession(owner, updated));
    setStored(updated);
  }

  function advance() {
    const latest = readMixedSession(owner, session.id) || session;
    const updated = { ...latest, currentIndex: index + 1, entries: latest.entries.map((entry, at) => at === index && entry.status === 'ready' ? { ...entry, status: 'skipped' } : entry) };
    setStorageAvailable(saveMixedSession(owner, updated));
    navigate(mixedQuestionPath(updated));
  }

  return <>
    {active && <section className="dt-mixed-session" aria-label="Current mixed practice set">
      <div><p className="dt-small-label">Mixed practice · {session.mode === 'guided' ? 'With guidance' : 'Choose your approach'}</p><h2>Question {index + 1} of {session.entries.length}</h2><progress aria-label="Mixed practice position" value={index + 1} max={session.entries.length} /><p>{session.entries.filter(entry => entry.status === 'checked').length} checked · No timer</p></div>
      <div className="dt-actions"><button type="button" disabled={working} className="dt-secondary" onClick={advance}>{session.entries[index].status === 'checked' ? index === session.entries.length - 1 ? 'See set recap →' : 'Next question →' : 'Skip for now →'}</button><Link to={`/dsa/practice?recap=${encodeURIComponent(session.id)}`} className="dt-inline-action">Leave and see recap</Link></div>
      {(!session.historyAvailable || session.includesSeen) && <p className="dt-scene-note">Some questions may be familiar. This set does not prove first-time independent performance.</p>}
      {!storageAvailable && <p role="status">This set cannot be saved in tab storage. Keep the tab open; account attempts use their own save controls.</p>}
    </section>}
    {requestedId && !active && <p role="status" className="dt-save-note">This tab cannot resume that set. The question is still available, and saved account attempts have not been removed.</p>}
    <PracticeSession activity={activity} onChecked={checked} onBusy={setWorking} inMixedSession={active} />
  </>;
}
