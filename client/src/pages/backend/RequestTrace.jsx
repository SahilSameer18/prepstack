import { useState } from "react";
import { motion, useReducedMotion } from 'framer-motion';
import {
  ArrowRight,
  ArrowLeft,
  ArrowCounterClockwise,
  Desktop, GearSix, Database,
} from "@phosphor-icons/react";
import { requestEvent } from "../../data/backend/lesson";
import ActorCabinet from './ActorCabinet';
import RequestSequence from './RequestSequence';

export default function RequestTrace({ presentation = 'lesson' }) {
  const calm = useReducedMotion();
  const [step, setStep] = useState(0);
  const [protectedRetry, setProtectedRetry] = useState(true);
  const event = requestEvent(step, protectedRetry);
  return (
    <section
      className="be-trace"
      aria-label="Interactive request and database model"
      data-orders={event.count}
      data-event={step}
      data-presentation={presentation}
    >
      <div className="be-trace-heading">
        <strong>Follow the request</strong>
        <span>Illustrative model</span>
      </div>
      <div
        className="be-segment"
        role="group"
        aria-label="Compare retry designs"
      >
        {[
          [true, "With duplicate protection"],
          [false, "Without protection"],
        ].map(([value, label]) => (
          <button
            key={label}
            type="button"
            aria-pressed={protectedRetry === value}
            onClick={() => {
              setProtectedRetry(value);
              setStep(0);
            }}
          >
            {label}
          </button>
        ))}
      </div>
      {presentation === 'lesson' ? <RequestSequence step={step} protectedRetry={protectedRetry} /> : <motion.div className="be-actors" aria-hidden="true" initial={calm ? false : { y: 16 }} animate={{ y: 0 }} transition={{ duration: .85, delay: .15, ease: [.23, 1, .32, 1] }}>
        <span><ActorCabinet /><span className="be-actor-role"><Desktop />Client</span></span>
        <ArrowRight key={`request-${step}`} />
        <span><ActorCabinet /><span className="be-actor-role"><GearSix />Service</span></span>
        <ArrowRight key={`write-${step}`} />
        <span><ActorCabinet /><span className="be-actor-role"><Database />Database</span></span>
      </motion.div>}
      {presentation === 'overview' && step === 2 && <div className="be-lost-reply" aria-hidden="true">← Reply lost ×</div>}
      <motion.div key={`${step}-${protectedRetry}`} className="be-trace-event" aria-live="polite" aria-atomic="true" initial={calm ? false : { y: 5 }} animate={{ y: 0 }} transition={{ duration: .24 }}>
        <p className="be-event-title">{event.title}</p>
        <p>{event.note}</p>
        <dl>
          {[
            ["Client knows", event.client],
            ["Service knows", event.service],
            ["Database", event.database],
          ].map(([actor, state]) => (
            <div key={actor}>
              <dt>{actor}</dt>
              <dd>{state}</dd>
            </div>
          ))}
        </dl>
      </motion.div>
      <div className="be-trace-controls">
        <span>Event {step + 1} of 5</span>
        <div>
          <button
            type="button"
            className="be-icon-button"
            disabled={step === 0}
            aria-label="Previous event"
            onClick={() => setStep(step - 1)}
          >
            <ArrowLeft />
          </button>
          <button
            type="button"
            className="be-button"
            onClick={() => setStep(step === 4 ? 0 : step + 1)}
          >
            {step === 4 ? (
              <>
                Restart <ArrowCounterClockwise />
              </>
            ) : (
              <>
                Next event <ArrowRight />
              </>
            )}
          </button>
        </div>
      </div>
      <p className="be-caption">
        One intended order. No live backend or payment. Compare the two retry
        designs.
      </p>
    </section>
  );
}
