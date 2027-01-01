import { useCallback, useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, MagnifyingGlass } from "@phosphor-icons/react";
import { useNotesSummary } from "../../hooks/useNotes";
import { knowledgeService } from "../../api/services/knowledgeService";
import AskPrepStack from "../../components/notes/AskPrepStack";
import { formatDate } from "../../utils/formatDate";
import SubjectSketch from "./SubjectSketch";
import "../../components/learning/learning.css";
import "./notes.css";

const subjects = [
  {
    slug: "dbms",
    title: "Databases (DBMS)",
    question: "How does a database find the right data and keep it correct?",
    terms:
      "SQL relational model keys normalization transactions concurrency indexing",
  },
  {
    slug: "os",
    title: "Operating Systems",
    question: "How does a computer run many programs?",
    terms: "processes threads scheduling synchronization memory file systems",
  },
  {
    slug: "cn",
    title: "Computer Networks",
    question: "How does a request travel across the internet?",
    terms: "TCP IP DNS HTTP HTTPS TLS routing sockets",
  },
  {
    slug: "oops",
    title: "Java & OOP",
    question: "How do objects organize and reuse code?",
    terms: "classes inheritance interfaces generics polymorphism encapsulation",
  },
  {
    slug: "hld",
    title: "System Design",
    question: "How do we build reliable systems at scale?",
    terms:
      "HLD foundations case studies caching queues reliability consistency",
  },
];

function SubjectEntry({ subject, stats }) {
  return (
    <Link
      to={`/notes/${subject.slug}`}
      className={`notes-atlas-entry ${subject.slug === "dbms" ? "notes-atlas-feature" : ""}`}
    >
      <div className="notes-atlas-description">
        <h2>{subject.title}</h2>
        <p>{subject.question}</p>
        <span className="notes-entry-action">
          Explore {subject.slug === "dbms" ? "DBMS" : subject.title}{" "}
          <ArrowRight aria-hidden="true" />
        </span>
        {stats && (
          <span className="notes-entry-meta">
            {stats.sectionCount} sections · {stats.topicCount} topics ·{" "}
            {stats.readMinutes} min reading
            {stats.lastChecked && (
              <> · Self-checked {formatDate(stats.lastChecked)}</>
            )}
          </span>
        )}
      </div>
      <SubjectSketch subject={subject.slug} />
    </Link>
  );
}

export default function Notes() {
  const [search, setSearch] = useState("");
  const [semantic, setSemantic] = useState({
    query: "",
    status: "idle",
    results: [],
  });
  const active = useRef(0);
  const abort = useRef(null);
  const timer = useRef(null);
  const summary = useNotesSummary();
  const query = search.trim();
  const filtered = subjects.filter((subject) =>
    `${subject.title} ${subject.question} ${subject.terms}`
      .toLowerCase()
      .includes(query.toLowerCase()),
  );

  const runSearch = useCallback(async (text) => {
    clearTimeout(timer.current);
    abort.current?.abort();
    const controller = new AbortController();
    abort.current = controller;
    const identity = ++active.current;
    setSemantic({ query: text, status: "loading", results: [] });
    try {
      const result = await knowledgeService.search(text, {
        signal: controller.signal,
      });
      if (identity === active.current)
        setSemantic({
          query: text,
          status: "ready",
          results: result.results || [],
        });
    } catch (error) {
      if (
        controller.signal.aborted ||
        identity !== active.current ||
        error?.code === "ERR_CANCELED"
      )
        return;
      setSemantic({ query: text, status: "error", results: [] });
    }
  }, []);

  useEffect(() => {
    // Invalidate when the query changes, not after the debounce finishes.
    active.current += 1;
    abort.current?.abort();
    if (query.length >= 4)
      timer.current = setTimeout(() => runSearch(query), 450);
    return () => {
      clearTimeout(timer.current);
      active.current += 1;
      abort.current?.abort();
    };
  }, [query, runSearch]);

  const searching = query.length >= 4;
  const visible =
    semantic.query === query ? semantic : { status: "loading", results: [] };
  const catalogue = searching && visible.status === 'error' ? subjects : filtered;
  return (
    <div className="learning-surface notes-surface notes-library">
      <header className="notes-library-opening">
        <div>
          <p className="learning-eyebrow">CS Notes</p>
          <h1>Understand how software works.</h1>
          <p className="notes-library-promise">
            Build the fundamentals behind real engineering interviews.
          </p>
          <form
            role="search"
            aria-label="Search CS Notes"
            onSubmit={(event) => {
              event.preventDefault();
              if (searching) runSearch(query);
            }}
          >
            <label htmlFor="notes-search" className="sr-only">
              Search CS Notes concepts
            </label>
            <MagnifyingGlass aria-hidden="true" />
            <input
              id="notes-search"
              type="search"
              placeholder="Search concepts, e.g. database index"
              value={search}
              onChange={(event) => setSearch(event.target.value)}
            />
          </form>
        </div>
        <div className="notes-book-stack" aria-hidden="true">
          {[
            "Operating systems",
            "Databases",
            "Networks",
            "Java & OOP",
            "System design",
          ].map((label) => (
            <span key={label}>{label}</span>
          ))}
        </div>
      </header>
      {searching && (
        <section
          className="notes-search-results"
          aria-labelledby="notes-results-title"
          aria-busy={visible.status === "loading"}
        >
          <h2 id="notes-results-title">Topics matching your search</h2>
          {visible.status === "loading" ? (
            <p role="status">Searching the notes…</p>
          ) : visible.status === "error" ? (
            <div role="status">
              <p>
                Topic search is unavailable. You can still browse the subjects
                below.
              </p>
              <button type="button" onClick={() => runSearch(query)}>
                Try search again
              </button>
            </div>
          ) : visible.results.length ? (
            <ul>
              {visible.results.map((result) => (
                <li
                  key={`${result.sourceType}:${result.sectionId}:${result.url}:${result.title}`}
                >
                  <Link to={result.url}>
                    <span>
                      <strong>{result.title}</strong>
                      <span>
                        {result.subject} · {result.snippet}
                      </span>
                    </span>
                    <ArrowRight aria-hidden="true" />
                  </Link>
                </li>
              ))}
            </ul>
          ) : (
            <p role="status">
              No matching topics. Try another phrase or browse a subject.
            </p>
          )}
        </section>
      )}
      {query && (
        <button className="notes-clear-search" onClick={() => setSearch("")}>
          Clear search · Show all subjects
        </button>
      )}
      {summary === null && (
        <p className="notes-entry-meta" role="status">
          Loading reading details… Subject links are ready.
        </p>
      )}
      {summary && !Object.keys(summary).length && (
        <p className="notes-entry-meta" role="status">
          Reading details are unavailable. You can still open every subject.
        </p>
      )}
      <div className="notes-atlas">
        {catalogue.map((subject) => (
          <SubjectEntry
            key={subject.slug}
            subject={subject}
            stats={summary?.[subject.slug]}
          />
        ))}
      </div>
      {!catalogue.length && (
        <p className="notes-subject-empty">
          No matching subject names.{" "}
          {searching
            ? "Topic results appear above."
            : "Try a longer phrase to search lesson text."}
        </p>
      )}
      <div className="notes-library-ask">
        <AskPrepStack heading="Have a question? Ask PrepStack" />
      </div>
    </div>
  );
}
