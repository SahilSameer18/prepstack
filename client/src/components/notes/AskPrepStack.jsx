import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, ChatCircle, Clock } from "@phosphor-icons/react";
import { useAuth } from "../../hooks/useAuth";
import { useUsage } from "../../hooks/useUsage";
import { knowledgeService } from "../../api/services/knowledgeService";
import SignInNotice from "../auth/SignInNotice";

// Signed-in-only usage loader so signed-out visitors and prerendered SEO pages never call /api/usage.
function AskUsageBadge({ refreshKey }) {
  const { usage, refresh } = useUsage();
  useEffect(() => {
    if (refreshKey > 0) refresh();
  }, [refreshKey, refresh]);
  const ask = usage?.ask;
  if (!ask) return null;
  const remaining = Math.max(0, ask.allowed - ask.used);
  return (
    <span className="font-code text-xs text-muted">
      {remaining} of {ask.allowed} left today
    </span>
  );
}

export default function AskPrepStack({ subject = null, heading = "Ask PrepStack" }) {
  const sourceName = subject === 'behavioral' ? 'public Behavioral and project-defense guides'
    : subject === 'dsa' ? 'DSA Thinking guides'
      : subject === 'lld' ? 'public LLD explanations'
        : subject === 'sql' ? 'public SQL lessons'
          : subject === 'backend' ? 'public Backend Engineering lessons' : 'CS notes';
  const { user } = useAuth();
  const [question, setQuestion] = useState("");
  const [interviewMode, setInterviewMode] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [result, setResult] = useState(null);
  const [usageRefreshKey, setUsageRefreshKey] = useState(0);
  const abortRef = useRef(null);

  useEffect(() => () => abortRef.current?.abort(), []);

  async function onSubmit(e) {
    e.preventDefault();
    const trimmed = question.trim();
    if (trimmed.length < 3) {
      setError("Please type at least 3 characters.");
      return;
    }
    abortRef.current?.abort();
    const controller = new AbortController();
    abortRef.current = controller;

    setLoading(true);
    setError("");
    setResult(null);
    try {
      const data = await knowledgeService.ask(trimmed, {
        subject: subject || undefined,
        interviewMode,
        signal: controller.signal,
      });
      setResult(data);
      if (data?.mode === "llm" && !data?.cached) {
        setUsageRefreshKey((k) => k + 1);
      }
    } catch (err) {
      if (err?.name === "CanceledError" || err?.code === "ERR_CANCELED") return;
      const msg = err?.response?.data?.message || "Could not answer right now. Please try again in a moment.";
      setError(msg);
    } finally {
      setLoading(false);
    }
  }

  return (
    <section
      aria-label={heading}
      className="mt-10 rounded-2xl border border-ink/[0.1] bg-card p-5 text-left sm:p-6"
    >
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
        <h2 className="flex items-center gap-2 font-display text-lg font-bold tracking-tight text-fg">
          <ChatCircle aria-hidden="true" className="text-brand" />
          {heading}
        </h2>
        {user && <AskUsageBadge refreshKey={usageRefreshKey} />}
      </div>
      <p className="mb-4 text-sm text-muted">
        Answers come from PrepStack&apos;s {sourceName}, with checked quotes and links.
      </p>
      {subject === 'behavioral' && <p className="mb-4 text-sm text-muted">These guides include fictional teaching examples. They do not verify your personal experience.</p>}

      {!user ? (
        <SignInNotice
          text={`Sign in to ask questions answered from PrepStack's ${sourceName}.`}
        />
      ) : (
        <form onSubmit={onSubmit} className="space-y-3">
          <div className="flex flex-col gap-2 sm:flex-row">
            <input
              type="text"
              value={question}
              maxLength={300}
              onChange={(e) => setQuestion(e.target.value)}
              placeholder={subject === 'behavioral' ? 'Ask about preparing a true story or explaining a project…' : subject === 'lld' ? 'Ask about requirements, contracts or another LLD concept…' : subject ? `Ask a question about ${subject.toUpperCase()} notes…` : "Ask a CS fundamentals question…"}
              aria-label="Ask PrepStack a question"
              className="w-full rounded-xl border border-ink/[0.12] bg-bg px-4 py-2.5 text-sm text-fg outline-none transition-colors placeholder-faint focus:border-brand"
            />
            <button
              type="submit"
              disabled={loading || question.trim().length < 3}
              className="btn-primary min-h-[44px] shrink-0 cursor-pointer rounded-xl px-5 text-sm font-semibold disabled:cursor-not-allowed disabled:opacity-50"
            >
              {loading ? "Thinking…" : "Ask"}
            </button>
          </div>

          <label className="inline-flex cursor-pointer items-center gap-2 text-xs text-muted">
            <input
              type="checkbox"
              checked={interviewMode}
              onChange={(e) => setInterviewMode(e.target.checked)}
              className="accent-brand"
            />
            <Clock aria-hidden="true" />
            45-second interview answer
          </label>
        </form>
      )}

      {loading && (
        <p className="mt-4 text-sm text-muted">
          Checking guides and verifying quotes (first request may take a few seconds if the server is waking up)…
        </p>
      )}

      {!loading && error && (
        <p role="alert" className="mt-4 rounded-xl border border-danger/30 bg-danger/10 px-4 py-3 text-sm text-danger">
          {error}
        </p>
      )}

      {!loading && result && (
        <div className="mt-5 space-y-4 border-t border-ink/[0.08] pt-4">
          {result.mode === "abstain" && (
            <p className="text-sm text-muted">{result.answer || `I couldn't find this in PrepStack's ${sourceName}.`}</p>
          )}

          {result.mode === "llm" && (
            <>
              <div className="flex flex-wrap items-center gap-2">
                <span className="rounded-full border border-ok/30 bg-ok/10 px-2.5 py-0.5 font-code text-[11px] font-semibold text-ok">
                  Selected excerpts
                </span>
                {result.cached && (
                  <span className="rounded-full border border-ink/[0.12] px-2.5 py-0.5 font-code text-[11px] text-muted">
                    Cached answer · 0 quota used
                  </span>
                )}
              </div>
              <p className="whitespace-pre-line text-[15px] leading-relaxed text-fg">{result.answer}</p>
            </>
          )}

          {result.mode === "extractive" && (
            <p className="text-sm text-muted">
              Showing related sections from PrepStack’s {sourceName}.
            </p>
          )}

          {Array.isArray(result.citations) && result.citations.length > 0 && (
            <div className="space-y-2">
              <p className="font-code text-[11px] uppercase tracking-wider text-muted">
                {result.mode === "llm" ? "Sources for the selected excerpts" : "Related sections"}
              </p>
              <ul className="space-y-2">
                {result.citations.map((c) => (
                  <li key={`${c.sectionId}:${c.url}`} className="rounded-xl border border-ink/[0.08] bg-bg/60 p-3">
                    <Link
                      to={c.url}
                      className="group inline-flex items-center gap-1.5 text-sm font-semibold text-fg transition-colors hover:text-brand"
                    >
                      <span className="rounded bg-ink/[0.06] px-1.5 py-0.5 font-code text-[11px] uppercase text-muted">
                        {c.subject}
                      </span>
                      {c.title}
                      <ArrowRight aria-hidden="true" className="text-brand transition-transform group-hover:translate-x-0.5" />
                    </Link>
                    {result.mode !== "llm" && (c.quote || c.snippet) && (
                      <p className="mt-1.5 text-xs leading-relaxed text-muted">
                        &ldquo;{c.quote || c.snippet}&rdquo;
                      </p>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      )}
    </section>
  );
}
