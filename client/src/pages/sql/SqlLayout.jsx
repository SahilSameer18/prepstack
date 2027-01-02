import { NavLink, Outlet } from 'react-router-dom';
import { motion, useReducedMotion } from 'framer-motion';
import './sql.css';
import './sql-refinement.css';
export default function SqlLayout() {
  const calm = useReducedMotion();
  return <div className="sql-module">
    <header className="sql-module-header">
      <NavLink to="/sql" end className="sql-module-name">SQL</NavLink>
      <nav aria-label="SQL sections">
        {[["/sql", "Overview"], ["/sql/learn", "Learn"], ["/sql/practice", "Practice"]].map(([to, label]) => <NavLink key={to} to={to} end={to === '/sql'}>
          {({ isActive }) => <>{label}{isActive && <motion.span className="sql-nav-marker" layoutId="sql-nav-marker" transition={{ duration: calm ? 0 : .24, ease: [.23, 1, .32, 1] }} />}</>}
        </NavLink>)}
      </nav>
    </header>
    <div className="sql-page">
      <Outlet />
    </div>
    <footer className="sql-footer">
      <span>Learn the idea. Read the data. Explain your query.</span>
      <span>PrepStack · SQL</span>
    </footer>
  </div>;
}
