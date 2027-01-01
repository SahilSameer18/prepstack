import { motion, useReducedMotion } from 'framer-motion';
import { HOME_MOTION } from '../../utils/motion';

export default function UnderstandingStatement() {
  const reduced = useReducedMotion();
  return <section className="home-statement" aria-labelledby="home-philosophy" data-home-reveal="up">
    <h2 id="home-philosophy">Preparation is more than memorisation.<br /><em>It’s understanding.</em></h2>
    <p>So you can explain your choices, not just recall the steps.</p>
    <p className="home-statement-detail">Learn to solve a different problem and adapt when the requirements change. Skills for an interview—and for your work.</p>
    <motion.span className="home-statement-rule" aria-hidden="true" initial={false} whileInView={reduced ? undefined : { scaleX: [0.1, 1] }} viewport={{ once: true, amount: 1 }} transition={HOME_MOTION.chapter} />
  </section>;
}
