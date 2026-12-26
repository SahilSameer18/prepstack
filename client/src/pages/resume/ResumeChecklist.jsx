import { useState } from 'react';
import { Link } from 'react-router-dom';
import { DownloadSimple, ArrowCounterClockwise } from '@phosphor-icons/react';
import { checklist } from '../../data/resumeGuide';
import { exportResumeChecklistPdf } from '../../utils/exportResumeChecklistPdf';
import styles from './Resume.module.css';

export default function ResumeChecklist() {
  const [checked, setChecked] = useState([]);
  const [downloading, setDownloading] = useState(false);
  const [status, setStatus] = useState('');
  const total = checklist.reduce((count, group) => count + group.items.length, 0);

  async function downloadChecklist() {
    setDownloading(true);
    setStatus('Preparing your PDF…');
    try {
      await exportResumeChecklistPdf();
      setStatus('Checklist download started. The PDF is a blank copy for printing.');
    } catch {
      setStatus('Could not make the PDF. Please try again.');
    } finally {
      setDownloading(false);
    }
  }

  return <>
    <div className={styles.checklistLayout}>
      <div><h1>Final resume check</h1><p className={styles.lead}>Use this before each application.</p>
        <p className={styles.note}>Follow the employer or campus instructions first.</p>
        <p className={styles.small} aria-live="polite">{checked.length} of {total} checked</p>
        {checklist.map(group => <fieldset className={styles.checkGroup} key={group.group}><legend>{group.group}</legend>
          {group.items.map((item, index) => { const id = `${group.group}-${index}`; const [title, ...detail] = item.split('; '); return <label key={id}><input type="checkbox" checked={checked.includes(id)} onChange={event => setChecked(current => event.target.checked ? [...current, id] : current.filter(value => value !== id))} /><span><strong>{title}</strong>{detail.length > 0 && <small>{detail.join('; ')}</small>}</span></label>; })}
        </fieldset>)}
        <p>Want feedback for a particular job? <Link to="/analyzer" className={styles.textButton}>Open Role Analyzer</Link></p><p className={styles.small}>Optional. Review its suggestions yourself.</p>
      </div>
      <aside className={styles.summaryPanel}>
        <h2>One-page checklist</h2><p>A printable list of checks before you apply.</p>
        <div className={styles.checklistPreview} aria-hidden="true"><h3>Resume final checklist</h3>{checklist.map(group => <section key={group.group}><h4>{group.group}</h4>{group.items.slice(0, 3).map(item => <p key={item}><span />{item}</p>)}</section>)}</div>
        <p className={styles.small}>Preview shown. The PDF includes all 17 checks.</p>
        <button type="button" className={`amber-specular-button ${styles.primary}`} disabled={downloading} onClick={downloadChecklist}><DownloadSimple aria-hidden="true" />{downloading ? 'Preparing…' : 'Download checklist PDF'}</button>
        <button type="button" className={styles.secondary} onClick={() => { setChecked([]); setStatus('Checklist reset.'); }}><ArrowCounterClockwise aria-hidden="true" /> Reset checklist</button>
        <p className={styles.small}>Checks stay in memory while this view is open. Leaving or refreshing clears them.</p>
        <p className={styles.small} role="status">{status}</p>
        <p className={styles.small}>A reminder, not an ATS score or a prediction of interviews.</p>
      </aside>
    </div>
  </>;
}
