import ReadingText from '../../components/learning/ReadingText';
import { useState } from 'react';
import ThinkingScene from './ThinkingScene';

export default function TracePlayer({ values, trace }) {
  const [index, setIndex] = useState(0);
  const current = trace.steps[index];
  const windowSize = trace.steps[0].focus?.length;
  const isWindow = windowSize > 1 && trace.steps.every(step => step.focus.length === windowSize && step.focus.every((position, i) => !i || position === step.focus[i - 1] + 1));

  return (
    <figure className="trace-player dt-walkthrough min-w-0">
      <figcaption className="mb-5 flex items-center justify-between gap-4"><strong>Visual walkthrough</strong><span className="text-xs text-muted">Step {index + 1} of {trace.steps.length}</span></figcaption>
      <div className="dt-trace-layout"><div>
      <ThinkingScene scene={{ kind: 'sequence', values, range: isWindow ? [current.focus[0], current.focus[0] + windowSize] : undefined }} selected={current.focus} label="Input positions and values" />
      <dl className="dt-trace-state" aria-label="Current trace step">
        {trace.columns.map((column, cellIndex) => <div key={column}><dt className="text-muted">{column}</dt><dd className="mt-1 font-code text-fg">{current.cells[cellIndex]}</dd></div>)}
      </dl>
      </div><div className="dt-trace-explanation">
      <div aria-live="polite" aria-atomic="true" className="text-sm text-fg-3"><p className="mb-2 text-xs font-semibold text-brand">Step {index + 1} of {trace.steps.length}.</p><ReadingText text={current.explanation} /></div>
      <div className="dt-trace-nav">
        <button type="button" aria-label="Previous step" disabled={index === 0} onClick={() => setIndex((value) => value - 1)}>← Previous step</button>
        <button type="button" onClick={() => setIndex(0)}>Reset</button>
        <button type="button" aria-label="Next step" disabled={index === trace.steps.length - 1} onClick={() => setIndex((value) => value + 1)}>Next step →</button>
      </div></div></div>
    </figure>
  );
}
