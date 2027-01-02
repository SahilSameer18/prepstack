import '../../components/learning/learning.css';
import './thinking.css';
import './dsa-reference.css';
import { Outlet, Link, useLocation } from 'react-router-dom';
import { motion, useReducedMotion } from 'framer-motion';

export default function ThinkingLayout() {
  const { pathname } = useLocation();
  const reduced = useReducedMotion();
  return (
    <div className="learning-surface dt-module mx-auto min-w-0 max-w-7xl py-2 sm:py-2">
      <nav aria-label="DSA Thinking module" className="dt-module-nav"><Link to="/dsa/thinking" className="dt-module-name">DSA Thinking</Link><div><Link to="/dsa/thinking" aria-current={pathname.startsWith('/dsa/thinking') && !pathname.endsWith('/progress') ? 'page' : undefined}>Learn</Link><Link to="/dsa/practice" aria-current={pathname.startsWith('/dsa/practice') ? 'page' : undefined}>Practice</Link><Link to="/dsa/thinking/progress" aria-current={pathname.endsWith('/progress') ? 'page' : undefined}>Practice history</Link></div></nav>
      <motion.div key={pathname} className="dt-route" initial={reduced ? false : { y: 8 }} animate={{ y: 0 }} transition={{ duration: reduced ? 0 : .24, ease: [0.22, 1, 0.36, 1] }}><Outlet /></motion.div>
    </div>
  );
}
