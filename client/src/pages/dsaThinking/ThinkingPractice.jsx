import { useAuth } from '../../hooks/useAuth';
import ReasoningPractice from './ReasoningPractice';
import { activityById } from './activities';
import ReadingText from '../../components/learning/ReadingText';
import { useEffect, useRef, useState } from 'react';
import { STUDY_HELP_OPENED_EVENT } from '../../utils/studyHelp';
import { Link, useParams, useSearchParams } from 'react-router-dom';
import { practiceQueue } from './practiceSets';
import SelectField from '../../components/ui/SelectField';
import { guidePath, practicePath } from './thinkingCatalog';
import { useThinkingContent } from './useThinkingContent';
import { assistanceFor, compareAttempt, newAttempt, nextHint, obstacleHelp, retryAttempt, strongerHelp } from './practiceAttempt';
import { helpForTask, rememberHelp } from './previewSession';
import ThinkingState from './ThinkingState';

const OBSTACLES = [
  { value: 'understanding', label: 'Understanding the question' },
  { value: 'approach', label: 'Finding a first approach' },
  { value: 'improvement', label: 'Improving my approach' },
  { value: 'reasoning', label: 'Explaining why it works' },
  { value: 'implementation', label: 'Writing the code' },
  { value: 'testing', label: 'Choosing tests' },
  { value: 'explanation', label: 'Explaining my answer' },
];
const HELP_LABELS = {
  independent: 'No help opened before comparison; first exposure was self-reported.',
  unknown: 'Prior exposure is unknown or reported. This is not an independent-work claim.',
  hinted: 'Hints or a related guide were opened during this visit.',
  'solution-seen': 'The answer was already opened during this visit.',
};

// The comparison button is replaced by feedback. Give keyboard users a stable
// next reading position, without refocusing when they tick rubric checkboxes.
function focusFeedback(heading) {
  heading?.focus();
}

function PracticeBody({ task, guide, setId, owner }) {
  const taskHeading = useRef(null);
  const [attempt, setAttempt] = useState(() => newAttempt(task, helpForTask(task.id, owner)));
  const [notes, setNotes] = useState('');
  const [obstacle, setObstacle] = useState('');
  const [checked, setChecked] = useState([]);
  const taskIndex = guide.tasks.findIndex((entry) => entry.id === task.id);
  const nextTask = guide.tasks.length > 1 ? guide.tasks[(taskIndex + 1) % guide.tasks.length] : null;
  const queue = practiceQueue(setId, task.id);
  // Search can expose guide snippets without navigation. Conservatively record
  // opening it as help so a retry cannot claim known help was independent work.
  useEffect(() => {
    function rememberSearchHelp() {
      rememberHelp([task.id], 'hinted', owner);
      setAttempt(previous => ({ ...previous, help: strongerHelp(previous.help, 'hinted') }));
    }
    window.addEventListener(STUDY_HELP_OPENED_EVENT, rememberSearchHelp);
    return () => window.removeEventListener(STUDY_HELP_OPENED_EVENT, rememberSearchHelp);
  }, [task.id, owner]);

  function openHint() {
    setAttempt((previous) => nextHint(previous, task.hints.length));
    rememberHelp([task.id], 'hinted', owner);
  }

  function chooseObstacle(value) {
    setObstacle(value);
    setAttempt((previous) => ({ ...previous, help: strongerHelp(previous.help, 'hinted') }));
    rememberHelp([task.id], 'hinted', owner);
  }

  function compare() {
    setAttempt((previous) => compareAttempt(previous));
    rememberHelp([task.id], 'solution-seen', owner);
  }

  function retry() {
    setAttempt((previous) => retryAttempt(task, previous));
    setNotes('');
    setChecked([]);
    setObstacle('');
    taskHeading.current?.focus();
  }

  function toggleCheck(index) {
    setChecked((previous) => previous.includes(index)
      ? previous.filter((value) => value !== index)
      : [...previous, index]);
  }

  return (
    <article className="mr-auto min-w-0 max-w-3xl space-y-7 [overflow-wrap:anywhere]">
      <header>
        <p className="mb-3 font-code text-xs uppercase tracking-widest text-brand">Practice task</p>
        <h1 ref={taskHeading} tabIndex={-1} className="font-display text-3xl font-bold tracking-tight sm:text-4xl">{task.title}</h1>
        <ReadingText text={task.prompt} className="mt-4 text-base leading-relaxed text-fg-3" />
        <ul className="mt-4 list-disc space-y-2 pl-5 text-sm leading-relaxed text-fg-3">
          {task.constraints.map((condition) => <li key={condition}>{condition}</li>)}
        </ul>
      </header>
      <p className="border-l-2 border-ink/20 pl-3 text-sm leading-relaxed text-muted">Pattern labels are hidden. You can use help at any time; it will be included in this self-check. Your answer and code are not automatically graded.</p>

      <fieldset disabled={attempt.reviewed} className="space-y-2 text-sm">
        <legend className="mb-3 font-semibold text-fg">Have you seen this task or its answer before?</legend>
        {[
          ['first-time', 'First time, as far as I remember'],
          ['seen-before', 'I have seen it before'],
          ['unknown', 'Not sure'],
        ].map(([value, label]) => (
          <label key={value} className="flex min-h-11 items-center gap-3">
            <input type="radio" name="prior-exposure" value={value} checked={attempt.priorExposure === value} onChange={() => setAttempt((previous) => ({ ...previous, priorExposure: value }))} className="accent-brand" />
            {label}
          </label>
        ))}
      </fieldset>

      <label className="block text-sm font-semibold text-fg" htmlFor="practice-reasoning">
        Your approach and test cases (optional)
        <textarea id="practice-reasoning" maxLength={6000} rows={6} value={notes} onChange={(event) => setNotes(event.target.value)} className="mt-3 w-full resize-y rounded-xl border border-ink/20 bg-card p-4 font-normal leading-relaxed text-fg" aria-describedby="practice-notes-help" />
        <span id="practice-notes-help" className="mt-2 block font-normal leading-relaxed text-muted">Use your own editor to run Java if you want. This text stays only on this screen and is not sent or saved.</span>
      </label>

      <section className="border-y border-ink/15 py-6" aria-labelledby="practice-help-heading">
        <h2 id="practice-help-heading" className="font-display text-xl font-bold">Need a nudge?</h2>
        <div className="mt-4 max-w-md">
          <label id="practice-obstacle-label" className="mb-2 block text-sm font-medium">Where are you stuck? (optional)</label>
          <SelectField
            aria-labelledby="practice-obstacle-label"
            options={OBSTACLES}
            value={obstacle}
            placeholder="Choose what is difficult"
            onValueChange={chooseObstacle}
            className="w-full"
          />
          {obstacle && <p role="status" className="mt-3 text-sm leading-relaxed text-fg-3">{obstacleHelp[obstacle]}</p>}
        </div>
        <ol aria-live="polite" className="mt-4 space-y-4">
          {task.hints.slice(0, attempt.hintCount).map((hint) => (
            <li key={hint.title}>
              <h3 className="text-sm font-semibold text-fg">{hint.title}</h3>
              <ReadingText text={hint.text} className="mt-1 text-sm leading-relaxed text-fg-3" />
            </li>
          ))}
        </ol>
        <button type="button" onClick={openHint} disabled={attempt.reviewed || attempt.hintCount >= task.hints.length} className="mt-4 min-h-11 rounded-lg border border-ink/20 px-4 text-sm font-semibold disabled:opacity-40">{attempt.hintCount >= task.hints.length ? 'All hints opened' : 'Show next hint'}</button>
      </section>

      <p role="status" className="text-sm leading-relaxed text-muted">{HELP_LABELS[attempt.assistanceAtComparison || assistanceFor(attempt)]}</p>
      {!attempt.reviewed ? (
        <button type="button" onClick={compare} className="amber-specular-button min-h-11 rounded-xl px-5 py-3 text-sm font-bold">Compare my approach</button>
      ) : (
        <section className="space-y-5 border-y border-ink/15 py-7" aria-labelledby="practice-feedback-heading">
          <h2 id="practice-feedback-heading" ref={focusFeedback} tabIndex={-1} className="font-display text-2xl font-bold">Compare and self-review</h2>
          <p className="text-sm leading-relaxed text-muted">This is self-reported feedback, not a code test or a mastery score. The help summary above describes what was known before you opened this answer.</p>
          <ReadingText text={task.answer.explanation} className="text-base leading-relaxed text-fg-3" />
          <fieldset className="space-y-3">
            <legend className="mb-3 text-sm font-semibold">Which checks can you explain?</legend>
            {task.answer.rubric.map((check, index) => (
              <label key={check} className="flex min-h-11 items-start gap-3 text-sm leading-relaxed text-fg-3">
                <input type="checkbox" checked={checked.includes(index)} onChange={() => toggleCheck(index)} className="mt-1 accent-brand" />
                {check}
              </label>
            ))}
          </fieldset>
          <ReadingText text={task.answer.next} className="text-sm leading-relaxed text-muted" />
          <div className="flex flex-wrap gap-x-6 gap-y-2">
            <button type="button" onClick={retry} className="min-h-11 text-sm font-semibold text-brand">Try again with help history kept</button>
            {queue ? (
              queue.nextPath ? <Link to={queue.nextPath} className="inline-flex min-h-11 items-center text-sm font-semibold text-brand">Next task in this set →</Link>
                : <p className="text-sm text-muted">End of this set’s order. Set completion is not recorded.</p>
            ) : nextTask && <Link to={practicePath(nextTask.id)} className="inline-flex min-h-11 items-center text-sm font-semibold text-brand">{nextTask.title} →</Link>}
            <Link to={guidePath(guide.patternId)} className="inline-flex min-h-11 items-center text-sm text-muted underline underline-offset-4">Open the related guide</Link>
          </div>
        </section>
      )}
      {queue && <Link to="/dsa/practice" className="inline-flex min-h-11 items-center text-sm text-muted">Leave this set and choose another</Link>}
      <Link to="/dsa/thinking" className="inline-flex min-h-11 items-center text-sm text-muted">Leave practice and browse guides</Link>
    </article>
  );
}

function LegacyPractice() {
  const { user, loading } = useAuth();
  const owner = user?._id || user?.id || 'guest';
  const { taskId } = useParams();
  const [params] = useSearchParams();
  const reply = useThinkingContent('task', taskId);
  if (loading) return <ThinkingState status="loading" />;
  if (reply.status !== 'ready') return <ThinkingState status={reply.status} onRetry={reply.reload} />;
  // A new task gets a clean answer field; its own same-visit help history remains.
  return <PracticeBody key={`${reply.task.id}:${reply.task.version}:${owner}`} owner={owner} task={reply.task} guide={reply.guide} setId={params.get('set')} />;
}

export default function ThinkingPractice() {
  const { taskId } = useParams();
  const activity = activityById(taskId);
  return activity ? <ReasoningPractice activity={activity} /> : <LegacyPractice />;
}
