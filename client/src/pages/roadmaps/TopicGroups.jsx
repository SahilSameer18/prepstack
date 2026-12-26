import { CaretDown } from '@phosphor-icons/react';
import { topicDefinitions } from './roadmapPreview';

// A disclosure is reading/navigation only. Avoid checkmarks that look like saved completion.
export default function TopicGroups({ milestone, selectedGroup, glossary, onToggle, compact = false }) {
  return (
    <div className="divide-y divide-ink/10 border-y border-ink/15">
      {milestone.groups.map(group => {
        const open = selectedGroup?.id === group.id;
        const anchor = `${milestone.id}/${group.id}`;
        const definitions = topicDefinitions(group, glossary);
        return (
          <div key={group.id} className={`min-w-0 ${compact && open ? 'rounded-lg bg-brand/[0.06]' : ''}`}>
            <h3>
              <button
                id={anchor}
                type="button"
                aria-expanded={open}
                aria-controls={`${anchor}-content`}
                onClick={() => onToggle(open ? null : group.id)}
                className={`flex w-full scroll-mt-28 items-start justify-between gap-4 rounded-lg text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand ${compact ? 'min-h-12 px-3 py-3' : 'min-h-16 px-1 py-5'}`}
              >
                <span className="min-w-0">
                  <span className="flex flex-wrap items-center gap-x-3 gap-y-1">
                    <span className={`font-display font-semibold text-fg ${compact ? 'text-base' : 'text-lg sm:text-xl'}`}>{group.title}</span>
                    {group.depth === 'optional' && <span className="text-xs font-medium text-muted">Optional</span>}
                  </span>
                  {!compact && !open && <span className="mt-1.5 block text-sm leading-relaxed text-muted [overflow-wrap:anywhere]">{group.topics.slice(0, 3).join(' · ')}</span>}
                </span>
                <CaretDown aria-hidden="true" className={`mt-1.5 shrink-0 text-muted transition-transform motion-reduce:transition-none ${open ? 'rotate-180' : ''}`} />
              </button>
            </h3>
            <div id={`${anchor}-content`} hidden={!open} className={compact ? 'px-3 pb-4' : 'px-1 pb-6'}>
              {group.prerequisites.length > 0 && <p className="mb-4 rounded-lg bg-brand/5 p-3 text-sm leading-relaxed text-fg-3">Before this group: {group.prerequisites.join(', ')}.</p>}
              {compact ? <p className="text-base leading-relaxed text-fg-3 [overflow-wrap:anywhere]">{group.topics.join(' · ')}</p> : <>
                <p className="mb-3 text-sm font-semibold text-fg">What to learn</p>
                <ul className="grid list-disc gap-x-8 gap-y-2 pl-5 text-base leading-relaxed text-fg-3 sm:grid-cols-2 [overflow-wrap:anywhere]">
                  {group.topics.map(topic => <li key={topic}>{topic}</li>)}
                </ul>
              </>}
              {definitions.length > 0 && (
                <dl className="mt-5 space-y-3 rounded-xl bg-ink/[0.03] p-4 text-sm leading-relaxed">
                  {definitions.map(([term, meaning]) => <div key={term}><dt className="font-semibold text-fg">{term}</dt><dd className="mt-0.5 text-fg-3">{meaning}</dd></div>)}
                </dl>
              )}
              {!compact && <p className="mt-5 text-sm leading-relaxed text-muted">Learning links and practice for this group are being reviewed. Milestone resources and checks are listed below.</p>}
            </div>
          </div>
        );
      })}
    </div>
  );
}
