import { Link, useNavigate, useParams } from 'react-router-dom';

import { ArrowLeft, ArrowRight, DownloadSimple } from '@phosphor-icons/react';

import { guideBySlug, guides } from '../../data/lld/guides';

import catalog from '../../data/lld/catalog.json' with { type: 'json' };

import NotFound from '../NotFound';

import LldCode from './LldCode';

import LldDraft from './LldDraft';

import ParkingTrace from './ParkingTrace';

import SelectField from '../../components/ui/SelectField';

function GuideSection({ section }) {
  const body = (
    <>
      {section.paragraphs.map((text) => (
        <p key={text}>{text}</p>
      ))}

      {section.bullets && (
        <ul>
          {section.bullets.map((text) => (
            <li key={text}>{text}</li>
          ))}
        </ul>
      )}

      {section.table && (
        <div className="lld-table-scroll" role="region" aria-label={section.title} tabIndex={0}>
          <table>
            <thead>
              <tr>
                {section.table.headers.map((text) => (
                  <th key={text} scope="col">
                    {text}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {section.table.rows.map((row, index) => (
                <tr key={index}>
                  {row.map((text, cell) => (
                    <td key={cell}>{text}</td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {section.codeId && <LldCode id={section.codeId} />}
    </>
  );

  return section.title.startsWith('Go deeper:') ? (
    <details className="lld-depth">
      <summary>{section.title}</summary>
      {body}
    </details>
  ) : (
    <section className="lld-prose-section">
      <h2>{section.title}</h2>
      {body}
    </section>
  );
}

function GuideBody({ guide }) {
  const navigate = useNavigate();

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
          <h1 tabIndex={-1} ref={(element) => element?.focus({ preventScroll: true })}>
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

        {guide.sections.map((section) => (
          <GuideSection key={section.title} section={section} />
        ))}

        <section className="lld-checkpoint">
          <p className="lld-eyebrow">Checkpoint · self-review, not a score</p>
          <h2>{guide.checkpoint.question}</h2>
          <details>
            <summary>Compare your reasoning</summary>
            <p>{guide.checkpoint.answer}</p>
          </details>
        </section>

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

        <aside className="lld-download">
          <DownloadSimple size={25} aria-hidden="true" />
          <div>
            <h2>Run the actual examples</h2>
            <p>
              Java 21, Maven Wrapper and focused JUnit tests. Runs on your computer; no code is sent
              to PrepStack.
            </p>
            <a
              className="lld-inline-link"
              href="/lld/downloads/prepstack-lld-foundations-v1.zip"
              download
            >
              Download tested foundation examples (.zip) <ArrowRight aria-hidden="true" />
            </a>
            <p className="lld-small">
              Windows: .\mvnw.cmd test · macOS/Linux: sh mvnw test. First run needs internet for
              build dependencies. See README for setup and limits.
            </p>
          </div>
        </aside>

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
            to={next ? `/lld/guides/${next.slug}` : '/lld/cases/parking-lot'}
          >
            Next: {next ? next.title : 'allocation example'} <ArrowRight aria-hidden="true" />
          </Link>
        </nav>
      </article>
    </div>
  );
}

export default function LldGuide() {
  const { slug } = useParams();

  const guide = guideBySlug[slug];

  return guide ? <GuideBody key={guide.id} guide={guide} /> : <NotFound />;
}
