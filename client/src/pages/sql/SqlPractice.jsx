import { useRef } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { ArrowRight, MagnifyingGlass } from "@phosphor-icons/react";
import SelectField from "../../components/ui/SelectField";
import practiceCatalog from "../../data/sql/practiceCatalog.json" with { type: "json" };
import { modules } from "../../data/sql/modules";
import "./sql-practice.css";

const levels = ["Foundation", "Intermediate", "Advanced"];
const pageSize = 10;

export default function SqlPractice() {
  const [params, setParams] = useSearchParams();
  const resultsRef = useRef(null);
  const query = params.get("q") || "";
  const level = levels.includes(params.get("level"))
    ? params.get("level")
    : "all";
  const availableModules = modules.filter((module) =>
    practiceCatalog.some((item) => item.modules.includes(module.slug)),
  );
  const topic = availableModules.some(
    (module) => module.slug === params.get("module"),
  )
    ? params.get("module")
    : "all";
  const filtered = practiceCatalog.filter((item) => {
    const text = [item.title, item.summary, ...item.skills]
      .join(" ")
      .toLowerCase();
    return (
      text.includes(query.trim().toLowerCase()) &&
      (level === "all" || item.level === level) &&
      (topic === "all" || item.modules.includes(topic))
    );
  });
  const pageCount = Math.max(1, Math.ceil(filtered.length / pageSize));
  const page = Math.min(
    pageCount,
    Math.max(1, Number.parseInt(params.get("page"), 10) || 1),
  );
  const start = (page - 1) * pageSize;
  const visible = filtered.slice(start, start + pageSize);

  function filter(key, value) {
    const next = new URLSearchParams(params);
    if (value && value !== "all") next.set(key, value);
    else next.delete(key);
    next.delete("page");
    setParams(next, { replace: true });
  }

  function changePage(value) {
    const next = new URLSearchParams(params);
    if (value > 1) next.set("page", String(value));
    else next.delete("page");
    setParams(next);
    resultsRef.current?.focus({ preventScroll: true });
    resultsRef.current?.scrollIntoView({ block: "start", behavior: "instant" });
  }

  return (
    <div className="sql-practice-catalog">
      <header className="sql-heading">
        <p className="sql-eyebrow">SQL practice</p>
        <h1>Make the query make sense.</h1>
        <div className="sql-catalog-intro">
          <p className="sql-lead">
            Read the data, work through the question, and test your reasoning
            against a clear expected result.
          </p>
          <p className="sql-small">
            {practiceCatalog.length} exercises
            <br />
            {levels
              .map(
                (value) =>
                  `${practiceCatalog.filter((item) => item.level === value).length} ${value.toLowerCase()}`,
              )
              .join(" · ")}
          </p>
        </div>
      </header>
      <div
        className="sql-practice-filters"
        role="search"
        aria-label="Find a SQL exercise"
      >
        <label className="sql-practice-search">
          <MagnifyingGlass aria-hidden="true" />
          <span className="sr-only">Find an exercise</span>
          <input
            type="search"
            placeholder="Find an exercise"
            value={query}
            onChange={(event) => filter("q", event.target.value)}
          />
        </label>
        <SelectField
          aria-label="Filter exercises by level"
          value={level}
          options={[
            { value: "all", label: "All levels" },
            ...levels.map((value) => ({ value, label: value })),
          ]}
          onValueChange={(value) => filter("level", value)}
        />
        <SelectField
          aria-label="Filter exercises by topic"
          value={topic}
          options={[
            { value: "all", label: "All topics" },
            ...availableModules.map((module) => ({
              value: module.slug,
              label: module.title,
            })),
          ]}
          onValueChange={(value) => filter("module", value)}
        />
      </div>
      <section
        ref={resultsRef}
        tabIndex={-1}
        className="sql-catalog-results"
        aria-label="SQL exercises"
      >
        <div
          className="sql-exercise-row sql-exercise-labels"
          aria-hidden="true"
        >
          <span>#</span>
          <span>Exercise</span>
          <span>What you will practise</span>
          <span>Level</span>
          <span />
        </div>
        {visible.map((item) => (
          <Link
            key={item.slug}
            className={`sql-exercise-row${item.order === 1 ? " sql-exercise-first" : ""}`}
            to={`/sql/practice/${item.slug}`}
          >
            <span className="sql-index">
              {String(item.order).padStart(2, "0")}
            </span>
            <div>
              <strong>{item.title}</strong>
              <p>{item.summary}</p>
            </div>
            <span className="sql-exercise-skills">
              {item.skills.join(", ")}
            </span>
            <span className="sql-exercise-level">{item.level}</span>
            <ArrowRight aria-hidden="true" />
          </Link>
        ))}
        {filtered.length === 0 && (
          <div className="sql-practice-empty">
            <h2>No exercises match yet.</h2>
            <p>
              Try a shorter search or clear the filters to see every exercise.
            </p>
            <button
              type="button"
              className="sql-button sql-secondary"
              onClick={() => setParams({})}
            >
              Clear filters
            </button>
          </div>
        )}
      </section>
      <div className="sql-catalog-pagination">
        <p className="sql-small" role="status">
          {filtered.length
            ? `Showing ${start + 1}–${Math.min(start + pageSize, filtered.length)} of ${filtered.length} exercises`
            : "0 exercises"}
        </p>
        {pageCount > 1 && (
          <nav aria-label="Exercise pages">
            {Array.from({ length: pageCount }, (_, index) => (
              <button
                type="button"
                key={index}
                aria-label={`Page ${index + 1}`}
                aria-current={page === index + 1 ? "page" : undefined}
                onClick={() => changePage(index + 1)}
              >
                {index + 1}
              </button>
            ))}
            {page < pageCount && (
              <button type="button" onClick={() => changePage(page + 1)}>
                Next <ArrowRight aria-hidden="true" />
              </button>
            )}
          </nav>
        )}
      </div>
      <p className="sql-small">
        Start with the highlighted exercise if you are new. Every question
        states its data, ordering and duplicate rules.
      </p>
    </div>
  );
}
