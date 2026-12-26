// Keep topic names and their scope visible. Selection opens one task below the
// list; it never records completion or adds a topic tree to the sidebar.
export default function TopicGroups({ milestone, selectedGroup, onSelect }) {
  return (
    <ol className="divide-y divide-ink/15 overflow-hidden rounded-lg border border-ink/20">
      {milestone.groups.map((group, index) => {
        const selected = selectedGroup.id === group.id;
        const anchor = `${milestone.id}/${group.id}`;
        return (
          <li key={group.id}>
            <button id={anchor} type="button" aria-label={group.title}
              aria-expanded={selected} aria-controls={`${anchor}-content`}
              aria-describedby={`${anchor}-scope ${anchor}-topics`}
              onClick={() => onSelect(group.id)}
              className={`flex min-h-16 w-full scroll-mt-28 items-start gap-3 border-l-2 px-3 py-3 text-left transition-colors focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-brand sm:gap-4 sm:px-4 ${selected ? 'border-brand bg-brand/[0.08]' : 'border-transparent hover:bg-ink/[0.025]'}`}>
              <span aria-hidden="true" className="mt-0.5 min-w-6 rounded bg-brand/10 px-1.5 py-0.5 text-center font-code text-xs text-fg-3">{index + 1}</span>
              <span className="min-w-0 flex-1 [overflow-wrap:anywhere]">
                <span className="flex flex-wrap items-center gap-x-3 gap-y-1">
                  <span className="font-semibold text-fg">{group.title}</span>
                  {group.depth === 'optional' && <span className="text-xs font-medium text-muted">Optional</span>}
                </span>
                <span id={`${anchor}-scope`} className="mt-1 block text-sm leading-relaxed text-fg-3">{group.activity.summary}</span>
                <span id={`${anchor}-topics`} className="mt-1.5 block text-xs leading-relaxed text-muted">{group.topics.join(' · ')}</span>
              </span>
            </button>
          </li>
        );
      })}
    </ol>
  );
}
