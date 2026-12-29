import { useId, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, MagnifyingGlass } from '@phosphor-icons/react';
import catalog from '../../data/lld/catalog.json' with { type: 'json' };

const COPY = {
  guides: {
    title: 'Build a foundation.',
    intro:
      'Learn one idea, see an example, then try a small change. Start at Requirements; revisit any guide when you need it.',
    label: 'Find a concept',
    groups: ['A. Model the problem', 'B. Make the design work', 'C. Make it reliable'],
  },
  cases: {
    title: 'Design real systems.',
    intro:
      'Follow a problem from its rules to a model, working code and trade-offs. The short Parking Lot allocation example is available now; the full case studies are coming soon.',
    label: 'Find a case',
  },
  assignments: {
    title: 'Build working software.',
    intro:
      'The machine-coding curriculum below is coming soon. For now, run the tested foundation examples locally. There is no browser code runner or assignment submission.',
    label: 'Find an assignment',
  },
};

export default function LldCatalog({ kind }) {
  const [query, setQuery] = useState('');
  const fieldId = useId();
  const copy = COPY[kind];
  const rows = catalog[kind].filter((item) =>
    `${item.title} ${item.summary}`.toLowerCase().includes(query.trim().toLowerCase()),
  );
  return (
    <div className="lld-catalog">
      <header className="lld-page-heading">
        <p className="lld-eyebrow">
          {kind === 'guides'
            ? 'Learn · Foundations'
            : kind === 'cases'
              ? 'Design · Case studies'
              : 'Build · Local Java practice'}
        </p>
        <h1>{copy.title}</h1>
        <p className="lld-deck">{copy.intro}</p>
        <div className="lld-actions">
          {kind === 'guides' ? (
            <Link className="lld-button" to="/lld/guides/requirements">
              Start with Requirements <ArrowRight aria-hidden="true" />
            </Link>
          ) : (
            <Link className="lld-button lld-secondary" to="/lld/guides">
              Explore the available guides <ArrowRight aria-hidden="true" />
            </Link>
          )}
          <Link className="lld-inline-link" to="/notes/oops/oops-basics">
            New to Java? Start with OOP <ArrowRight aria-hidden="true" />
          </Link>
        </div>
      </header>
      <div className="lld-search">
        <label htmlFor={fieldId}>{copy.label}</label>
        <div>
          <MagnifyingGlass size={21} aria-hidden="true" />
          <input
            id={fieldId}
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder={copy.label}
          />
        </div>
      </div>
      <p className="lld-small" role="status">
        {rows.length} {kind === 'assignments' ? 'assignments' : kind} ·{' '}
        {kind === 'guides'
          ? '6 guides available now'
          : kind === 'cases'
            ? '1 short teaching example available'
            : 'Full assignments coming soon'}
      </p>
      {rows.length === 0 && (
        <div className="lld-empty">
          <h2>No matches</h2>
          <p>Try a shorter word, or clear the search to see the curriculum.</p>
          <button className="lld-text-button" onClick={() => setQuery('')}>
            Clear search
          </button>
        </div>
      )}
      <ol className="lld-curriculum">
        {rows.map((item) => {
          const index = catalog[kind].indexOf(item);
          const to =
            kind === 'guides' && item.status === 'available'
              ? `/lld/guides/${item.slug}`
              : kind === 'cases' && item.status === 'sample'
                ? '/lld/cases/parking-lot'
                : null;
          const body = (
            <>
              <span className="lld-row-number">{String(index + 1).padStart(2, '0')}</span>
              <span className="lld-row-title">{item.title}</span>
              <span className="lld-row-summary">{item.summary}</span>
              <span className="lld-availability">
                {item.status === 'sample' ? (
                  'Short example'
                ) : item.status === 'planned' ? (
                  'Coming soon'
                ) : index === 0 ? (
                  'Start here'
                ) : (
                  <ArrowRight aria-label="Open guide" />
                )}
              </span>
            </>
          );
          return (
            <li key={item.id}>
              {kind === 'guides' && [0, 4, 9].includes(index) && (
                <h2>{copy.groups[index === 0 ? 0 : index === 4 ? 1 : 2]}</h2>
              )}
              {to ? (
                <Link
                  className={`lld-curriculum-row ${index === 0 ? 'lld-recommended' : ''}`}
                  to={to}
                >
                  {body}
                </Link>
              ) : (
                <div className="lld-curriculum-row lld-upcoming">{body}</div>
              )}
            </li>
          );
        })}
      </ol>
      {kind === 'assignments' && (
        <aside className="lld-callout">
          <h2>Want to write code now?</h2>
          <p>
            The foundation download contains the exact examples used in the six guides, with
            executable tests and setup instructions. It is a teaching project, separate from these
            future assignments.
          </p>
          <a
            className="lld-inline-link"
            href="/lld/downloads/prepstack-lld-foundations-v1.zip"
            download
          >
            Download foundation examples (.zip) <ArrowRight aria-hidden="true" />
          </a>
        </aside>
      )}
    </div>
  );
}
