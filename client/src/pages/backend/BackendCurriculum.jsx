import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { ArrowRight, CaretDown, MagnifyingGlass } from "@phosphor-icons/react";
import catalog from "../../data/backend/catalog.json" with { type: "json" };
import { availableBackendTopics, firstBackendTopicPath, backendTopicPath } from "../../data/backend/catalog";

export default function BackendCurriculum() {
  const [query, setQuery] = useState("");
  const [expanded, setExpanded] = useState({});
  const { hash } = useLocation();
  useEffect(() => {
    if (!hash) return;
    const frame = requestAnimationFrame(() =>
      document
        .getElementById(hash.slice(1))
        ?.scrollIntoView({ block: "start" }),
    );
    return () => cancelAnimationFrame(frame);
  }, [hash]);
  const matches = (topic) =>
    `${topic.title} ${topic.scope}`
      .toLowerCase()
      .includes(query.trim().toLowerCase());
  const groups = catalog
    .map((group) => ({ ...group, topics: group.topics.filter(matches) }))
    .filter((group) => group.topics.length);
  return (
    <>
      <header className="be-page-heading">
        <p className="be-breadcrumb">Backend Engineering / Curriculum</p>
        <h1>
          One path.
          <br />
          The full service in view.
        </h1>
        <p className="be-lead">
          Learn the normal flow first. Then examine its limits, failures and
          recovery.
        </p>
      </header>
      <div className="be-curriculum-layout">
        <aside className="be-curriculum-aside">
          <h2>How to use this path</h2>
          <p>
            Follow the groups in order as the course grows. Already know the
            foundations? Choose a situation you cannot yet explain.
          </p>
          <Link className="be-button" to={firstBackendTopicPath()}>
            Read the first lesson <ArrowRight />
          </Link>
          <p className="be-caption">
            8 groups · 34 topic families.
            <br />
            {availableBackendTopics.length} lesson families are available with practice and sources.
          </p>
          <Link className="be-back" to="/backend/practice">Try connected service work <ArrowRight /></Link>
        </aside>
        <div>
          <label className="be-search">
            <MagnifyingGlass aria-hidden="true" />
            <span className="sr-only">Find a backend topic</span>
            <input
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Find a topic, such as caching or retries"
              type="search"
            />
          </label>
          <p className="be-caption" role="status">
            {groups.reduce((total, group) => total + group.topics.length, 0)}{" "}
            topics
            {query.trim() ? " matching your search" : " in the learning path"}
          </p>
          {groups.length === 0 && (
            <div className="be-quiet-panel">
              <h2>No matching topic</h2>
              <p>Try a broader word, such as requests, data or security.</p>
              <button
                className="be-button be-secondary"
                onClick={() => setQuery("")}
              >
                Show all topics
              </button>
            </div>
          )}
          {groups.map((group) => (
            <section
              className="be-curriculum-group"
              id={group.slug}
              key={group.id}
            >
              <div className="be-group-heading"><h2><a href={`#${group.slug}`}>{group.title}</a></h2><button type="button" aria-label={`${expanded[group.id] ?? (catalog[0].id === group.id || hash === `#${group.slug}`) ? 'Collapse' : 'Expand'} ${group.title}`} aria-expanded={Boolean(query.trim()) || (expanded[group.id] ?? (catalog[0].id === group.id || hash === `#${group.slug}`))} aria-controls={`be-group-${group.id}`} disabled={Boolean(query.trim())} onClick={() => setExpanded(current => ({ ...current, [group.id]: !(current[group.id] ?? (catalog[0].id === group.id || hash === `#${group.slug}`)) }))}><span>{group.topics.length} topics</span><CaretDown aria-hidden="true" /></button></div>
              <div id={`be-group-${group.id}`} className="be-group-topics" hidden={!(Boolean(query.trim()) || (expanded[group.id] ?? (catalog[0].id === group.id || hash === `#${group.slug}`)))}>
              {group.topics.map((topic) =>
                topic.status === "available" ? (
                  <Link
                    className="be-topic-row be-topic-available"
                    key={topic.id}
                    to={backendTopicPath(topic.slug)}
                  >
                    <div>
                      <h3>{topic.title}</h3>
                      <p>{topic.question}</p>
                    </div>
                    <span>
                      Read lesson <ArrowRight />
                    </span>
                  </Link>
                ) : (
                  <details className="be-topic-row" key={topic.id}>
                    <summary>
                      <h3>{topic.title}</h3>
                      <span>Course outline</span>
                    </summary>
                    <p>{topic.scope}</p>
                  </details>
                ),
              )}
              </div>
            </section>
          ))}
        </div>
      </div>
    </>
  );
}
