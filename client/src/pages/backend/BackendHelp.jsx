import { lazy, Suspense, useState } from "react";
const AskPrepStack = lazy(() => import("../../components/notes/AskPrepStack"));

export default function BackendHelp() {
  const [open, setOpen] = useState(false);
  return (
    <section className="be-quiet-panel">
      <h2>Ask about a backend concept</h2>
      <p>
        Get help grounded in the public Backend Engineering explanations.
        Practice answers and your drafts are excluded from that Knowledge
        export.
      </p>
      <button
        className="be-button be-secondary"
        type="button"
        aria-expanded={open}
        aria-controls="backend-concept-help"
        onClick={() => setOpen(!open)}
      >
        {open ? "Close concept help" : "Open Ask PrepStack"}
      </button>
      {open && (
        <div id="backend-concept-help">
          <Suspense fallback={<p role="status">Loading concept help…</p>}>
            <AskPrepStack
              subject="backend"
              heading="Ask about Backend Engineering"
            />
          </Suspense>
        </div>
      )}
    </section>
  );
}
