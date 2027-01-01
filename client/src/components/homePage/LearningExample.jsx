import { useId, useState } from 'react';
import { ArrowLeft, ArrowRight } from '@phosphor-icons/react';
import { Link } from 'react-router-dom';
import { motion, useTransform } from 'framer-motion';
import { WINDOW_VALUES, windowPreview } from './homepageModel';
import { HOME_MOTION } from '../../utils/motion';
import { useHomeChapter } from './useHomeChapter';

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
  const { ref, progress, spatial, reduced } = useHomeChapter();
  const focusY = useTransform(progress, [0, 0.35, 0.7, 1], [HOME_MOTION.focusTravel, 0, 0, -6]);
  const focusScale = useTransform(progress, [0, 0.35, 1], [0.985, 1, 1]);
  const rule = useTransform(progress, [0, 0.3, 1], [0.05, 1, 1]);

  function moveTab(event, index) {
    const next = event.key === 'ArrowRight' ? (index + 1) % EXAMPLES.length
      : event.key === 'ArrowLeft' ? (index + EXAMPLES.length - 1) % EXAMPLES.length
      : event.key === 'Home' ? 0 : event.key === 'End' ? EXAMPLES.length - 1 : null;
    if (next === null) return;
    event.preventDefault();
    setSelected(next);
    document.getElementById(`${id}-tab-${next}`)?.focus();
  }

  return <section ref={ref} aria-labelledby="home-example-heading" className="home-section home-demonstration">
    <motion.span aria-hidden="true" className="home-scene-rule" style={{ scaleX: reduced ? 1 : rule }} />
    <div className="home-section-heading" data-home-reveal="left">
      <h2 id="home-example-heading">See the thinking.<br />Then try it.</h2>
      <p>An idea is easier to understand when you can follow what changes, and why.</p>
    </div>
    <div className="home-example" data-home-reveal="right" data-home-panel="true" data-home-beat="1">
      <div role="tablist" aria-label="Learning previews" className="home-example-tabs">{EXAMPLES.map((item, index) => <button key={item.id} id={`${id}-tab-${index}`} role="tab" type="button" tabIndex={selected === index ? 0 : -1} aria-selected={selected === index} aria-controls={`${id}-panel`} onClick={() => setSelected(index)} onKeyDown={event => moveTab(event, index)}>
        {item.label}
        {selected === index && <motion.span aria-hidden="true" className="home-tab-indicator" layoutId={reduced ? undefined : `${id}-tab-indicator`} transition={reduced ? { duration: 0 } : HOME_MOTION.selection} />}
      </button>)}</div>
      <div role="tabpanel" id={`${id}-panel`} aria-labelledby={`${id}-tab-${selected}`} tabIndex={0} className="home-example-panel">
        <p className="home-small-note">Illustrative preview · not a graded attempt</p>
        {example.id === 'dsa' && <>
          <h3>Largest sum of exactly two consecutive numbers</h3>
          <p>Consecutive means next to each other. Start with the first pair, then move one place right.</p>
          <motion.div className="home-array-stage" style={{ y: spatial ? focusY : 0, scale: spatial ? focusScale : 1 }}>
            <motion.span className="home-window-boundary" aria-hidden="true" initial={false} animate={{ left: `${step * 25}%` }} transition={reduced ? { duration: 0 } : HOME_MOTION.selection} />
            <ol className="home-array" aria-label="Input values; highlighted positions form the current window">{WINDOW_VALUES.map((value, index) => <li key={index} className={index === step || index === step + 1 ? 'is-in-window' : ''} aria-label={`${value}${index === step || index === step + 1 ? ', in the window' : ''}`}>{value}</li>)}</ol>
          </motion.div>
          <div className="home-trace" aria-live="polite" aria-atomic="true"><strong>Sum: {sum}</strong><span>Best so far: {best}</span></div>
          <p className="home-small-note">{step === 0 ? 'The first two numbers are −4 and 2. Their sum is −2. Start with this real pair, even when the sum is negative.' : `Remove ${WINDOW_VALUES[step - 1]}, add ${WINDOW_VALUES[step + 1]}. The window still contains exactly two numbers.`}</p>
          <div className="home-example-controls"><button type="button" disabled={step === 0} onClick={() => setStep(value => value - 1)} aria-label="Previous window"><ArrowLeft aria-hidden="true" /> Previous</button><button type="button" onClick={() => setStep(0)} disabled={step === 0} aria-label="Reset example">Reset · {step + 1} / 3</button><button type="button" disabled={step === 2} onClick={() => setStep(value => value + 1)}>Next window <ArrowRight aria-hidden="true" /></button></div>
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
        {example.id === 'dsa' && step === 2 && <p className="home-example-conclusion">All three pairs checked: −2, 1 and 2. The largest sum is 2. Reusing the previous sum is called a fixed-size sliding window.</p>}
        <Link to={example.to} className="home-text-link">Explore {example.label} <ArrowRight aria-hidden="true" /></Link>
      </div>
    </div>
  </section>;
}
