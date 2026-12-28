import { lazy, Suspense, useState } from 'react';
import { frameworks, answerChecks } from '../../data/behavioralPractice';
import styles from './Behavioral.module.css';

const AskPrepStack = lazy(() => import('../../components/notes/AskPrepStack'));

export default function AnswerGuide() {
  const [askOpened, setAskOpened] = useState(false);
  return <article className={styles.guide}>
    <span className={styles.chapter}>A conversation, not a script</span>
    <h2>Answer the question. Then show your thinking.</h2>
    <p className={styles.lead}>A structure helps the listener follow you. It is not a script to memorise, and STAR does not fit every question.</p>
    <section className={styles.section}><h3>Choose a useful structure</h3>
      {Object.entries(frameworks).map(([key, framework]) => <details className={styles.disclosure} key={key} id={key === 'story' ? 'star-heading' : undefined}>
        <summary>{framework.name}</summary><p>{framework.use}</p><ol>{framework.steps.map(([label, hint]) => <li key={label}><strong>{label}: </strong>{hint}</li>)}</ol>
      </details>)}
    </section>
    <section className={styles.section}><h3>If you have little work experience</h3>
      <p>Use a real assignment, club, personal project, internship or time you helped someone. State the setting. Explain your part without making it sound like paid or production work.</p>
      <p>If you have not faced the situation, say so. Ask whether a related example or a hypothetical approach would be useful. Never invent an incident, manager or metric.</p>
    </section>
    <section className={styles.section}><h3>If you have 2–4 years of experience</h3>
      <p>Move beyond a list of tasks. Explain the constraints, your decision, who you worked with and what happened. Separate your contribution from the team outcome. Describe uncertainty and unfinished work honestly.</p>
      <p>Remove customer names, secrets and private employer information. You can explain your reasoning without disclosing confidential details.</p>
    </section>
    <section className={styles.section}><h3>What to listen for in your own answer</h3>
      <dl className={styles.rubric}>{answerChecks.map(([name, check]) => <div key={name}><dt>{name}</dt><dd>{check}</dd></div>)}</dl>
      <p className={styles.small}>A qualitative practice rubric, not a hiring score. No fixed answer duration or invented numbers are required.</p>
    </section>
    <section className={styles.section}><h3>Use the company’s actual guidance</h3>
      <p>Read the job description and ask the recruiter about the format. Company values help you choose relevant true examples; they are not permission to manufacture a matching story.</p>
      <ul>
        <li><a href="https://careers.microsoft.com/v2/global/en/hiring-tips/interview-tips" target="_blank" rel="noopener noreferrer">Microsoft interview guidance ↗</a> — examples, learning, collaboration and explaining your reasoning.</li>
        <li><a href="https://www.aboutamazon.com/news/workplace/amazon-interview-best-tips" target="_blank" rel="noopener noreferrer">Amazon interview guidance ↗</a> — past experiences, STAR and its Leadership Principles.</li>
        <li><a href="https://www.atlassian.com/company/careers/resources/interviewing/engineering" target="_blank" rel="noopener noreferrer">Atlassian engineering interview guide ↗</a> — technical thinking, collaboration and values.</li>
        <li><a href="https://capd.mit.edu/resources/the-star-method-for-behavioral-interviews/" target="_blank" rel="noopener noreferrer">MIT CAPD: STAR ↗</a> — structuring a specific past experience.</li>
      </ul>
      <p className={styles.small}>These sources guide preparation. None establishes that a particular answer guarantees an offer.</p>
    </section>
    <details className={styles.disclosure} onToggle={(event) => { if (event.currentTarget.open) setAskOpened(true); }}>
      <summary>Ask about these guides (optional)</summary>
      <p className={styles.small}>Ask a general preparation question. Your practice drafts are not attached. This reads public guidance; it does not grade your answer.</p>
      {askOpened && <Suspense fallback={<p role="status">Loading Ask PrepStack…</p>}><AskPrepStack subject="behavioral" heading="Ask about interview preparation" /></Suspense>}
    </details>
    <section className={styles.section}><h3>Questions you can ask the interviewer</h3>
      <ul><li>What would useful progress look like for someone at my level?</li><li>How do developers get code review and help when they are stuck?</li><li>What is a recent technical trade-off the team discussed?</li><li>How are testing, releases and support responsibilities shared?</li><li>What would you want a new joiner to learn first?</li></ul>
      <p>Choose what you genuinely want to know. Avoid asking something the interviewer has already explained.</p>
    </section>
  </article>;
}
