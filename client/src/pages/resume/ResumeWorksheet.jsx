import { useState } from 'react';
import { Copy, ArrowCounterClockwise } from '@phosphor-icons/react';
import { bulletExercises } from '../../data/resume/handbook';
import { buildBullet } from './resumeModel';
import styles from './Resume.module.css';

const emptyFields = { contribution: '', method: '', purpose: '', measured: '' };
const fields = [
  ['contribution', 'What did you build or change?', 'Added access checks for task records'],
  ['method', 'How did you do it? (optional)', 'role-based rules and integration tests'],
  ['purpose', 'What was the purpose? (optional)', 'prevent users changing another user’s tasks'],
  ['measured', 'Observed or measured result (optional)', 'Describe only what you actually checked'],
];

export default function ResumeWorksheet() {
  const [values, setValues] = useState(emptyFields);
  const [editedDraft, setEditedDraft] = useState(null);
  const [status, setStatus] = useState('');
  const draft = editedDraft ?? buildBullet(values);

  function updateField(key, value) {
    setValues(current => ({ ...current, [key]: value }));
    setEditedDraft(null);
    setStatus('');
  }

  async function copyBullet() {
    try {
      await navigator.clipboard.writeText(draft);
      setStatus('Bullet copied. Check that every detail is true.');
    } catch {
      setStatus('Copy is unavailable. Select the draft text and copy it manually.');
    }
  }

  return <>
    <h1>Describe work you can explain.</h1>
    <p className={styles.lead}>Start with facts. Use numbers only when you measured them.</p>
    <div className={styles.worksheet}>
      <div className={styles.fieldList}>
        <h2>Turn your work into a clear bullet</h2><p>Use details from your project, internship or job.</p>
        {fields.map(([key, label, placeholder]) => <label key={key}>{label}{key === 'purpose'
          ? <textarea rows={2} maxLength={600} value={values[key]} onChange={event => updateField(key, event.target.value)} placeholder={placeholder} />
          : <input type="text" maxLength={600} value={values[key]} onChange={event => updateField(key, event.target.value)} placeholder={placeholder} />}</label>)}
      </div>
      <div className={styles.draftPanel}>
        <h2>Your draft <span>Editable</span></h2><label className="sr-only" htmlFor="resume-bullet-draft">Edit the wording before you copy. Changing a field rebuilds this draft.</label>
        <textarea id="resume-bullet-draft" rows={6} maxLength={3000} value={draft} onChange={event => { setEditedDraft(event.target.value); setStatus(''); }} placeholder="Add what you built or changed to begin." />
        <div className={styles.toolbar}>
          <button type="button" className={`amber-specular-button ${styles.primary}`} disabled={!draft.trim()} onClick={copyBullet}><Copy aria-hidden="true" /> Copy bullet</button>
          <button type="button" className={styles.secondary} onClick={() => { setValues(emptyFields); setEditedDraft(null); setStatus('Fields and draft cleared.'); }}><ArrowCounterClockwise aria-hidden="true" /> Reset fields</button>
        </div>
        <p className={styles.privacyNote}>Draft stays in this page. Nothing is sent to AI.</p>
        <p className={styles.privacyNote}>Check that every detail is true for your work.</p>
        <p className={styles.small}>Copy before leaving. Refresh clears this draft; it is not saved to your account.</p>
        <p className={styles.small} role="status">{status}</p>
      </div>
    </div>
    <p className={styles.small}>The worksheet joins your phrases. It does not verify facts; edit the wording before copying.</p>
    <section className={styles.readingSection}><h2>Practise with facts</h2><p>These are fictional exercises, not claims to copy into your resume.</p>
      {bulletExercises.map(item => <details key={item.title} className={styles.details}><summary>{item.title}</summary><div><p><strong>Weak:</strong> {item.weak}</p><p><strong>Facts:</strong> {item.facts}</p><p><strong>Possible rewrite:</strong> {item.rewrite}</p><p>{item.why}</p></div></details>)}
    </section>
  </>;
}
