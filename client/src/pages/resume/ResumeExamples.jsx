import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, ArrowRight, Copy, DownloadSimple } from '@phosphor-icons/react';
import examples from '../../data/resume/examples.json';
import { roleOptions, stages, stageGuidance, bulletNotes } from '../../data/resume/handbook';
import SelectField from '../../components/ui/SelectField';
import ResumePaper from './ResumePaper';
import { filterExamples, resumeToText } from './resumeModel';
import styles from './Resume.module.css';

const exampleOrder = ['aarav-student', 'rahul-fresher', 'meera-backend', 'riya-frontend'];

export default function ResumeExamples({ selectedId, onSelect, onTemplate, stage, onStageChange }) {
  const [role, setRole] = useState('all');
  const [annotated, setAnnotated] = useState(true);
  const [noteIndex, setNoteIndex] = useState(0);
  const [copyStatus, setCopyStatus] = useState('');
  const selected = examples.find(example => example.id === selectedId);
  const ordered = exampleOrder.map(id => examples.find(example => example.id === id));
  const visible = filterExamples(ordered, stage, role);
  const notes = bulletNotes[selectedId] || [];
  const note = notes[noteIndex] || notes[0];
  const quote = selected?.sections.find(section => section.title === note?.section)?.lines[note?.line] || '';

  async function copyExample() {
    try {
      await navigator.clipboard.writeText(resumeToText(selected));
      setCopyStatus('Example copied. Replace fictional details with your own.');
    } catch {
      setCopyStatus('Copy is unavailable. Select and copy the resume text below.');
    }
  }

  if (selected) return <>
    <div className={styles.breadcrumb}><button type="button" onClick={() => onSelect(null)}>Examples</button><span>/</span><span>{selected.title}</span></div>
    <div className={styles.titleRow}><h1>{selected.title} · {selected.experience}</h1><span className={styles.tag}>Fictional example</span></div>
    <p className={styles.lead}>A complete, fictional resume, with a closer look at one line and why it works.</p>
    <div className={styles.segment} aria-label="Example reading mode">
      <button type="button" aria-pressed={!annotated} onClick={() => setAnnotated(false)}>Clean resume</button>
      <button type="button" aria-pressed={annotated} onClick={() => setAnnotated(true)}>Explanation</button>
    </div>
    <div className={annotated ? styles.annotatedGrid : styles.cleanExample}>
      <ResumePaper example={selected} family={selected.template} highlight={annotated ? quote : undefined} />
      {annotated && note && <aside aria-label="Why this example works" className={styles.explanationPanel}>
        <blockquote className={styles.mobileQuote}>{quote.replace(/^- /, '• ')}</blockquote>
        <h2>Why this bullet works</h2>
        <p><strong>Contribution:</strong> {note.contribution}</p>
        <p><strong>Method:</strong> {note.method}</p>
        <p><strong>Evidence to keep:</strong> {note.evidence}</p>
        <p className={styles.explanationLimit}>{note.limit}</p>
        <button type="button" className={styles.mobileCleanLink} onClick={() => setAnnotated(false)}>View clean resume <ArrowRight aria-hidden="true" /></button>
        <div className={styles.actionStack}>
          <button type="button" className={`amber-specular-button ${styles.primary}`} onClick={() => onTemplate(selected.template)}>Use matching template <ArrowRight aria-hidden="true" /></button>
          <button type="button" className={styles.secondary} onClick={() => setNoteIndex((noteIndex + 1) % notes.length)}>Next explanation <ArrowRight aria-hidden="true" /></button>
        </div>
        <p className={styles.small} aria-live="polite">Explanation {noteIndex + 1} of {notes.length}</p>
      </aside>}
    </div>
    <div className={styles.toolbar}>
      <button type="button" className={styles.secondary} onClick={copyExample}><Copy aria-hidden="true" /> Copy resume text</button>
      <a className={styles.secondary} href={`/resume-templates/example-${selected.id}.pdf`} download><DownloadSimple aria-hidden="true" /> PDF example</a>
    </div>
    <p className={styles.small} role="status">{copyStatus}</p>
    <details className={styles.details}><summary>More about this example</summary><div><p>{selected.intro}</p>{selected.annotations.map(item => <section key={item.title} className={styles.annotation}><h3>{item.title}</h3><p>{item.why}</p><p><strong>Evidence:</strong> {item.evidence}</p><p><strong>Be ready to explain:</strong> {item.question}</p></section>)}<p>{selected.mistake}</p></div></details>
    <section className={styles.readingSection}><h2>Can you explain your own project?</h2><p>Use a project you actually built. Practise your contribution, decisions and tests; do not copy this fictional example as your experience.</p><Link className={styles.textButton} to="/behavioral?view=projects&area=overview">Practise explaining a project <ArrowRight aria-hidden="true" /></Link></section>
    <p className={styles.small}>Fictional teaching example. All identities, dates and measurements are assumptions, not hiring results. Contact links are placeholders. Reviewed {selected.reviewDate}.</p>
  </>;

  return <>
    <h1>Resume examples</h1><p className={styles.lead}>See what to include and why.</p>
    <p className={styles.small}>Four complete examples cover the roles below. For Java/Spring Boot, data engineering, AI application development and DevOps, <Link to={`/resume?section=roles&experience=${stage}`}>read the role guides</Link> and adapt a layout to your actual work.</p>
    <div className={styles.filters}>
      <label>Experience<SelectField options={stages} value={stage} onValueChange={onStageChange} aria-label="Example experience" /></label>
      <label>Role<SelectField options={roleOptions} value={role} onValueChange={setRole} aria-label="Example role" /></label>
    </div>
    <div className={styles.exampleGrid}>
      {visible.map(example => <article key={example.id} className={styles.exampleCard}>
        <ResumePaper example={example} compact family={example.template} />
        <div><span className={styles.tag}>Fictional example</span><h2>{example.title}</h2><p>{example.name} · {example.experience}</p><p>{example.id === 'aarav-student' ? 'A starting point for a final-year student using projects and coursework.' : example.id === 'rahul-fresher' ? 'A fresher’s resume combining internship experience and relevant projects.' : example.id === 'meera-backend' ? 'Professional work, technical decisions and clear individual contributions.' : 'Shipped features, complete user journeys and collaboration.'}</p>
          <button type="button" className={`amber-specular-button ${styles.primary}`} onClick={() => onSelect(example.id)}>Read example <ArrowRight aria-hidden="true" /></button>
        </div>
      </article>)}
    </div>
    <p className={styles.note}><strong>3–4 YOE:</strong> focus on ownership, design choices and trade-offs. Adapt the nearest example to your actual work.</p>
    {stage !== 'all' && <p className={styles.small}>{stageGuidance[stage]}</p>}
    {!visible.length && <div className={styles.empty}><h2>{stage === '3-4' ? 'Guidance for 3–4 YOE' : 'No exact example for these filters'}</h2><p>{stage === '3-4' ? 'Our complete examples reach 2.5 YOE. Use the guidance above and adapt one without copying its experience label.' : 'Try another role or show all experience levels.'}</p><button type="button" className={styles.secondary} onClick={() => { setRole('all'); onStageChange('all'); }}>Show all examples</button></div>}
  </>;
}
