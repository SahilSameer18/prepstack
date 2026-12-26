import { ArrowSquareOut, ArrowRight } from '@phosphor-icons/react';
import { Link } from 'react-router-dom';

// Authored reading and manual practice only: opening a group never records completion.
export default function TopicActivity({ activity }) {
  if (!activity) return null;
  const { learn, practice, check } = activity;
  const linkClass = 'inline-flex min-h-11 items-center gap-2 py-2 text-sm font-semibold text-brand underline-offset-4 hover:underline';

  return (
    <div className="mt-5 space-y-4 border-t border-ink/10 pt-4">
      <div>
        <h4 className="text-sm font-semibold text-fg">Learn</h4>
        {learn.href.startsWith('/') ? (
          <Link to={learn.href} className={linkClass}>
            {learn.label}<ArrowRight aria-hidden="true" className="shrink-0" />
          </Link>
        ) : (
          <a href={learn.href} target="_blank" rel="noopener noreferrer" className={linkClass}>
            {learn.label}<ArrowSquareOut aria-hidden="true" className="shrink-0" />
            <span className="sr-only"> (opens in a new tab)</span>
          </a>
        )}
        <p className="text-sm leading-relaxed text-muted">{learn.focus}</p>
      </div>
      <div>
        <h4 className="text-sm font-semibold text-fg">Try this</h4>
        <p className="mt-1 text-base leading-relaxed text-fg-3">{practice}</p>
      </div>
      <div>
        <h4 className="text-sm font-semibold text-fg">Check your work</h4>
        <p className="mt-1 text-base leading-relaxed text-fg-3">{check}</p>
        <p className="mt-2 text-sm leading-relaxed text-muted">Check this yourself. Reading or practising here does not save progress or give a score.</p>
      </div>
    </div>
  );
}
