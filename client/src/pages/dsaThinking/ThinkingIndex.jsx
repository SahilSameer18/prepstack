import { useSearchParams, Link } from 'react-router-dom';
import { MagnifyingGlass } from '@phosphor-icons/react';
import SelectField from '../../components/ui/SelectField';
import { EmptyState } from '../../components/ui/StateComponents';
import { browseTopics, catalog, guidePath } from './thinkingCatalog';
import { availablePatternIds, hasDevelopmentGuide } from './guideContent';

export default function ThinkingIndex() {
  const [params, setParams] = useSearchParams();
  const mode = params.get('view') === 'topics' ? 'topics' : 'patterns';
  const query = params.get('q') || '';
  const sheet = params.get('sheet') || '';
  const topic = params.get('topic') || '';
  const patterns = catalog.patterns.filter((pattern) => pattern.title.toLowerCase().includes(query.trim().toLowerCase()));
  const topics = browseTopics({ sheet, topic, query });
  const sheetOptions = [{ value: 'all', label: 'All five sheets' }, ...catalog.sheets.map((entry) => ({ value: entry.slug, label: entry.title }))];

  function change(values) {
    setParams((previous) => {
      const next = new URLSearchParams(previous);
      for (const [key, value] of Object.entries(values)) {
        if (value) next.set(key, value);
        else next.delete(key);
      }
      return next;
    }, { replace: true });
  }

  return (
    <>
      <header className="max-w-2xl">
        <p className="mb-3 font-code text-xs uppercase tracking-widest text-brand">DSA thinking and practice</p>
        <h1 className="font-display text-3xl font-bold tracking-tight sm:text-5xl">Understand the choice.</h1>
        <p className="mt-5 text-base leading-relaxed text-fg-3 sm:text-lg">Find approaches worth considering. Learn what makes them work, then try a task without the pattern label.</p>
        <p className="mt-3 text-sm leading-relaxed text-muted">{availablePatternIds.length} guides are available in this local preview. Advanced reference branches state their scope. Topic links suggest candidates; they do not tell you the answer to every problem.</p>
        <Link to="/dsa/practice" className="mt-4 inline-flex min-h-11 items-center font-semibold text-brand">Try mixed practice without labels →</Link>
      </header>

      <div className="my-8 space-y-5 border-y border-ink/10 py-5">
        <nav aria-label="Browse by" className="flex flex-wrap gap-3">
          {['patterns', 'topics'].map((value) => (
            <Link key={value} to={`/dsa/thinking?view=${value}`} aria-current={mode === value ? 'page' : undefined} className={`flex min-h-11 items-center rounded-lg border px-4 text-sm ${mode === value ? 'border-brand/50 text-brand' : 'border-ink/15 text-fg-3'}`}>
              {value === 'patterns' ? 'Pattern families' : 'Sheet topics'}
            </Link>
          ))}
        </nav>
        <div className="grid gap-4 sm:grid-cols-2">
          <label className="block text-sm font-semibold text-fg" htmlFor="thinking-search">
            Search {mode === 'topics' ? 'topics' : 'patterns'}
            <input id="thinking-search" type="search" value={query} onChange={(event) => change({ q: event.target.value })} className="mt-2 min-h-11 w-full rounded-xl border border-ink/20 bg-card px-4 font-normal text-fg" />
          </label>
          {mode === 'topics' && (
            <div className="min-w-0 text-sm font-semibold text-fg">
              <label id="thinking-sheet-label">Sheet</label>
              <SelectField
                aria-labelledby="thinking-sheet-label"
                options={sheetOptions}
                value={sheetOptions.some((entry) => entry.value === sheet) ? sheet : 'all'}
                onValueChange={(value) => change({ sheet: value === 'all' ? '' : value, topic: '' })}
                className="mt-2 w-full"
              />
            </div>
          )}
        </div>
        {(query || sheet || topic) && <button type="button" onClick={() => change({ q: '', sheet: '', topic: '' })} className="min-h-11 text-sm font-semibold text-brand">Clear filters</button>}
      </div>

      <p role="status" className="mb-4 text-sm text-muted">{mode === 'patterns' ? patterns.length : topics.length} {mode === 'patterns' ? 'pattern families' : 'topic sections'}</p>
      {mode === 'patterns' ? (
        <ol className="divide-y divide-ink/10 border-t border-ink/10">
          {patterns.map((pattern) => (
            <li key={pattern.id}>
              <Link to={guidePath(pattern.id)} className="group flex min-h-16 flex-wrap items-center justify-between gap-3 py-4">
                <span className="font-display text-lg font-semibold text-fg group-hover:text-brand">{pattern.title}</span>
                <span className={`text-xs ${hasDevelopmentGuide(pattern.id) ? 'text-brand' : 'text-muted'}`}>{hasDevelopmentGuide(pattern.id) ? 'Development example →' : 'Being prepared →'}</span>
              </Link>
            </li>
          ))}
        </ol>
      ) : (
        <div className="divide-y divide-ink/10 border-t border-ink/10">
          {topics.map((entry) => (
            <section key={`${entry.sheet}:${entry.id}`} className="py-6">
              <p className="text-xs text-muted">{entry.sheetTitle}</p>
              <h2 className="mt-1 font-display text-xl font-semibold">{entry.title}</h2>
              <ul className="mt-3 flex flex-wrap gap-x-5 gap-y-1">
                {entry.patterns.map((id) => (
                  <li key={id}>
                    <Link to={guidePath(id)} className="inline-flex min-h-11 items-center text-sm text-brand underline-offset-4 hover:underline">
                      {catalog.patterns.find((pattern) => pattern.id === id).title}
                    </Link>
                  </li>
                ))}
              </ul>
              <Link to={`/dsa/${entry.sheet}`} className="inline-flex min-h-11 items-center text-sm text-muted underline underline-offset-4">Open this sheet</Link>
            </section>
          ))}
        </div>
      )}
      {((mode === 'patterns' && !patterns.length) || (mode === 'topics' && !topics.length)) && (
        <EmptyState icon={MagnifyingGlass} title="No matches" text="Try another search or clear the filters. An unknown sheet or topic cannot select a guide for you." action={{ label: 'Clear filters', onClick: () => change({ q: '', sheet: '', topic: '' }) }} />
      )}
    </>
  );
}
