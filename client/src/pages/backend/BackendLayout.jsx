import { NavLink, Outlet, useLocation } from "react-router-dom";
import { IDEMPOTENCY_PATH } from "../../data/backend/lesson";
import "./backend.css";

export default function BackendLayout() {
  const { pathname } = useLocation();
  return (
    <div className="backend-module">
      <header className="be-module-nav">
        <NavLink className="be-module-name" to="/backend" end>
          Backend Engineering
        </NavLink>
        <nav aria-label="Backend Engineering sections">
          <NavLink to="/backend" end>
            Overview
          </NavLink>
          <NavLink to="/backend/curriculum">Curriculum</NavLink>
          <NavLink
            to={IDEMPOTENCY_PATH}
            className={pathname.startsWith(IDEMPOTENCY_PATH) ? "active" : ""}
          >
            Lesson
          </NavLink>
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
