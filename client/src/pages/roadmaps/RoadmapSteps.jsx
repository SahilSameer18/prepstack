import { useRef } from 'react';
import { CaretDown } from '@phosphor-icons/react';
import { Link } from 'react-router-dom';
import { coreStepNumber } from './roadmapMapModel';

// One semantic ordered path, styled as connected steps. CSS chooses desktop or
// mobile; neither requires a canvas, dragging or a second progress store.
export default function RoadmapSteps({ steps, selected, onFollow }) {
  const mobile = useRef(null);
  const position = coreStepNumber(steps, selected.id);
  const coreCount = steps.filter(step => step.depth !== 'optional').length;
  const follow = () => {
    if (mobile.current) mobile.current.open = false;
    onFollow();
  };
  const links = steps.map(step => (
    <li key={step.id} className="relative">
      <Link to={{ hash: `#${step.id}` }} onClick={follow} aria-current={step.id === selected.id ? 'step' : undefined}
        className={`relative flex min-h-14 items-start gap-3 rounded-lg border py-3 pl-4 pr-3 text-sm leading-relaxed transition-colors ${step.id === selected.id ? 'border-brand/50 bg-brand/[0.08] font-semibold text-fg' : 'border-transparent text-fg-3 hover:border-ink/20 hover:bg-ink/[0.025]'}`}>
        <span aria-hidden="true" className={`absolute -left-[23px] top-[19px] h-3 w-3 rounded-full border-2 ${step.id === selected.id ? 'border-brand bg-brand' : 'border-muted bg-canvas'}`} />
        <span aria-hidden="true" className="shrink-0 font-code text-xs leading-6">{coreStepNumber(steps, step.id) ? String(coreStepNumber(steps, step.id)).padStart(2, '0') : '+'}</span>
        <span>{step.title}{step.depth === 'optional' && <span className="mt-1 block text-xs font-normal text-muted">Optional branch</span>}</span>
      </Link>
    </li>
  ));
  return (
    <>
      <nav aria-label="Learning path" className="hidden min-w-0 lg:block">
        <div className="sticky top-24 max-h-[calc(100dvh-7rem)] overflow-y-auto rounded-xl border border-ink/20 bg-card p-5">
          <h2 className="mb-5 font-display text-lg font-semibold text-fg">Your learning path</h2>
          <ol className="ml-1 space-y-2 border-l border-ink/30 pl-4">{links}</ol>
        </div>
      </nav>
      <details ref={mobile} className="group mb-6 rounded-lg border border-ink/25 bg-card lg:hidden">
        <summary className="flex min-h-12 cursor-pointer list-none items-center justify-between gap-3 px-4 text-sm font-semibold text-fg [&::-webkit-details-marker]:hidden">
          All steps · {position ? `Viewing ${position} of ${coreCount} core steps` : 'Viewing an optional step'}
          <CaretDown aria-hidden="true" className="transition-transform group-open:rotate-180 motion-reduce:transition-none" />
        </summary>
        <nav aria-label="Learning path" className="border-t border-ink/15 p-4"><ol className="ml-2 space-y-2 border-l border-ink/30 pl-4">{links}</ol></nav>
      </details>
    </>
  );
}
