import { useState } from 'react';
import { ArrowDown, ArrowRight } from '@phosphor-icons/react';
import { Link } from 'react-router-dom';
import { preparationEstimate, WEEK_CHOICES } from './homepageModel';
import thinkingCatalog from '../../data/dsaThinkingCatalog.json' with { type: 'json' };

export default function HeroSection() {
  const [weeks, setWeeks] = useState(8);
  const estimate = preparationEstimate(weeks);

  return <section className="home-hero" aria-labelledby="home-hero-title">
    <div className="home-hero-composition">
      <h1 id="home-hero-title" aria-label="Learn. Think. Adapt." className="home-hero-title">
        <span>Learn.</span><span>Think.</span><span>Adapt.</span>
      </h1>
      <p className="home-learn-caption">CS Notes,<br />SQL &amp; LLD</p>
      <div className="home-hero-promise">
        <p>Engineering preparation for your goals, pace and progress.</p>
        <a href="#home-learning" className="home-text-link">Explore learning <ArrowDown aria-hidden="true" /></a>
      </div>
      <span className="home-hero-rule" aria-hidden="true" />
      <Link to="/dsa/thinking" className="home-think-caption"><span>{thinkingCatalog.patterns.length} DSA<br />Thinking guides</span><span className="home-caption-arrow"><ArrowRight aria-hidden="true" /></span></Link>
      <p className="home-adapt-caption">A plan that<br />fits your hours</p>
    </div>
    <div className="home-preparation">
      <div role="group" aria-labelledby="hero-weeks-label" className="home-week-choices">
        <span id="hero-weeks-label">Your preparation</span>
        <div>{WEEK_CHOICES.map(value => <button key={value} type="button" aria-pressed={weeks === value} onClick={() => setWeeks(value)}>{value} weeks</button>)}</div>
      </div>
      <div className="home-estimate" aria-live="polite" aria-atomic="true">
        <strong>{estimate.studyDays} study days · about {estimate.problems} of {estimate.total} Blind 75 problems</strong>
        <span>Illustrative estimate · 1 hr/day · 5 days/week · 40 min/problem</span>
      </div>
      <Link className="home-text-link home-plan-action" to={`/my-plan?weeks=${weeks}`}>Build my study plan <ArrowRight aria-hidden="true" /></Link>
    </div>
  </section>;
}
