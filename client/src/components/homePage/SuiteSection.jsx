import { ArrowRight } from '@phosphor-icons/react';
import { Link } from 'react-router-dom';
import homeFacts from '../../data/homeFacts.json' with { type: 'json' };
import Reveal from '../ui/Reveal';

const LEARNING = [
  { to: '/dsa/thinking', title: 'DSA Thinking', text: 'Learn how to approach a problem, recognise patterns and explain your reasoning.' },
  { to: '/dsa', title: 'DSA Sheets', text: `${homeFacts.problems.toLocaleString('en-IN')} problems across ${homeFacts.sheets} curated sheets. Keep track of your practice.` },
  { to: '/notes', title: 'CS Notes', text: 'OS, DBMS, networks, Java OOP and system design. Read the ideas and work through examples.' },
  { to: '/sql', title: 'SQL', text: 'Read the data, write a query and understand why the result is correct.' },
  { to: '/lld', title: 'LLD & Machine Coding', text: 'Turn requirements into clear designs, working code and tests.' },
  { to: '/backend', title: 'Backend Engineering', text: 'Think through requests, data, failures and production decisions. In any language.', featured: true },
];

export default function SuiteSection() {
  return <section id="home-learning" aria-labelledby="home-suite-heading" className="home-section home-split">
    <Reveal className="home-section-heading">
      <p className="home-eyebrow">Choose what you need</p>
      <h2 id="home-suite-heading">A place for<br />every next step.</h2>
      <p>Start with one subject. Follow a path, or go straight to the idea you want to understand.</p>
      <span className="home-small-note">Public reading. No account needed.</span>
    </Reveal>
    <ul className="home-directory">{LEARNING.map((item, index) => <Reveal as="li" key={item.to} y={14} delay={index * 0.035}>
      <Link to={item.to} className={`home-directory-link ${item.featured ? 'home-directory-featured' : ''}`}>
        <span className="home-row-number" aria-hidden="true">{String(index + 1).padStart(2, '0')}</span>
        <span><strong>{item.title}</strong><span>{item.text}</span></span>
        <ArrowRight aria-hidden="true" />
      </Link>
    </Reveal>)}</ul>
  </section>;
}
