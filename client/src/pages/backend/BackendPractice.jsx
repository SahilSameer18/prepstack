import { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowLeft } from "@phosphor-icons/react";
import { IDEMPOTENCY_PATH } from "../../data/backend/lesson";

export default function BackendPractice() {
  const [draft, setDraft] = useState("");
  const [message, setMessage] = useState("");
  async function copy() {
    try {
      await navigator.clipboard.writeText(draft);
      setMessage("Explanation copied.");
    } catch {
      setMessage("Copy is blocked. Select your text and copy it manually.");
    }
  }
  return (
    <article className="be-practice">
      <Link className="be-back" to={IDEMPOTENCY_PATH}>
        <ArrowLeft /> Back to the lesson
      </Link>
      <p className="be-breadcrumb">Idempotency / Apply the idea</p>
      <h1>
        What can you safely
        <br />
        do next?
      </h1>
      <p className="be-lead">
        Separate the evidence you have from the outcome you are assuming.
      </p>
      <div className="be-practice-layout">
        <div>
          <section className="be-quiet-panel">
            <h2>A payment attempt is unfinished locally.</h2>
            <p>
              Your service saved a provider operation key, sent the charge
              request, then crashed before recording a result. A recovery worker
              finds the attempt.
            </p>
            <dl className="be-known">
              <div>
                <dt>What we know</dt>
                <dd>
                  We have a durable attempt and its original provider key.
                </dd>
              </div>
              <div>
                <dt>What we do not know</dt>
                <dd>Whether the provider accepted the charge.</dd>
              </div>
            </dl>
          </section>
          <h2>Explain the recovery decision.</h2>
          <p>
            The provider supports documented duplicate protection and recovery.
            What should the worker do, and why is a new key risky?
          </p>
          <label className="be-field-label" htmlFor="backend-reasoning">
            Your explanation
          </label>
          <textarea
            id="backend-reasoning"
            value={draft}
            onChange={(event) => {
              setDraft(event.target.value);
              setMessage("");
            }}
            maxLength={10000}
            placeholder="The missing local result means…&#10;I would recover the attempt by…&#10;A new key could…"
          />
          <p className="be-caption">
            Optional writing. Nothing is saved or sent. Leaving this practice
            page or refreshing clears it. Copy anything you want to keep.
          </p>
          <div className="be-actions">
            <button
              type="button"
              className="be-button be-secondary"
              disabled={!draft.trim()}
              onClick={copy}
            >
              Copy explanation
            </button>
            <button
              type="button"
              className="be-text-button"
              disabled={!draft}
              onClick={() => {
                setDraft("");
                setMessage("Explanation cleared.");
              }}
            >
              Clear
            </button>
            <span role="status">{message}</span>
          </div>
          <details className="be-disclosure be-reasoning-guide">
            <summary>Compare with the reasoning guide</summary>
            <h3>One sound explanation</h3>
            <p>
              A missing local result does not establish whether the charge
              happened. Recover the existing attempt using its stable provider
              identity, then record the known outcome. A fresh key may create a
              separate charge. If recovery cannot establish the result, keep the
              attempt uncertain and reconcile it.
            </p>
            <ul>
              <li>Separate missing evidence from a failed effect.</li>
              <li>Keep the original operation identity.</li>
              <li>
                Use supported lookup or safe retry within the provider’s
                contract.
              </li>
              <li>Preserve uncertainty when evidence is insufficient.</li>
            </ul>
            <p className="be-caption">
              Self-review only. Your explanation is not automatically graded or
              saved as evidence of mastery.
            </p>
          </details>
          <details className="be-disclosure">
            <summary>Why tempting alternatives fail</summary>
            <p>
              <strong>“Retry with a new key.”</strong> That can create another
              payment.
            </p>
            <p>
              <strong>“Mark failed and ask the user to pay again.”</strong> The
              provider may already have charged them.
            </p>
            <p>
              <strong>“The lease expired, so start cleanly.”</strong> Local
              ownership expiry says nothing about the remote outcome.
            </p>
          </details>
        </div>
        <aside className="be-practice-aside">
          <h2>A useful decision order</h2>
          <ol>
            <li>
              <strong>Identify the operation.</strong> Which identity was
              durably saved?
            </li>
            <li>
              <strong>Locate the uncertainty.</strong> What happened locally,
              and what may have happened remotely?
            </li>
            <li>
              <strong>Recover before repeating.</strong> Which contract can
              safely establish or complete that action?
            </li>
          </ol>
          <div className="be-quiet-panel">
            <h3>Change one condition</h3>
            <p>
              The provider’s duplicate-protection window has expired. What
              evidence would you need before attempting another charge?
            </p>
            <details className="be-disclosure">
              <summary>Compare this changed case</summary>
              <p>
                Do not assume replay protection still applies. Use supported
                lookup, durable payment references, trusted webhook records or
                reconciliation evidence. If that cannot establish the result,
                preserve uncertainty and escalate under the business contract.
              </p>
            </details>
          </div>
          <details className="be-disclosure">
            <summary>Defend your decision</summary>
            <ul>
              <li>What if two workers recover the same operation?</li>
              <li>What if the same key now carries a different amount?</li>
              <li>What if the account loses access before replay?</li>
              <li>Which retained evidence makes cleanup safe?</li>
            </ul>
          </details>
        </aside>
      </div>
    </article>
  );
}
