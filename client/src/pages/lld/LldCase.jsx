import { useEffect, useRef } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { Link, useParams, useSearchParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight } from '@phosphor-icons/react';
import { caseBySlug, CASE_STAGES } from '../../data/lld/cases';
import NotFound from '../NotFound';
import LldSection from './LldSection';
import LldDraft from './LldDraft';
import LldDownload from './LldDownload';

function CaseReader({ item }) {
  const calm = useReducedMotion();
  const [params] = useSearchParams();
  const requested = params.get('stage');
  const stageId = CASE_STAGES.some(([id]) => id === requested) ? requested : 'understand';
  const index = CASE_STAGES.findIndex(([id]) => id === stageId);
  const stage = item.stages[stageId];
  const heading = useRef(null);
  const previousStage = useRef(stageId);

  useEffect(() => {
    // Keep a visible keyboard target even when Next was clicked at the bottom of a long stage.
    if (previousStage.current !== stageId) {
      heading.current?.focus({ preventScroll: true });
      heading.current?.scrollIntoView({ block: 'nearest', behavior: 'instant' });
    }
    previousStage.current = stageId;
  }, [stageId]);

  const stagePath = (id) => `/lld/cases/${item.slug}?stage=${id}`;

  return (
    <article className="lld-case">
      <header className="lld-page-heading">
        <p className="lld-eyebrow">
          <Link to="/lld/cases">Design</Link> / Worked case · Java 21
        </p>
        <h1>{item.title}</h1>
        <p className="lld-deck">{item.intro}</p>
        <p className="lld-small">
          New to these ideas?{' '}
          {item.prerequisites.map((entry, position) => (
            <span key={entry.to}>
              {position > 0 && ' · '}
              <Link to={entry.to}>{entry.label}</Link>
            </span>
          ))}
          . You can read any stage; this is not a scored assessment.
        </p>
      </header>

      <nav className="lld-case-stages" aria-label="Case stages">
        {CASE_STAGES.map(([id, label], position) => (
          <Link
            key={id}
            to={stagePath(id)}
            preventScrollReset
            aria-current={stageId === id ? 'step' : undefined}
          >
            <span aria-hidden="true">{String(position + 1).padStart(2, '0')}</span>
            {label}
            {stageId === id && <motion.i className="lld-nav-marker" aria-hidden="true" layoutId="lld-case-stage" transition={{ duration: calm ? 0 : .24 }} />}
          </Link>
        ))}
      </nav>

      <section className="lld-case-stage" data-stage={stageId}>
        <h2 ref={heading} tabIndex={-1} className="lld-stage-title">
          {stage.title}
        </h2>
        <div className="lld-case-sections">
          {stage.sections.map((section) => (
            <LldSection key={section.title} section={section} />
          ))}
          {item.slug === 'parking-lot' && ['implement', 'defend'].includes(stageId) && (
            <div>
              <LldSection section={{
                title: 'A separate tariff alternative',
                reference: true,
                paragraphs: [
                  'The original case and its download keep their existing pricing rule. This separate supplement compares two quote strategies: hourly(rate), and firstHourThen(first, later). A tariff quotes a fee; it does not collect a payment.',
                  'Both strategies charge at least one hour and round any partial hour upward, including a fraction of a second. If roundedHours is that billable duration, hourly charges roundedHours × rate. The alternative charges first + (roundedHours − 1) × later. Negative rates and elapsed time are rejected.',
                  'Use exact arithmetic and check overflow before changing the active ticket or freeing its spot. The active-ticket and saved-receipt rules still apply. In your defense, explain why quoting is separate from allocation, and show tests at the exact hour, just after it, on invalid input and on overflow.',
                ],
                ...(stageId === 'implement' ? { codeId: 'parking-tariffs' } : {}),
              }} />
              <p className="lld-small">
                <a className="lld-inline-link" href="/lld/downloads/prepstack-lld-cases-v2.zip" download>
                  Download the separate tariff example and tests (.zip)
                </a>
                {' '}· this supplement does not replace the original case download below.
              </p>
            </div>
          )}
        </div>

        {stageId === 'defend' && (
          <section className="lld-checkpoint">
            <p className="lld-eyebrow">Self-review · not reviewed or scored by PrepStack</p>
            <h2>Show evidence for your decisions</h2>
            <ul>
              {item.review.map((criterion) => <li key={criterion}>{criterion}</li>)}
            </ul>
            <p>
              Use these with the{' '}
              <Link to="/lld/guides/interview-delivery">interview delivery checklist</Link>.
              Note any hints or references used; reading a solution is not independent work.
            </p>
          </section>
        )}

        <LldDraft
          key={`${item.id}:${stageId}`}
          id={`${item.id}-${stageId}`}
          version={item.version}
          prompt={stage.task.prompt}
        />
        <details className="lld-depth">
          <summary>A small hint</summary>
          <p>{stage.task.hint}</p>
        </details>
        <details className="lld-depth">
          <summary>Compare your reasoning</summary>
          <p>{stage.task.answer}</p>
        </details>
      </section>

      <nav className="lld-lesson-pagination" aria-label="Continue the case">
        <Link
          className="lld-button lld-secondary"
          to={index > 0 ? stagePath(CASE_STAGES[index - 1][0]) : '/lld/cases'}
          preventScrollReset
        >
          <ArrowLeft aria-hidden="true" /> {index > 0 ? 'Previous stage' : 'All cases'}
        </Link>
        {index < CASE_STAGES.length - 1 ? (
          <Link
            className="lld-button"
            to={stagePath(CASE_STAGES[index + 1][0])}
            preventScrollReset
          >
            Next: {CASE_STAGES[index + 1][1]} <ArrowRight aria-hidden="true" />
          </Link>
        ) : (
          <Link className="lld-inline-link" to="/lld/cases">
            Choose another case <ArrowRight aria-hidden="true" />
          </Link>
        )}
      </nav>
      <LldDownload href={item.download} />
      {item.slug === 'parking-lot' && (
        <p className="lld-small">
          <Link to="/lld/cases/parking-lot/sample">Open the earlier short allocation example</Link>
          {' '}· its original draft and foundation download remain separate.
        </p>
      )}
      <details className="lld-sources">
        <summary>Sources & verification</summary>
        <p>
          Original reference v{item.version}. Executable checks cover the stated local contract.
          Independent review and learner validation are separate; this page does not grade your code.
        </p>
        <ul>
          {item.sources.map((source) => (
            <li key={source.url}>
              <a href={source.url} target="_blank" rel="noreferrer">{source.label} ↗</a>
            </li>
          ))}
        </ul>
      </details>
    </article>
  );
}

export default function LldCase() {
  const { slug } = useParams();
  const item = Object.hasOwn(caseBySlug, slug) ? caseBySlug[slug] : null;
  return item ? <CaseReader key={item.id} item={item} /> : <NotFound />;
}
