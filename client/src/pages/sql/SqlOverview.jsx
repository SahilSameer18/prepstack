import { Link } from 'react-router-dom';
import { ArrowRight } from '@phosphor-icons/react';
import Reveal from '../../components/ui/Reveal';
import { modules } from '../../data/sql/modules';
import practiceCatalog from '../../data/sql/practiceCatalog.json' with { type: 'json' };
import SqlExample from './SqlExample';
export default function SqlOverview() {
  return <>
    <Reveal onLoad className="sql-hero">
      <div>
        <p className="sql-eyebrow">SQL · from first query to interview practice</p>
        <h1>Read the data.<br />Think in <em>tables.</em></h1>
        <p className="sql-lead">Understand what a query should return, why it works, and how to catch the mistakes that are easy to miss.</p>
        <div className="sql-actions">
          <Link className="sql-button" to="/sql/learn/query-foundations">Start learning <ArrowRight aria-hidden="true" /></Link>
          <Link className="sql-button sql-secondary" to="/sql/practice">Browse exercises</Link>
        </div>
        <div className="sql-proof">
          <span>{modules.length} available lessons</span>
          <span>{practiceCatalog.length} original exercises</span>
          <span>PostgreSQL</span>
        </div>
      </div>
      <div className="sql-hero-example">
        <div className="sql-panel-head">
          <strong>One question. A clear result.</strong>
          <span className="sql-tag">Worked example</span>
        </div>
        <div className="sql-panel-intro">
          <h2>How many orders has each customer placed?</h2>
          <p>Keep customers who have no orders, too.</p>
        </div>
        <SqlExample id="sql-overview-customer-orders" compact />
        <p className="sql-caption">Mira and Ishan stay in the result. Their order count is 0.</p>
      </div>
    </Reveal>
    <section className="sql-path-strip" aria-label="Your learning path">
      <strong>Your learning path</strong>
      {[['01', 'Learn the idea', 'Start small, with real tables and a trace.'], ['02', 'Try a question', 'Predict the result before writing SQL.'], ['03', 'Check the edge cases', 'Test missing values, ties and duplicates.']].map(([n, title, text]) => <div key={n}>
        <span>
          {n}
        </span>
        <h2>
          {title}
        </h2>
        <p>
          {text}
        </p>
      </div>)}
    </section>
    <section className="sql-start-row">
      <div>
        <p className="sql-eyebrow">New to SQL?</p>
        <h2>Begin with your first SELECT.</h2>
        <p>No database experience needed. We introduce the terms as you use them.</p>
      </div>
      <Link className="sql-button sql-secondary" to="/sql/learn/query-foundations">Open the first module <ArrowRight aria-hidden="true" /></Link>
    </section>
  </>;
}
