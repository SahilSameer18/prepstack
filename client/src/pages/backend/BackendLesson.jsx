import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { ArrowRight } from "@phosphor-icons/react";
import { IDEMPOTENCY_PATH, lessonSections } from "../../data/backend/lesson";
import RequestTrace from "./RequestTrace";
import { useActiveHeading } from "../../hooks/useActiveHeading";
import BackendMobileOutline from './BackendMobileOutline';

const sectionIds = lessonSections.map(([id]) => id);

export default function BackendLesson() {
  const [answer, setAnswer] = useState("");
  const current = useActiveHeading(sectionIds);
  const { hash } = useLocation();
  useEffect(() => {
    if (!hash || !lessonSections.some(([id]) => `#${id}` === hash)) return;
    const frame = requestAnimationFrame(() =>
      document
        .getElementById(hash.slice(1))
        ?.scrollIntoView({ block: "start" }),
    );
    return () => cancelAnimationFrame(frame);
  }, [hash]);

  return (
    <div className="be-lesson-layout">
      <article className="be-article">
        <p className="be-breadcrumb">
          Safe changes & reliability / Idempotency
        </p>
        <h1>
          The order exists.
          <br />
          The reply never arrived.
        </h1>
        <p className="be-deck">
          Idempotency: repeat the request without repeating the order.
        </p>
        <div className="be-goal">
          <strong>Your goal</strong>
          <p>
            Explain what a retry can safely repeat, and recover an operation
            whose outcome is unknown.
          </p>
        </div>
        <BackendMobileOutline sections={lessonSections} current={current} />
        <section id="problem">
          <h2>The work and the reply are separate.</h2>
          <p>
            An order commits. The response is lost before it reaches the
            customer. The order exists, but the customer has no confirmation.
          </p>
          <RequestTrace />
          <div className="be-prediction">
            <h3>Before the next explanation</h3>
            <p>The client timed out. Which statement can it safely make?</p>
            <div className="be-actions">
              {[
                ["failed", "The order failed"],
                ["unknown", "The outcome is unknown"],
              ].map(([value, label]) => (
                <button
                  key={value}
                  type="button"
                  className="be-button be-secondary"
                  aria-pressed={answer === value}
                  onClick={() => setAnswer(value)}
                >
                  {label}
                </button>
              ))}
            </div>
            <p className="be-feedback" role="status">
              {answer === "failed"
                ? "A missing reply is not evidence of a failed order. The database may have committed it; the caller needs to recover the outcome."
                : answer === "unknown"
                  ? "Yes. The client knows it has no reply. It does not know whether the order committed."
                  : "Choose an answer, then compare the reasoning."}
            </p>
          </div>
        </section>
        <section id="meaning">
          <h2>What “idempotent” actually means</h2>
          <p>
            <strong>Idempotency</strong> means repeating the same logical
            request has the same intended effect as doing it once. Responses can
            differ.
          </p>
          <p>
            Deleting a resource might return <code>204</code> first and{" "}
            <code>404</code> later because it is already absent. The intended
            effect remains that the resource is absent. Your API must document
            its actual behavior.
          </p>
          <p>
            HTTP defines PUT, DELETE and safe methods as idempotent. This is a
            contract the implementation must honour. A method name or an extra
            header cannot repair unsafe code. <SourceRef source="http" />
          </p>
        </section>
        <section id="identity">
          <h2>Give the intended action an identity.</h2>
          <p>
            An <strong>idempotency key</strong> identifies one logical action
            across repeated attempts. Create it when the action begins. Keep the
            same key if the reply is lost. A genuinely new order gets a new key.
          </p>
          <figure className="be-code">
            <figcaption>Illustrative HTTP · invented identifiers</figcaption>
            <pre tabIndex={0}>
              <code>
                {
                  'POST /orders\nIdempotency-Key: order-attempt-7\nContent-Type: application/json\n\n{ "cartId": "cart-42", "cartVersion": 3,\n  "deliveryOption": "standard" }'
                }
              </code>
            </pre>
          </figure>
          <p>
            Scope the key to the authenticated account and operation. Compare
            the meaningful validated inputs, not arbitrary JSON bytes. Changed
            whitespace or field order need not mean changed intent.
          </p>
          <p>
            A cart identifier alone is not enough if its contents can change.
            Freeze the order inputs or include a checked cart version. Two
            separately intended orders can have identical inputs, so an input
            hash alone does not identify the action. <SourceRef source="aws" />
          </p>
        </section>
        <section id="atomic">
          <h2>Make the local decision atomic.</h2>
          <p>
            Two servers can both read “no saved key” before either writes it.
            Both may create an order. This is a <strong>race condition</strong>:
            the result depends on how operations overlap.
          </p>
          <p>
            For a database-only action, keep the claim, order and replay result
            in one transaction. These local changes commit together or do not
            take effect. A unique constraint on{" "}
            <code>(account, operation, key)</code> protects the identity; those
            columns must also be non-null. <SourceRef source="postgres" />
          </p>
          <figure className="be-code">
            <figcaption>Local transaction · pseudocode</figcaption>
            <pre tabIndex={0}>
              <code>
                {
                  "authenticate and authorise the caller\nvalidate and freeze meaningful inputs\n\nbegin transaction\n  atomically claim (account, operation, key)\n  if a committed record already exists:\n    compare its inputs\n    reject changed intent\n    otherwise use the permitted saved result\n  otherwise:\n    create the order\n    save its replay result\ncommit\n\nreturn after a successful commit"
                }
              </code>
            </pre>
          </figure>
          <p>
            Use the database’s actual conflict-handling rules. A statement error
            may require rollback. A local crash before commit leaves neither
            committed order nor key; a crash after commit leaves both. A lost
            commit acknowledgement still needs recovery through that identity.
          </p>
          <details className="be-disclosure">
            <summary>Why an in-memory check is not enough</summary>
            <p>
              It does not coordinate separate service instances or survive a
              restart. A uniqueness check also needs the business write in the
              same transaction. Protecting only the key can leave a recorded
              action with no order, or an order with no replay record.
            </p>
          </details>
        </section>
        <section id="remote">
          <h2>Now cross a system boundary.</h2>
          <p>
            Your service also calls a payment provider. It accepts a charge,
            then your service crashes before saving the result.
          </p>
          <div
            className="be-failure-flow"
            role="img"
            aria-label="Attempt saved locally, provider accepts the charge, service crashes before saving its result"
          >
            <span>Save attempt</span>
            <ArrowRight aria-hidden="true" />
            <span>Provider accepts</span>
            <ArrowRight aria-hidden="true" />
            <strong>Crash before local result</strong>
          </div>
          <div className="be-important">
            <strong>
              A local transaction cannot make a remote charge atomic.
            </strong>
            <p>
              The missing local result does not establish whether the provider
              performed the effect. A timeout, an expired worker lease or an
              HTTP 500 is not proof that nothing happened.
            </p>
          </div>
          <p>
            Record the intent and stable provider operation identity in a short
            local transaction before the call. Call the provider outside that
            transaction. Save the known result in another short transaction.
            This creates an explicit recovery workflow.
          </p>
        </section>
        <section id="recovery">
          <h2>Recover the attempt. Do not invent a new one.</h2>
          <ol>
            <li>
              Find the durable attempt and its original provider identity.
            </li>
            <li>
              Use supported lookup or a same-identity retry within the
              provider’s documented contract.
            </li>
            <li>
              Record a known result durably, with controlled ownership of local
              state changes.
            </li>
            <li>
              If the provider cannot establish the outcome, preserve uncertainty
              and reconcile or escalate.
            </li>
          </ol>
          <p>
            A <strong>lease</strong> is a temporary ownership claim for a
            worker. Its expiry does not prove the payment failed. A replacement
            worker still recovers the same action. Using a fresh provider key
            can create another charge.
          </p>
          <p>
            Retention matters on both sides. After a key is removed, late
            duplicate detection may be unavailable. Keep unresolved business
            intent and recovery references; never delete an uncertain payment
            merely to clear an old key.
          </p>
          <p>
            Stripe’s API v1 and API v2 document different failure/retry
            behavior. Recheck the actual provider version and retention window.
            There is no universal TTL or exactly-once guarantee.{" "}
            <SourceRef source="stripe" />
          </p>
          <details className="be-disclosure">
            <summary>Duplicate safety is only half the retry policy.</summary>
            <p>
              Bound attempts and the overall deadline. Retry only suitable
              failures. Use backoff and jitter: wait between attempts with some
              random variation, so clients do not retry together. Multiple
              independently retrying layers can multiply load.
            </p>
          </details>
        </section>
        <section id="recovery-ownership">
        <h2>Two recovery workers still share one action.</h2>
        <p>An expired lease can let a second worker take over while the first worker is still running. A lease limits local ownership; it cannot erase an earlier remote request. Both workers must retain the original provider operation identity.</p>
        <p>Choose a guarded local transition, such as updating the attempt only when its expected version and ownership still match. If that update affects no row, the worker has lost the right to finalise the local record and must re-read the current state. This is one explicit coordination policy, not a universal provider guarantee.</p>
        <p>It protects the local record from a stale worker overwriting a newer decision. Duplicate safety for a remote effect still depends on the provider’s contract and retained operation identity. Do not generate another provider key to escape a local ownership conflict. <SourceRef source="aws" /></p>
        <div className="be-quiet-panel"><h3>Connect the decisions</h3><p><Link to="/backend/lessons/transactions">Transactions and external calls</Link> explains the local boundary. <Link to="/backend/lessons/timeouts-and-retries">Timeouts, deadlines and retries</Link> adds a bounded retry policy. <Link to="/backend/lessons/backpressure">Rate limits and backpressure</Link> explains what to do when recovery traffic exceeds capacity.</p></div>
      </section>
      <section id="contract">
          <h2>Write the contract before implementation.</h2>
          <div
            className="be-table-scroll"
            tabIndex={0}
            role="region"
            aria-label="Repeat outcome contract"
          >
            <table>
              <thead>
                <tr>
                  <th>Condition</th>
                  <th>This example’s policy</th>
                </tr>
              </thead>
              <tbody>
                {[
                  [
                    "Same identity, same completed action",
                    "Recheck access, compare inputs, then replay the safe stored result.",
                  ],
                  [
                    "Same identity, changed inputs",
                    "Reject with 409; do not repeat the effect.",
                  ],
                  [
                    "Running or uncertain remote work",
                    "Return 202 with an authorised status location; recovery owns the next action.",
                  ],
                  [
                    "Key no longer retained",
                    "State the late-retry limit. Use durable business references to investigate.",
                  ],
                  [
                    "Permission revoked",
                    "Refuse private replay even if the key matches.",
                  ],
                ].map(([condition, policy]) => (
                  <tr key={condition}>
                    <th scope="row">{condition}</th>
                    <td>{policy}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="be-caption">
            409 and 202 are chosen policies here, not universal requirements. Do
            not replay session headers or private data blindly.
          </p>
          <h3>Explain it in an interview</h3>
          <p>
            An idempotency key identifies one intended action across retries.
            Match intent and coordinate the record with the business effect. Use
            atomic local changes for a database mutation; use the remote
            system’s supported identity and recovery contract for an external
            effect.
          </p>
          <div className="be-quiet-panel">
            <h3>Run the small reference locally</h3>
            <p>
              The dependency-free Node reference models a provider and recovery
              workflow. Its tests use synthetic dependencies; they do not prove
              real payment or database guarantees. The bundle also includes a
              PostgreSQL transaction example.
            </p>
            <a
              href="/backend/downloads/idempotency-reference.zip"
              className="be-button be-secondary"
              download
            >
              Download reference and checks <ArrowRight />
            </a>
            <p className="be-caption">
              Requires Node 24+. See the README for commands, assumptions and
              limits.
            </p>
          </div>
          <div className="be-next">
            <p>
              Can you recover the interrupted action without creating another
              effect?
            </p>
            <Link className="be-button" to={`${IDEMPOTENCY_PATH}/practice`}>
              Try the changed scenario <ArrowRight />
            </Link>
          </div>
        </section>
      </article>
      <aside className="be-outline">
        <strong>In this lesson</strong>
        <nav aria-label="Lesson sections">
          {lessonSections.map(([id, label]) => (
            <Link
              key={id}
              to={`#${id}`}
              aria-current={current === id ? "location" : undefined}
            >
              {label}
            </Link>
          ))}
        </nav>
        <Link to={`${IDEMPOTENCY_PATH}/practice`}>
          Practice this idea <ArrowRight />
        </Link>
        <Link to={`${IDEMPOTENCY_PATH}/sources`}>
          Technical sources <ArrowRight />
        </Link>
      </aside>
    </div>
  );
}

function SourceRef({ source }) {
  return (
    <Link
      className="be-source-ref"
      to={`${IDEMPOTENCY_PATH}/sources#${source}`}
    >
      Source
    </Link>
  );
}
