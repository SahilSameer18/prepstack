import { useState } from 'react';

export default function ThinkingCode({ text }) {
  const [status, setStatus] = useState('');
  async function copy() {
    try { await navigator.clipboard.writeText(text); setStatus('Copied'); }
    catch { setStatus('Could not copy. Select the code to copy it.'); }
  }
  return <div className="dt-code"><div className="dt-code-toolbar"><span>Java</span><button type="button" onClick={copy}>Copy Java code</button><span role="status">{status}</span></div><pre tabIndex={0} aria-label="Java example"><code>{text}</code></pre></div>;
}
