import { Link } from 'react-router-dom';
import { ArrowRight, DownloadSimple } from '@phosphor-icons/react';
export default function SqlPractice() {
  return <>
    <header className="sql-heading">
      <p className="sql-eyebrow">SQL practice · next batch</p>
      <h1>Make the query make sense.</h1>
      <p className="sql-lead">Start with a worked lesson: read the data, predict the result, then try changing the question.</p>
    </header>
    <div className="sql-practice-layout">
      <section>
        <h2>Worked examples are ready.</h2>
        <p>The 14 lessons include SQL, sample data, expected results and questions to check your reasoning. Try them on PostgreSQL on your own computer.</p>
        <div className="sql-actions">
          <Link className="sql-button" to="/sql/learn/joins">Work through joins <ArrowRight aria-hidden="true" /></Link>
          <Link className="sql-button sql-secondary" to="/sql/learn">Browse all lessons</Link>
        </div>
        <section className="sql-practice-next">
          <h2>Standalone exercises come next.</h2>
          <p>A separate exercise collection is being prepared. For now, the download contains the lesson examples and their expected results.</p>
          <p>There is no browser query runner, automatic grader or saved attempt history in this release.</p>
        </section>
      </section>
      <aside className="sql-aside">
        <p className="sql-eyebrow">Work locally</p>
        <h2>Try the query yourself.</h2>
        <p>Download the original worked examples, setup SQL, expected results and a short README for PostgreSQL 18.7.</p>
        <a className="sql-button" href="/sql/downloads/prepstack-sql-lessons-v1.zip" download>Download worked examples <DownloadSimple aria-hidden="true" /></a>
        <p className="sql-small">Use a disposable local database. Read the README first.</p>
      </aside>
    </div>
  </>;
}
