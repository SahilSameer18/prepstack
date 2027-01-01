import { useId, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowDown, ArrowRight } from '@phosphor-icons/react';
import { Link } from 'react-router-dom';
import { preparationEstimate, WEEK_CHOICES } from './homepageModel';
import thinkingCatalog from '../../data/dsaThinkingCatalog.json' with { type: 'json' };
import ThreadArtwork from './ThreadArtwork';
import { HOME_MOTION } from '../../utils/motion';

export default function HeroSection() {
  const [weeks, setWeeks] = useState(8);
  const estimate = preparationEstimate(weeks);
  const indicatorId = useId();
  const reduced = useReducedMotion();

  return <section className="home-hero" aria-labelledby="home-hero-title">
    <ThreadArtwork />
    <div className="home-hero-composition">
      <h1 id="home-hero-title" aria-label="Learn. Think. Adapt." className="home-hero-title">
        <span>Learn.</span><span>Think.</span><span>Adapt.</span>
      </h1>
      <Link to="/notes" className="home-learn-caption home-hero-caption"><span>CS Notes,<br /> SQL &amp; LLD</span><span className="home-caption-arrow"><ArrowRight aria-hidden="true" /></span></Link>
      <div className="home-hero-promise">
        <p>Engineering preparation for your goals, pace and progress.</p>
        <a href="#home-learning" className="home-text-link">Explore learning <ArrowDown aria-hidden="true" /></a>
      </div>
      <span className="home-hero-rule" aria-hidden="true" />
      <Link to="/dsa/thinking" className="home-think-caption home-hero-caption"><span>{thinkingCatalog.patterns.length} DSA<br /> Thinking guides</span><span className="home-caption-arrow"><ArrowRight aria-hidden="true" /></span></Link>
      <Link to={`/my-plan?weeks=${weeks}`} className="home-adapt-caption home-hero-caption"><span>A plan that<br /> fits your hours</span><span className="home-caption-arrow"><ArrowRight aria-hidden="true" /></span></Link>
    </div>
    <div className="home-preparation">
      <div role="group" aria-labelledby="hero-weeks-label" className="home-week-choices">
        <span id="hero-weeks-label">Preparation plan</span>
        <div>{WEEK_CHOICES.map(value => <button key={value} type="button" aria-pressed={weeks === value} onClick={() => setWeeks(value)}>
          {weeks === value && <motion.span aria-hidden="true" className="home-week-indicator" layoutId={reduced ? undefined : `${indicatorId}-week`} transition={reduced ? { duration: 0 } : HOME_MOTION.selection} />}
          <span>{value} weeks</span>
        </button>)}</div>
      </div>
      <div className="home-estimate" aria-live="polite" aria-atomic="true">
        <strong>{estimate.studyDays} study days · about {estimate.problems} of {estimate.total} Blind 75 problems</strong>
        <span>Illustrative estimate · 1 hr/day · 5 days/week · 40 min/problem</span>
      </div>
      <Link className="home-text-link home-plan-action" to={`/my-plan?weeks=${weeks}`}>Build my study plan <ArrowRight aria-hidden="true" /></Link>
    </div>
  </section>;
}
