import { ArrowRight } from '@phosphor-icons/react';
import { Link } from 'react-router-dom';
import roadmaps from '../../data/roadmapDirectory.json' with { type: 'json' };
import { motion, useTransform } from 'framer-motion';
import { useHomeChapter } from './useHomeChapter';

const ENTRIES = ['dsa', 'backend', 'frontend'].map(slug => roadmaps.find(item => item.slug === slug));

export default function RoadmapDiscovery() {
  const { ref, progress, reduced } = useHomeChapter();
  const upperBranch = useTransform(progress, [0, 0.35, 1], [0.03, 1, 1]);
  const middleBranch = useTransform(progress, [0.05, 0.4, 1], [0.03, 1, 1]);
  const lowerBranch = useTransform(progress, [0.1, 0.45, 1], [0.03, 1, 1]);
  return <section ref={ref} className="home-section home-roadmaps" aria-labelledby="home-roadmaps-heading">
    <div className="home-section-heading" data-home-reveal="right">
      <h2 id="home-roadmaps-heading">{roadmaps.length} roadmaps.<br />Your own path.</h2>
      <p>See what to learn, where to start and what to practise next. Choose the path that fits your goal.</p>
      <Link to="/roadmaps" className="home-text-link">Explore all roadmaps <ArrowRight aria-hidden="true" /></Link>
    </div>
    <div className="home-pathways" data-home-reveal="left" data-home-panel="true">
      <div className="home-route-visual">
        <svg className="home-roadmap-branches" aria-hidden="true" viewBox="0 0 360 300" preserveAspectRatio="none">
          <motion.path d="M16 150 C160 150,190 50,330 50" style={{ pathLength: reduced ? 1 : upperBranch }} />
          <motion.path d="M16 150 H330" style={{ pathLength: reduced ? 1 : middleBranch }} />
          <motion.path d="M16 150 C160 150,190 250,330 250" style={{ pathLength: reduced ? 1 : lowerBranch }} />
          <circle cx="16" cy="150" r="4" /><circle cx="330" cy="50" r="4" /><circle cx="330" cy="150" r="4" /><circle cx="330" cy="250" r="4" />
        </svg>
        <ul>{ENTRIES.map(item => <li key={item.slug}><Link to={`/roadmaps/${item.slug}`}><span><strong>{item.title}</strong><span>{item.desc}</span></span><ArrowRight aria-hidden="true" /></Link></li>)}</ul>
      </div>
      <p className="home-small-note">Different routes, not a fixed order. You can explore without saving a plan.</p>
    </div>
  </section>;
}
