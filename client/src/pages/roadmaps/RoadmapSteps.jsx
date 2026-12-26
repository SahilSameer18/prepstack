import { useRef } from 'react';
import { CaretDown } from '@phosphor-icons/react';
import { Link } from 'react-router-dom';

// Both responsive navigators use the same links. Only one is displayed at a time.
export default function RoadmapSteps({ steps, selected, onFollow }) {
  const mobile = useRef(null);
  const position = steps.findIndex(step => step.id === selected.id) + 1;
  const follow = () => {
    if (mobile.current) mobile.current.open = false;
    onFollow();
  };
  const links = steps.map((step, index) => (
    <li key={step.id} className="relative">
      <Link to={{ hash: `#${step.id}` }} onClick={follow} aria-current={step.id === selected.id ? 'step' : undefined}
        className={`relative flex min-h-12 items-start gap-3 rounded-r-lg border-l-2 py-3 pl-4 pr-2 text-sm leading-relaxed transition-colors ${step.id === selected.id ? 'border-brand bg-brand/[0.045] font-semibold text-fg' : 'border-transparent text-muted hover:text-fg'}`}>
        <span aria-hidden="true" className={`absolute -left-[5px] top-[19px] h-2 w-2 rounded-full border bg-canvas ${step.id === selected.id ? 'border-brand' : 'border-muted'}`} />
        <span aria-hidden="true" className="shrink-0 font-code text-xs leading-6">{String(index + 1).padStart(2, '0')}</span>
        <span>{step.title}</span>
      </Link>
    </li>
  ));
  return (
    <>
      <nav aria-label="Learning path" className="hidden lg:block">
        <div className="sticky top-24 max-h-[calc(100dvh-7rem)] overflow-y-auto pb-5 pl-1 pr-3">
          <h2 className="mb-4 text-xs font-semibold uppercase tracking-[0.12em] text-fg-3">Learning path</h2>
          <ol className="ml-1 border-l border-ink/15">{links}</ol>
        </div>
      </nav>
      <details ref={mobile} className="group mb-7 rounded-xl border border-ink/25 bg-card lg:hidden">
        <summary className="flex min-h-12 cursor-pointer list-none items-center justify-between gap-3 px-4 text-sm font-semibold text-fg [&::-webkit-details-marker]:hidden">
          All steps · {position} of {steps.length}
          <CaretDown aria-hidden="true" className="transition-transform group-open:rotate-180 motion-reduce:transition-none" />
        </summary>
        <nav aria-label="Learning path" className="border-t border-ink/10 px-4 py-3"><ol className="ml-1 border-l border-ink/15">{links}</ol></nav>
      </details>
    </>
  );
}