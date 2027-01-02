import { useEffect, useRef, useState } from 'react';
import { Link, useLocation, useNavigate, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, CaretDown, DownloadSimple } from '@phosphor-icons/react';
import SelectField from '../../components/ui/SelectField';
import { modules, moduleBySlug } from '../../data/sql/modules';
import { sharedNotesById } from '../../data/sql/content';
import SqlExample from './SqlExample';
import AskPrepStack from '../../components/notes/AskPrepStack';
export default function SqlLesson() {
  const {
    slug
  } = useParams();
  const location = useLocation();
  const navigate = useNavigate();
  const headingRef = useRef(null);
  const [showAsk, setShowAsk] = useState(false);
  const [expanded, setExpanded] = useState({});
  const pickerNavigationRef = useRef(false);
  const module = Object.hasOwn(moduleBySlug, slug) ? moduleBySlug[slug] : null;
  useEffect(() => {
    if (!module) return;
    let anchor;
    try {
      anchor = decodeURIComponent(location.hash.slice(1));
    } catch {
      anchor = '';
    }
    const target = anchor ? document.getElementById(anchor) : headingRef.current;
    if (target) {
      target.focus({
        preventScroll: true
      });
      target.scrollIntoView({
        block: 'start',
        behavior: 'instant'
      });
    }
  }, [module, location.hash]);
  if (!module) return <section className="sql-heading">
    <h1>Lesson not found.</h1>
    <p>Choose a lesson from the SQL learning path.</p>
    <Link className="sql-button" to="/sql/learn">Browse lessons <ArrowRight aria-hidden="true" /></Link>
  </section>;
  const index = modules.findIndex(item => item.slug === module.slug);
  const previous = modules[index - 1];
  const next = modules[index + 1];
  const sharedNotes = (module.coreRefs || []).filter(id => Object.hasOwn(sharedNotesById, id)).map(id => sharedNotesById[id]);
  const pickerOptions = modules.flatMap(item => [{
    value: `/sql/learn/${item.slug}`,
    label: `Module ${item.order} · ${item.title}`
  }, ...(item.slug === slug ? item.sections.map(section => ({
    value: `/sql/learn/${item.slug}#${section.id}`,
    label: `${item.title} / ${section.title}`
  })) : [])]);
  const pickerValue = `${location.pathname}${location.hash}`;
  return <div className="sql-learn-layout">
    <aside className="sql-sidebar">
      <nav aria-label="SQL learning path">
        <h2>SQL learning path</h2>
        <p className="sql-small">{modules.length} available lessons</p>
        {modules.map(item => <div key={item.id}>
          <div className="sql-side-topic">
          <Link className={`sql-side-row${item.slug === slug ? ' sql-selected' : ''}`} aria-current={item.slug === slug ? 'page' : undefined} to={`/sql/learn/${item.slug}`}>
            <span>
              {String(item.order).padStart(2, '0')}
            </span>
            {item.title}
          </Link>
          <button type="button" aria-label={`${expanded[item.slug] ?? item.slug === slug ? 'Collapse' : 'Expand'} ${item.title} sections`} aria-expanded={expanded[item.slug] ?? item.slug === slug} aria-controls={`sql-outline-${item.slug}`} onClick={() => setExpanded(current => ({ ...current, [item.slug]: !(current[item.slug] ?? item.slug === slug) }))}><CaretDown aria-hidden="true" /></button>
          </div>
          {(expanded[item.slug] ?? item.slug === slug) && <div className="sql-side-sections" id={`sql-outline-${item.slug}`}>
            {item.sections.map(section => <Link className={item.slug === slug && location.hash === `#${section.id}` ? 'sql-selected' : ''} aria-current={item.slug === slug && location.hash === `#${section.id}` ? 'location' : undefined} key={section.id} to={`/sql/learn/${item.slug}#${section.id}`}>
              {section.title}
            </Link>)}
          </div>}
        </div>)}
      </nav>
    </aside>
    <article className="sql-article">
      <header>
        <p className="sql-eyebrow">Module {module.order} · SQL</p>
        <h1 ref={headingRef} tabIndex={-1}>{module.title}</h1>
        <p className="sql-intro">{module.goal}</p>
        {module.prerequisites?.length > 0 && <p className="sql-small">Before you start: {module.prerequisites.map((prerequisite, i) => <span key={prerequisite}>{i > 0 && ', '}<Link className="sql-text-link" to={`/sql/learn/${prerequisite}`}>{Object.hasOwn(moduleBySlug, prerequisite) ? moduleBySlug[prerequisite].title : prerequisite}</Link></span>)}</p>}
      </header>
      <div className="sql-mobile-picker">
        <SelectField
          aria-label="Choose a SQL lesson or section"
          options={pickerOptions}
          value={pickerOptions.some(option => option.value === pickerValue) ? pickerValue : `/sql/learn/${slug}`}
          onValueChange={(value) => {
            pickerNavigationRef.current = true;
            navigate(value);
          }}
          onCloseAutoFocus={(event) => {
            if (pickerNavigationRef.current) event.preventDefault();
            pickerNavigationRef.current = false;
          }}
        />
      </div>
      {sharedNotes.length > 0 && <details className="sql-disclosure sql-core-notes">
        <summary>A quick refresher from DBMS Notes</summary>
        {sharedNotes.map(note => <section key={note.id}>
          <h3>
            {note.title}
          </h3>
          <p>
            {note.definition}
          </p>
          <p>
            {note.why}
          </p>
        </section>)}
        {module.notesLinks?.map(link => <Link className="sql-text-link" key={link.to} to={link.to}>{link.label} ↗</Link>)}
      </details>}
      {module.sections.map(section => <section key={section.id} id={section.id} tabIndex={-1} className="sql-lesson-section">
        <h2>
          {section.title}
        </h2>
        {section.paragraphs.map((text, i) => <p key={i}>
          {text}
        </p>)}
        {section.bullets?.length > 0 && <ul>
          {section.bullets.map((text, i) => <li key={i}>
            {text}
          </li>)}
        </ul>}
        {section.caseId && <SqlExample key={section.caseId} id={section.caseId} />}
      </section>)}
      {module.checkpoint && <details className="sql-disclosure">
        <summary>Check yourself: {module.checkpoint.question}</summary>
        <p>
          {module.checkpoint.answer}
        </p>
      </details>}
      {module.change && <section className="sql-callout">
        <h2>Try a changed requirement</h2>
        <p>
          {module.change.prompt}
        </p>
        <details>
          <summary>What to check</summary>
          <ul>
            {module.change.checks.map((check, i) => <li key={i}>
              {check}
            </li>)}
          </ul>
        </details>
      </section>}
      {module.followups?.length > 0 && <section className="sql-followups">
        <h2>Go one step deeper</h2>
        {module.followups.map((followup, i) => <details className="sql-disclosure" key={i}>
          <summary>
            {followup.question}
          </summary>
          <p>
            {followup.answer}
          </p>
        </details>)}
      </section>}
      <section className="sql-callout">
        <h2>Put this idea into practice.</h2>
        <p>Try a separate question with clear input data and a result to check.</p>
        <Link className="sql-text-link" to={`/sql/practice?module=${module.slug}`}>Find related exercises <ArrowRight aria-hidden="true" /></Link>
      </section>
      <section className="sql-download-row">
        <div>
          <h2>Try the examples locally.</h2>
          <p>Original worked examples, setup SQL and expected results for PostgreSQL 18.7. Read the README before running them in a disposable local database.</p>
          <p className="sql-small">Reading and copying are open. There is no browser execution, automatic grading or saved completion.</p>
        </div>
        <a className="sql-button sql-secondary" href="/sql/downloads/prepstack-sql-lessons-v1.zip" download>Download worked examples <DownloadSimple aria-hidden="true" /></a>
      </section>
      <details className="sql-disclosure">
        <summary>Sources and review status</summary>
        <ul>
          {module.sources?.map(source => <li key={source.url}>
            <a className="sql-text-link" href={source.url} target="_blank" rel="noreferrer">{source.label} ↗</a>
          </li>)}
        </ul>
        {module.notesLinks?.map(link => <p key={link.to}>
          <Link className="sql-text-link" to={link.to}>{link.label} ↗</Link>
        </p>)}
        <p className="sql-small">Independent review and learner validation remain pending. Opening a lesson or copying SQL does not record a solved attempt.</p>
      </details>
      <section className="sql-followups">
        <button className="sql-button sql-secondary" type="button" aria-expanded={showAsk} aria-controls="sql-concept-help" onClick={() => setShowAsk(!showAsk)}>
          {showAsk ? 'Close concept help' : 'Ask about a SQL concept'}
        </button>
        {showAsk && <div id="sql-concept-help"><AskPrepStack key={module.slug} subject="sql" heading="Ask about SQL concepts" /></div>}
      </section>
      <nav className="sql-article-bottom" aria-label="Previous and next SQL lessons">
        <Link className="sql-text-link" to={previous ? `/sql/learn/${previous.slug}` : '/sql/learn'}>
          <ArrowLeft aria-hidden="true" />
          {previous?.title || 'Learning path'}
        </Link>
        {next ? <Link className="sql-button" to={`/sql/learn/${next.slug}`}>Next: {next.title} <ArrowRight aria-hidden="true" /></Link> : <Link className="sql-button" to="/sql/learn">Back to the learning path <ArrowRight aria-hidden="true" /></Link>}
      </nav>
    </article>
  </div>;
}
