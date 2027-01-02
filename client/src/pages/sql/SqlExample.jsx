import { useState } from "react";
import { examplesById } from "../../data/sql/content";
export function SqlCode({ sql, label = "PostgreSQL", copyLabel = "Copy SQL" }) {
  const [message, setMessage] = useState("");
  async function copy() {
    try {
      await navigator.clipboard.writeText(sql);
      setMessage("SQL copied");
    } catch {
      setMessage("Copy blocked. Select the SQL and copy it manually.");
    }
  }
  return (
    <figure className="sql-code">
      <figcaption>
        <span>{label}</span>
        <button
          type="button"
          onClick={copy}
          aria-label={`${copyLabel}: ${label}`}
        >
          {copyLabel}
        </button>
      </figcaption>
      <pre tabIndex={0} aria-label={`${label} source`}>
        <code>{sql.split(/(\b(?:SELECT|FROM|WHERE|AND|OR|LEFT JOIN|INNER JOIN|RIGHT JOIN|FULL JOIN|ON|AS|GROUP BY|ORDER BY|HAVING|LIMIT|DESC|ASC|COUNT|SUM|AVG|INSERT INTO|UPDATE|DELETE|RETURNING|WITH|BEGIN|COMMIT|ROLLBACK)\b)/gi).map((token, index) => index % 2 ? <span className="sql-keyword" key={index}>{token}</span> : token)}</code>
      </pre>
      {message && (
        <p className="sql-copy-status" role="status">
          {message}
        </p>
      )}
    </figure>
  );
}
export function SqlTable({ title, columns = [], rows = [], note, highlightZero = false }) {
  return (
    <figure className="sql-table-panel">
      {title && (
        <figcaption>
          <strong>{title}</strong>
          <span>
            {note || `${rows.length} ${rows.length === 1 ? "row" : "rows"}`}
          </span>
        </figcaption>
      )}
      <div
        className="sql-table-scroll"
        tabIndex={0}
        role="region"
        aria-label={`${title || "Query result"} table, scroll if needed`}
      >
        <table>
          <thead>
            <tr>
              {columns.map((column, i) => (
                <th scope="col" key={`${column}-${i}`}>
                  {column}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((row, i) => (
              <tr key={i}>
                {row.map((cell, j) => (
                  <td key={j} className={highlightZero && cell === '0' ? 'sql-cell-zero' : undefined}>
                    {cell === null ? (
                      <span className="sql-null">NULL</span>
                    ) : cell === "" ? (
                      <span className="sql-empty">(empty string)</span>
                    ) : (
                      cell
                    )}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
        {rows.length === 0 && (
          <p className="sql-table-empty">No rows returned.</p>
        )}
      </div>
    </figure>
  );
}
export default function SqlExample({
  id,
  example: suppliedExample,
  compact = false,
}) {
  const example =
    suppliedExample ||
    (Object.hasOwn(examplesById, id) ? examplesById[id] : null);
  if (!example)
    return (
      <p className="sql-small">
        This example is unavailable. Try another lesson from the learning path.
      </p>
    );
  const steps = example.steps || [
    {
      sql: example.sql,
      columns: example.columns,
      expected: example.expected,
      expectedSqlState: example.expectedSqlState,
    },
  ];
  // displayStep is a zero-based source index, not the last step (which may be ROLLBACK).
  const result = example.steps
    ? steps[example.displayStep ?? steps.length - 1]
    : example;
  return (
    <div className={`sql-example${compact ? " sql-example-compact" : ""}`}>
      {!compact && (
        <>
          <h3>{example.title}</h3>
          <p>{example.explanation}</p>
          <p className="sql-small">Assumed sample data · PostgreSQL 18.7</p>
        </>
      )}
      {!compact && example.inputTables?.length > 0 && (
        <div className="sql-grid-two sql-input-tables">
          {example.inputTables.map((table, i) => (
            <SqlTable
              key={i}
              title={table.title}
              columns={table.columns}
              rows={table.rows}
            />
          ))}
        </div>
      )}
      <div className="sql-grid-two sql-query-result">
        <div className="sql-query-source">
          {steps.map((step, i) => (
            <SqlCode
              key={i}
              sql={step.sql}
              label={
                steps.length > 1 ? `PostgreSQL · step ${i + 1}` : "PostgreSQL"
              }
            />
          ))}
        </div>
        <div>
          {result?.columns && (
            <SqlTable
              title="Expected output"
              columns={result.columns}
              rows={result.expected || []}
            />
          )}
          {result?.expectedSqlState && (
            <p className="sql-callout">
              Expected database error code:{" "}
              <code>{result.expectedSqlState}</code>. {example.explanation}
            </p>
          )}
          {!result?.columns && !result?.expectedSqlState && (
            <p className="sql-small">
              This step changes database state; it does not return a table.
            </p>
          )}
          {!compact && result?.columns && (
            <p className="sql-small">
              {example.compare === "bag"
                ? "Row order is not specified; duplicate rows still count."
                : "The query states the result order."}
            </p>
          )}
        </div>
      </div>
      {!compact && example.afterSql && (
        <details className="sql-disclosure">
          <summary>Inspect the state afterwards</summary>
          <SqlCode
            sql={example.afterSql}
            label="PostgreSQL · after the example"
          />
          {example.afterExpected && (
            <div className="sql-after-result">
              <p className="sql-small">
                Expected values, in query column order:
              </p>
              <pre tabIndex={0}>
                {JSON.stringify(example.afterExpected, null, 2)}
              </pre>
            </div>
          )}
        </details>
      )}
      {!compact && example.setup && (
        <details className="sql-disclosure">
          <summary>Sample data and setup SQL</summary>
          <p>
            Use a fresh, disposable local database connection for this example.
            Setup is included in the worked-example download.
          </p>
          <SqlCode
            sql={example.setup}
            label="PostgreSQL · sample setup"
            copyLabel="Copy setup"
          />
        </details>
      )}
    </div>
  );
}
