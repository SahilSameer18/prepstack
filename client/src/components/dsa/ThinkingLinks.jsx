import { Link } from "react-router-dom";
import { thinkingLinks } from "../../utils/dsaThinkingLinks";

export default function ThinkingLinks({ sheet, topic, step, onNavigate }) {
  if (!import.meta.env.DEV) return null;
  const links = thinkingLinks({ sheet, topic, step });
  if (!links.length) return null;
  return (
    <details className="my-4 rounded-xl border border-ink/15 p-4 [overflow-wrap:anywhere]">
      <summary className="cursor-pointer py-2 font-semibold text-brand">
        Thinking guides for this topic · preview
      </summary>
      <p className="mt-3 text-sm leading-relaxed text-muted">
        Compare these approaches and their conditions. They do not tell you
        which method solves every problem. Reading never marks a problem solved.
      </p>
      <ul className="mt-2 space-y-1">
        {links.map((link) => (
          <li key={link.id}>
            <Link
              to={link.to}
              onClick={onNavigate}
              className="inline-flex min-h-11 items-center text-sm text-brand"
            >
              {link.label} →
            </Link>
          </li>
        ))}
      </ul>
    </details>
  );
}
