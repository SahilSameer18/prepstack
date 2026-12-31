import { useActiveHeading } from '../../hooks/useActiveHeading';
import ReadingText from '../../components/learning/ReadingText';
import { useEffect, useState } from 'react';
import AskPrepStack from '../../components/notes/AskPrepStack';
import { Link, useParams, useSearchParams } from 'react-router-dom';
import Quiz from '../../components/notes/Quiz';
import { catalog, guidePath, practicePath, topicsForPattern, areasForGuide, topicPath, THINKING_TOPICS } from './thinkingCatalog';
import { useThinkingContent } from './useThinkingContent';
import ThinkingState from './ThinkingState';
import TracePlayer from './TracePlayer';
import SubpatternList from './SubpatternList';
import { rememberHelp } from './previewSession';

const GUIDE_OUTLINE = [
  { id: 'guide-approach', label: 'Understand the approach' },
  { id: 'worked-example-heading', label: 'Walk through an example' },
  { id: 'subpatterns-heading', label: 'Explore variations' },
  { id: 'guide-practice', label: 'Try a task' },
  { id: 'guide-sources', label: 'Practice links and sources' },
];

function GuideOutline() {
  const active = useActiveHeading(GUIDE_OUTLINE.map(item => item.id), 184);
  return <nav className="notes-outline" aria-label="On this page">
    <p className="learning-eyebrow">On this page</p>
    <ul className="border-l border-ink/10 pl-3">{GUIDE_OUTLINE.map(item => <li key={item.id}><a href={`#${item.id}`} aria-current={active === item.id ? 'location' : undefined} className={`block py-2 ${active === item.id ? 'font-semibold text-brand' : 'text-muted hover:text-fg'}`}>{item.label}</a></li>)}</ul>
  </nav>;
}

function Connections({ pattern }) {
  const areas = areasForGuide(pattern.id);
  const sections = topicsForPattern(pattern.id);
  const sheets = catalog.sheets.filter(sheet => sections.some(section => section.sheet === sheet.slug));
  const steps = [...new Set(sections.map(section => section.step))];
  return (
    <section className="mt-10 border-t border-ink/10 pt-8">
      {areas.length > 0 && <>
        <h2 className="font-display text-xl font-bold">Related topics</h2>
        <p className="mt-2 text-sm leading-relaxed text-muted">Explore where else this approach may help. Check each problem's conditions.</p>
        <ul className="mt-3 flex flex-wrap gap-x-5 gap-y-1">{areas.map(area => <li key={area.id}><Link to={topicPath(area.id)} className="inline-flex min-h-11 items-center text-sm text-brand">{area.title}</Link></li>)}</ul>
      </>}
      {sheets.length > 0 && <details className="mt-4 border-y border-ink/10 py-2">
        <summary className="cursor-pointer py-3 font-semibold text-fg">Practise on a DSA sheet</summary>
        <p className="my-2 text-sm leading-relaxed text-muted">These sheets contain related practice. Not every problem in a section uses this approach.</p>
        <ul>{sheets.map(sheet => <li key={sheet.slug}><Link to={`/dsa/${sheet.slug}`} className="inline-flex min-h-11 items-center text-sm text-brand">{sheet.title}</Link></li>)}</ul>
        <details className="mt-3"><summary className="cursor-pointer py-3 text-sm font-semibold">Related roadmap steps</summary><ul>{steps.map(step => <li key={step}><Link to={`/roadmaps/dsa#${step}`} className="inline-flex min-h-11 items-center text-sm text-brand">{step.replaceAll('-', ' ')}</Link></li>)}</ul></details>
      </details>}
    </section>
  );
}

function GuideBody({ guide, pattern }) {
  const [knowledgeOpen, setKnowledgeOpen] = useState(false);
  // The title and explanations already reveal an approach. A linked practice
  // attempt must not call this same-visit exposure independent work.
  useEffect(() => {
    rememberHelp(guide.tasks.map((task) => task.id), 'hinted');
  }, [guide]);

  return (
    <>
      <header>
        <p className="learning-eyebrow">DSA Thinking / Pattern guide</p>
        <h1 className="font-display text-3xl font-bold tracking-tight sm:text-4xl">{guide.title}</h1>
        <ReadingText text={guide.goal} className="learning-intro mt-4" />
        {guide.scope && <ReadingText text={guide.scope} className="mt-4 border-l-2 border-brand pl-3 text-sm leading-relaxed text-muted" />}
      </header>
      <details className="learning-outline notes-mobile-outline">
        <summary>In this guide</summary>
        <nav aria-label="In this guide">
          <a href="#guide-approach">Understand the approach</a>
          <a href="#worked-example-heading">Walk through an example</a>
          <a href="#subpatterns-heading">Explore variations</a>
          <a href="#guide-practice">Try a task</a>
          <a href="#guide-sources">Practice links and sources</a>
        </nav>
      </details>
      <details className="my-6 border-y border-ink/10 py-2">
        <summary className="cursor-pointer py-3 text-sm font-semibold">Useful before you start</summary>
        <p className="mt-2 text-sm text-muted">Skip familiar material. Open prerequisites when needed; advanced reference branches are optional.</p>
        <div className="mt-2 flex flex-wrap gap-x-5">
          {guide.prerequisites.map((id) => <Link key={id} to={guidePath(id)} className="inline-flex min-h-11 items-center text-sm text-brand">{catalog.patterns.find((entry) => entry.id === id).title}</Link>)}
        </div>
        <dl className="mt-4 space-y-3 text-sm leading-relaxed">
          {guide.terms.map((entry) => <div key={entry.term}><dt className="font-semibold text-fg">{entry.term}</dt><dd className="text-fg-3">{entry.meaning}</dd></div>)}
        </dl>
      </details>
      {guide.supportCode && (
        <details className="my-6 border-y border-ink/10 py-2">
          <summary className="cursor-pointer py-4 font-semibold text-brand">Java types and helpers used below</summary>
          <p className="mb-3 text-sm leading-relaxed text-muted">Place these shared definitions and the example methods inside one class. Examples use java.util and, where needed, java.math.BigInteger.</p>
          <pre tabIndex={0} className="overflow-x-auto rounded-xl border border-ink/15 bg-card p-4 text-sm leading-relaxed"><code>{[guide.supportCode].flat().join('\n\n')}</code></pre>
        </details>
      )}
      <section id="guide-approach" className="learning-guide-section">
        <h2 className="font-display text-xl font-bold">{guide.reasoning[0].title}</h2>
        <ReadingText text={guide.reasoning[0].text} className="mt-2 text-base leading-relaxed text-fg-3" />
        <p className="mt-3 text-sm leading-relaxed text-muted"><strong>Costs and limits:</strong> {guide.subpatterns[0].costs}</p>
      </section>
      <section data-testid="worked-example" aria-labelledby="worked-example-heading" className="mt-8 border-y border-ink/15 py-5">
        <h2 id="worked-example-heading" className="mb-5 font-display text-2xl font-bold text-fg">Worked example</h2>
        <div className="min-w-0 space-y-6 pb-5">
          <h3 className="text-lg font-semibold">{guide.example.title}</h3>
          <ReadingText text={guide.example.prompt} className="text-base leading-relaxed text-fg-3" />
          <TracePlayer values={guide.example.values} trace={guide.example.trace} />
          <ReadingText text={guide.baseline} className="text-sm leading-relaxed text-fg-3" />
          <section aria-labelledby="partial-check-heading">
            <h3 id="partial-check-heading" className="mb-4 text-lg font-semibold">Supply the missing decision</h3>
            <Quiz quiz={[guide.partial]} showSummary={false} />
          </section>
          <details>
            <summary className="cursor-pointer py-4 font-semibold text-brand">Compare with Java</summary>
            <pre tabIndex={0} className="overflow-x-auto rounded-xl border border-ink/15 bg-card p-4 text-sm leading-relaxed"><code>{guide.example.code}</code></pre>
            <ReadingText text={guide.example.codeNote} className="mt-3 text-sm leading-relaxed text-muted" />
          </details>
        </div>
      </section>
      <div className="space-y-7">
        {guide.reasoning.slice(1).map((section) => (
          <section key={section.title}>
            <h2 className="font-display text-xl font-bold">{section.title}</h2>
            <ReadingText text={section.text} className="mt-2 text-base leading-relaxed text-fg-3" />
          </section>
        ))}
      </div>
      <SubpatternList subpatterns={guide.subpatterns} />
      <section id="guide-practice" className="learning-guide-section">
        <h2 className="font-display text-xl font-bold">Now try a task</h2>
        <p className="mt-2 text-sm leading-relaxed text-muted">The next screen hides pattern labels. Opening this guide still counts as help during this visit.</p>
        <ul className="mt-3 space-y-1">
          {guide.tasks.map((task) => <li key={task.id}><Link to={practicePath(task.id)} className="inline-flex min-h-11 items-center font-semibold text-brand">{task.title} →</Link></li>)}
        </ul>
      </section>
      <Connections pattern={pattern} />
      <details className="mt-8 border-y border-ink/10 py-3" onToggle={event => setKnowledgeOpen(event.currentTarget.open)}>
        <summary className="cursor-pointer py-3 font-semibold text-brand">Ask about DSA</summary>
        <p className="mt-2 text-sm text-muted">Uses enabled PrepStack sources. Reading or asking for help does not verify your implementation.</p>
        {knowledgeOpen && <AskPrepStack subject="dsa" />}
      </details>
      <section id="guide-sources" className="learning-guide-section">
        <h2 className="font-display text-xl font-bold">Existing practice and sources</h2>
        <p className="mt-2 text-sm text-muted">External solves keep their existing progress rules. Reading a guide does not mark them solved.</p>
        <ul className="mt-3 space-y-1">
          {[...guide.practice.map((entry) => ({ title: entry.label, url: entry.ref.id })), ...guide.sources].map((source) => <li key={source.url}><a href={source.url} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center text-sm text-brand underline-offset-4 hover:underline">{source.title} ↗</a></li>)}
        </ul>
      </section>
    </>
  );
}

export default function ThinkingGuide() {
  const { patternId } = useParams();
  const [params] = useSearchParams();
  // Only known, relevant study areas can become return links. Direct entry stays useful.
  const area = areasForGuide(patternId).find(entry => entry.id === params.get('area'));
  const reply = useThinkingContent('guide', patternId);
  if (reply.status !== 'ready' && reply.status !== 'planned') return <ThinkingState status={reply.status} onRetry={reply.reload} />;
  return (
    <div className="learning-reader-grid">
      <aside className="hidden lg:block">
        <div className="learning-reader-side">
          <p className="learning-eyebrow">DSA Thinking</p>
          <Link to="/dsa/thinking" className="mb-4 inline-flex min-h-11 items-center text-sm text-muted">← All topics</Link>
          <nav aria-label="Study topics"><ul>{THINKING_TOPICS.map(topic => <li key={topic.id}><Link to={topicPath(topic.id)} aria-current={area?.id === topic.id ? 'page' : undefined} className={`learning-side-link ${area?.id === topic.id ? 'bg-brand/10 font-semibold text-brand' : 'text-muted hover:text-fg'}`}>{topic.title}</Link></li>)}</ul></nav>
        </div>
      </aside>
      <article className="learning-reader-article min-w-0 [overflow-wrap:anywhere]">
      <Link to={area ? topicPath(area.id) : "/dsa/thinking"} className={`mb-6 inline-flex min-h-11 items-center text-sm text-muted ${area ? '' : 'lg:hidden'}`}>← {area ? `Back to ${area.title}` : "All topics"}</Link>
      {reply.status === 'planned' ? (
        <>
          <h1 className="font-display text-3xl font-bold">{reply.pattern.title}</h1>
          <p className="mt-4 text-fg-3">This guide is being prepared. Its topic connections are available, but a connection alone is not an explanation or a solved task.</p>
          <Connections pattern={reply.pattern} />
        </>
      ) : <GuideBody key={reply.guide.id} guide={reply.guide} pattern={reply.pattern} />}
      </article>
      {reply.status === 'ready' && <aside className="hidden xl:block"><div className="learning-reader-side"><GuideOutline /></div></aside>}
    </div>
  );
}
