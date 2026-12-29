import { NavLink, Outlet } from 'react-router-dom';
import './lld.css';

export default function LldLayout() {
  return (
    <div className="lld-module">
      <header className="lld-module-header">
        <NavLink to="/lld" end className="lld-module-name">
          LLD & Machine Coding
        </NavLink>
        <nav aria-label="LLD sections">
          {[
            ['/lld', 'Overview'],
            ['/lld/guides', 'Learn'],
            ['/lld/cases', 'Design'],
            ['/lld/practice', 'Build'],
          ].map(([to, label]) => (
            <NavLink key={to} to={to} end={to === '/lld'}>
              {label}
            </NavLink>
          ))}
        </nav>
      </header>
      <Outlet />
    </div>
  );
}
