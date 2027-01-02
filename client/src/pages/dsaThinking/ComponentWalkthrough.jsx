import { useState } from "react";
import ThinkingScene from "./ThinkingScene";
import { componentTrace } from "./discoveryModel";

const steps = componentTrace([[1], [0], [], []]);
const scene = {
  kind: "graph",
  nodes: [0, 1, 2, 3].map((id, index) => ({
    id,
    label: String(id),
    x: [15, 40, 65, 90][index],
    y: 40,
  })),
  edges: [{ from: 0, to: 1 }],
};

export default function ComponentWalkthrough() {
  const [index, setIndex] = useState(0);
  const step = steps[index];
  return (
    <section
      className="dt-component-lab"
      aria-label="Trace connected components"
    >
      <h3>Why do we need another starting point?</h3>
      <p>
        This undirected graph has only one edge: 0–1. Trace the queue, then
        notice which vertices still need a visit.
      </p>
      <ThinkingScene
        scene={{
          ...scene,
          active: step.active === null ? [] : [step.active],
          visited: step.seen,
        }}
        label="Four vertices; only 0 and 1 are connected"
      />
      <dl className="dt-trace-state">
        <div>
          <dt>Waiting in the queue</dt>
          <dd>{step.queue.length ? step.queue.join(", ") : "Empty"}</dd>
        </div>
        <div>
          <dt>Discovered vertices</dt>
          <dd>{step.seen.length ? step.seen.join(", ") : "None"}</dd>
        </div>
        <div>
          <dt>Components so far</dt>
          <dd>{step.count}</dd>
        </div>
      </dl>
      <p aria-live="polite" aria-atomic="true">
        {step.text}
      </p>
      <div className="dt-trace-nav">
        <button
          type="button"
          disabled={!index}
          onClick={() => setIndex((value) => Math.max(0, value - 1))}
        >
          ← Previous graph step
        </button>
        <button type="button" onClick={() => setIndex(0)}>
          Reset graph
        </button>
        <button
          type="button"
          disabled={index === steps.length - 1}
          onClick={() =>
            setIndex((value) => Math.min(steps.length - 1, value + 1))
          }
        >
          Next graph step →
        </button>
      </div>
      <p className="dt-subtle">
        Each new start reaches one component. A single start at 0 would miss
        isolated vertices 2 and 3. This walkthrough is for learning; it does not
        save a checked attempt.
      </p>
    </section>
  );
}
