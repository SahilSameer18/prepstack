import { ArrowRight } from '@phosphor-icons/react';
import { Link } from 'react-router-dom';
import { motion, useReducedMotion } from 'framer-motion';
import { HOME_MOTION } from '../../utils/motion';

const TOOLS = [
  { to: '/resume', title: 'Resume Guide', text: 'Write clearly about your skills, projects and experience.', access: 'Free account' },
  { to: '/behavioral', title: 'Behavioral Prep', text: 'Build real stories and practise explaining your decisions.', access: 'Open to read' },
  { to: '/analyzer', title: 'Role Analyzer', text: 'Compare the evidence in your resume with a job’s requirements.', access: 'Free account' },
  { to: '/ai-projects', title: 'Project Ideas', text: 'Find a starting point for a project, then review and shape it.', access: 'Free account' },
];

export default function CareerSection() {
  const reduced = useReducedMotion();
  return <section className="home-section home-career" aria-labelledby="home-career-heading">
    <motion.span className="home-scene-rule" aria-hidden="true" initial={false} whileInView={reduced ? undefined : { scaleX: [0.15, 1] }} viewport={{ once: true }} transition={HOME_MOTION.chapter} />
    <div className="home-section-heading" data-home-reveal="left">
      <h2 id="home-career-heading">Be ready for<br />the conversation.</h2>
      <p>Your work matters. Learn to explain what you built, the choices you made and what you learned.</p>
    </div>
    <ul className="home-directory">{TOOLS.map((item, index) => <li key={item.to} data-home-reveal="right" data-home-beat={index % 2}><Link to={item.to} className="home-directory-link home-career-link"><span><strong>{item.title}</strong><span>{item.text}</span><small>{item.access}</small></span><ArrowRight aria-hidden="true" /></Link></li>)}</ul>
  </section>;
}
