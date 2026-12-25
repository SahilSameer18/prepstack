import { Link } from 'react-router-dom';
import { previewFragment } from './roadmapPreview';

export default function MilestoneNavigation({ milestones, selected, onChoose, onFollow }) {
  return (
    <>
      <nav aria-label="Preview milestones" className="hidden lg:block">
        <ol className="sticky top-24 max-h-[calc(100dvh-7rem)] space-y-1 overflow-y-auto border-l border-ink/10 pl-3 pr-2">
          {milestones.map((step, index) => (
            <li key={step.id}>
              <Link
                to={{ hash: previewFragment(step.id) }}
                onClick={() => onFollow(step.id)}
                aria-current={step.id === selected.id ? 'step' : undefined}
                className={`flex min-h-11 gap-3 rounded-lg px-2 py-2.5 text-sm leading-relaxed ${step.id === selected.id ? 'bg-brand/5 font-semibold text-fg' : 'text-muted hover:text-fg'}`}
              >
                <span aria-hidden="true" className="w-4 shrink-0">{index + 1}</span>
                <span>{step.title}</span>
              </Link>
            </li>
          ))}
        </ol>
      </nav>
      <div className="mb-7 lg:hidden">
        <label htmlFor="preview-milestone" className="mb-2 block text-sm font-semibold text-fg">Choose a milestone</label>
        <select
          id="preview-milestone"
          value={selected.id}
          onChange={event => onChoose(event.target.value)}
          className="min-h-12 w-full min-w-0 rounded-xl border border-ink/20 bg-card px-3 text-base text-fg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
        >
          {milestones.map((step, index) => <option key={step.id} value={step.id}>{index + 1}. {step.title}</option>)}
        </select>
      </div>
    </>
  );
}
