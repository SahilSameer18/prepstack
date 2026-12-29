import { Link } from 'react-router-dom';
import { ArrowRight } from '@phosphor-icons/react';
import { modules } from '../../data/sql/modules';
const groups = [['Start with the basics', 0, 6], ['Build stronger queries', 6, 10], ['Use SQL in real services', 10, 14]];
export default function SqlLearn() {
  return <>
    <header className="sql-heading">
      <p className="sql-eyebrow">Learn SQL</p>
      <h1>One clear path. Start here.</h1>
      <p className="sql-lead">Follow the modules in order, or return to the idea you need. Every module connects an explanation, an example and a small check.</p>
    </header>
    <div className="sql-curriculum">
      <div>
        {groups.map(([title, start, end]) => <section className="sql-module-group" key={title}>
          <h2>
            {title}
          </h2>
          {modules.slice(start, end).map(module => <Link to={`/sql/learn/${module.slug}`} key={module.id} className={`sql-module-row${module.order === 1 ? ' sql-first-row' : ''}`}>
            <span className="sql-index">
              {String(module.order).padStart(2, '0')}
            </span>
            <div>
              <strong>
                {module.title}
              </strong>
              <p>
                {module.summary}
              </p>
            </div>
            <span className="sql-module-count">
              {module.order === 1 ? 'Start here' : `Module ${module.order}`}
            </span>
            <ArrowRight aria-hidden="true" />
          </Link>)}
        </section>)}
      </div>
      <aside className="sql-aside">
        <p className="sql-eyebrow">Your first step</p>
        <h2>Query foundations</h2>
        <p>Read a table, choose columns and filter rows with your first SELECT query.</p>
        <Link className="sql-button" to="/sql/learn/query-foundations">Open module 1 <ArrowRight aria-hidden="true" /></Link>
        <div className="sql-aside-extra">
          <h3>How to use this path</h3>
          <ul>
            <li>Read one worked example.</li>
            <li>Predict the output yourself.</li>
            <li>Try the changed requirement.</li>
          </ul>
          <p>Already know DBMS? Follow links to the existing notes when you need a refresher.</p>
          <Link className="sql-text-link" to="/notes/dbms/dbms-sql">Open DBMS notes ↗</Link>
        </div>
      </aside>
    </div>
  </>;
}
