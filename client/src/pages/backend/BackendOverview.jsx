import { Link } from "react-router-dom";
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
  return (
    <>
      <Reveal onLoad className="be-hero">
        <div>
          <p className="be-breadcrumb">Learn / Backend Engineering</p>
          <h1>
            Understand what
            <br />
            your backend
            <br />
            is really doing.
          </h1>
          <p className="be-lead">
            Follow a request. See what can fail. Learn to make decisions you can
            explain.
          </p>
          <p className="be-caption">
            <strong>Before you start:</strong> Assumes you have built a basic
            HTTP API and read/written to a database before. New to that?{" "}
            <Link className="be-source-ref" to="/roadmaps/backend">
              Start with the Backend Roadmap first.
            </Link>
          </p>
          <div className="be-actions">
            <Link className="be-button" to={firstBackendTopicPath()}>
              Read the first lesson <ArrowRight />
            </Link>
            <Link className="be-button be-secondary" to="/backend/curriculum">
              Explore the curriculum
            </Link>
          </div>
          <ul className="be-audience" aria-label="Course approach">
            <li>For 0–4 YOE</li>
            <li>Concepts before frameworks</li>
            <li>Free to read</li>
          </ul>
        </div>
        <RequestTrace />
      </Reveal>
      <section className="be-learning-band">
        <h2>
          Build a mental model.
          <br />
          Then put it under pressure.
        </h2>
        <p>
          Start with how a service works. Follow the same ideas through
          concurrent requests, lost responses, slow databases and interrupted
          deployments. Use diagrams and small exercises to explain <em>why</em>{" "}
          a design holds up.
        </p>
      </section>
      <section className="be-start-grid">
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
      </section>
      <section className="be-learning-band">
        <h2>
          Put the service
          <br />
          under pressure.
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
      </section>
      <BackendHelp />
    </>
  );
}
