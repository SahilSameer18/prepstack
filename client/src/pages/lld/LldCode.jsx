import { useState } from 'react';
import foundationSnippets from '../../data/lld/snippets.json' with { type: 'json' };
import designSnippets from '../../data/lld/designSnippets.json' with { type: 'json' };
import completionSnippets from '../../data/lld/completionSnippets.json' with { type: 'json' };

const snippets = { ...foundationSnippets, ...designSnippets, ...completionSnippets };

export default function LldCode({ id }) {
  const [message, setMessage] = useState('');
  const snippet = snippets[id];
  if (!snippet) return <p>Example unavailable. Use this page’s downloadable project.</p>;

  async function copy() {
    try {
      await navigator.clipboard.writeText(snippet.code);
      setMessage('Code copied');
    } catch {
      setMessage('Copy blocked. Select the code and copy it manually.');
    }
  }

  return (
    <figure className="lld-code">
      <figcaption>
        <span>Java 21 · {snippet.file.split('/').at(-1)}</span>
        <button onClick={copy} aria-label={`Copy ${id} Java example`}>
          Copy
        </button>
      </figcaption>
      <pre tabIndex={0} aria-label={`${id} Java source`}>
        <code>{snippet.code}</code>
      </pre>
      <p className="lld-small">
        {message ||
          'Excerpt from the tested download; surrounding declarations and imports are included there.'}
      </p>
    </figure>
  );
}
