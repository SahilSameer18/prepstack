import { motion, useReducedMotion } from 'framer-motion';
import { examplesById } from '../../data/sql/content';
import { SqlCode, SqlTable } from './SqlExample';

// The same verified rows/query as the reader; this scene illustrates relations, not execution.
export default function SqlOverviewExample({ animateEntry = true }) {
  const example = examplesById['sql-overview-customer-orders'];
  const reduced = useReducedMotion();
  const calm = reduced || !animateEntry;
  const settle = delay => ({ initial: calm ? false : { y: 14 }, animate: { y: 0 }, transition: { duration: calm ? 0 : .7, delay: calm ? 0 : delay, ease: [.23, 1, .32, 1] } });
  return <div className="sql-hero-example">
    <div className="sql-overview-data">
      <motion.div className="sql-overview-inputs" {...settle(.1)}>{example.inputTables.map(table => <SqlTable key={table.title} title={table.title} columns={table.columns} rows={table.rows} />)}</motion.div>
      <div className="sql-panel-intro"><h2>How many orders has each customer placed?</h2><p>Keep customers who have no orders, too.</p></div>
      <svg className="sql-data-connector sql-input-connector" viewBox="0 0 60 280" preserveAspectRatio="none" aria-hidden="true"><motion.path d="M2 24 H12 Q30 24 30 48 V122 Q30 140 52 140 M2 256 H12 Q30 256 30 232 V158 Q30 140 52 140 M43 132 L53 140 L43 148" fill="none" stroke="currentColor" strokeWidth="2" initial={calm ? false : { pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: .85, delay: .2 }} /></svg>
      <motion.div className="sql-query-source" {...settle(.25)}><SqlCode sql={example.sql} /></motion.div>
      <svg className="sql-data-connector sql-output-connector" viewBox="0 0 60 40" aria-hidden="true"><motion.path d="M2 20 H54 M44 11 L54 20 L44 29" fill="none" stroke="currentColor" strokeWidth="2" initial={calm ? false : { pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: .5, delay: .65 }} /></svg>
      <motion.div className="sql-overview-result sql-query-result" {...settle(.45)}><SqlTable title="Expected output" columns={example.columns} rows={example.expected} highlightZero /></motion.div>
    </div>
    <p className="sql-caption">Mira and Ishan stay in the result. Their order count is 0.</p>
  </div>;
}
