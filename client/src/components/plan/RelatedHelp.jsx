import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, MagnifyingGlass } from '@phosphor-icons/react';
import { resolveRelatedHelp } from '../../utils/studyHelp';
import { knowledgeService } from '../../api/services/knowledgeService';
import ThinkingLinks from '../dsa/ThinkingLinks';
import { thinkingContext, thinkingLinks } from '../../utils/dsaThinkingLinks';

// Lives ONLY inside the task options dialog (never on StudyToday.jsx).
// Deterministic link first (0 API calls); semantic search runs only when clicked on custom tasks.
export default function RelatedHelp({ item, onClose }) {
  const help = resolveRelatedHelp(item);
  const context = thinkingContext(item);
  const hasThinkingHelp = import.meta.env.DEV && thinkingLinks(context).length > 0;
  const [state, setState] = useState({ loading: false, searched: false, error: false, results: [] });
  const abortRef = useRef(null);

  useEffect(() => () => abortRef.current?.abort(), []);

  if (help.kind === 'none' && !hasThinkingHelp) return null;

  async function findNotes() {
    abortRef.current?.abort();
    const controller = new AbortController();
    abortRef.current = controller;
    setState({ loading: true, searched: true, error: false, results: [] });
    try {
      const data = await knowledgeService.search(help.query, { signal: controller.signal });
      setState({ loading: false, searched: true, error: false, results: data.results || [] });
    } catch (err) {
      if (err?.name === 'CanceledError' || err?.code === 'ERR_CANCELED') return;
      setState({ loading: false, searched: true, error: true, results: [] });
    }
  }

  return (
    <div className="space-y-2 border-t border-ink/[0.08] pt-4">
      <p className="font-code text-xs uppercase tracking-wider text-muted">Stuck? Related help</p>
      {hasThinkingHelp && <ThinkingLinks {...context} onNavigate={onClose} />}

      {help.kind === 'direct' && (
        <Link
          to={help.to}
          onClick={onClose}
          className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-ink/[0.15] px-4 text-sm font-medium text-fg transition-colors hover:border-brand hover:text-brand"
        >
          {help.label}
          <ArrowRight aria-hidden="true" className="text-brand" />
        </Link>
      )}

      {help.kind === 'search' && (
        <div className="space-y-3">
          {!state.searched && (
            <button
              type="button"
              onClick={findNotes}
              className="inline-flex min-h-[44px] cursor-pointer items-center gap-2 rounded-xl border border-ink/[0.15] px-4 text-sm font-medium text-fg transition-colors hover:border-brand hover:text-brand"
            >
              <MagnifyingGlass aria-hidden="true" className="text-brand" />
              Find related PrepStack notes
            </button>
          )}
          {state.loading && <p className="text-xs text-muted">Searching PrepStack notes…</p>}
          {state.error && <p className="text-xs text-muted">Could not reach search right now.</p>}
          {!state.loading && !state.error && state.searched && state.results.length === 0 && (
            <p className="text-xs text-muted">No closely matching PrepStack notes found.</p>
          )}
          {state.results.length > 0 && (
            <ul className="space-y-2">
              {state.results.map((r) => (
                <li key={`${r.sourceType}:${r.sectionId}`}>
                  <Link
                    to={r.url}
                    onClick={onClose}
                    className="flex items-center justify-between gap-3 rounded-xl border border-ink/[0.08] bg-card-hover px-3 py-2 text-sm text-fg transition-colors hover:border-brand"
                  >
                    <span className="truncate">{r.title}</span>
                    <ArrowRight aria-hidden="true" className="shrink-0 text-brand" />
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </div>
      )}
    </div>
  );
}
