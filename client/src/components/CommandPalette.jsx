import { useEffect, useId, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import { ArrowRight, MagnifyingGlass } from "@phosphor-icons/react";
import { matchDestinations } from "../data/destinations";
import { knowledgeService } from "../api/services/knowledgeService";
import { OPEN_PALETTE_EVENT } from "./ui/SearchButton";
import { STUDY_HELP_OPENED_EVENT } from "../utils/studyHelp";

const MIN_SEMANTIC_CHARS = 4;
const DEBOUNCE_MS = 450;

// Ctrl+K (or Cmd+K) opens a small "Jump to" box anywhere:
//   Layer 1: instant client-side destination matching
//   Layer 2: semantic search fetched ONLY on Enter or >= 450ms pause (>= 4 chars) to protect embedding quota
export default function CommandPalette() {
  const dialogRef = useRef(null);
  const inputRef = useRef(null);
  const returnFocus = useRef(null);
  const abortRef = useRef(null);
  const listId = useId();
  const navigate = useNavigate();
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [active, setActive] = useState(0);
  const [semantic, setSemantic] = useState({ loading: false, error: false, results: [] });

  const trimmed = query.trim();
  const results = matchDestinations(query, 7);
  const visibleSemantic = trimmed.length >= MIN_SEMANTIC_CHARS ? semantic : { loading: false, error: false, results: [] };
  const allItems = [
    ...results.map((r) => ({ key: `dest:${r.to}`, label: r.label, to: r.to, kind: "page" })),
    ...visibleSemantic.results.map((r) => ({ key: `sem:${r.sourceType}:${r.sectionId}`, label: r.title, sub: r.subject, to: r.url, kind: "meaning" })),
  ];
  const current = Math.min(active, Math.max(allItems.length - 1, 0));
  useEffect(() => {
    if (open) window.dispatchEvent(new Event(STUDY_HELP_OPENED_EVENT));
  }, [open]);

  const runSemanticSearch = async (text) => {
    if (text.length < MIN_SEMANTIC_CHARS) return;
    abortRef.current?.abort();
    const controller = new AbortController();
    abortRef.current = controller;
    setSemantic((prev) => ({ ...prev, loading: true, error: false }));
    try {
      const data = await knowledgeService.search(text, { signal: controller.signal });
      setSemantic({ loading: false, error: false, results: data.results || [] });
    } catch (err) {
      if (err?.name === "CanceledError" || err?.code === "ERR_CANCELED") return;
      setSemantic({ loading: false, error: true, results: [] });
    }
  };

  useEffect(() => {
    if (!open || trimmed.length < MIN_SEMANTIC_CHARS) {
      abortRef.current?.abort();
      return;
    }
    const timer = setTimeout(() => { runSemanticSearch(trimmed); }, DEBOUNCE_MS);
    return () => clearTimeout(timer);
  }, [open, trimmed]);

  useEffect(() => {
    const onKey = (event) => {
      if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        returnFocus.current = document.activeElement;
        setQuery("");
        setActive(0);
        setOpen(true);
      }
    };
    const onOpen = () => {
      returnFocus.current = document.activeElement;
      setQuery("");
      setActive(0);
      setOpen(true);
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener(OPEN_PALETTE_EVENT, onOpen);
    return () => { document.removeEventListener("keydown", onKey); document.removeEventListener(OPEN_PALETTE_EVENT, onOpen); };
  }, []);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (open && !dialog.open) { dialog.showModal(); inputRef.current?.focus(); }
    if (!open && dialog.open) { dialog.close(); returnFocus.current?.focus?.(); }
  }, [open]);

  const go = (to) => { setOpen(false); navigate(to); };

  function onKeyDown(event) {
    if (event.key === "ArrowDown" && allItems.length) { event.preventDefault(); setActive((i) => (i + 1) % allItems.length); }
    else if (event.key === "ArrowUp" && allItems.length) { event.preventDefault(); setActive((i) => (i - 1 + allItems.length) % allItems.length); }
    else if (event.key === "Enter") {
      event.preventDefault();
      if (allItems.length) go(allItems[current].to);
      else if (trimmed.length >= MIN_SEMANTIC_CHARS) runSemanticSearch(trimmed);
    }
  }

  return (
    <dialog
      ref={dialogRef}
      aria-label="Jump to a page"
      onCancel={(event) => { event.preventDefault(); setOpen(false); }}
      onClick={(event) => { if (event.target === dialogRef.current) setOpen(false); }}
      className="command-palette surface-card m-auto mt-[12vh] w-[calc(100%-2rem)] max-w-lg overflow-hidden p-0 text-left text-fg shadow-2xl backdrop:bg-scrim/50 backdrop:backdrop-blur-sm"
    >
      <div className="flex h-14 items-center gap-3 border-b border-ink/[0.1] px-5">
        <MagnifyingGlass aria-hidden="true" className="shrink-0 text-xl text-muted" />
        <input
          ref={inputRef}
          type="text"
          role="combobox"
          aria-label="Jump to a page or search notes by meaning"
          aria-expanded={allItems.length > 0}
          aria-controls={listId}
          aria-activedescendant={allItems.length ? `${listId}-${current}` : undefined}
          autoComplete="off"
          placeholder="Jump to… or search notes by meaning"
          value={query}
          onChange={(e) => { setQuery(e.target.value); setActive(0); }}
          onKeyDown={onKeyDown}
          className="auth-field-input w-full bg-transparent text-base text-fg placeholder-faint outline-none"
        />
        <span className="hidden shrink-0 rounded-md border border-ink/[0.15] px-1.5 py-0.5 font-code text-xs text-muted sm:block">Esc</span>
      </div>
      <ul id={listId} role="listbox" aria-label="Matching pages and notes" className="max-h-[55vh] overflow-y-auto p-1.5">
        {results.map((d, i) => (
          <li key={`dest:${d.to}`} id={`${listId}-${i}`} role="option" aria-selected={i === current}>
            <button
              type="button"
              onClick={() => go(d.to)}
              onMouseEnter={() => setActive(i)}
              className={`flex min-h-[44px] w-full cursor-pointer items-center justify-between gap-3 rounded-xl px-3.5 text-left text-sm transition-colors ${i === current ? "bg-brand/12 font-semibold text-brand" : "text-fg-3"}`}
            >
              {d.label}
              <ArrowRight aria-hidden="true" className="shrink-0 text-sm" />
            </button>
          </li>
        ))}
        {visibleSemantic.results.length > 0 && (
          <li className="px-3.5 pb-1 pt-2 font-code text-[11px] uppercase tracking-wider text-muted">Related by meaning</li>
        )}
        {visibleSemantic.results.map((r, j) => {
          const idx = results.length + j;
          return (
            <li key={`sem:${r.sourceType}:${r.sectionId}`} id={`${listId}-${idx}`} role="option" aria-selected={idx === current}>
              <button
                type="button"
                onClick={() => go(r.url)}
                onMouseEnter={() => setActive(idx)}
                className={`flex min-h-[44px] w-full cursor-pointer items-center justify-between gap-3 rounded-xl px-3.5 py-2 text-left text-sm transition-colors ${idx === current ? "bg-brand/12 font-semibold text-brand" : "text-fg-3"}`}
              >
                <span className="min-w-0 truncate">
                  <span className="mr-2 rounded bg-ink/[0.06] px-1.5 py-0.5 font-code text-[11px] uppercase text-muted">{r.subject}</span>
                  {r.title}
                </span>
                <ArrowRight aria-hidden="true" className="shrink-0 text-sm" />
              </button>
            </li>
          );
        })}
        {visibleSemantic.loading && trimmed.length >= MIN_SEMANTIC_CHARS && (
          <li className="px-3.5 py-2.5 text-xs text-muted">Searching notes by meaning…</li>
        )}
        {visibleSemantic.error && results.length === 0 && (
          <li className="px-3.5 py-3 text-xs text-muted">Semantic search is waking up or unavailable right now.</li>
        )}
        {trimmed && !visibleSemantic.loading && allItems.length === 0 && (
          <li className="px-3.5 py-4 text-sm text-muted">No matches yet. Try a different phrase or fewer words.</li>
        )}
        {!trimmed && <li className="px-3.5 py-4 text-sm text-muted">Type a page name, or 4+ letters to search notes by meaning.</li>}
      </ul>
    </dialog>
  );
}
