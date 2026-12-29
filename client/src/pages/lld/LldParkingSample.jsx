import { Link } from 'react-router-dom';
import { ArrowRight } from '@phosphor-icons/react';
import ParkingTrace from './ParkingTrace';
import LldCode from './LldCode';
import LldDraft from './LldDraft';

export default function LldParkingSample() {
  return (
    <article className="lld-sample">
      <header className="lld-page-heading">
        <p className="lld-eyebrow">
          <Link to="/lld/cases">Design</Link> / Short teaching example
        </p>
        <h1>A spot for one car.</h1>
        <p className="lld-deck">
          Follow entry, refusal and exit. Then ask what changes when two gates request the last
          spot.
        </p>
        <p className="lld-small">
          This is the allocation example from the foundation guides, not the full Parking Lot case.
          Pricing, payments, vehicle sizes and persistent history are outside this example.
        </p>
      </header>
      <section>
        <h2>1. Understand one normal request</h2>
        <p>
          A vehicle enters if a spot is free. The lot returns one ticket that records the vehicle,
          spot and entry time. Use the trace to follow every state change.
        </p>
        <ParkingTrace />
      </section>
      <div className="lld-sample-columns">
        <section>
          <h2>2. Give the rule an owner</h2>
          <div
            className="lld-model"
            aria-label="Object model: ParkingLot creates active tickets, each linking one vehicle to one spot"
          >
            <div>
              <strong>ParkingLot</strong>
              <span>enter(vehicle) → Ticket</span>
              <span>exit(ticketId) → boolean</span>
              <span>Owns the active allocations</span>
            </div>
            <span className="lld-model-connector">creates active tickets ↓</span>
            <div>
              <strong>Ticket</strong>
              <span>id · vehicle · spot · enteredAt</span>
              <span>One vehicle and one spot per ticket</span>
            </div>
          </div>
          <p>
            A vehicle can have several historical visits. This small model retains only active
            tickets. It copies the spot list and returns snapshots so callers cannot edit its
            allocation state.
          </p>
          <p className="lld-callout">
            <strong>Invariant:</strong> each spot and each vehicle appears in at most one active
            ticket.
          </p>
        </section>
        <section>
          <h2>3. Check accepted and refused work</h2>
          <ul>
            <li>Normal: enter once, close the returned ticket and recover that spot.</li>
            <li>Full: refuse another vehicle without changing active tickets.</li>
            <li>Duplicate: refuse a vehicle that is already parked.</li>
            <li>Repeated exit: return false; do not free a second spot.</li>
            <li>Failure: a clock failure must not leave a partly issued ticket.</li>
          </ul>
          <p>
            These behaviors run as Java tests in the download. The page trace is an explanation, not
            a remote execution result.
          </p>
          <Link className="lld-inline-link" to="/lld/guides/contracts">
            Read the exact contract <ArrowRight aria-hidden="true" />
          </Link>
        </section>
      </div>
      <details className="lld-depth">
        <summary>Go deeper: two gates, one remaining spot</summary>
        <p>
          Assume P1 and P2 are occupied and P3 is free. If Gate A wins the allocation, P3
          immediately becomes occupied and availability becomes 0. Gate B then receives FULL with no
          state change. B could win instead; the guarantee is one winner, not a preferred gate.
        </p>
        <p>
          The implementation locks the entire allocation operation on one ParkingLot instance. All
          accesses to active tickets use the same monitor. A ConcurrentHashMap alone would not make
          the whole check-and-allocate workflow atomic.
        </p>
        <LldCode id="allocation" />
        <p>
          This is a simple in-memory consistency boundary. It does not coordinate multiple
          processes, promise fairness or survive a restart. The free-spot search scans spots and
          active tickets rather than promising constant-time allocation.
        </p>
      </details>
      <LldDraft
        id="lld-case-parking-lot-sample"
        version={1}
        prompt="A driver repeats exit with the same ticket. Explain the expected return value, state change and the test you would write."
      />
      <details className="lld-depth">
        <summary>Compare your reasoning</summary>
        <p>
          The first exit returns true and removes one active ticket. A repeated exit returns false
          and leaves the state unchanged. Assert the return values and the final available count,
          not just the absence of an error.
        </p>
      </details>
      <div className="lld-actions">
        <a className="lld-button" href="/lld/downloads/prepstack-lld-foundations-v1.zip" download>
          Download the Java examples <ArrowRight aria-hidden="true" />
        </a>
        <Link className="lld-inline-link" to="/lld/guides/requirements">
          Start with Requirements <ArrowRight aria-hidden="true" />
        </Link>
      </div>
      <p className="lld-small">
        Source:{' '}
        <a
          href="https://docs.oracle.com/javase/specs/jls/se21/html/jls-17.html#jls-17.1"
          target="_blank"
          rel="noreferrer"
        >
          Java synchronization specification ↗
        </a>
        . Original model and tests; independent review pending.
      </p>
    </article>
  );
}
