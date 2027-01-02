import { Link } from "react-router-dom";
import { useRef } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { ArrowRight } from "@phosphor-icons/react";
import Reveal from "../../components/ui/Reveal";
import { IDEMPOTENCY_PATH } from "../../data/backend/lesson";
import RequestTrace from "./RequestTrace";
import BackendHelp from "./BackendHelp";
import {
  availableBackendTopics,
  firstBackendTopicPath,
} from "../../data/backend/catalog";

export default function BackendOverview() {
  const hero = useRef(null);
  const calm = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: hero, offset: ['start start', 'end start'] });
  const depth = useTransform(scrollYProgress, [0, 1], [0, 32]);
  return (
    <>
      <section ref={hero} className="be-hero">
        <motion.div className="be-observatory-light" aria-hidden="true" style={{ y: calm ? 0 : depth }} />
        <div>
          <p className="be-breadcrumb">Learn / Backend Engineering</p>
          <motion.h1 initial={calm ? false : { y: 18 }} animate={{ y: 0 }} transition={{ duration: calm ? 0 : .95, ease: [.23, 1, .32, 1] }}>
            Understand what your<br /> backend is really doing.
          </motion.h1>
          <p className="be-lead">
            Follow a request. See what can fail. Learn to make decisions you can
            explain.
          </p>

          <div className="be-actions">
            <Link className="be-button" to={firstBackendTopicPath()}>
              Read the first lesson <ArrowRight />
            </Link>
            <Link className="be-button be-secondary" to="/backend/curriculum">
              Explore the curriculum
            </Link>
          </div>

        </div>
        <RequestTrace presentation="overview" />
        <div className="be-overview-foundations">          <p className="be-caption">
            <strong>Before you start:</strong> Assumes you have built a basic
            HTTP API and read/written to a database before. New to that?{" "}
            <Link className="be-source-ref" to="/roadmaps/backend">
              Start with the Backend Roadmap first.
            </Link>
          </p>          <ul className="be-audience" aria-label="Course approach">
            <li>For 0–4 YOE</li>
            <li>Concepts before frameworks</li>
            <li>Free to read</li>
          </ul></div>
      </section>
      <Reveal keepVisible as="section" className="be-learning-band">
        <h2>
          Build a mental model. Then put it under pressure.
        </h2>
        <p>
          Start with how a service works. Follow the same ideas through
          concurrent requests, lost responses, slow databases and interrupted
          deployments. Use diagrams and small exercises to explain <em>why</em>{" "}
          a design holds up.
        </p>
      </Reveal>
      <Reveal keepVisible as="section" x={-24} className="be-start-grid">
        <div>
          <div className="be-section-heading">
            <h2>A clear place to start</h2>
            <Link to="/backend/curriculum">
              See the full path <ArrowRight />
            </Link>
          </div>
          <Link className="be-start-link" to={firstBackendTopicPath()}>
            <span>Start here</span>
            <div>
              <h3>Follow one request through the service</h3>
              <p>
                Start with the request lifecycle, then follow the prerequisites
                into contracts, data and recovery.
              </p>
            </div>
            <ArrowRight />
          </Link>
          <Link
            className="be-start-link"
            to="/backend/curriculum#requests-and-service-structure"
          >
            <span>The path ahead</span>
            <div>
              <h3>From one request to a running service</h3>
              <p>
                See how requests, data, background work and operations fit
                together.
              </p>
            </div>
            <ArrowRight />
          </Link>
          <p className="be-caption">
            {availableBackendTopics.length} lesson families are available.
            Explore their explanations, practice and sources.
          </p>
        </div>
        <aside className="be-quiet-panel">
          <h2>Already building backends?</h2>
          <p>
            Your provider accepts a payment, but your service crashes before
            saving the result. What can a recovery worker safely do next?
          </p>
          <Link to={`${IDEMPOTENCY_PATH}/practice`}>
            Try the changed scenario <ArrowRight />
          </Link>
          <p className="be-caption">
            HTTP, SQL and short pseudocode. No required framework or paid cloud
            setup.
          </p>
        </aside>
      </Reveal>
      <Reveal keepVisible as="section" x={24} className="be-learning-band">
        <h2>
          Put the service under pressure.
        </h2>
        <div>
          <p>
            Investigate a wrong-account request, recover an uncertain payment,
            repair a stale cache and decide what to do during a bad release.
          </p>
          <Link className="be-button be-secondary" to="/backend/practice">
            Explore eight service-work cases <ArrowRight />
          </Link>
        </div>
      </Reveal>
      <BackendHelp />
    </>
  );
}
