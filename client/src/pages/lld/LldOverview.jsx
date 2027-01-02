import { lazy, Suspense, useRef, useState } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight, FileText, Cube, TreeStructure } from '@phosphor-icons/react';
import Reveal from '../../components/ui/Reveal';
import ParkingTrace from './ParkingTrace';

const AskPrepStack = lazy(() => import('../../components/notes/AskPrepStack'));

export default function LldOverview() {
  const [askOpened, setAskOpened] = useState(false);
  const hero = useRef(null);
  const calm = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: hero, offset: ['start start', 'end start'] });
  const depth = useTransform(scrollYProgress, [0, 1], [0, 24]);
  return (
    <>
      <header className="lld-hero" ref={hero}>
        <motion.div className="lld-studio-light" aria-hidden="true" style={{ y: calm ? 0 : depth }} />
        <p className="lld-eyebrow">Low-level design · Java · 0–4 years of experience</p>
        <motion.h1 initial={calm ? false : { y: 18 }} animate={{ y: 0 }} transition={{ duration: calm ? 0 : .95, ease: [.23, 1, .32, 1] }}>
          Learn to <em>design</em>
          <br className="lld-desktop-break" /> software.
        </motion.h1>
        <p className="lld-deck">
          Turn a real problem into clear rules, a small model and code you can explain.
        </p>
        <div className="lld-actions">
          <Link className="lld-button" to="/lld/guides/requirements">
            Start learning <ArrowRight aria-hidden="true" />
          </Link>
          <Link className="lld-button lld-secondary" to="/lld/guides">
            Browse curriculum
          </Link>
        </div>
      </header>
      <div className="lld-overview-example">
        <ParkingTrace />
        <div className="lld-example-note">
          <p className="lld-eyebrow">See the idea before the terminology</p>
          <h2>
            One car. <br />
            One spot. <br />
            One clear rule.
          </h2>
          <p>
            A car entering should receive one free spot. A refused request should change nothing.
            That small rule is the beginning of a design.
          </p>
          <Link className="lld-inline-link" to="/lld/cases/parking-lot">
            Explore the allocation example <ArrowRight aria-hidden="true" />
          </Link>
        </div>
      </div>
      <Reveal keepVisible as="section" className="lld-three-paths" aria-label="Ways to learn">
        {[
          [
            '01',
            'Learn',
            'Understand one idea, see it work and try a small change.',
            '/lld/guides',
            'Twelve foundation guides available',
          ],
          [
            '02',
            'Design',
            'Work from requirements towards a model you can defend.',
            '/lld/cases',
            'Eight worked cases · start with Tic-Tac-Toe',
          ],
          [
            '03',
            'Build',
            'Implement a contract locally, then test its edge cases.',
            '/lld/practice',
            'Ten assignments · starter, tests and separate reference',
          ],
        ].map(([number, title, text, to, detail]) => (
          <div key={number}>
            <span className="lld-number">{number}</span>
            <div>
              <h2>
                <Link to={to}>
                  {title} <ArrowRight aria-hidden="true" />
                </Link>
              </h2>
              <p>{text}</p>
              <span className="lld-small">{detail}</span>
            </div>
          </div>
        ))}
      </Reveal>
      <Reveal keepVisible as="section" x={-24} className="lld-first-steps">
        <div className="lld-section-title">
          <h2>Your first steps</h2>
          <Link to="/notes/oops/oops-basics">
            New to objects? Start with Java OOP <ArrowRight aria-hidden="true" />
          </Link>
        </div>
        <div className="lld-entry-links">
          {[
            [
              <FileText size={30} aria-hidden="true" />,
              'Requirements',
              'Decide what success and refusal mean.',
              'requirements',
            ],
            [
              <Cube size={30} aria-hidden="true" />,
              'Entities & invariants',
              'Name your data and the rules it protects.',
              'entities-values-invariants',
            ],
            [
              <TreeStructure size={30} aria-hidden="true" />,
              'Responsibilities',
              'Give each rule a clear owner.',
              'responsibilities',
            ],
          ].map(([icon, title, text, slug]) => (
            <Link key={slug} to={`/lld/guides/${slug}`}>
              {icon}
              <span>
                <strong>{title}</strong>
                <span>{text}</span>
              </span>
              <ArrowRight aria-hidden="true" />
            </Link>
          ))}
        </div>
      </Reveal>
      <details className="lld-depth" onToggle={(event) => {
        if (event.currentTarget.open) setAskOpened(true);
      }}>
        <summary>Ask about LLD concepts (optional)</summary>
        <p>Ask a general design question. Your local notes are not attached. Answers explain public material; they do not grade your implementation.</p>
        {askOpened && (
          <Suspense fallback={<p role="status">Loading Ask PrepStack…</p>}>
            <AskPrepStack subject="lld" heading="Ask about low-level design" />
          </Suspense>
        )}
      </details>
      <p className="lld-small lld-release-note">
        Read without an account. Twelve guides, eight worked cases and ten local Java assignments
        are available. Reading, practice and self-review do not imply a verified skill level.
      </p>
    </>
  );
}
