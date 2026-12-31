import { useState } from 'react';
import ThinkingScene from './ThinkingScene';

const values = [2, 5, 1, 3, 4];
const size = 3;
export default function WindowDiscovery() {
  const [start, setStart] = useState(0);
  const total = values.slice(start, start + size).reduce((sum, value) => sum + value, 0);
  return <section className="dt-window-demo" aria-label="Explore a sliding window">
    <p className="dt-small-label">A small idea, made visible</p>
    <ThinkingScene scene={{ kind: 'sequence', values, range: [start, start + size] }} />
    <p aria-live="polite">Three neighbouring values. Total: <strong>{total}</strong></p>
    <div className="dt-demo-controls"><button type="button" disabled={start === 0} onClick={() => setStart(value => value - 1)}>← Previous range</button><button type="button" disabled={start === values.length - size} onClick={() => setStart(value => value + 1)}>Next range →</button></div>
    <p className="dt-scene-note">Move the range. Notice which values leave and enter.</p>
  </section>;
}
