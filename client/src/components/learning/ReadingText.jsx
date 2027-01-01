import { readingParagraphs, textSignature } from "./readingTextModel";

function Prose({ text }) {
  return readingParagraphs(text).map((paragraph, index) => (
    <p key={index}>
      {paragraph
        .split(/(`[^`\n]+`)/g)
        .map((part, i) =>
          part.startsWith("`") && part.endsWith("`") && part.length > 2 ? (
            <code key={i}>{part.slice(1, -1)}</code>
          ) : (
            part
          ),
        )}
    </p>
  ));
}

function Table({ text }) {
  const rows = text
    .trim()
    .split("\n")
    .map((line) =>
      line
        .trim()
        .slice(1, -1)
        .split("|")
        .map((cell) => cell.trim()),
    );
  return (
    <div
      className="reading-table-scroll"
      role="region"
      aria-label="Example table"
      tabIndex={0}
    >
      <table>
        <thead>
          <tr>
            {rows[0].map((cell, i) => (
              <th key={i} scope="col">
                {cell}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.slice(2).map((row, i) => (
            <tr key={i}>
              {row.map((cell, j) => (
                <td key={j}>{cell}</td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default function ReadingText({
  text,
  layout,
  className = "",
  codeComponent: CodeComponent,
}) {
  if (!text) return null;
  const spans = layout?.signature === textSignature(text) ? layout.spans : [];
  const blocks = [];
  let cursor = 0;
  for (const span of spans) {
    if (span.start < cursor || span.end > text.length) continue;
    if (span.start > cursor)
      blocks.push(
        <Prose key={`p-${cursor}`} text={text.slice(cursor, span.start)} />,
      );
    const value = text.slice(span.start, span.end);
    if (span.kind === "code")
      blocks.push(
        CodeComponent ? (
          <CodeComponent
            key={span.start}
            text={value}
            language={span.language}
          />
        ) : (
          <div className="reading-code" key={span.start}>
            <span className="reading-code-label">
              {span.language || "Example"}
            </span>
            <pre tabIndex={0} aria-label={`${span.language || "Code"} example`}>
              <code>{value}</code>
            </pre>
          </div>
        ),
      );
    else if (span.kind === "table")
      blocks.push(<Table key={span.start} text={value} />);
    else if (span.kind === "answer")
      blocks.push(
        <details className="reading-answer" key={span.start}>
          <summary>Show the check</summary>
          <Prose text={value} />
        </details>,
      );
    cursor = span.end;
  }
  if (cursor < text.length)
    blocks.push(<Prose key={`p-${cursor}`} text={text.slice(cursor)} />);
  return <div className={`reading-text ${className}`}>{blocks}</div>;
}
