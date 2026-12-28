import { useEffect, useRef, useState } from 'react';
import { useReducedMotion } from 'framer-motion';
import { CATEGORIES } from '../../data/behavioralQuestions';
import { answerChecks, followUps, frameworkFor, workplaceExamples } from '../../data/behavioralPractice';
import SelectField from '../../components/ui/SelectField';
import { findQuestions } from './behavioralModel';
import { CopyButton, SelfReview } from './PracticeTools';
import styles from './Behavioral.module.css';

export default function QuestionPractice({ selectedId, onSelect, drafts, onDraft, onOpenStories }) {
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('All');
  const [exampleType, setExampleType] = useState('student');
  const [branch, setBranch] = useState(0);
  const heading = useRef(null);
  const focusRequested = useRef(false);
  const calm = useReducedMotion();
  const questions = findQuestions(search, category);
  const selected = questions.find((question) => question.id === selectedId) || questions[0];
  const number = questions.findIndex((question) => question.id === selected?.id) + 1;

  useEffect(() => {
    if (!focusRequested.current) return undefined;
    // Run after selection and the dropdown's close-focus restoration.
    const frame = requestAnimationFrame(() => {
      focusRequested.current = false;
      focusQuestionHeading(heading.current, calm);
    });
    return () => cancelAnimationFrame(frame);
  }, [selected?.id, calm]);

  function selectQuestion(value) {
    if (Number(value) === selected?.id) {
      focusQuestionHeading(heading.current, calm);
      return;
    }
    focusRequested.current = true;
    onSelect(Number(value));
    setBranch(0);
  }

  return <div className={styles.questionLayout}>
    <aside className={styles.questionSidebar} aria-label="Find a question">
      <label className={styles.field}>Search questions and follow-ups
        <input type="search" value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Try feedback or technical debt" />
      </label>
      <label className={styles.field}>Question group
        <SelectField aria-label="Question group" value={category} onValueChange={setCategory}
          options={['All', ...CATEGORIES].map((name) => ({ value: name, label: name }))} />
      </label>
      <p className={styles.small} role="status">{questions.length} {questions.length === 1 ? 'question' : 'questions'}</p>
      {selected && <label className={`${styles.field} ${styles.mobileQuestion}`}>Choose a question
        <SelectField aria-label="Choose a question" value={String(selected.id)} onValueChange={selectQuestion}
          options={questions.map((question, index) => ({ value: String(question.id), label: `${index + 1}. ${question.question}` }))} />
      </label>}
      <nav className={styles.questionList} aria-label="Questions">
        {questions.map((question, index) => <button type="button" key={question.id}
          aria-current={question.id === selected?.id ? 'true' : undefined}
          onClick={() => selectQuestion(question.id)}>
          <span>{String(index + 1).padStart(2, '0')}</span>{question.question}
        </button>)}
      </nav>
    </aside>

    {selected ? <QuestionContent key={selected.id} question={selected} number={number} total={questions.length} heading={heading} exampleType={exampleType}
      setExampleType={setExampleType} branch={branch} setBranch={setBranch}
      draft={drafts[selected.id] || ''} onDraft={(value) => onDraft(selected.id, value)} onOpenStories={onOpenStories} />
      : <section className={styles.empty}><h2>No questions match</h2><p>Try a shorter search or choose All groups.</p>
        <button type="button" className={styles.secondary} onClick={() => { setSearch(''); setCategory('All'); }}>Reset filters</button></section>}
  </div>;
}

function focusQuestionHeading(target, calm) {
  if (!target) return;
  target.focus({ preventScroll: true });
  const position = target.getBoundingClientRect();
  if (position.top < 110 || position.bottom > window.innerHeight - 20) {
    target.scrollIntoView({ block: 'start', behavior: calm ? 'instant' : 'smooth' });
  }
}

function QuestionContent({ question, number, total, heading, exampleType, setExampleType, branch, setBranch, draft, onDraft, onOpenStories }) {
  const framework = frameworkFor(question);
  const prompts = followUps[question.id];
  const safeBranch = branch < prompts.length ? branch : 0;

  return <article className={styles.questionContent} id={`question-${question.id}`}>
    <div className={styles.meta}><span>{question.category}</span><span>Question {String(number).padStart(2, '0')} of {total}</span></div>
    <h2 ref={heading} tabIndex={-1} className={styles.questionHeading}>{question.question}</h2>
    <p className={styles.lead}>{question.checks}</p>
    <section className={styles.section}>
      <h3>A clear way to answer</h3>
      <p className={styles.small}>{framework.name} · {framework.use}</p>
      <ol className={styles.answerSteps}>{framework.steps.map(([label, hint]) => <li key={label}><strong>{label}</strong><p>{hint}</p></li>)}</ol>
    </section>
    <section className={styles.example} aria-label="Fictional example answer">
      <div className={styles.sectionHeading}><h3>See an example</h3><div className={styles.segment}>
        <button type="button" aria-pressed={exampleType === 'student'} onClick={() => setExampleType('student')}>Student / project</button>
        <button type="button" aria-pressed={exampleType === 'work'} onClick={() => setExampleType('work')}>Workplace</button>
      </div></div>
      <p className={styles.small}>Fictional teaching example. Use your own true experience; do not memorise this answer.</p>
      <blockquote>{exampleType === 'student' ? question.exampleAnswer : workplaceExamples[question.id]}</blockquote>
    </section>
    <section className={styles.section}>
      <h3>Try a follow-up</h3>
      <p className={styles.small}>Written practice prompts, not AI-generated questions or feedback on your draft.</p>
      <div className={styles.segment}>
        <button type="button" aria-pressed={safeBranch === 0} onClick={() => setBranch(0)}>Make it specific</button>
        <button type="button" aria-pressed={safeBranch === 1} onClick={() => setBranch(1)}>Go deeper</button>
      </div>
      <p className={styles.prompt}>{prompts[safeBranch]}</p>
    </section>
    <section className={styles.writing}>
      <div className={styles.sectionHeading}><h3>Your practice space</h3><button type="button" className={styles.textButton} onClick={onOpenStories}>Build a real story →</button></div>
      <label className={styles.field}>Draft your answer or follow-up
        <textarea rows={6} maxLength={12000} value={draft} onChange={(event) => onDraft(event.target.value)} placeholder="Use brief notes about your actual experience. Speaking naturally matters more than a perfect script." />
      </label>
      <p className={styles.small}>Not saved. Refreshing or leaving this page clears all drafts. Copy anything you want to keep.</p>
      <div className={styles.actions}><CopyButton text={`${question.question}\n\n${draft}`} disabled={!draft.trim()} />
        <button type="button" className={styles.textButton} disabled={!draft} onClick={() => onDraft('')}>Clear this draft</button></div>
      <SelfReview key={question.id} checks={answerChecks} name={`question-${question.id}`} />
    </section>
    <details className={styles.disclosure}><summary>Mistakes to avoid</summary><ul>{question.mistakes.map((mistake) => <li key={mistake}>{mistake}</li>)}</ul></details>
  </article>;
}
