import React, { useId } from "react";
import { Link } from "react-router-dom";
import { ArrowRight } from "@phosphor-icons/react";
import { motion, useTransform } from 'framer-motion';
import { useHomeChapter } from './useHomeChapter';

const STEPS = [
  { n: "01", title: "Tell us your goal and hours", text: "Pick a goal, your weeks and the hours you really have. It builds a day-by-day schedule." },
  { n: "02", title: "Get one plan, day by day", text: "It shows what fits before your deadline, and what does not." },
  { n: "03", title: "Tick, review, catch up", text: "Problems you solve come back for review at fixed gaps. Fall behind, pause, or change your hours: you see the new schedule before anything changes." },
];

const HowItWorks = () => {
  const { ref, progress, reduced } = useHomeChapter();
  const arrowId = useId();
  const weeksDraw = useTransform(progress, [0, 0.35, 1], [0.03, 1, 1]);
  const recoveryDraw = useTransform(progress, [0.1, 0.35, 1], [0.03, 1, 1]);
  return <section ref={ref} aria-labelledby="home-how-heading" className="home-section home-plan">
    <div className="home-plan-intro" data-home-reveal="left">
      <h2 id="home-how-heading">Life changes.<br />Your plan should too.</h2>
      <p>Preview changes, adjust your timeline and keep your progress recorded.</p>
      <Link to="/my-plan" className="home-text-link">Build my study plan <ArrowRight aria-hidden="true" /></Link>
      <span className="home-small-note">Free to preview. Sign in only when you want to save it.</span>
    </div>
    <div className="home-plan-illustration" data-home-reveal="right" data-home-panel="true" data-home-beat="1">
      <p className="home-small-note">Illustration only · an eight-week preparation path</p>
      <ol aria-label="Eight illustrative study weeks" className="home-week-path">
        <li className="home-time-track" aria-hidden="true"><svg viewBox="0 0 800 20" preserveAspectRatio="none"><motion.path d="M50 10 H750" style={{ pathLength: reduced ? 1 : weeksDraw }} /></svg></li>
        {Array.from({ length: 8 }, (_, index) => <li key={index}><span aria-hidden="true" />W{index + 1}</li>)}
      </ol>
      <div className="home-calendar" aria-label="Illustrative week, with Thursday moved to next Tuesday">
        {['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Next Tue'].map(day => (
          <div key={day} data-missed={day === 'Thu'}>
            <span>{day}</span><strong>{day === 'Thu' ? '—' : '✓'}</strong>
          </div>
        ))}
      </div>
      <svg className="home-recovery-track" viewBox="0 0 600 70" preserveAspectRatio="none" aria-hidden="true">
        <defs><marker id={arrowId} viewBox="0 0 8 8" refX="7" refY="4" markerWidth="6" markerHeight="6" orient="auto"><path d="M1 1 L7 4 L1 7" /></marker></defs>
        <path className="home-recovery-guide" d="M350 8 C410 62,490 62,550 8" markerEnd={`url(#${arrowId})`} />
        <motion.path d="M350 8 C410 62,490 62,550 8" markerEnd={`url(#${arrowId})`} style={{ pathLength: reduced ? 1 : recoveryDraw }} />
      </svg>
      <div className="home-plan-notes">
        <p><strong>Missed a day?</strong> Preview an adjusted schedule before applying it.</p>
        <p><strong>Already completed work?</strong> Keep the progress you have recorded.</p>
      </div>
    </div>
    <details className="home-plan-method">
      <summary>How your plan is built</summary>
      <ol className="home-plan-steps">
        {STEPS.map(step => <li key={step.n}><h3>{step.title}</h3><p>{step.text}</p></li>)}
      </ol>
    </details>
  </section>;
};

export default HowItWorks;
