import { useEffect, useRef, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { Link, useParams, useSearchParams } from 'react-router-dom';
import { assignmentBySlug } from '../../data/lld/assignments';
import NotFound from '../NotFound';
import LldDraft from './LldDraft';
import LldSection from './LldSection';
import { tabStorage } from './draftStorage';
import {
  assignmentPath, assignmentQuery, hasExposure, readContext, updateContext,
} from './assignmentContext';
import './lld-assignment.css';

function ReferenceConfirmation({ onCancel, onReveal }) {
  const dialog = useRef(null);
  useEffect(() => {
    const element = dialog.current;
    const previous = document.activeElement;
    element.showModal();
    return () => {
      element.close();
      if (previous instanceof HTMLElement && previous.isConnected) previous.focus();
    };
  }, []);

  return (
    <dialog
      ref={dialog}
      className="lld-reference-dialog"
      aria-labelledby="lld-reveal-title"
      aria-describedby="lld-reveal-description"
      onCancel={(event) => { event.preventDefault(); onCancel(); }}
      onKeyDown={(event) => {
        if (event.key !== 'Tab') return;
        const buttons = event.currentTarget.querySelectorAll('button');
        const first = buttons[0];
        const last = buttons[buttons.length - 1];
        // Keep keyboard navigation inside the open confirmation, including at
        // its ends; native dialog behavior can otherwise reach browser chrome.
        if ((event.shiftKey && document.activeElement === first) ||
            (!event.shiftKey && document.activeElement === last)) {
          event.preventDefault();
          (event.shiftKey ? last : first).focus();
        }
      }}
    >
      <p className="lld-eyebrow">Before you compare</p>
      <h2 id="lld-reveal-title">Reveal the full reference?</h2>
      <p id="lld-reveal-description">
        This includes the solution and its download. Reading it is useful help, but this attempt
        should no longer be described as unseen independent work. Changing forms does not undo exposure.
      </p>
      <div className="lld-actions">
        <button className="lld-button lld-secondary" autoFocus onClick={onCancel}>Keep working</button>
        <button className="lld-button" onClick={onReveal}>Reveal reference</button>
      </div>
    </dialog>
  );
}

function AssignmentReader({ item }) {
  const calm = useReducedMotion();
  const [params, setParams] = useSearchParams();
  const { form, view } = assignmentQuery(params);
  const variant = item.forms[form];
  const [storage] = useState(tabStorage);
  const [contexts, setContexts] = useState(() => ({
    guided: readContext(storage, item, 'guided'),
    independent: readContext(storage, item, 'independent'),
  }));
  const [revealed, setRevealed] = useState({ guided: false, independent: false });
  const expandedHeading = useRef(null);
  const workspaceLink = useRef(null);
  const context = contexts[form];
  const exposure = Object.values(contexts).some(hasExposure);
  const confirmReference = view === 'reference' && !revealed[form];

  function record(event) {
    const next = updateContext(storage, item, form, context, event);
    setContexts((previous) => ({
      ...previous,
      [form]: next,
    }));
  }

  function cancelReference() {
    const next = new URLSearchParams(params);
    next.delete('view');
    setParams(next, { replace: true, preventScrollReset: true });
    requestAnimationFrame(() => workspaceLink.current?.focus());
  }

  function revealReference() {
    record('reference');
    setRevealed((previous) => ({ ...previous, [form]: true }));
    requestAnimationFrame(() => expandedHeading.current?.focus());
  }

  useEffect(() => {
    if (view === 'review') expandedHeading.current?.focus({ preventScroll: true });
  }, [view, form]);

  return (
    <article className="lld-assignment">
      <header className="lld-page-heading">
        <p className="lld-eyebrow"><Link to="/lld/practice">Build</Link> / Local Java 21 task</p>
        <h1>{item.title}</h1>
        <p className="lld-deck">{item.intro}</p>
        <p className="lld-small">
          Contract v{item.contractVersion} · Tests v{item.testVersion} · Task v{item.version}
          {' '}· Untimed practice. No automatic score or saved account history.
        </p>
        {item.prerequisites.length > 0 && (
          <p className="lld-small">Useful before starting:{' '}
            {item.prerequisites.map((entry, index) => (
              <span key={entry.to}>{index > 0 && ' · '}<Link to={entry.to}>{entry.label}</Link></span>
            ))}
            . Worked cases and public references count as prior help.
          </p>
        )}
      </header>

      <nav className="lld-assignment-forms" aria-label="Practice form">
        {['guided', 'independent'].map((id) => (
          <Link key={id} to={assignmentPath(item.slug, id)} preventScrollReset
            aria-current={id === form ? 'page' : undefined}>
            {item.forms[id].label}
            {id === form && <motion.i className="lld-nav-marker" aria-hidden="true" layoutId="lld-assignment-form" transition={{ duration: calm ? 0 : .24 }} />}
          </Link>
        ))}
      </nav>
      <p className="lld-small">Each form has its own changed rule, notes and help context. Switching preserves both drafts.</p>
      <p className="lld-assignment-exposure" role="status">
        {exposure
          ? 'Help has been opened in this task in this tab. Keep that context when describing either form; switching forms or resetting cannot make prior exposure unseen.'
          : 'No help opening is recorded in this tab. This is not proof of unseen work or independent ability.'}
        {!context.persisted && ' Context is memory only; storage is unavailable, full or invalid. Reloading may lose it or restore older context.'}
      </p>

      <div className="lld-assignment-workspace">
        <div className="lld-assignment-contract">
          <LldSection section={{ title: 'The contract', paragraphs: [], bullets: item.requirements }} />
          <LldSection section={{
            title: 'Rules that must stay true',
            paragraphs: ['An invariant is a rule that stays true after every operation.'],
            bullets: item.invariants,
          }} />
          <LldSection section={{ title: 'Follow one example', paragraphs: [], table: item.examples }} />
          <section className="lld-prose-section">
            <p className="lld-eyebrow">{variant.label} · changed requirement</p>
            <h2>Build this version</h2>
            <p>{variant.change}</p>
            <ul>{variant.requirements.map((text) => <li key={text}>{text}</li>)}</ul>
          </section>
          <section className="lld-prose-section" id="lld-mandatory-tests">
            <h2>Mandatory checks</h2>
            <p>Run the supplied tests locally, then add tests for your changed rule. Passing public tests is evidence for those checks, not a complete review.</p>
            <ul>{item.tests.map((test) => <li key={test.id}>{test.label}</li>)}</ul>
          </section>
        </div>

        <aside className="lld-assignment-setup" aria-labelledby="lld-local-setup">
          <p className="lld-eyebrow">Your local workspace</p>
          <h2 id="lld-local-setup">Set up Java 21</h2>
          <ol>
            <li>Install JDK 21 and check <code>java -version</code>.</li>
            <li>Download and extract this form’s starter.</li>
            <li>Open its README and run the exact build and test commands there.</li>
            <li>Implement the TODOs, rerun the checks, then review your decisions.</li>
          </ol>
          <a className="lld-button" href={item.downloads[form].starter} download>Download starter</a>
          <p className="lld-small">From the extracted folder:</p>
          <pre className="lld-assignment-command" tabIndex={0} aria-label="Windows test command"><code>.\mvnw.cmd test</code></pre>
          <p className="lld-small">macOS / Linux: <code>sh mvnw test</code>. The first run may download the pinned build dependencies.</p>
          <p className="lld-small">The starter has unfinished behavior. Read its README to distinguish expected failing assertions from setup errors. Java runs on your machine.</p>
          <a className="lld-inline-link" href="#lld-mandatory-tests">Jump to mandatory checks ↓</a>
          <p className="lld-small">Pause whenever you need. Notes below are kept separately for this form.</p>
        </aside>
      </div>

      {/* Keep both mounted so switching forms also preserves memory-only drafts. */}
      {['guided', 'independent'].map((id) => (
        <div key={id} hidden={id !== form}>
          <LldDraft id={`${item.id}-${id}`} version={item.version}
            prompt={`Explain your ${item.forms[id].label.toLowerCase()} approach, changed rule and test evidence. Record any help used.`} />
        </div>
      ))}
      <details className="lld-depth" key={`hints-${form}`} onToggle={(event) => {
        if (event.currentTarget.open && !context.hints) record('hints');
      }}>
        <summary>Open voluntary hints</summary>
        <ol>{variant.hints.map((hint) => <li key={hint}>{hint}</li>)}</ol>
      </details>

      <div className="lld-actions">
        <Link className="lld-button lld-secondary" to={assignmentPath(item.slug, form, 'review')} preventScrollReset>Review & defend</Link>
        <Link ref={workspaceLink} className="lld-text-button" to={assignmentPath(item.slug, form, 'reference')} preventScrollReset>Compare with the full reference</Link>
        <button className="lld-text-button" onClick={() => {
          record('reset');
          setRevealed((previous) => ({ ...previous, [form]: false }));
        }}>Reset this form’s help context</button>
      </div>
      <p className="lld-small">Reset keeps your draft and prior-exposure warning. Use Clear this draft to remove notes.</p>

      {view !== 'workspace' && !confirmReference && (
        <section className="lld-assignment-expanded" aria-labelledby="lld-expanded-title">
          <Link className="lld-inline-link" to={assignmentPath(item.slug, form)} preventScrollReset>← Return to the task</Link>
          <p className="lld-eyebrow">{view === 'review' ? 'Self-review · not independently reviewed' : 'Reference · help opened'}</p>
          <h2 id="lld-expanded-title" tabIndex={-1} ref={expandedHeading}>
            {view === 'review' ? 'Review what you can demonstrate' : 'Compare the reasoning and implementation'}
          </h2>
          {view === 'review' ? (
            <>
              <p>For each criterion, record demonstrated, partial, not demonstrated or unevaluated, with evidence. These weights guide your review; they do not produce a verified score or hiring cutoff.</p>
              <details className="lld-depth">
                <summary>Optional 90-minute practice structure</summary>
                <p>Use 10 minutes to understand, 15 to design, 40 to implement, 15 to test and 10 to defend. This is a practice convention. Pause or stop whenever you need; no timer is running.</p>
              </details>
              <div className="lld-assignment-rubric">
                {item.review.map((criterion) => (
                  <section key={criterion.criterion}>
                    <h3>{criterion.criterion} <span>{criterion.weight}%</span></h3>
                    <p>{criterion.prompt}</p>
                  </section>
                ))}
              </div>
              <h3>Defend the changed rule</h3>
              <ul>{variant.defense.map((text) => <li key={text}>{text}</li>)}</ul>
            </>
          ) : (
            <>
              {item.reference[form].map((section) => <LldSection key={section.title} section={section} />)}
              <a className="lld-button lld-secondary" href={item.downloads[form].reference} download>Download full reference</a>
              <p className="lld-small">Public downloads are accessible without this warning. Revealing a reference is a learning aid, not access protection.</p>
            </>
          )}
          <Link className="lld-inline-link" to={assignmentPath(item.slug, form)} preventScrollReset>← Return to the task</Link>
        </section>
      )}
      {confirmReference && <ReferenceConfirmation onCancel={cancelReference} onReveal={revealReference} />}
      <details className="lld-sources">
        <summary>Sources & verification</summary>
        <p>Local execution and self-review are separate from independent review or learner validation. This page does not inspect your code or award mastery.</p>
        <ul>{item.sources.map((source) => (
          <li key={source.url}><a href={source.url} target="_blank" rel="noreferrer">{source.label} ↗</a></li>
        ))}</ul>
      </details>
    </article>
  );
}

export default function LldAssignment() {
  const { slug } = useParams();
  const item = Object.hasOwn(assignmentBySlug, slug) ? assignmentBySlug[slug] : null;
  return item ? <AssignmentReader key={item.id} item={item} /> : <NotFound />;
}
