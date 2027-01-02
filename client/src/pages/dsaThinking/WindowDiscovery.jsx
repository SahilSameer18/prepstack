import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, useReducedMotion } from 'framer-motion';
import { windowTrace } from './discoveryModel';

const values = [2, 5, 1, 3, 4];
const size = 3;
const steps = windowTrace(values, size);

export default function WindowDiscovery() {
  const [index, setIndex] = useState(0);
  const reduce = useReducedMotion();
  const current = steps[index];
  return <section className="dt-window-demo" aria-label="Explore a sliding window">
    <p className="dt-demo-label">Try it yourself</p>
    <div className="dt-demo-heading"><h2>Find the largest sum of 3 consecutive numbers.</h2><p>Consecutive means next to each other.</p></div>
    <div className="dt-demo-work">
      <div className="dt-discovery-array" aria-label="Numbers and selected group">
        <motion.span aria-hidden="true" className="dt-window-boundary" initial={false} animate={{ x: `${current.start * 100}%` }} transition={reduce ? { duration: 0 } : { type: 'spring', stiffness: 280, damping: 30 }} style={{ width: `${100 / values.length}%` }} />
        {values.map((value, position) => <div key={position} data-active={position >= current.start && position < current.start + size}><span>{position}</span><strong>{value}</strong></div>)}
      </div>
      <p className="dt-demo-change">{index === 0 ? 'Start with the first three numbers.' : `Remove ${current.leaving}. Add ${current.entering}. The other two values stay.`}</p>
    </div>
    <div className="dt-demo-result">
      <div aria-live="polite" aria-atomic="true"><p className="dt-demo-equation">{index === 0 ? '2 + 5 + 1' : `${steps[index - 1].sum} − ${current.leaving} + ${current.entering}`} = <strong>{current.sum}</strong></p><p>Total: {current.sum} <span className="dt-demo-best">Best so far: {current.best}</span></p></div>
      <div className="dt-demo-controls"><button type="button" disabled={index === 0} onClick={() => setIndex(value => Math.max(0, value - 1))}>← Previous range</button><span>Step {index + 1} of {steps.length}</span><button type="button" disabled={index === steps.length - 1} onClick={() => setIndex(value => Math.min(steps.length - 1, value + 1))}>Next range →</button><button type="button" onClick={() => setIndex(0)}>Reset</button></div>
      {index === steps.length - 1 && <p className="dt-demo-discovery" role="status">Largest sum: {current.best}. This reuse is called a fixed-size sliding window. <Link to="/dsa/thinking/fixed-window">See why it works →</Link></p>}
    </div>
  </section>;
}
