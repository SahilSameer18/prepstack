/** Semantic class boxes stay readable at mobile width; relationships are also written as text. */
export default function LldDiagram({ diagram }) {
  return (
    <figure className="lld-object-model">
      <div className="lld-class-boxes" aria-label="Object model">
        {diagram.nodes.map((node) => (
          <div className="lld-class-box" key={node.name}>
            <h3>{node.name}</h3>
            <ul>{node.members.map((member) => <li key={member}>{member}</li>)}</ul>
          </div>
        ))}
      </div>
      <figcaption>
        <strong>How the objects connect</strong>
        <ul>{diagram.relationships.map((text) => <li key={text}>{text}</li>)}</ul>
      </figcaption>
    </figure>
  );
}
