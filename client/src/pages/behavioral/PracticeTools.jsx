import { useState } from 'react';
import styles from './Behavioral.module.css';

export function CopyButton({ text, disabled = false }) {
  const [status, setStatus] = useState('');

  async function copy() {
    try {
      await navigator.clipboard.writeText(text);
      setStatus('Copied. Keep it somewhere you trust.');
    } catch {
      setStatus('Copy was blocked. Select the text in your fields and copy it manually.');
    }
  }

  return <div className={styles.copy}>
    <button type="button" className={styles.primary} disabled={disabled} onClick={copy}>Copy draft</button>
    <span role="status">{status}</span>
  </div>;
}

export function SelfReview({ checks, name }) {
  return <details className={styles.disclosure}>
    <summary>Review my answer</summary>
    <p className={styles.small}>Your own checklist, not an automatic grade. Skip checks that do not fit the question.</p>
    <div className={styles.checklist}>
      {checks.map(([title, question]) => <label key={title}>
        <input type="checkbox" name={`${name}-${title}`} />
        <span><strong>{title}</strong>{question}</span>
      </label>)}
    </div>
  </details>;
}
