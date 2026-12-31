import { useId, useState } from 'react';
import { ArrowLeft, ArrowRight } from '@phosphor-icons/react';
import { Link } from 'react-router-dom';
import Reveal from '../ui/Reveal';
import { WINDOW_VALUES, windowPreview } from './homepageModel';

const EXAMPLES = [
  { id: 'dsa', label: 'DSA Thinking', to: '/dsa/thinking/fixed-window' },
  { id: 'sql', label: 'SQL', to: '/sql/learn/query-foundations' },
  { id: 'lld', label: 'LLD', to: '/lld/guides/entities-values-invariants' },
  { id: 'backend', label: 'Backend', to: '/backend/lessons/idempotency' },
];

export default function LearningExample() {
  const [selected, setSelected] = useState(0);
  const [step, setStep] = useState(0);
  const id = useId();
  const example = EXAMPLES[selected];
  const { sum, best } = windowPreview(step);

  function moveTab(event, index) {
    const next = event.key === 'ArrowRight' ? (index + 1) % EXAMPLES.length
      : event.key === 'ArrowLeft' ? (index + EXAMPLES.length - 1) % EXAMPLES.length
      : event.key === 'Home' ? 0 : event.key === 'End' ? EXAMPLES.length - 1 : null;
    if (next === null) return;
    event.preventDefault();
    setSelected(next);
    document.getElementById(`${id}-tab-${next}`)?.focus();
  }

  return <section aria-labelledby="home-example-heading" className="home-section home-split">
    <Reveal className="home-section-heading">
      <p className="home-eyebrow">Learning in action</p>
      <h2 id="home-example-heading">See the thinking.<br />Then try it.</h2>
      <p>An idea is easier to understand when you can follow what changes, and why.</p>
    </Reveal>
    <div className="home-example">
      <div role="tablist" aria-label="Learning previews" className="home-example-tabs">{EXAMPLES.map((item, index) => <button key={item.id} id={`${id}-tab-${index}`} role="tab" type="button" tabIndex={selected === index ? 0 : -1} aria-selected={selected === index} aria-controls={`${id}-panel`} onClick={() => setSelected(index)} onKeyDown={event => moveTab(event, index)}>{item.label}</button>)}</div>
      <div role="tabpanel" id={`${id}-panel`} aria-labelledby={`${id}-tab-${selected}`} tabIndex={0} className="home-example-panel">
        <p className="home-small-note">Illustrative preview · not a graded attempt</p>
        {example.id === 'dsa' && <>
          <h3>Slide the window. Keep the right sum.</h3>
          <p>Find the largest sum of exactly two consecutive numbers.</p>
          <ol className="home-array" aria-label="Input values; highlighted positions form the current window">{WINDOW_VALUES.map((value, index) => <li key={index} className={index === step || index === step + 1 ? 'is-in-window' : ''} aria-label={`${value}${index === step || index === step + 1 ? ', in the window' : ''}`}>{value}</li>)}</ol>
          <div className="home-trace" aria-live="polite" aria-atomic="true"><strong>Sum: {sum}</strong><span>Best so far: {best}</span></div>
          <p className="home-small-note">{step === 0 ? 'Start with a real window—even when its sum is negative.' : `Remove ${WINDOW_VALUES[step - 1]}, add ${WINDOW_VALUES[step + 1]}. The window still contains exactly two numbers.`}</p>
          <div className="home-example-controls"><button type="button" disabled={step === 0} onClick={() => setStep(value => value - 1)} aria-label="Previous window"><ArrowLeft aria-hidden="true" /> Previous</button><span>{step + 1} / 3</span><button type="button" disabled={step === 2} onClick={() => setStep(value => value + 1)}>Next window <ArrowRight aria-hidden="true" /></button></div>
        </>}
        {example.id === 'sql' && <>
          <h3>Decide which rows belong in the result.</h3>
          <p>In the lesson’s customer example, keep active customers in Pune, then return their IDs and names.</p>
          <pre><code>{"SELECT id, name\nFROM customers\nWHERE active = TRUE\n  AND city = 'Pune'\nORDER BY id;"}</code></pre>
          <p className="home-small-note">Read-only illustration, not executed here. The full lesson includes input data and expected results.</p>
        </>}
        {example.id === 'lld' && <>
          <h3>Start with the rule your design must protect.</h3>
          <div className="home-flow" aria-label="Parking design example"><span>One free spot</span><ArrowRight aria-hidden="true" /><span>Allocate to a vehicle</span></div>
          <p><strong>The invariant:</strong> a spot must not be assigned to two vehicles at once.</p>
          <p>Decide who owns allocation and how checking and assigning stay atomic—one indivisible operation.</p>
          <p className="home-small-note">A design sketch, not a running parking application.</p>
        </>}
        {example.id === 'backend' && <>
          <h3>The response was lost. Should you repeat the work?</h3>
          <div className="home-flow" aria-label="Retry scenario"><span>Request succeeds</span><ArrowRight aria-hidden="true" /><span>Response is lost</span><ArrowRight aria-hidden="true" /><span>Client retries</span></div>
          <p>A retry does not prove the first operation failed. An idempotency key identifies the same logical action so the service can handle a duplicate safely.</p>
          <p className="home-small-note">What if it crashes before recording the result? The full lesson follows that recovery case too.</p>
        </>}
        <Link to={example.to} className="home-text-link">Explore {example.label} <ArrowRight aria-hidden="true" /></Link>
      </div>
    </div>
  </section>;
}
