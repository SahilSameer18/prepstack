import { Link } from 'react-router-dom';
import { useEffect, useState } from 'react';
import { ArrowRight } from '@phosphor-icons/react';
import { motion, useReducedMotion } from 'framer-motion';
import Reveal from '../../components/ui/Reveal';
import { modules } from '../../data/sql/modules';
import practiceCatalog from '../../data/sql/practiceCatalog.json' with { type: 'json' };
import SqlOverviewExample from './SqlOverviewExample';
let visited = false;
export default function SqlOverview() {
  const [enter] = useState(() => !visited);
  const reduced = useReducedMotion();
  const calm = reduced || !enter;
  useEffect(() => { visited = true; }, []);
  return <>
    <section className="sql-hero">
      <div>
        <motion.h1 initial={calm ? false : { y: 16 }} animate={{ y: 0 }} transition={{ duration: .85, ease: [.23, 1, .32, 1] }}>Read the data.<br /><motion.em initial={calm ? false : { y: 10 }} animate={{ y: 0 }} transition={{ duration: .95, delay: .12, ease: [.23, 1, .32, 1] }}>Think in tables.</motion.em></motion.h1>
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
      <SqlOverviewExample animateEntry={enter} />
    </section>
    <Reveal keepVisible as="section" className="sql-path-strip" aria-label="Your learning path">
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
    </Reveal>
    <Reveal keepVisible as="section" x={-20} className="sql-start-row">
      <div>
        <p className="sql-eyebrow">New to SQL?</p>
        <h2>Begin with your first SELECT.</h2>
        <p>No database experience needed. We introduce the terms as you use them.</p>
      </div>
      <Link className="sql-button sql-secondary" to="/sql/learn/query-foundations">Open the first module <ArrowRight aria-hidden="true" /></Link>
    </Reveal>
  </>;
}
