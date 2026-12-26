import { ArrowSquareOut, ArrowRight } from '@phosphor-icons/react';
import { Link } from 'react-router-dom';

// A reading link, a clear task and a manual check; no runner or download feature.
export default function TopicActivity({ activity, first, headingId }) {
  const { learn, practice, check, instructions = [] } = activity;
  const linkClass = 'inline-flex min-h-11 items-center gap-2 py-2 text-sm font-semibold text-brand underline underline-offset-4';
  return (
    <div className="space-y-5">
      <h3 id={headingId} tabIndex={-1} className="scroll-mt-28 font-display text-xl font-semibold tracking-tight text-fg outline-none sm:text-2xl">{first ? 'Your first task' : 'Your task'}</h3>
      <dl className="space-y-4 text-sm leading-relaxed">
        <div className="sm:grid sm:grid-cols-[65px_minmax(0,1fr)] sm:gap-4">
          <dt className="font-semibold text-fg">Learn</dt>
          <dd className="min-w-0">
            {learn.href.startsWith('/') ? <Link to={learn.href} className={linkClass}>{learn.label}<ArrowRight aria-hidden="true" /></Link>
              : <a href={learn.href} target="_blank" rel="noopener noreferrer" className={linkClass}>{learn.label}<ArrowSquareOut aria-hidden="true" /><span className="sr-only"> (opens in a new tab)</span></a>}
            <p className="text-muted">{learn.focus}</p>
          </dd>
        </div>
        <div className="sm:grid sm:grid-cols-[65px_minmax(0,1fr)] sm:gap-4">
          <dt className="font-semibold text-fg">Do</dt>
          <dd className="min-w-0 text-base text-fg-3">
            <p>{practice}</p>
            {instructions.length > 0 && <ol className="mt-3 list-decimal space-y-2 pl-5 text-sm">{instructions.map(instruction => <li key={instruction}>{instruction}</li>)}</ol>}
          </dd>
        </div>
        <div className="sm:grid sm:grid-cols-[65px_minmax(0,1fr)] sm:gap-4">
          <dt className="font-semibold text-fg">Check</dt>
          <dd className="text-base text-fg-3">{check}</dd>
        </div>
      </dl>
      <p className="text-xs leading-relaxed text-muted">Self-check. Reading or practising here does not save completion or give a score.</p>
    </div>
  );
}
