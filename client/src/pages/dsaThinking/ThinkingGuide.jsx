import { useEffect, useState } from 'react';
import AskPrepStack from '../../components/notes/AskPrepStack';
import { Link, useParams } from 'react-router-dom';
import Quiz from '../../components/notes/Quiz';
import { catalog, guidePath, practicePath, topicsForPattern } from './thinkingCatalog';
import { useThinkingContent } from './useThinkingContent';
import ThinkingState from './ThinkingState';
import TracePlayer from './TracePlayer';
import SubpatternList from './SubpatternList';
import { rememberHelp } from './previewSession';

function Connections({ pattern }) {
  const topics = topicsForPattern(pattern.id);
  return (
    <section className="mt-10 border-t border-ink/10 pt-8">
      <h2 className="font-display text-xl font-bold">Where else could this help?</h2>
      <p className="mt-2 text-sm leading-relaxed text-muted">These topic links suggest places to compare approaches. Check each problem's own conditions.</p>
      <ul className="mt-4 grid gap-4 sm:grid-cols-2">
        {topics.map((topic) => (
          <li key={`${topic.sheet}:${topic.id}`} className="border-l border-ink/15 pl-4">
            <Link to={`/dsa/thinking?view=topics&sheet=${topic.sheet}&topic=${topic.id}`} className="inline-flex min-h-11 items-center text-sm font-semibold text-brand">{topic.sheetTitle}: {topic.title}</Link>
            <Link to={`/roadmaps/dsa#${topic.step}`} className="flex min-h-11 items-center text-sm text-muted underline underline-offset-4">Related roadmap step</Link>
          </li>
        ))}
      </ul>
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
        <h1 className="font-display text-3xl font-bold tracking-tight sm:text-4xl">{guide.title}</h1>
        <p className="mt-4 max-w-2xl text-lg leading-relaxed text-fg-3">{guide.goal}</p>
        {guide.scope && <p className="mt-4 border-l-2 border-brand pl-3 text-sm leading-relaxed text-muted">{guide.scope}</p>}
        <Link to={practicePath(guide.tasks[0].id)} className="mt-5 inline-flex min-h-11 items-center font-semibold text-brand">Try a practice task →</Link>
      </header>
      <section className="my-7 border-y border-ink/10 py-5">
        <h2 className="text-sm font-semibold">Useful before you start</h2>
        <p className="mt-2 text-sm text-muted">Skip familiar material. Open prerequisites when needed; advanced reference branches are optional.</p>
        <div className="mt-2 flex flex-wrap gap-x-5">
          {guide.prerequisites.map((id) => <Link key={id} to={guidePath(id)} className="inline-flex min-h-11 items-center text-sm text-brand">{catalog.patterns.find((entry) => entry.id === id).title}</Link>)}
        </div>
        <dl className="mt-4 space-y-3 text-sm leading-relaxed">
          {guide.terms.map((entry) => <div key={entry.term}><dt className="font-semibold text-fg">{entry.term}</dt><dd className="text-fg-3">{entry.meaning}</dd></div>)}
        </dl>
      </section>
      {guide.supportCode && (
        <details className="my-6 border-y border-ink/10 py-2">
          <summary className="cursor-pointer py-4 font-semibold text-brand">Java types and helpers used below</summary>
          <p className="mb-3 text-sm leading-relaxed text-muted">Place these shared definitions and the example methods inside one class. Examples use java.util and, where needed, java.math.BigInteger.</p>
          <pre tabIndex={0} className="overflow-x-auto rounded-xl border border-ink/15 bg-card p-4 text-sm leading-relaxed"><code>{[guide.supportCode].flat().join('\n\n')}</code></pre>
        </details>
      )}
      <div className="space-y-7">
        {guide.reasoning.map((section) => (
          <section key={section.title}>
            <h2 className="font-display text-xl font-bold">{section.title}</h2>
            <p className="mt-2 text-base leading-relaxed text-fg-3">{section.text}</p>
          </section>
        ))}
      </div>
      <details className="mt-8 border-y border-ink/15 py-2">
        <summary className="cursor-pointer py-4 font-display text-lg font-semibold text-fg">Open a worked example</summary>
        <div className="min-w-0 space-y-6 pb-5">
          <h3 className="text-lg font-semibold">{guide.example.title}</h3>
          <p className="text-base leading-relaxed text-fg-3">{guide.example.prompt}</p>
          <TracePlayer values={guide.example.values} trace={guide.example.trace} />
          <p className="text-sm leading-relaxed text-fg-3">{guide.baseline}</p>
          <section aria-labelledby="partial-check-heading">
            <h3 id="partial-check-heading" className="mb-4 text-lg font-semibold">Supply the missing decision</h3>
            <Quiz quiz={[guide.partial]} showSummary={false} />
          </section>
          <details>
            <summary className="cursor-pointer py-4 font-semibold text-brand">Compare with Java</summary>
            <pre tabIndex={0} className="overflow-x-auto rounded-xl border border-ink/15 bg-card p-4 text-sm leading-relaxed"><code>{guide.example.code}</code></pre>
            <p className="mt-3 text-sm leading-relaxed text-muted">{guide.example.codeNote}</p>
          </details>
        </div>
      </details>
      <SubpatternList subpatterns={guide.subpatterns} />
      <section className="mt-8">
        <h2 className="font-display text-xl font-bold">Now try a task</h2>
        <p className="mt-2 text-sm leading-relaxed text-muted">The next screen hides pattern labels. Opening this guide still counts as help in this preview visit.</p>
        <ul className="mt-3 space-y-1">
          {guide.tasks.map((task) => <li key={task.id}><Link to={practicePath(task.id)} className="inline-flex min-h-11 items-center font-semibold text-brand">{task.title} →</Link></li>)}
        </ul>
      </section>
      <Connections pattern={pattern} />
      <details className="mt-8 border-y border-ink/10 py-3" onToggle={event => setKnowledgeOpen(event.currentTarget.open)}>
        <summary className="cursor-pointer py-3 font-semibold text-brand">Ask about DSA · Knowledge preview</summary>
        <p className="mt-2 text-sm text-muted">Uses enabled PrepStack sources. Reading or asking for help does not verify your implementation.</p>
        {knowledgeOpen && <AskPrepStack subject="dsa" />}
      </details>
      <section className="mt-8 border-t border-ink/10 pt-6">
        <h2 className="font-display text-xl font-bold">Existing practice and sources</h2>
        <p className="mt-2 text-sm text-muted">External solves keep their existing progress rules. This preview does not mark them solved.</p>
        <ul className="mt-3 space-y-1">
          {[...guide.practice.map((entry) => ({ title: entry.label, url: entry.ref.id })), ...guide.sources].map((source) => <li key={source.url}><a href={source.url} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center text-sm text-brand underline-offset-4 hover:underline">{source.title} ↗</a></li>)}
        </ul>
      </section>
    </>
  );
}

export default function ThinkingGuide() {
  const { patternId } = useParams();
  const reply = useThinkingContent('guide', patternId);
  if (reply.status !== 'ready' && reply.status !== 'planned') return <ThinkingState status={reply.status} onRetry={reply.reload} />;
  return (
    <article className="mx-auto min-w-0 max-w-3xl [overflow-wrap:anywhere]">
      <Link to="/dsa/thinking" className="mb-6 inline-flex min-h-11 items-center text-sm text-muted">← Browse guides</Link>
      {reply.status === 'planned' ? (
        <>
          <h1 className="font-display text-3xl font-bold">{reply.pattern.title}</h1>
          <p className="mt-4 text-fg-3">This guide is being prepared. Its topic connections are available, but a connection alone is not an explanation or a solved task.</p>
          <Connections pattern={reply.pattern} />
        </>
      ) : <GuideBody key={reply.guide.id} guide={reply.guide} pattern={reply.pattern} />}
    </article>
  );
}
