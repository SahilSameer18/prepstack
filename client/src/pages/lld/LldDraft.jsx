import { useId, useState } from 'react';
import { draftKey, MAX_DRAFT_LENGTH, readDraft, tabStorage, writeDraft } from './draftStorage';

export default function LldDraft({ id, version, prompt }) {
  const fieldId = useId();
  const [storage] = useState(tabStorage);
  const key = draftKey(id, version);
  const [draft, setDraft] = useState(() => readDraft(storage, key));
  const [message, setMessage] = useState('');

  function update(text) {
    const persisted = writeDraft(storage, key, text);
    setDraft({ text, persisted });
    setMessage('');
  }

  async function copy() {
    try {
      await navigator.clipboard.writeText(draft.text);
      setMessage('Copied. Paste it somewhere you want to keep.');
    } catch {
      setMessage('Copy was blocked. Select your text and copy it manually, or download it.');
    }
  }

  function download() {
    const url = URL.createObjectURL(
      new Blob([`${prompt}\n\n${draft.text}\n`], { type: 'text/plain;charset=utf-8' }),
    );
    const link = document.createElement('a');
    link.href = url;
    link.download = `${id}-notes.txt`;
    link.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
    setMessage('Download requested. Check your browser downloads.');
  }

  return (
    <section className="lld-draft" aria-labelledby={`${fieldId}-title`}>
      <p className="lld-eyebrow">Try a small change</p>
      <h2 id={`${fieldId}-title`}>Your turn</h2>
      <label htmlFor={fieldId}>{prompt}</label>
      <textarea
        id={fieldId}
        value={draft.text}
        onChange={(event) => update(event.target.value)}
        maxLength={MAX_DRAFT_LENGTH}
        rows={6}
        placeholder="Write your rules, assumptions and test cases in your own words."
      />
      <p className="lld-small" role="status">
        {draft.persisted
          ? 'Kept in this tab’s session storage. No account or server save.'
          : 'Memory only: browser storage is unavailable, full or invalid. Reloading can lose this answer. An older stored answer may reappear.'}
      </p>
      <details className="lld-storage-detail">
        <summary>How these notes are kept</summary>
        <p>
          Notes are limited to 4,000 characters per activity and a bounded total. They stay on this
          browser, not in your account. Session restoration or duplicated tabs may retain or copy
          them. Copy or download anything important. Clear removes this activity’s draft when
          browser storage allows it. Do not enter secrets or sensitive personal details.
        </p>
      </details>
      <div className="lld-actions">
        <button className="lld-button" disabled={!draft.text} onClick={copy}>
          Copy notes
        </button>
        <button className="lld-button lld-secondary" disabled={!draft.text} onClick={download}>
          Download .txt
        </button>
        <button className="lld-text-button" onClick={() => update('')}>
          Clear this draft
        </button>
        <span className="lld-small">
          {draft.text.length} / {MAX_DRAFT_LENGTH}
        </span>
      </div>
      <p role="status" className="lld-small">
        {message}
      </p>
    </section>
  );
}
