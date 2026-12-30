import { useState } from "react";
import {
  ArrowRight,
  ArrowLeft,
  ArrowCounterClockwise,
} from "@phosphor-icons/react";
import { requestEvent } from "../../data/backend/lesson";

export default function RequestTrace() {
  const [step, setStep] = useState(0);
  const [protectedRetry, setProtectedRetry] = useState(true);
  const event = requestEvent(step, protectedRetry);
  return (
    <section
      className="be-trace"
      aria-label="Interactive request and database model"
      data-orders={event.count}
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
      <div className="be-actors" aria-hidden="true">
        <span>Client</span>
        <ArrowRight />
        <span>Service</span>
        <ArrowRight />
        <span>Database</span>
      </div>
      <div className="be-trace-event" aria-live="polite" aria-atomic="true">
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
      </div>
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
