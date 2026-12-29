import { Link } from 'react-router-dom';
import { ArrowRight, FileText, Cube, TreeStructure } from '@phosphor-icons/react';
import Reveal from '../../components/ui/Reveal';
import ParkingTrace from './ParkingTrace';

export default function LldOverview() {
  return (
    <>
      <Reveal onLoad className="lld-hero">
        <p className="lld-eyebrow">Low-level design · Java · 0–4 years of experience</p>
        <h1>
          Learn to <em>design</em>
          <br className="lld-desktop-break" /> software.
        </h1>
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
      </Reveal>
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
      <section className="lld-three-paths" aria-label="Ways to learn">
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
            'Four worked cases · start with Tic-Tac-Toe',
          ],
          [
            '03',
            'Build',
            'Implement a contract locally, then test its edge cases.',
            '/lld/practice',
            'Assignment curriculum · coming soon',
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
      </section>
      <section className="lld-first-steps">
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
      </section>
      <p className="lld-small lld-release-note">
        Read without an account. Twelve guides and four worked cases are available now.
        More cases and machine-coding assignments will follow; they are not required to start.
      </p>
    </>
  );
}
