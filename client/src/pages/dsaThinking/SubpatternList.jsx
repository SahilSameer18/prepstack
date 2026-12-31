import ReadingText from '../../components/learning/ReadingText';
import TracePlayer from './TracePlayer';
import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

export default function SubpatternList({ subpatterns }) {
  const { hash } = useLocation();
  useEffect(() => {
    const unit = subpatterns?.find(entry => hash === `#subpattern-${entry.id}`);
    if (!unit) return;
    const disclosure = document.getElementById(`subpattern-${unit.id}`);
    if (disclosure) {
      disclosure.open = true;
      disclosure.scrollIntoView({ block: 'start' });
    }
  }, [hash, subpatterns]);
  if (!subpatterns?.length) return null;
  const labels = { when: 'When to use it', think: 'How to think', why: 'Why it works', fails: 'When it fails' };
  return (
    <section className="mt-10 border-t border-ink/10 pt-8" aria-labelledby="subpatterns-heading">
      <h2 id="subpatterns-heading" className="font-display text-2xl font-bold">Variations</h2>
      <p className="mt-3 text-sm leading-relaxed text-muted">Open a variation to see when it fits, how it works and where it can fail.</p>
      <div className="mt-4 divide-y divide-ink/10">
        {subpatterns.map((unit, index) => (
          <details key={unit.id} id={`subpattern-${unit.id}`} className="scroll-mt-24 py-2">
            <summary className="cursor-pointer py-4 font-display text-lg font-semibold text-fg">{unit.title}</summary>
            <div className="min-w-0 space-y-5 pb-6">
              {unit.depth === 'reference' && <p className="text-sm font-semibold text-brand">Optional reference branch · Check the stated implementation scope.</p>}
              <dl className="space-y-4 text-sm leading-relaxed">
                {Object.entries(labels).map(([key, label]) => (
                  <div key={key}><dt className="font-semibold text-fg">{label}</dt><dd className="mt-1 text-fg-3"><ReadingText text={unit[key]} /></dd></div>
                ))}
              </dl>
              <p className="text-sm leading-relaxed text-muted"><strong>Costs and limits:</strong> {unit.costs}</p>
              {index === 0 ? (
                <p className="text-sm text-muted">Use the main worked example above for this first subpattern.</p>
              ) : (
                <>
                  <h3 className="text-lg font-semibold">{unit.example.title}</h3>
                  <ReadingText text={unit.example.prompt} className="text-sm text-fg-3" />
                  <TracePlayer values={unit.example.values} trace={unit.example.trace} />
                  <details>
                    <summary className="cursor-pointer py-4 font-semibold text-brand">Compare this variation with Java</summary>
                    <pre tabIndex={0} className="overflow-x-auto rounded-xl border border-ink/15 bg-card p-4 text-sm leading-relaxed"><code>{unit.example.code}</code></pre>
                    <ReadingText text={unit.example.codeNote} className="mt-3 text-sm text-muted" />
                  </details>
                </>
              )}
            </div>
          </details>
        ))}
      </div>
    </section>
  );
}
