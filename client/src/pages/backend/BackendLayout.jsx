import { NavLink, Outlet, useLocation } from "react-router-dom";
import { motion, useReducedMotion } from 'framer-motion';
import { firstBackendTopicPath } from "../../data/backend/catalog";
import "./backend.css";
import "./backend-refinement.css";
import "./backend-reference.css";

export default function BackendLayout() {
  const calm = useReducedMotion();
  const { pathname } = useLocation();
  const topicPath = pathname.match(/^\/backend\/lessons\/[^/]+/)?.[0] || firstBackendTopicPath();
  const label = text => ({ isActive }) => <>{text}{isActive && <motion.i className="be-nav-marker" aria-hidden="true" layoutId="backend-module-nav" transition={{ duration: calm ? 0 : .24 }} />}</>;
  return (
    <div className="backend-module">
      <header className="be-module-nav">
        <NavLink className="be-module-name" to="/backend" end>
          Backend Engineering
        </NavLink>
        <nav aria-label="Backend Engineering sections">
          <NavLink to="/backend" end>
            {label('Overview')}
          </NavLink>
          <NavLink to="/backend/curriculum">{label('Curriculum')}</NavLink>
          <NavLink
            to={topicPath}
            className={pathname.startsWith("/backend/lessons/") ? "active" : ""}
          >
            {label('Lesson')}
          </NavLink>
          <NavLink to="/backend/practice">{label('Service work')}</NavLink>
        </nav>
        <span className="be-language">Language independent</span>
      </header>
      <Outlet />
      <footer className="be-footer">
        <span>
          Understand the flow. Question the failure. Explain the decision.
        </span>
        <span>PrepStack · Backend Engineering</span>
      </footer>
    </div>
  );
}
