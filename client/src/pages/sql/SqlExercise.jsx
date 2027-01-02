import { useEffect, useRef, useState } from "react";
import { Link, useParams, useSearchParams } from "react-router-dom";
import { ArrowLeft, ArrowRight, DownloadSimple } from "@phosphor-icons/react";
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import PlanDialog from "../../components/ui/PlanDialog";
import {
  exercises,
  exerciseBySlug,
  practiceCasesById,
} from "../../data/sql/practice";
import { moduleBySlug } from "../../data/sql/modules";
import SqlExample, { SqlCode, SqlTable } from "./SqlExample";
import "./sql-practice.css";

function Result({ example }) {
  const result = example.steps
    ? example.steps[example.displayStep ?? example.steps.length - 1]
    : example;
  return (
    <>
      {result.columns && (
        <SqlTable
          title="Expected output"
          columns={result.columns}
          rows={result.expected || []}
        />
      )}
      {result.expectedSqlState && (
        <p className="sql-callout">
          Expected database error code: <code>{result.expectedSqlState}</code>.
        </p>
      )}
      {!result.columns && !result.expectedSqlState && (
        <p>This step changes the data without returning a table.</p>
      )}
    </>
  );
}

export default function SqlExercise() {
  const { slug } = useParams();
  const exercise = Object.hasOwn(exerciseBySlug, slug)
    ? exerciseBySlug[slug]
    : null;
  if (!exercise)
    return (
      <section className="sql-heading">
        <h1>Exercise not found.</h1>
        <p>Choose a question from the SQL practice collection.</p>
        <Link className="sql-button" to="/sql/practice">
          Browse exercises <ArrowRight aria-hidden="true" />
        </Link>
      </section>
    );
  return <ExerciseReader key={slug} exercise={exercise} />;
}

function ExerciseReader({ exercise }) {
  const calm = useReducedMotion();
  const [params, setParams] = useSearchParams();
  const requestedView = params.get("view");
  const view = ["hints", "solution"].includes(requestedView)
    ? requestedView
    : "question";
  const [revealed, setRevealed] = useState(false);
  const [openHints, setOpenHints] = useState([]);
  const [unlockedHints, setUnlockedHints] = useState(1);
  const headingRef = useRef(null);
  const titleRef = useRef(null);
  const lastFocusedViewRef = useRef(null);
  const [previousView, setPreviousView] = useState("question");
  const pendingReveal = view === "solution" && !revealed;
  const visibleView = pendingReveal ? previousView : view;
  const base = practiceCasesById[exercise.baseCaseId];
  const alternative = practiceCasesById[exercise.solution.alternativeCaseId];
  const changed = practiceCasesById[exercise.changed.caseId];
  const checks = exercise.caseIds
    .map((id) => practiceCasesById[id])
    .filter(
      (item) =>
        item && ![base.id, alternative?.id, changed?.id].includes(item.id),
    );
  const index = exercises.findIndex((item) => item.slug === exercise.slug);
  const next = exercises[index + 1];
  const firstLesson = exercise.modules
    .map((slug) => moduleBySlug[slug])
    .find(Boolean);

  useEffect(() => {
    if (pendingReveal) return;
    if (lastFocusedViewRef.current === view) return;
    const target = lastFocusedViewRef.current === null ? titleRef.current : headingRef.current;
    lastFocusedViewRef.current = view;
    // Wait until the modal has restored focus before moving to the new reader view.
    const frame = requestAnimationFrame(() => {
      target?.focus({ preventScroll: true });
      target?.scrollIntoView({
        block: "start",
        behavior: "instant",
      });
    });
    return () => cancelAnimationFrame(frame);
  }, [view, pendingReveal]);

  function changeView(value) {
    if (value === "solution" && !revealed)
      setPreviousView(visibleView);
    const updated = new URLSearchParams(params);
    updated.set("view", value);
    setParams(updated);
  }

  function cancelReveal() {
    const updated = new URLSearchParams(params);
    updated.set("view", previousView);
    setParams(updated, { replace: true });
  }

  function toggleHint(index) {
    setOpenHints((current) =>
      current.includes(index)
        ? current.filter((value) => value !== index)
        : [...current, index],
    );
    setUnlockedHints((current) => Math.max(current, index + 2));
  }

  return (
    <article className="sql-exercise" data-view={visibleView}>
      <header className="sql-exercise-heading">
        <p className="sql-small">
          <Link to="/sql/practice">Practice</Link>
          <span aria-hidden="true"> / </span>Exercise{" "}
          {String(exercise.order).padStart(2, "0")}
        </p>
        <h1 ref={titleRef} tabIndex={-1}>{exercise.title}</h1>
        {visibleView !== 'question' && <p className="sql-lead">{exercise.summary}</p>}
        <div className="sql-exercise-meta">
          <span className="sql-tag">{exercise.level}</span>
          <span>PostgreSQL</span>
          <span>
            {base.inputTables?.length || 0} sample{" "}
            {base.inputTables?.length === 1 ? "table" : "tables"}
          </span>
        </div>
      </header>
      <nav className="sql-exercise-views" aria-label="Exercise views">
        {["question", "hints", "solution"].map((value) => (
          <button
            key={value}
            type="button"
            aria-current={visibleView === value ? "page" : undefined}
            onClick={() => changeView(value)}
          >
            {value[0].toUpperCase() + value.slice(1)}
          </button>
        ))}
      </nav>
      <div className="sql-exercise-layout">
        <div className="sql-exercise-body">
          {visibleView === "question" && (
            <section>
              <h2 ref={headingRef} tabIndex={-1}>
                Your task
              </h2>
              <p>{exercise.task}</p>
              {exercise.requirements?.length > 0 && (
                <ul>
                  {exercise.requirements.map((text, index) => (
                    <li key={index}>{text}</li>
                  ))}
                </ul>
              )}
              <p className="sql-small">
                Assumed sample data. These rows are made up for this exercise.
              </p>
              <div className="sql-grid-two sql-input-tables">
                {base.inputTables?.map((table, index) => (
                  <SqlTable
                    key={index}
                    title={table.title}
                    columns={table.columns}
                    rows={table.rows}
                  />
                ))}
              </div>
              <details className="sql-disclosure sql-exercise-assumptions">
                <summary>Assumptions and table rules</summary>
                <ul>
                  {exercise.assumptions.map((text, index) => (
                    <li key={index}>{text}</li>
                  ))}
                </ul>
              </details>
              <section className="sql-exercise-output">
                <h2>Expected output</h2>
                <p className="sql-small">{exercise.outputRule}</p>
                <Result example={base} />
              </section>
              <details className="sql-disclosure">
                <summary>Sample data and setup SQL</summary>
                <p>
                  Run this setup and your answer in the same fresh PostgreSQL
                  connection. The starter download includes both files.
                </p>
                <SqlCode
                  sql={base.setup}
                  label="PostgreSQL · sample setup"
                  copyLabel="Copy setup"
                />
              </details>
            </section>
          )}
          {visibleView === "hints" && (
            <section>
              <h2 ref={headingRef} tabIndex={-1}>
                A small nudge, one at a time.
              </h2>
              <p>
                Try the first hint before opening the next. You can return to
                the question at any point.
              </p>
              <div className="sql-practice-hints">
                {exercise.hints.map((hint, index) => (
                  <section
                    key={index}
                    className={openHints.includes(index) ? "sql-hint-open" : ""}
                  >
                    <h3>
                      <button
                        type="button"
                        disabled={index >= unlockedHints}
                        aria-expanded={openHints.includes(index)}
                        aria-controls={`sql-hint-${index}`}
                        onClick={() => toggleHint(index)}
                      >
                        <span className="sql-index">
                          {String(index + 1).padStart(2, "0")}
                        </span>
                        <span>{hint.title}</span>
                        <span aria-hidden="true">
                          {openHints.includes(index) ? "−" : "+"}
                        </span>
                      </button>
                    </h3>
                    <AnimatePresence initial={false}>{openHints.includes(index) && (
                      <motion.div id={`sql-hint-${index}`} initial={calm ? false : { height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: calm ? 0 : .22 }} style={{ overflow: 'hidden' }}>
                        <p>{hint.body}</p>
                      </motion.div>
                    )}</AnimatePresence>
                    {index >= unlockedHints && (
                      <p className="sql-hint-locked">
                        Open hint {index} first.
                      </p>
                    )}
                  </section>
                ))}
              </div>
              <div className="sql-actions">
                <button
                  type="button"
                  className="sql-button sql-secondary"
                  onClick={() => changeView("question")}
                >
                  Back to the question <ArrowLeft aria-hidden="true" />
                </button>
                <button
                  type="button"
                  className="sql-text-link"
                  onClick={() => changeView("solution")}
                >
                  Compare with the solution <ArrowRight aria-hidden="true" />
                </button>
              </div>
              {firstLesson && (
                <section className="sql-callout">
                  <h3>Want a refresher first?</h3>
                  <p>
                    Revisit {firstLesson.title.toLowerCase()} in the learning
                    path.
                  </p>
                  <Link
                    className="sql-text-link"
                    to={`/sql/learn/${firstLesson.slug}`}
                  >
                    Open the lesson <ArrowRight aria-hidden="true" />
                  </Link>
                </section>
              )}
            </section>
          )}
          {visibleView === "solution" && revealed && (
            <section>
              <div className="sql-solution-title">
                <h2 ref={headingRef} tabIndex={-1}>
                  One way to solve it
                </h2>
                <span className="sql-tag">Reference solution</span>
              </div>
              <SqlExample example={base} compact />
              {base.afterSql && (
                <details className="sql-disclosure">
                  <summary>Check the data afterwards</summary>
                  <SqlCode sql={base.afterSql} label="PostgreSQL · after the answer" />
                  {base.afterExpected && (
                    <div className="sql-after-result">
                      <p className="sql-small">Expected values, in query column order:</p>
                      <pre tabIndex={0}>{JSON.stringify(base.afterExpected, null, 2)}</pre>
                    </div>
                  )}
                </details>
              )}
              <section className="sql-exercise-section">
                <h2>Why this works</h2>
                <ol>
                  {exercise.solution.reasoning.map((text, index) => (
                    <li key={index}>{text}</li>
                  ))}
                </ol>
              </section>
              {alternative && (
                <details className="sql-disclosure">
                  <summary>Another valid approach</summary>
                  <p>{exercise.solution.alternativeExplanation}</p>
                  <SqlExample example={alternative} />
                </details>
              )}
              {checks.map((example) => (
                <details className="sql-disclosure" key={example.id}>
                  <summary>
                    {example.role === "wrong"
                      ? "A useful mistake to understand"
                      : "Check another sample"}
                    : {example.title}
                  </summary>
                  <SqlExample example={example} />
                </details>
              ))}
              <section className="sql-callout" id="sql-changed-requirement">
                <h2>Try a changed requirement</h2>
                <p>{exercise.changed.prompt}</p>
                {changed && (
                  <details>
                    <summary>Compare with the changed answer</summary>
                    <SqlExample example={changed} />
                  </details>
                )}
              </section>
              {exercise.solution.followups?.length > 0 && (
                <section className="sql-exercise-section">
                  <h2>Go one step deeper</h2>
                  {exercise.solution.followups.map((item, index) => (
                    <details className="sql-disclosure" key={index}>
                      <summary>{item.question}</summary>
                      <p>{item.answer}</p>
                    </details>
                  ))}
                </section>
              )}
              <section className="sql-download-row">
                <h2>Keep the reference files.</h2>
                <p>
                  Includes the worked SQL, extra sample cases and expected
                  results. The starter files are separate so you can practise
                  first.
                </p>
                <a
                  className="sql-button sql-secondary"
                  href={`/sql/downloads/practice/${exercise.slug}-reference-v1.zip`}
                  download
                >
                  Download reference files <DownloadSimple aria-hidden="true" />
                </a>
              </section>
            </section>
          )}
        </div>
        <aside className="sql-aside sql-practice-aside">
          {visibleView === "question" && (
            <>
              <p className="sql-eyebrow">Work locally</p>
              <h2>Try the query yourself.</h2>
              <p>
                Download the schema, sample rows and a blank answer file. Use
                PostgreSQL on your computer.
              </p>
              <a
                className="sql-button"
                href={`/sql/downloads/practice/${exercise.slug}-starter-v1.zip`}
                download
              >
                Download task files <DownloadSimple aria-hidden="true" />
              </a>
              <p className="sql-small">
                Includes setup.sql, answer.sql, run.sql and a short README.
              </p>
              <pre className="sql-local-command">
                <code>psql -X -d prepstack_sql_sandbox -f run.sql</code>
              </pre>
              <p>
                Follow the README first. Use one fresh connection and a
                disposable local database.
              </p>
              {['A21', 'A24'].includes(exercise.code) && (
                <p>
                  For the two-session task, read two-session.md in the download.
                  Use shared-setup.sql, not the temporary sample tables.
                </p>
              )}
              <div className="sql-practice-aside-extra">
                <button
                  type="button"
                  className="sql-text-link"
                  onClick={() => changeView("hints")}
                >
                  Need a starting point? <ArrowRight aria-hidden="true" />
                </button>
                <p>
                  Open a hint when you need one. The full solution is separate.
                </p>
              </div>
            </>
          )}
          {visibleView === "hints" && (
            <>
              <h2>Keep the goal in view.</h2>
              <p>{exercise.task}</p>
              <Result example={base} />
              <p className="sql-small">
                This is the required result, not an automatic check of your
                query.
              </p>
            </>
          )}
          {visibleView === "solution" && (
            <>
              <p className="sql-eyebrow">Check your reasoning</p>
              <h2>More than the sample.</h2>
              <p>Run your query on these cases too:</p>
              <div className="sql-self-checks">
                {exercise.solution.edgeChecks.map((text, index) => (
                  <label key={index}>
                    <input type="checkbox" />
                    <span>{text}</span>
                  </label>
                ))}
              </div>
              <p className="sql-small">
                A self-check, not an automated score. These ticks are not saved.
              </p>
              <div className="sql-practice-aside-extra">
                <a className="sql-text-link" href="#sql-changed-requirement">
                  Try a changed question <ArrowRight aria-hidden="true" />
                </a>
              </div>
            </>
          )}
        </aside>
      </div>
      <details className="sql-disclosure sql-practice-sources">
        <summary>Sources and review status</summary>
        <ul>
          {exercise.sources.map((source) => (
            <li key={source.url}>
              <a
                className="sql-text-link"
                href={source.url}
                target="_blank"
                rel="noreferrer"
              >
                {source.label} ↗
              </a>
            </li>
          ))}
        </ul>
        <p className="sql-small">
          Independent review and learner validation remain pending. Reading a
          solution does not record an independently solved attempt.
        </p>
      </details>
      <nav className="sql-article-bottom" aria-label="More SQL practice">
        <Link className="sql-text-link" to="/sql/practice">
          <ArrowLeft aria-hidden="true" /> All exercises
        </Link>
        {next && (
          <Link className="sql-text-link" to={`/sql/practice/${next.slug}`}>
            Next: {next.title} <ArrowRight aria-hidden="true" />
          </Link>
        )}
      </nav>
      {pendingReveal && (
        <PlanDialog title="Reveal the solution?" onClose={cancelReveal}>
          <div className="sql-reveal-copy">
            <p>
              You will see the full query and its explanation. Try your approach
              first if you want to practise without help.
            </p>
            <p>
              Reading a solution is part of learning. It does not count as an
              independently solved attempt.
            </p>
            <div className="sql-reveal-actions">
              <button
                type="button"
                className="sql-button sql-secondary"
                onClick={cancelReveal}
              >
                Keep trying
              </button>
              <button
                type="button"
                className="sql-button"
                onClick={() => setRevealed(true)}
              >
                Reveal solution <ArrowRight aria-hidden="true" />
              </button>
            </div>
          </div>
        </PlanDialog>
      )}
    </article>
  );
}
