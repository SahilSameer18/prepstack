import { useId, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, MagnifyingGlass } from '@phosphor-icons/react';
import catalog from '../../data/lld/catalog.json' with { type: 'json' };
import Reveal from '../../components/ui/Reveal';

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
      'Follow a problem from its rules to a model, tested Java and trade-offs. Start with Tic-Tac-Toe, or choose a case you want to understand.',
    label: 'Find a case',
  },
  assignments: {
    title: 'Build working software.',
    intro:
      'Read a contract, implement it locally in Java 21, then test and defend your decisions. Each task has guided and independent forms, a starter and a separate reference.',
    label: 'Find an assignment',
  },
};

function CatalogRow({ item, kind }) {
  const index = catalog[kind].indexOf(item);
  const destination = kind === 'guides' ? 'guides' : kind === 'cases' ? 'cases' : 'practice';
  const body = <><span className="lld-row-number">{String(index + 1).padStart(2, '0')}</span><span className="lld-row-title">{item.title}</span><span className="lld-row-summary">{item.summary}</span><span className="lld-availability">{item.status === 'sample' ? 'Short example' : item.status === 'planned' ? 'Coming soon' : index === 0 ? 'Start here' : <ArrowRight aria-label={kind === 'cases' ? 'Open case' : kind === 'assignments' ? 'Open assignment' : 'Open guide'} />}</span></>;
  return <li>{item.status === 'available' ? <Link className={`lld-curriculum-row ${index === 0 ? 'lld-recommended' : ''}`} to={`/lld/${destination}/${item.slug}`}>{body}</Link> : <div className="lld-curriculum-row lld-upcoming">{body}</div>}</li>;
}

export default function LldCatalog({ kind }) {
  const [query, setQuery] = useState('');
  const fieldId = useId();
  const copy = COPY[kind];
  const rows = catalog[kind].filter((item) =>
    `${item.title} ${item.summary}`.toLowerCase().includes(query.trim().toLowerCase()),
  );
  return (
    <div className={`lld-catalog lld-catalog-${kind}`}>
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
        {kind === 'cases' && <div className="lld-casebook-drawing" aria-hidden="true">{['X', '', '', '', 'O', '', '', '', ''].map((mark, index) => <span key={index}>{mark}</span>)}</div>}
        <div className="lld-actions">
          {kind === 'guides' ? (
            <Link className="lld-button" to="/lld/guides/requirements">
              Start with Requirements <ArrowRight aria-hidden="true" />
            </Link>
          ) : kind === 'cases' ? (
            <Link className="lld-button" to="/lld/cases/tic-tac-toe">
              Start with Tic-Tac-Toe <ArrowRight aria-hidden="true" />
            </Link>
          ) : (
            <Link className="lld-button" to="/lld/practice/snake-ladder">
              Start with Snake and Ladder <ArrowRight aria-hidden="true" />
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
          ? `${catalog.guides.filter((item) => item.status === 'available').length} guides available now`
          : kind === 'cases'
            ? `${catalog.cases.filter((item) => item.status === 'available').length} worked cases available now`
            : `${catalog.assignments.filter((item) => item.status === 'available').length} assignments available now`}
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
      {kind === 'guides' ? <div className="lld-chapters">{[[0, 4], [4, 9], [9, 12]].map(([start, end], index) => {
        const chapterRows = rows.filter(item => { const order = catalog.guides.indexOf(item); return order >= start && order < end; });
        return chapterRows.length > 0 && <Reveal keepVisible as="section" className="lld-chapter" key={start} x={index % 2 ? 16 : -16}><header><span className="lld-eyebrow">Chapter</span><strong>{String.fromCharCode(65 + index)}</strong><h2>{copy.groups[index].slice(3)}</h2></header><ol className="lld-curriculum">{chapterRows.map(item => <CatalogRow key={item.id} item={item} kind={kind} />)}</ol></Reveal>;
      })}</div> : <ol className="lld-curriculum">{rows.map(item => <CatalogRow key={item.id} item={item} kind={kind} />)}</ol>}
      {kind === 'assignments' && (
        <aside className="lld-callout">
          <h2>Start with the rules. Finish with evidence.</h2>
          <p>
            Download a starter, implement its contract and run the supplied checks on your computer.
            Hints and references are optional help. Review your own evidence; public tests and a
            local run do not award a verified score or mastery.
          </p>
          <Link className="lld-inline-link" to="/lld/guides/interview-delivery">
            Read the interview delivery checklist <ArrowRight aria-hidden="true" />
          </Link>
        </aside>
      )}
    </div>
  );
}
