import '../../components/learning/learning.css';
import './sheets.css';
import { useState, useEffect, useMemo, useCallback, useRef } from 'react';
import { ArrowLeft, CaretDown, MagnifyingGlass } from "@phosphor-icons/react";
import { useParams, useSearchParams, Link } from 'react-router-dom';
import { findSheetTopic } from '../../utils/sheetTopicLinks';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { getSheetBySlug, getSheetProgress, toggleProblem } from '../../api/services/sheetService';
import { PageErrorState } from '../../components/ui/ErrorComponents';
import { SkeletonSheetDetail } from '../../components/ui/Skeletons';
import { useLoadingGate } from '../../hooks/useLoadingGate';
import ProgressMarks from '../../components/ui/ProgressMarks';
import { getSheetMeta } from '../../data/sheetMeta';
import { useProblemNotes } from '../../hooks/useProblemNotes';
import { useAuth } from '../../hooks/useAuth';
import SignInNotice from '../../components/auth/SignInNotice';
import SheetHeader from './components/SheetHeader';
import ProblemRow from './components/ProblemRow';
import ThinkingLinks from '../../components/dsa/ThinkingLinks';
import { SPRING } from "../../utils/motion";
import { createSheetProgressSession } from './sheetProgress';

const LEVEL_FILTERS = ['All', 'Easy', 'Medium', 'Hard'];

// A problem with no difficulty counts as Medium, the same as the row shows it.
const levelOf = (problem) => {
  const d = (problem.difficulty || 'Medium').toLowerCase();
  if (d === 'easy') return 'Easy';
  if (d === 'hard') return 'Hard';
  return 'Medium';
};

// ── Main Component ─────────────────────────────────────────────────────────
const SheetWorkspace = ({ slug, user, authLoading }) => {
  const [searchParams] = useSearchParams();
  const requestedTopic = searchParams.get('topic');
  const calm = useReducedMotion();
  const [sheet, setSheet] = useState(null);
  const [loading, setLoading] = useState(true);
  const gate = useLoadingGate(loading);
  const [fetchError, setFetchError] = useState(null);
  const [solved, setSolved] = useState([]);
  const [openTopics, setOpenTopics] = useState(new Set([0]));
  const [closedLinkedTopic, setClosedLinkedTopic] = useState(null);
  const [level, setLevel] = useState('All');
  const [hideSolved, setHideSolved] = useState(false);
  const [query, setQuery] = useState('');
  const { notesMap, updateNote, clearNote, saveStatusFor, retrySave } = useProblemNotes();
  const [activeNoteLink, setActiveNoteLink] = useState(null);
  const request = useRef(0);
  const progressSession = useRef(null);
  const [pending, setPending] = useState(new Set());
  const [progressStatus, setProgressStatus] = useState('loading');
  const [mutationError, setMutationError] = useState('');
  const [nextTarget, setNextTarget] = useState(null);
  const [showSignIn, setShowSignIn] = useState(false);
  const linkedIndex = findSheetTopic(sheet?.topics || [], requestedTopic);
  const linkedKey = `${slug}:${requestedTopic}`;
  const linkedTopicOpen = linkedIndex >= 0 && closedLinkedTopic !== linkedKey;

  useEffect(() => {
    if (gate !== 'ready' || loading || linkedIndex < 0) return undefined;
    const frame = requestAnimationFrame(() => {
      const target = document.getElementById(`sheet-topic-${requestedTopic}`);
      target?.focus({ preventScroll: true });
      target?.scrollIntoView({ block: 'start', behavior: calm ? 'instant' : 'smooth' });
    });
    return () => cancelAnimationFrame(frame);
  }, [gate, loading, slug, requestedTopic, linkedIndex, calm]);

  const toggleNoteDrawer = (link) => {
    // Notes are saved to an account: a signed-out visitor is asked to sign in instead of typing into a box that saves nothing
    if (!user) { setShowSignIn(true); return; }
    setActiveNoteLink((prev) => (prev === link ? null : link));
  };

  const meta = getSheetMeta(slug);

  // The sheet is public. Only the visitor's own progress needs an account, so it is never requested without one.
  const fetchData = useCallback(async () => {
    const id = ++request.current;
    try {
      setLoading(true);
      setFetchError(null);
      const sheetRes = await getSheetBySlug(slug);
      if (request.current !== id) return;
      if (sheetRes.success && sheetRes.data) setSheet(sheetRes.data);
      else throw new Error('Sheet unavailable');
    } catch (err) {
      if (request.current !== id) return;
      setFetchError(
        err?.response?.data?.message ||
        'Failed to load the sheet. Please check your connection and try again.'
      );
    } finally {
      if (request.current === id) setLoading(false);
    }
  }, [slug]);

  const invalidateFetch = useCallback(() => { request.current++; }, []);
  useEffect(() => {
    fetchData();
    return invalidateFetch;
  }, [fetchData, invalidateFetch]);

  const userId = user?._id || user?.id;
  useEffect(() => {
    if (authLoading) return undefined;
    if (!userId) { setSolved([]); setProgressStatus('guest'); return undefined; }
    const session = createSheetProgressSession({
      load: () => getSheetProgress(slug),
      toggle: link => toggleProblem(slug, link),
      onChange: state => {
        setSolved(state.solved);
        setProgressStatus(state.loading ? 'loading' : state.ready ? 'ready' : 'error');
        setMutationError(state.error);
        setPending(new Set(state.pending ? [state.pending] : []));
      },
    });
    progressSession.current = session;
    void session.load();
    return () => { session.stop(); if (progressSession.current === session) progressSession.current = null; };
  }, [slug, userId, authLoading]);

  const toggleTopic = (index) => {
    const newOpen = new Set(openTopics);
    if (newOpen.has(index) || (linkedTopicOpen && index === linkedIndex)) {
      newOpen.delete(index);
      if (index === linkedIndex) setClosedLinkedTopic(linkedKey);
    }
    else newOpen.add(index);
    setOpenTopics(newOpen);
  };

  const handleToggleProblem = (event, link) => {
    event.stopPropagation();
    if (!user) { setShowSignIn(true); return; }
    void progressSession.current?.toggle(link);
  };

  // Counts are by unique problem link, as the saved progress is. The Easy/Medium/Hard split and the next unsolved problem come from the same pass.
  const solvedSet = useMemo(() => new Set(solved), [solved]);
  const stats = useMemo(() => {
    const byLevel = { Easy: { total: 0, solved: 0 }, Medium: { total: 0, solved: 0 }, Hard: { total: 0, solved: 0 } };
    const seen = new Set();
    let next = null;
    let solvedCount = 0;
    (sheet?.topics || []).forEach((topic, ti) => {
      (topic.problems || []).forEach((problem, pi) => {
        if (!problem.link || seen.has(problem.link)) return;
        seen.add(problem.link);
        const lv = levelOf(problem);
        byLevel[lv].total += 1;
        if (solvedSet.has(problem.link)) { byLevel[lv].solved += 1; solvedCount += 1; }
        else if (!next) next = { ti, pi };
      });
    });
    const total = seen.size;
    return { byLevel, next, total, solvedCount, pct: total === 0 ? 0 : Math.round((solvedCount / total) * 100) };
  }, [sheet, solvedSet]);

  const q = query.trim().toLowerCase();
  const filtersActive = level !== 'All' || hideSolved || q !== '';
  const isShown = (problem) =>
    (level === 'All' || levelOf(problem) === level) &&
    (!hideSolved || !solvedSet.has(problem.link)) &&
    (q === '' || (problem.title || '').toLowerCase().includes(q) || (problem.tags || []).some((t) => t.toLowerCase().includes(q)));

  const clearFilters = () => { setLevel('All'); setHideSolved(false); setQuery(''); };

  const goToNext = () => {
    if (!stats.next) return;
    const { ti, pi } = stats.next;
    clearFilters();
    setOpenTopics((prev) => new Set(prev).add(ti));
    setNextTarget({ id: `p-${ti}-${pi}`, topic: ti, wait: !calm && !openTopics.has(ti) && !filtersActive && !(linkedTopicOpen && ti === linkedIndex) });
  };

  useEffect(() => {
    if (!nextTarget || nextTarget.wait) return undefined;
    const frame=requestAnimationFrame(()=>{
      const row=document.getElementById(nextTarget.id);
      row?.focus({preventScroll:true});
      row?.scrollIntoView({behavior:calm?'auto':'smooth',block:'center'});
      setNextTarget(null);
    });
    return ()=>cancelAnimationFrame(frame);
  },[nextTarget,calm]);

  if (gate === 'blank') return <div className="min-h-[60vh]" />;
  if (gate === 'skeleton') return <SkeletonSheetDetail />;

  if (fetchError) return (
    <PageErrorState
      message={fetchError}
      onRetry={fetchData}
      backTo="/dsa"
      backLabel="Back to Sheets"
    />
  );

  if (!sheet) return (
    <PageErrorState
      message="This sheet doesn't exist or couldn't be found."
      backTo="/dsa"
      backLabel="Back to Sheets"
    />
  );

  const topics = sheet.topics || [];
  const visibleTopics = topics
    .map((topic, index) => ({ topic, index, shown: (topic.problems || []).map((problem, pIdx) => ({ problem, pIdx })).filter(({ problem }) => isShown(problem)) }))
    .filter(({ shown }) => !filtersActive || shown.length > 0);

  return (
    <div className="learning-surface ds-ledger ds-detail relative">
      <div className="relative z-10 mx-auto max-w-7xl pb-12 pt-2 text-fg">
        <Link to="/dsa" className="group mb-3 inline-flex min-h-[44px] items-center gap-2 text-sm text-muted transition-colors hover:text-fg">
          <ArrowLeft className="transition-transform group-hover:-translate-x-0.5" />
          Back to sheets
        </Link>

        <SheetHeader
          meta={meta}
          name={sheet.name}
          totalProblems={stats.total}
          totalSolvedCount={stats.solvedCount}
          progressPercentage={stats.pct}
          byLevel={stats.byLevel}
          hasNext={Boolean(stats.next)}
          onContinue={goToNext}
          progressStatus={authLoading ? 'loading' : progressStatus}
          pending={pending.size > 0}
        />

        {(mutationError || progressStatus === 'error') && <div role="alert" className="ds-message"><p>{mutationError || 'Your saved progress could not be loaded. It is not shown as zero.'}</p><button type="button" onClick={()=>{void progressSession.current?.load();}}>Reload saved progress</button></div>}
        {requestedTopic && linkedIndex < 0 && <p role="status" className="mb-4 text-sm text-muted">
          This topic link is no longer available. All topics in this sheet are listed below.
          {' '}<Link to={`/dsa/${encodeURIComponent(slug)}`} className="text-brand underline">Browse the sheet</Link>
        </p>}

        {/* ── Filters: stays under the navbar on larger screens so it is always within reach ── */}
        <div className="sheet-filters z-20 mb-4 bg-canvas/85 py-3 backdrop-blur-xl md:sticky md:top-[72px]">
          <div className="flex flex-wrap items-center gap-2">
            {LEVEL_FILTERS.map((name) => {
              const count = name === 'All' ? stats.total : stats.byLevel[name].total;
              const active = level === name;
              return (
                <button
                  key={name}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setLevel(name)}
                  className={`flex min-h-[44px] items-center gap-2 rounded-xl px-3.5 py-2 text-sm transition-colors duration-200 cursor-pointer select-none sm:min-h-[40px] ${
                    active ? 'border border-brand/45 bg-brand/15 font-semibold text-brand' : 'border border-ink/[0.2] bg-card text-fg-3 hover:border-ink/[0.4] hover:text-fg'
                  }`}
                >
                  {name}
                  <span className={`font-code text-xs ${active ? 'text-brand' : 'text-faint'}`}>{count}</span>
                </button>
              );
            })}
            <button
              type="button"
              aria-pressed={hideSolved}
              onClick={() => setHideSolved((v) => !v)}
              className={`flex min-h-[44px] items-center rounded-xl border px-3.5 py-2 text-sm font-medium transition-colors cursor-pointer select-none sm:min-h-[40px] ${
                hideSolved ? 'border-brand/45 bg-brand/15 font-semibold text-brand' : 'border-ink/[0.2] bg-card text-fg-3 hover:border-ink/[0.4] hover:text-fg'
              }`}
            >
              Hide solved
            </button>
            <div className="relative ml-auto w-full sm:w-56">
              <MagnifyingGlass aria-hidden="true" className="absolute left-3.5 top-1/2 -translate-y-1/2 text-xs text-muted" />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search problems"
                aria-label="Search problems"
                className="min-h-[44px] w-full rounded-xl border border-ink/[0.1] bg-card py-2 pl-9 pr-3 text-sm text-fg outline-none transition-colors placeholder-faint hover:border-ink/[0.18] focus:border-brand sm:min-h-[40px]"
              />
            </div>
          </div>
        </div>

        {/* ── Topics Accordion ── */}
        <div className="border-t border-ink">
          {filtersActive && visibleTopics.length === 0 && (
            <div className="rounded-2xl border border-ink/[0.1] bg-card p-8 text-center" role="status">
              <p className="font-display text-lg font-bold text-fg">No problems match these filters</p>
              <p className="mt-1 text-sm text-muted">Try a different search, or show everything again.</p>
              <button type="button" onClick={clearFilters} className="titanium-button mt-4 inline-flex min-h-[44px] items-center rounded-xl px-5 py-2 text-sm font-medium">
                Clear filters
              </button>
            </div>
          )}

          {visibleTopics.map(({ topic, index, shown }) => {
            // while filtering, every topic with a match is open; otherwise the visitor opens and closes them
            const isOpen = filtersActive || openTopics.has(index) || (linkedTopicOpen && index === linkedIndex);
            const problems = topic.problems || [];
            const topicSolvedCount = problems.filter((p) => solvedSet.has(p.link)).length;
            const topicTotal = problems.length;
            const topicPct = topicTotal === 0 ? 0 : Math.round((topicSolvedCount / topicTotal) * 100);

            return (
              <div key={index} className="border-b border-ink/[0.1]">
                <button
                  type="button"
                  id={`sheet-topic-${topic.id}`}
                  style={{ scrollMarginTop: '10rem' }}
                  onClick={() => { if (!filtersActive) toggleTopic(index); }}
                  aria-expanded={isOpen}
                  className="ds-topic-toggle grid w-full cursor-pointer grid-cols-[32px_minmax(0,1fr)_auto] items-center gap-x-4 gap-y-2 py-5 text-left transition-colors hover:bg-ink/[0.02] sm:grid-cols-[40px_minmax(0,1fr)_150px_56px_24px]"
                >
                  <span className="font-code text-sm text-muted">{String(index + 1).padStart(2, '0')}</span>
                  <h2 className="min-w-0 font-display text-lg font-bold tracking-tight text-fg [overflow-wrap:anywhere] sm:text-xl">{topic.title || topic.topic || `Topic ${index + 1}`}</h2>
                  {topicSolvedCount > 0
                    ? <ProgressMarks value={topicSolvedCount} total={topicTotal} max={12} label={`${topicPct}% of ${topic.title || topic.topic || 'this topic'} solved`} className="col-start-2 sm:col-start-auto" />
                    : <span aria-hidden="true" className="hidden sm:block" />}
                  <span className="font-code text-sm text-fg-3 sm:text-right">{topicSolvedCount}/{topicTotal}</span>
                  {!filtersActive ? (
                    <motion.span
                      aria-hidden="true"
                      animate={{ rotate: isOpen ? 180 : 0 }}
                      transition={calm ? { duration: 0 } : SPRING.smooth}
                      className={`shrink-0 text-base ${isOpen ? 'text-brand' : 'text-muted'}`}
                    >
                      <CaretDown />
                    </motion.span>
                  ) : <span />}
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={calm ? false : { height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      onAnimationComplete={() => { if (nextTarget?.topic === index && nextTarget.wait) setNextTarget(previous => previous ? { ...previous, wait: false } : null); }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={calm ? { duration: 0 } : SPRING.smooth}
                      className="overflow-hidden"
                    >
                      <div className="ds-problems mb-4 border-t border-ink/[0.08]">
                      <div className="ds-problem-columns" aria-hidden="true"><span>Solved</span><span>Problem</span><span>Difficulty</span><span>Notes</span><span>Learn</span><span>Open</span></div>
                      <ThinkingLinks sheet={slug} topic={topic.id} />
                      {shown.map(({ problem, pIdx }) => (
                        <ProblemRow
                          key={pIdx}
                          anchorId={`p-${index}-${pIdx}`}
                          problem={problem}
                          index={pIdx}
                          isCompleted={solvedSet.has(problem.link)}
                          noteData={notesMap[problem.link] || null}
                          saveStatus={saveStatusFor(problem.link)}
                          onRetrySave={retrySave}
                          pending={pending.size > 0 || progressStatus !== 'ready' && Boolean(user)}
                          isDrawerOpen={activeNoteLink === problem.link}
                          onToggleSolved={handleToggleProblem}
                          onToggleDrawer={toggleNoteDrawer}
                          onUpdateNote={updateNote}
                          onClearNote={clearNote}
                          onCloseDrawer={() => setActiveNoteLink(null)}
                        />
                      ))}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>

        {showSignIn && !user && <SignInNotice floating onClose={() => setShowSignIn(false)} />}
      </div>
    </div>
  );
};

function SheetsDetail() {
  const {slug}=useParams();
  const {user,loading}=useAuth();
  return <SheetWorkspace key={`${slug}:${user?._id || user?.id || 'guest'}`} slug={slug} user={user} authLoading={loading} />;
}

export default SheetsDetail;
