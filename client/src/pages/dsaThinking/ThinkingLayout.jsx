import '../../components/learning/learning.css';
import './thinking.css';
import { Outlet, Link, useLocation } from 'react-router-dom';

export default function ThinkingLayout() {
  const { pathname } = useLocation();
  return (
    <div className="learning-surface dt-module mx-auto min-w-0 max-w-7xl py-2 sm:py-2">
      <nav aria-label="DSA Thinking module" className="dt-module-nav"><Link to="/dsa/thinking" className="dt-module-name">DSA Thinking</Link><div><Link to="/dsa/thinking" aria-current={pathname.startsWith('/dsa/thinking') && !pathname.endsWith('/progress') ? 'page' : undefined}>Learn</Link><Link to="/dsa/practice" aria-current={pathname.startsWith('/dsa/practice') ? 'page' : undefined}>Practice</Link><Link to="/dsa/thinking/progress" aria-current={pathname.endsWith('/progress') ? 'page' : undefined}>Practice history</Link></div></nav>
      <Outlet />
    </div>
  );
}
