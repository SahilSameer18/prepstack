import { Link, useSearchParams } from 'react-router-dom';
import { useEffect, useRef, useState } from 'react';
import { ArrowLeft, ArrowRight, CaretDown, MagnifyingGlass } from '@phosphor-icons/react';
import ThinkingSidebar from './ThinkingSidebar';
import TopicSketch from './TopicSketch';
import WindowDiscovery from './WindowDiscovery';
import { EmptyState } from '../../components/ui/StateComponents';
import {
  THINKING_TOPICS, TOPIC_GROUPS, topicPath, topicGuidePath,
  legacyBrowseContext, searchThinking,
} from './thinkingCatalog';

function approachIntent(id) {
  const intent = { pointers: 'Compare two positions', 'string-pointers': 'Compare or keep characters', windows: 'Work with neighbouring values', 'string-windows': 'Work with neighbouring characters', hashing: 'Find or count values quickly', prefixes: 'Reuse earlier totals', running: 'Keep the useful information so far', searching: 'Search ordered possibilities', sorting: 'Put values in a useful order', monotonic: 'Keep only useful candidates', heaps: 'Find the next highest-priority item', greedy: 'Choose now, then justify the choice', dp: 'Reuse answers to smaller questions', graphs: 'Follow connections', trees: 'Work through branches', recursion: 'Give a smaller problem a clear job', backtracking: 'Try choices and undo them', intervals: 'Work with overlapping ranges' };
  return intent[id] || 'Explore this kind of decision';
}

function TopicCard({ topic }) {
  return (
    <Link to={topicPath(topic.id)} className="learning-topic-link group flex min-w-0 items-center justify-between gap-4 rounded-xl border border-ink/15 bg-card px-4 py-4 transition-colors hover:border-brand/40 hover:bg-brand/[0.04] sm:px-5">
      <TopicSketch topic={topic.id} compact />
      <span className="min-w-0">
        <span className="block font-display text-lg font-semibold text-fg group-hover:text-brand">{topic.title}</span>
        <span className="mt-1 block text-sm leading-relaxed text-muted">{topic.description}</span>
      </span>
      <ArrowRight aria-hidden="true" className="shrink-0 text-muted transition-transform group-hover:translate-x-1 motion-reduce:transform-none" />
    </Link>
  );
}

function TopicPage({ topic, headingRef }) {
  // Match the approved desktop/mobile defaults without resetting the reader's choices on resize.
  const [initiallyOpen] = useState(() => window.matchMedia('(min-width: 768px)').matches ? 2 : 1);
  return (
    <div className="dt-topic-layout"><ThinkingSidebar area={topic} /><article className="dt-topic-main [overflow-wrap:anywhere]">
      <Link to="/dsa/thinking" className="mb-3 inline-flex min-h-11 items-center gap-2 text-sm text-muted hover:text-brand"><ArrowLeft aria-hidden="true" />All topics</Link>
      <h1 ref={headingRef} tabIndex={-1} style={{ outline: 'none' }} className="font-display text-3xl font-bold tracking-tight text-fg sm:text-4xl">{topic.title}</h1>
      <p className="dt-intro">{topic.description} Choose what you want to work out, then learn when an approach fits.</p>
      <TopicSketch topic={topic.id} />
      <h2 className="dt-topic-heading">Choose the problem you want to solve</h2>
      <div className="dt-approach-grid">
        {topic.groups.map((id, index) => {
          const group = TOPIC_GROUPS[id];
          if (group.links.length === 1) {
            return (
              <section key={id} className="dt-approach-card">
                <p className="dt-problem-label">{approachIntent(id)}</p><h2 className="font-display text-xl font-semibold"><Link to={topicGuidePath(group.links[0], topic.id)} className="group flex min-h-11 items-center justify-between gap-4 text-fg hover:text-brand">{group.title}<ArrowRight aria-hidden="true" className="shrink-0 text-base text-muted" /></Link></h2>
                <p className="mt-1 text-sm leading-relaxed text-muted">{group.description}</p>
              </section>
            );
          }
          return (
            <details key={id} open={index < initiallyOpen} className="dt-approach-card group">
              <summary className="flex cursor-pointer list-none items-center gap-3 py-3 font-display text-xl font-semibold text-fg [&::-webkit-details-marker]:hidden"><CaretDown aria-hidden="true" className="shrink-0 -rotate-90 text-base text-muted transition-transform group-open:rotate-0 motion-reduce:transition-none" /><span><span className="dt-problem-label block">{approachIntent(id)}</span>{group.title}</span></summary>
              <p className="mb-2 text-sm leading-relaxed text-muted">{group.description}</p>
              <ul className="ml-1 border-l border-ink/10 pl-4 sm:ml-2 sm:pl-5">
                {group.links.map(link => (
                  <li key={`${link.guide}:${link.variation || ''}`}>
                    <Link to={topicGuidePath(link, topic.id)} aria-label={link.label} className="flex min-h-12 items-center justify-between gap-4 py-3 text-base font-medium text-fg-2 transition-colors hover:text-brand">
                      <span className="flex min-w-0 flex-1 flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between sm:gap-5">
                        <span>{link.label}</span>
                        {link.description && <span className="text-sm font-normal leading-relaxed text-muted">{link.description}</span>}
                      </span>
                      <ArrowRight aria-hidden="true" className="shrink-0 text-muted" />
                    </Link>
                  </li>
                ))}
              </ul>
            </details>
          );
        })}
      </div>
      <p className="mt-6 text-sm leading-relaxed text-muted">An approach may appear under several topics. Each link opens the same shared guide or a relevant variation. Check the problem's conditions and the guide's prerequisites.</p>
    </article></div>
  );
}

export default function ThinkingIndex() {
  const [params, setParams] = useSearchParams();
  const legacy = legacyBrowseContext(params);
  const area = params.get('area');
  const selected = area ? THINKING_TOPICS.find(topic => topic.id === area) : legacy.areas.length === 1 ? legacy.areas[0] : null;
  const query = params.get('q') || '';
  const results = searchThinking(query);
  const searching = Boolean(query.trim());
  const headingRef = useRef(null);

  // Topics share a pathname. Reset reading position for topic changes, never for typing a search.
  useEffect(() => {
    window.scrollTo(0, 0);
    headingRef.current?.focus({ preventScroll: true });
  }, [selected?.id]);

  function changeQuery(value) {
    setParams(value ? { q: value } : {}, { replace: true });
  }

  if (selected) return <TopicPage key={selected.id} topic={selected} headingRef={headingRef} />;

  return (
    <div className="mx-auto max-w-7xl [overflow-wrap:anywhere]">
      <header className="dt-home-hero">
        <div><p className="dt-small-label">DSA Thinking</p>
          <h1 ref={headingRef} tabIndex={-1} style={{ outline: 'none' }}>Learn how to think through DSA problems.</h1>
          <p className="dt-intro">Understand the question. Find a useful approach. Explain why it works.</p>
          <div className="dt-actions"><Link to="/dsa/thinking/start" className="amber-specular-button dt-primary">Start learning <ArrowRight aria-hidden="true" /></Link><a href="#thinking-topics" className="dt-secondary">Know the basics? Choose a topic →</a></div>
          <p className="dt-subtle">Basic loops, functions and arrays help with the code. Short refreshers are available when you need them.</p>
        </div><WindowDiscovery />
      </header>
      <section className="dt-journey" aria-label="How to use DSA Thinking">
        {[['Understand', 'Read the question and try a small example.'], ['Find an approach', 'Compare what each method needs.'], ['Follow the reasoning', 'Trace decisions, not just code.'], ['Try it yourself', 'Choose an approach without the labels.']].map(([title, description], i) => <div key={title}><span aria-hidden="true">{i + 1}</span><div><h2>{title}</h2><p>{description}</p></div></div>)}
      </section>
      {(legacy.legacy || area) && <aside aria-label="Older link" className="mt-6 border-l-2 border-brand pl-4 text-sm leading-relaxed text-fg-3">
        <p>{area || legacy.invalid ? 'We could not match that topic link. Choose a topic below.' : 'Guides are now grouped by topic. Choose where you want to start.'}</p>
        {legacy.areas.length > 1 && <ul className="mt-2 flex flex-wrap gap-x-5">{legacy.areas.map(topic => <li key={topic.id}><Link to={topicPath(topic.id)} className="inline-flex min-h-11 items-center text-brand">{topic.title}</Link></li>)}</ul>}
        {legacy.sheet && <Link to={`/dsa/${legacy.sheet.slug}`} className="mt-1 inline-flex min-h-11 items-center text-brand">Open {legacy.sheet.title}</Link>}
      </aside>}
      <section aria-labelledby="thinking-topics">
        <h2 id="thinking-topics" className="font-display text-2xl font-bold text-fg">Choose a topic</h2>
        <label htmlFor="thinking-search" className="mt-5 flex items-center gap-3 rounded-xl border border-ink/15 bg-card px-4 focus-within:border-brand/60">
          <MagnifyingGlass aria-hidden="true" className="shrink-0 text-muted" />
          <span className="sr-only">Find a topic or pattern</span>
          <input id="thinking-search" type="search" value={query} onChange={event => changeQuery(event.target.value)} placeholder="Find a topic or pattern" className="min-h-12 w-full min-w-0 bg-transparent py-3 text-sm text-fg placeholder:text-muted" />
        </label>
        {searching ? <div className="mt-6" aria-live="polite">
          {results.topics.length > 0 && <><h3 className="mb-3 text-sm font-semibold text-muted">Topics</h3><div className="grid gap-3 sm:grid-cols-2">{results.topics.map(topic => <TopicCard key={topic.id} topic={topic} />)}</div></>}
          {results.guides.length > 0 && <section aria-label="Matching guides" className="mt-6"><h3 className="text-sm font-semibold text-muted">Guides</h3><ul className="mt-2 divide-y divide-ink/10">{results.guides.map(link => <li key={link.guide}><Link to={topicGuidePath(link)} className="flex min-h-12 items-center justify-between gap-4 py-3 text-sm text-fg-2 hover:text-brand">{link.label}<ArrowRight aria-hidden="true" className="shrink-0" /></Link></li>)}</ul></section>}
          {!results.topics.length && !results.guides.length && <EmptyState icon={MagnifyingGlass} title="No matches" text="Try a topic such as arrays or an approach such as sliding window." action={{ label: 'Clear search', onClick: () => changeQuery('') }} />}
        </div> : <>
          <div className="dt-topic-grid">{THINKING_TOPICS.slice(0, 6).map(topic => <TopicCard key={topic.id} topic={topic} />)}</div>
          <details className="group mt-5 border-y border-ink/10 py-2"><summary className="flex min-h-11 cursor-pointer list-none items-center gap-3 py-3 font-semibold text-fg [&::-webkit-details-marker]:hidden"><CaretDown aria-hidden="true" className="shrink-0 -rotate-90 text-base text-muted transition-transform group-open:rotate-0 motion-reduce:transition-none" />More topics</summary><div className="dt-topic-grid pb-4">{THINKING_TOPICS.slice(6).map(topic => <TopicCard key={topic.id} topic={topic} />)}</div></details>
        </>}
      </section>
      <section className="mt-8 border-t border-ink/10 pt-6"><h2 className="font-display text-lg font-semibold">Ready to choose an approach yourself?</h2><p className="mt-2 text-sm leading-relaxed text-muted">Mixed practice leaves out the pattern labels so you can decide what fits.</p><Link to="/dsa/practice" className="mt-2 inline-flex min-h-11 items-center text-sm font-semibold text-brand">Try mixed practice →</Link></section>
    </div>
  );
}
