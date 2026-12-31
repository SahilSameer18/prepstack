import { ArrowRight } from '@phosphor-icons/react';
import { Link } from 'react-router-dom';
import roadmaps from '../../data/roadmapDirectory.json' with { type: 'json' };
import Reveal from '../ui/Reveal';

const ENTRIES = ['dsa', 'backend', 'frontend'].map(slug => roadmaps.find(item => item.slug === slug));

export default function RoadmapDiscovery() {
  return <section className="home-section home-split" aria-labelledby="home-roadmaps-heading">
    <Reveal className="home-section-heading">
      <p className="home-eyebrow">Find your direction</p>
      <h2 id="home-roadmaps-heading">{roadmaps.length} roadmaps.<br />Your own path.</h2>
      <p>See what to learn, where to start and what to practise next. Choose the path that fits your goal.</p>
      <Link to="/roadmaps" className="home-text-link">Explore all roadmaps <ArrowRight aria-hidden="true" /></Link>
    </Reveal>
    <div className="home-pathways">
      <span className="home-small-note">A few places to begin</span>
      <ul>{ENTRIES.map(item => <li key={item.slug}><Link to={`/roadmaps/${item.slug}`}><span><strong>{item.title}</strong><span>{item.desc}</span></span><ArrowRight aria-hidden="true" /></Link></li>)}</ul>
      <p className="home-small-note">Different routes, not a fixed order. You can explore without saving a plan.</p>
    </div>
  </section>;
}
