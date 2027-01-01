import { useState } from 'react';
import { Copy } from '@phosphor-icons/react';

const tokens = /(\/\*[\s\S]*?\*\/|\/\/[^\n]*|--[^\n]*|"(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*'|\b(?:class|interface|extends|implements|public|private|protected|static|final|void|int|long|boolean|return|new|if|else|for|while|throw|throws|try|catch|synchronized|volatile|null|true|false|SELECT|FROM|WHERE|JOIN|ON|INSERT|UPDATE|SET|DELETE|CREATE|TABLE|INDEX|AND|OR|ORDER|BY|GROUP|AS|LIMIT|BEGIN|COMMIT|ROLLBACK)\b|\b\d+(?:\.\d+)?\b)/g;

export default function NotesCodeBlock({ text, language }) {
  const [status, setStatus] = useState('');
  const known = /^(java|sql)$/i.test(language || '');
  async function copy() {
    try { await navigator.clipboard.writeText(text); setStatus('Copied'); }
    catch { setStatus('Could not copy. Select the code to copy it.'); }
  }
  return <div className="reading-code"><div className="notes-code-toolbar"><span>{language || 'Code example'}</span><button type="button" onClick={copy} aria-label={`Copy ${language || 'code'} example`}><Copy aria-hidden="true" /> Copy</button><span role="status">{status}</span></div>
    <pre tabIndex={0} aria-label={`${language || 'Code'} example`}><code>{known ? text.split(tokens).map((part, i) => {
      const style = /^\/\/|^\/\*|^--/.test(part) ? 'comment' : /^["']/.test(part) ? 'string' : /^\d/.test(part) ? 'number' : i % 2 ? 'keyword' : undefined;
      return style ? <span key={i} className={`notes-token-${style}`}>{part}</span> : part;
    }) : text}</code></pre>
  </div>;
}
