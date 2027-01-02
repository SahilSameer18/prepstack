import { useState } from 'react';
import { reasoningActivities } from './activities';
import { Link } from 'react-router-dom';
import { practiceSets } from './practiceSets';
import MixedPractice from './MixedPractice';

export default function ThinkingPracticeSets() {
  const [mode, setMode] = useState('guided');
  const [query, setQuery] = useState('');
  const [expanded, setExpanded] = useState(false);
  const matches = reasoningActivities.filter(activity => activity.kind !== 'bridge'
    && (mode === 'own' ? ['independent', 'transfer'].includes(activity.mode) : activity.mode === mode)
    && `${activity.title} ${activity.prompt}`.toLowerCase().includes(query.toLowerCase()));
  const visible = expanded ? matches : matches.slice(0, 8);
  return (
    <article className="dt-practice-catalog [overflow-wrap:anywhere]">
      <Link to="/dsa/thinking" className="dt-practice-back inline-flex min-h-11 items-center text-sm text-muted">← Browse guides</Link>
      <p className="learning-eyebrow">DSA / Mixed practice</p>
      <h1 className="font-display text-3xl font-bold sm:text-4xl">Practice how you think.</h1>
      <p className="mt-4 text-base leading-relaxed text-fg-3">Choose a short mixed set. Give your own reasoning first. Compare answers, check assumptions and accept other valid approaches.</p>
      <p className="mt-3 text-sm leading-relaxed text-muted">New structured activities give feedback on specific answers. The original mixed sets use self-review. Neither is a full coding test; there is no required timer or mastery score.</p>
      <MixedPractice />
      <section className="dt-checked-catalog"><h2>Practise a specific skill</h2><p className="dt-intro">Follow a guided example, or choose a question that leaves the approach to you.</p>
        <div className="dt-practice-filters">{[['guided','With guidance'],['own','Choose my own approach'],['diagnostic','Find a starting point']].map(([value,label]) => <button type="button" key={value} aria-pressed={mode === value} onClick={() => { setMode(value); setExpanded(false); }}>{label}</button>)}<label><span className="sr-only">Find an activity</span><input type="search" placeholder="Find an activity" value={query} onChange={event => { setQuery(event.target.value); setExpanded(false); }} /></label></div>
        <div className="dt-activity-grid">{visible.map(activity => <section key={activity.id}><h3>{activity.title}</h3><p>{activity.prompt}</p><Link to={`/dsa/practice/${activity.id}`} className="dt-inline-action">Try this question →</Link></section>)}</div>
        {!matches.length && <p role="status" className="dt-empty">No activities match. Try another word or clear the search.</p>}
        {matches.length > visible.length && <button type="button" className="dt-secondary mt-5" onClick={() => setExpanded(true)}>Show more activities ({matches.length - visible.length})</button>}
      </section>
      <h2 className="dt-topic-heading">Existing mixed self-review sets</h2><p className="dt-subtle">These original sets keep their existing help and self-review rules. They are not automatically graded code tests.</p>
      <details className="mt-5"><summary className="font-semibold">Browse all {practiceSets.length} original sets</summary><div className="mt-4 divide-y divide-ink/10 border-y border-ink/10">
        {practiceSets.map(set => (
          <section key={set.id} className="py-6">
            <h2 className="text-xl font-semibold">{set.title}</h2>
            <p className="mt-2 text-sm leading-relaxed text-fg-3">{set.description}</p>
            <p className="mt-2 text-sm text-muted">{set.taskIds.length} tasks · Leave or retry whenever useful</p>
            <Link to={`/dsa/practice/${set.taskIds[0]}?set=${set.id}`} className="mt-2 inline-flex min-h-11 items-center font-semibold text-brand">Open this set →</Link>
          </section>
        ))}
      </div></details>
    </article>
  );
}
