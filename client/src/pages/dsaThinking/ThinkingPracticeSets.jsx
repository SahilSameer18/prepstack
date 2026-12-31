import { Link } from 'react-router-dom';
import { practiceSets } from './practiceSets';

export default function ThinkingPracticeSets() {
  return (
    <article className="mr-auto min-w-0 max-w-3xl [overflow-wrap:anywhere]">
      <Link to="/dsa/thinking" className="mb-6 inline-flex min-h-11 items-center text-sm text-muted">← Browse guides</Link>
      <p className="learning-eyebrow">DSA / Mixed practice</p>
      <h1 className="font-display text-3xl font-bold sm:text-4xl">Practise without pattern labels.</h1>
      <p className="mt-4 text-base leading-relaxed text-fg-3">Choose a short mixed set. Give your own reasoning first. Compare answers, check assumptions and accept other valid approaches.</p>
      <p className="mt-3 text-sm leading-relaxed text-muted">Answers and set progress are not saved. Returning later does not erase earlier exposure or prove independent skill. There is no required timer or mastery score.</p>
      <div className="mt-8 divide-y divide-ink/10 border-y border-ink/10">
        {practiceSets.map(set => (
          <section key={set.id} className="py-6">
            <h2 className="text-xl font-semibold">{set.title}</h2>
            <p className="mt-2 text-sm leading-relaxed text-fg-3">{set.description}</p>
            <p className="mt-2 text-sm text-muted">{set.taskIds.length} tasks · Leave or retry whenever useful</p>
            <Link to={`/dsa/practice/${set.taskIds[0]}?set=${set.id}`} className="mt-2 inline-flex min-h-11 items-center font-semibold text-brand">Open this set →</Link>
          </section>
        ))}
      </div>
    </article>
  );
}
