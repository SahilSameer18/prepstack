import { NavLink, Outlet } from 'react-router-dom';
import './sql.css';
export default function SqlLayout() {
  return <div className="sql-module">
    <header className="sql-module-header">
      <NavLink to="/sql" end className="sql-module-name">SQL</NavLink>
      <nav aria-label="SQL sections">
        {[["/sql", "Overview"], ["/sql/learn", "Learn"], ["/sql/practice", "Practice"]].map(([to, label]) => <NavLink key={to} to={to} end={to === '/sql'}>
          {label}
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
