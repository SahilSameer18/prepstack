import { NavLink, Outlet } from 'react-router-dom';
import { motion, useReducedMotion } from 'framer-motion';
import './lld.css';
import './lld-refinement.css';

export default function LldLayout() {
  const calm = useReducedMotion();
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
              {({ isActive }) => <>{label}{isActive && <motion.i aria-hidden="true" className="lld-nav-marker" layoutId="lld-module-nav" transition={{ duration: calm ? 0 : .24 }} />}</>}
            </NavLink>
          ))}
        </nav>
      </header>
      <Outlet />
    </div>
  );
}
