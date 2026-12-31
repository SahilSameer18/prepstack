import ReadingText from '../../components/learning/ReadingText';
import { useState } from 'react';

export default function TracePlayer({ values, trace }) {
  const [index, setIndex] = useState(0);
  const current = trace.steps[index];

  return (
    <figure className="trace-player min-w-0 space-y-4 rounded-xl border border-ink/15 p-4 sm:p-6">
      <figcaption className="font-semibold text-fg">Walk through the decisions</figcaption>
      <div className="flex flex-wrap gap-2" aria-label="Input positions and values">
        {values.map((value, position) => (
          <div key={position} aria-label={`Position ${position}, value ${value}`} data-active={current.focus.includes(position)} className={`trace-position min-w-12 max-w-32 shrink-0 rounded-lg border p-2 text-center font-code [overflow-wrap:anywhere] ${current.focus.includes(position) ? 'border-brand bg-brand/10 text-fg' : 'border-ink/10 text-muted'}`}>
            <span className="block text-xs">i={position}</span>
            <span className="block text-lg font-bold">{value}</span>
          </div>
        ))}
      </div>
      <p className="text-xs text-muted">i is the zero-based input position; the item below it is the original input value.</p>
      <dl className="grid grid-cols-2 gap-4 border-y border-ink/10 py-4 text-sm" aria-label="Current trace step">
        {trace.columns.map((column, cellIndex) => <div key={column}><dt className="text-muted">{column}</dt><dd className="mt-1 font-code text-fg">{current.cells[cellIndex]}</dd></div>)}
      </dl>
      <div aria-live="polite" aria-atomic="true" className="text-sm text-fg-3"><p className="mb-2 font-code text-xs text-muted">Step {index + 1} of {trace.steps.length}.</p><ReadingText text={current.explanation} /></div>
      <div className="flex flex-wrap gap-3">
        <button type="button" disabled={index === 0} onClick={() => setIndex((value) => value - 1)} className="min-h-11 rounded-lg border border-ink/20 px-4 text-sm disabled:opacity-40">Previous step</button>
        <button type="button" disabled={index === trace.steps.length - 1} onClick={() => setIndex((value) => value + 1)} className="min-h-11 rounded-lg border border-ink/20 px-4 text-sm disabled:opacity-40">Next step</button>
      </div>
    </figure>
  );
}
