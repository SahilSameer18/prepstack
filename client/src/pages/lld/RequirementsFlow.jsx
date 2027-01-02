import { Car, Ticket, Square, SignOut, ArrowRight } from '@phosphor-icons/react';
import { motion, useReducedMotion } from 'framer-motion';
import { createElement } from 'react';

// A visual restatement of the requirements guide's existing parking story.
export default function RequirementsFlow() {
  const calm = useReducedMotion();
  const steps = [[Car, 'Arrive'], [Ticket, 'Receive a ticket'], [Square, 'Park'], [SignOut, 'Leave with the ticket']];
  return <figure className="lld-requirements-flow"><figcaption>A familiar parking visit</figcaption><ol>{steps.map(([Icon, label], index) => <motion.li key={label} initial={calm ? false : { x: -10 }} whileInView={{ x: 0 }} viewport={{ once: true }} transition={{ duration: calm ? 0 : .4, delay: calm ? 0 : index * .07 }}>{createElement(Icon, { size: 34, 'aria-hidden': true })}<span>{label}</span>{index < steps.length - 1 && <ArrowRight className="lld-visit-arrow" aria-hidden="true" />}</motion.li>)}</ol></figure>;
}
