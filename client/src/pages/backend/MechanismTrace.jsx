import { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowLeft, ArrowRight } from '@phosphor-icons/react';

export default function MechanismTrace({ diagram }) {
  const calm = useReducedMotion();
  const [index, setIndex] = useState(0);
  const stage = diagram.stages[index];
  return <figure className={`be-mechanism be-mechanism-${diagram.kind || 'flow'}`}>
    <figcaption>{diagram.title}<span>Illustrative state trace</span></figcaption>
    <ol className="be-mechanism-stops" aria-label="Trace events">{diagram.stages.map((item, i) => <li key={item.title}>
      <button type="button" aria-current={index === i ? 'step' : undefined} onClick={() => setIndex(i)}><span>{i + 1}</span>{item.title}</button>
    </li>)}</ol>
    <motion.div key={index} className="be-mechanism-detail" aria-live="polite" aria-atomic="true" initial={calm ? false : { y: 6 }} animate={{ y: 0 }} transition={{ duration: .24 }}><strong>{stage.title}</strong><p>{stage.detail}</p><dl><dt>State at this point</dt><dd>{stage.state}</dd></dl></motion.div>
    <div className="be-trace-controls"><span>Event {index + 1} of {diagram.stages.length}</span><div><button className="be-icon-button" type="button" aria-label="Previous trace event" disabled={index === 0} onClick={() => setIndex(index - 1)}><ArrowLeft /></button><button className="be-button be-secondary" type="button" onClick={() => setIndex(index === diagram.stages.length - 1 ? 0 : index + 1)}>{index === diagram.stages.length - 1 ? 'Restart trace' : 'Next trace event'}<ArrowRight /></button></div></div>
    <details className="be-disclosure"><summary>Read all events as text</summary><ol>{diagram.stages.map(item => <li key={item.title}><strong>{item.title}.</strong> {item.detail} State: {item.state}</li>)}</ol></details>
  </figure>;
}
