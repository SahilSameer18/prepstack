import { useEffect, useRef, useState } from 'react';
import { Link, useLocation, useNavigate, useParams } from 'react-router-dom';

import { ArrowLeft, ArrowRight, CaretDown } from '@phosphor-icons/react';

import { guideBySlug, guides } from '../../data/lld/guides';

import catalog from '../../data/lld/catalog.json' with { type: 'json' };

import NotFound from '../NotFound';

import LldSection from './LldSection';
import LldDownload from './LldDownload';

import LldDraft from './LldDraft';

import ParkingTrace from './ParkingTrace';

import SelectField from '../../components/ui/SelectField';
import RequirementsFlow from './RequirementsFlow';

function GuideBody({ guide, expanded, setExpanded }) {
  const navigate = useNavigate();
  const { hash } = useLocation();
  const heading = useRef(null);
  useEffect(() => {
    let id;
    try { id = decodeURIComponent(hash.slice(1)); } catch { id = ''; }
    const target = id ? document.getElementById(id) : heading.current;
    if (target?.tagName === 'DETAILS') target.open = true;
    target?.focus({ preventScroll: true });
    target?.scrollIntoView({ block: 'start', behavior: 'instant' });
  }, [guide.id, hash]);

  const previous = guides[guide.order - 2];

  const next = guides[guide.order];

  return (
    <div className="lld-reader">
      <div className="lld-mobile-guide-picker">
        <SelectField
          aria-label="Choose a foundation guide"
          value={guide.slug}
          options={guides.map((item) => ({
            value: item.slug,
            label: `${String(item.order).padStart(2, '0')} · ${item.title}`,
          }))}
          onValueChange={(slug) => navigate(`/lld/guides/${slug}`)}
        />
      </div>

      <aside className="lld-sidebar">
        <nav aria-label="Foundation guides">
          <p className="lld-eyebrow">Foundations</p>
          <ol>
            {catalog.guides.map((item) => (
              <li key={item.id}>
                <div className="lld-sidebar-topic">
                {item.status === 'available' ? (
                  <Link
                    to={`/lld/guides/${item.slug}`}
                    aria-current={item.slug === guide.slug ? 'page' : undefined}
                  >
                    <span>{String(item.order).padStart(2, '0')}</span>
                    {item.title}
                  </Link>
                ) : (
                  <span className="lld-sidebar-upcoming">
                    <span>{String(item.order).padStart(2, '0')}</span>
                    {item.title}
                    <small>Coming soon</small>
                  </span>
                )}
                {item.status === 'available' && <button type="button" aria-label={`${expanded[item.slug] ?? item.slug === guide.slug ? 'Collapse' : 'Expand'} ${item.title} sections`} aria-expanded={expanded[item.slug] ?? item.slug === guide.slug} aria-controls={`lld-outline-${item.slug}`} onClick={() => setExpanded(current => ({ ...current, [item.slug]: !(current[item.slug] ?? item.slug === guide.slug) }))}><CaretDown aria-hidden="true" /></button>}
                </div>
                {(expanded[item.slug] ?? item.slug === guide.slug) && <div className="lld-sidebar-sections" id={`lld-outline-${item.slug}`}>{guides.find(entry => entry.slug === item.slug)?.sections.map((section, index) => <Link key={section.title} aria-current={item.slug === guide.slug && hash === `#${section.id || `lld-section-${index}`}` ? 'location' : undefined} to={`/lld/guides/${item.slug}#${section.id || `lld-section-${index}`}`}>{section.title}</Link>)}</div>}
              </li>
            ))}
          </ol>
        </nav>
      </aside>

      <article className="lld-lesson">
        <header className="lld-lesson-heading">
          <p className="lld-eyebrow">
            <Link to="/lld/guides">Foundations</Link> / Guide {String(guide.order).padStart(2, '0')}
          </p>
          <h1 tabIndex={-1} ref={heading}>
            {guide.question}
          </h1>
          <p className="lld-deck">{guide.intro}</p>

          <p className="lld-outcome">
            <strong>After this guide:</strong> {guide.outcome}
          </p>
          <p className="lld-small">
            Before you begin:{' '}
            <Link to={guide.prerequisite.to}>
              {guide.prerequisite.label} <ArrowRight aria-hidden="true" />
            </Link>
          </p>
        </header>

        {guide.slug === 'entities-values-invariants' && <ParkingTrace />}

        {guide.sections.some((section) => section.id) && (
          <nav className="lld-pattern-index" aria-label="Pattern references in this guide">
            {guide.sections.filter((section) => section.id).map((section) => (
              <a key={section.id} href={`#${section.id}`}>{section.title.split(' — ')[0]}</a>
            ))}
          </nav>
        )}

        {guide.sections.map((section, index) => (
          <LldSection key={section.title} section={{ ...section, id: section.id || `lld-section-${index}` }} visual={guide.slug === 'requirements' && index === 0 ? <RequirementsFlow /> : undefined} />
        ))}

        <section className="lld-checkpoint">
          <p className="lld-eyebrow">Checkpoint · self-review, not a score</p>
          <h2>{guide.checkpoint.question}</h2>
          <details>
            <summary>Compare your reasoning</summary>
            <p>{guide.checkpoint.answer}</p>
          </details>
        </section>

        {guide.guidedTask && (
          <section className="lld-checkpoint">
            <p className="lld-eyebrow">Try with support</p>
            <h2>{guide.guidedTask.prompt}</h2>
            <details><summary>A small hint</summary><p>{guide.guidedTask.hint}</p></details>
            <details><summary>Compare an answer</summary><p>{guide.guidedTask.answer}</p></details>
          </section>
        )}

        <LldDraft
          key={guide.id}
          id={guide.id}
          version={guide.version}
          prompt={guide.exercise.prompt}
        />

        <details className="lld-depth">
          <summary>Check your attempt</summary>
          <ul>
            {guide.exercise.check.map((text) => (
              <li key={text}>{text}</li>
            ))}
          </ul>
        </details>

        <section className="lld-prose-section">
          <h2>Be ready to explain</h2>
          <ul>
            {guide.followups.map((text) => (
              <li key={text}>{text}</li>
            ))}
          </ul>
        </section>

        <LldDownload href={guide.download} />

        <details className="lld-sources">
          <summary>Sources & verification</summary>
          <p>
            Original teaching examples, version {guide.version}. Technical source checks and
            executable Java tests are separate from independent human review, which is pending. A
            self-check is not proof of interview readiness.
          </p>
          <ul>
            {guide.sources.map((source) => (
              <li key={source.url}>
                <a href={source.url} target="_blank" rel="noreferrer">
                  {source.label} ↗
                </a>
              </li>
            ))}
          </ul>
        </details>

        <nav className="lld-lesson-pagination" aria-label="Next foundation guide">
          {previous ? (
            <Link className="lld-button lld-secondary" to={`/lld/guides/${previous.slug}`}>
              <ArrowLeft aria-hidden="true" /> Previous
            </Link>
          ) : (
            <Link to="/lld/guides" className="lld-inline-link">
              <ArrowLeft aria-hidden="true" /> All guides
            </Link>
          )}

          <Link
            className="lld-button"
            to={next ? `/lld/guides/${next.slug}` : '/lld/cases/tic-tac-toe'}
          >
            Next: {next ? next.title : 'Tic-Tac-Toe case'} <ArrowRight aria-hidden="true" />
          </Link>
        </nav>
      </article>
    </div>
  );
}

export default function LldGuide() {
  const { slug } = useParams();
  const [expanded, setExpanded] = useState({});

  const guide = Object.hasOwn(guideBySlug, slug) ? guideBySlug[slug] : null;

  return guide ? <GuideBody key={guide.id} guide={guide} expanded={expanded} setExpanded={setExpanded} /> : <NotFound />;
}
