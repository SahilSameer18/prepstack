import { useEffect } from "react";
import { Link, useLocation, useOutletContext } from "react-router-dom";
import { ArrowLeft, ArrowSquareOut } from "@phosphor-icons/react";


export default function BackendSources() {
  const { hash } = useLocation();
  const { topic, content, path } = useOutletContext();
  const sources = content.sources;
  useEffect(() => {
    const frame = requestAnimationFrame(() =>
      document
        .getElementById(hash.slice(1))
        ?.scrollIntoView({ block: "start" }),
    );
    return () => cancelAnimationFrame(frame);
  }, [hash]);
  return (
    <article className="be-sources">
      <Link className="be-back" to={path}>
        <ArrowLeft /> Back to the lesson
      </Link>
      <p className="be-breadcrumb">{topic.title} / Technical sources</p>
      <h1>
        Know which promise
        {" "}
        you are relying on.
      </h1>
      <p className="be-lead">
        The standard defines the term. The database and provider define the
        guarantees you can use.
      </p>
      <div>
        {sources.map((source) => (
          <section id={source.id} key={source.id} className="be-source-row">
            <div className="be-source-identity">
              <h2>{source.title}</h2>
              <p>{source.kind}</p>
            </div>
            <div className="be-source-purpose">
              <h3>Why it matters</h3>
              <p>{source.scope}</p>
              <a href={source.url} target="_blank" rel="noreferrer">
                Read the primary source <ArrowSquareOut aria-hidden="true" />
              </a>
            </div>
          </section>
        ))}
      </div>
      <div className="be-learning-band">
        <h2>Read the limits with the result.</h2>
        <p>
          The interactive trace is an explanatory model. The downloadable
          workflow uses synthetic dependencies. Its checks do not establish
          cloud-provider behavior, production performance or interview
          readiness. Independent review and learner validation remain separate
          from technical self-checks.
        </p>
      </div>
    </article>
  );
}
