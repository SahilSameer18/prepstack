import { ArrowRight, BookOpenText, Code, Database, HardDrives, Stack, TreeStructure } from '@phosphor-icons/react';
import { Link } from 'react-router-dom';
import { motion, useTransform } from 'framer-motion';
import { useHomeChapter } from './useHomeChapter';
import { HOME_MOTION } from '../../utils/motion';

const LEARNING = [
  { icon: Code, to: '/dsa/thinking', title: 'DSA Thinking', text: 'Learn how to approach a problem, recognise patterns and explain your reasoning.' },
  { icon: Stack, to: '/dsa', title: 'DSA Sheets', text: 'Five curated sheets, with some problems shared across them. Keep track of your practice.' },
  { icon: BookOpenText, to: '/notes', title: 'CS Notes', text: 'OS, DBMS, networks, Java OOP and system design. Read the ideas and work through examples.' },
  { icon: Database, to: '/sql', title: 'SQL', text: 'Read the data, write a query and understand why the result is correct.' },
  { icon: TreeStructure, to: '/lld', title: 'LLD & Machine Coding', text: 'Turn requirements into clear designs, working code and tests.' },
  { icon: HardDrives, to: '/backend', title: 'Backend Engineering', text: 'Think through requests, data, failures and production decisions. In any language.' },
];

export default function SuiteSection() {
  const { ref, progress, reduced } = useHomeChapter();
  const spine = useTransform(progress, [0, 0.5, 1], [0.05, 1, 1]);
  return <section ref={ref} id="home-learning" aria-labelledby="home-suite-heading" className="home-section home-library">
    <motion.span className="home-library-spine" aria-hidden="true" style={{ scaleY: reduced ? 1 : spine }} />
    <div className="home-section-heading" data-home-reveal="right">
      <h2 id="home-suite-heading">Choose what<br />to learn.</h2>
      <p>Start with one subject. Follow a path, or go straight to the idea you want to understand.</p>
      <span className="home-small-note">Public reading. No account needed.</span>
    </div>
    <ul className="home-directory">{LEARNING.map((item, index) => <li key={item.to} data-home-reveal="left" data-home-beat={index % 2}>
      <Link to={item.to} className={`home-directory-link ${item.featured ? 'home-directory-featured' : ''}`}>
        <motion.span aria-hidden="true" className="home-directory-icon" initial={false} whileInView={reduced ? undefined : { scale: [0.88, 1.04, 1] }} viewport={{ once: true }} transition={{ ...HOME_MOTION.chapter, delay: Math.min(index, 4) * 0.04 }}><item.icon /></motion.span>
        <span><strong>{item.title}</strong><span>{item.text}</span></span>
        <ArrowRight aria-hidden="true" />
      </Link>
    </li>)}</ul>
  </section>;
}
