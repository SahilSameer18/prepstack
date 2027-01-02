import { useRef, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowSquareOut, Article, FileText, YoutubeLogo } from "@phosphor-icons/react";
import Tick from '../../../components/ui/Tick';
import ProblemNoteDrawer from './ProblemNoteDrawer';

// ── Platform icon resolver ─────────────────────────────────────────────────
const PLATFORMS = [
  ['leetcode.com', 'LC'],
  ['geeksforgeeks.org', 'GFG'],
  ['codingninjas.com', 'CN'],
  ['takeuforward.org', 'TUF'],
  ['interviewbit.com', 'IB'],
];

const getPlatformIcon = (link) => {
  if (!link) return null;
  const l = link.toLowerCase();
  const found = PLATFORMS.find(([host]) => l.includes(host)) || (l.includes('tuf') ? PLATFORMS[3] : null);
  if (!found) return <ArrowSquareOut aria-hidden="true" className="text-base" />;
  return <span className="font-code text-xs font-medium">{found[1]}</span>;
};

// Keep touch targets comfortable while leaving the title visually dominant.
const ICON_BUTTON = 'inline-flex h-11 min-w-[44px] cursor-pointer items-center justify-center gap-1.5 rounded-lg px-2 text-xl text-muted transition-colors hover:bg-ink/[0.05] hover:text-fg';

const getDifficultyColor = (diff) => {
  if (!diff) return 'text-muted';
  const d = diff.toLowerCase();
  if (d === 'easy') return 'text-ok';
  if (d === 'medium') return 'text-yellow';
  if (d === 'hard') return 'text-bad';
  return 'text-muted';
};

// ── One problem in a topic: solved tick, title, difficulty, then the quiet actions (note, watch, read, open) ──
const ProblemRow = ({
  anchorId,
  problem,
  index,
  isCompleted,
  noteData,
  saveStatus,
  pending = false,
  onRetrySave,
  isDrawerOpen,
  onToggleSolved,
  onToggleDrawer,
  onUpdateNote,
  onClearNote,
  onCloseDrawer,
}) => {
  const calm = useReducedMotion();
  const noteButton = useRef(null);
  // counts only the ticks the user makes now, so rows that load already solved do not pop
  const [tickPops, setTickPops] = useState(0);
  const hasNote = Boolean(
    noteData && (noteData.approach || noteData.pattern || noteData.timeComplexity || noteData.spaceComplexity)
  );

  return (
    <div id={anchorId} tabIndex={-1} className="sheet-problem border-b border-ink/[0.06] last:border-b-0">
      <div className={`ds-problem-main group flex flex-col justify-between gap-2 py-2 transition-colors md:flex-row md:items-center md:gap-4 ${isDrawerOpen ? 'bg-ink/[0.03]' : 'hover:bg-ink/[0.02]'}`}>
        <div className="ds-problem-title flex min-w-0 flex-1 items-center gap-3.5">
          {/* Solved tick */}
          <button
            type="button"
            onClick={(e) => { if (!isCompleted) setTickPops((n) => n + 1); onToggleSolved(e, problem.link); }}
            className="-m-2.5 flex h-11 w-11 flex-shrink-0 cursor-pointer items-center justify-center active:scale-90"
            aria-pressed={isCompleted}
            disabled={pending}
            aria-busy={pending || undefined}
            aria-label={isCompleted ? `Mark ${problem.title} as unsolved` : `Mark ${problem.title} as solved`}
            title={isCompleted ? 'Mark as unsolved' : 'Mark as solved'}
          >
            <motion.span
              key={tickPops}
              initial={tickPops && isCompleted && !calm ? { scale: 0.7 } : false}
              animate={{ scale: 1 }}
              transition={{ type: 'spring', duration: 0.3, bounce: 0.4 }}
              className="flex"
            >
              <Tick done={isCompleted} />
            </motion.span>
          </button>

          {/* Title */}
          <div className="min-w-0 flex-1">
            <span className={`block break-words font-medium transition-colors ${isCompleted ? 'text-muted line-through' : 'text-fg'}`}>
              <span className="mr-2 font-code text-xs font-normal text-muted">{String(index + 1).padStart(2, '0')}</span>
              {problem.title}
            </span>
            {/* Metadata belongs with the problem, so it cannot displace action columns. */}
            {(noteData?.pattern || noteData?.timeComplexity) && (
              <span className="mt-1 flex flex-wrap gap-x-3 gap-y-1 text-xs text-fg-3">
                {noteData.pattern && <span>{noteData.pattern}</span>}
                {noteData.timeComplexity && <span className="font-code">{noteData.timeComplexity}</span>}
              </span>
            )}
          </div>
        </div>

        <div className="ds-problem-actions">
          {/* Difficulty */}
          <span data-level={problem.difficulty || 'Medium'} className={`ds-difficulty w-16 text-sm font-semibold md:w-auto ${getDifficultyColor(problem.difficulty)}`}>{problem.difficulty || 'Medium'}</span>

          {/* The visitor's own approach notes */}
          <button
            type="button"
            onClick={(e) => { e.stopPropagation(); onToggleDrawer(problem.link); }}
            ref={noteButton}
            aria-expanded={isDrawerOpen}
            aria-label={hasNote ? `View or edit approach notes for ${problem.title}` : `Add approach notes for ${problem.title}`}
            title={hasNote ? 'View or edit approach & invariant notes' : 'Add approach notes'}
            className={`${ICON_BUTTON} ${hasNote ? 'text-brand' : ''}`}
          >
            <FileText weight={hasNote ? 'fill' : 'regular'} aria-hidden="true" /><span className="ds-action-label">Notes</span>
          </button>

          <div className="ds-learning-actions">
          {/* The author's own learning links, when the sheet has them */}
          {problem.video ? (
            <a href={problem.video} target="_blank" rel="noopener noreferrer" title="Watch the video lecture (takeUforward)" aria-label={`Watch the video lecture for ${problem.title}, on takeUforward`} className={ICON_BUTTON}>
              <YoutubeLogo aria-hidden="true" />
            </a>
          ) : <span aria-hidden="true" className="hidden md:block" />}
          {problem.article ? (
            <a href={problem.article} target="_blank" rel="noopener noreferrer" title="Read the article (takeUforward)" aria-label={`Read the article for ${problem.title}, on takeUforward`} className={ICON_BUTTON}>
              <Article aria-hidden="true" />
            </a>
          ) : <span aria-hidden="true" className="hidden md:block" />}

          </div>
          {/* The problem itself, on its own site */}
          <a
            href={problem.link}
            target="_blank"
            rel="noopener noreferrer"
            title="Open this problem on its own site"
            aria-label={`Open ${problem.title} on its own site`}
            className={`${ICON_BUTTON} text-brand hover:text-brand`}
          >
            <span className="ds-platform">{getPlatformIcon(problem.link)}</span><span className="ds-action-label">Open</span><ArrowSquareOut aria-hidden="true" />
          </a>
        </div>
      </div>

      <ProblemNoteDrawer
        title={problem.title}
        onRetry={onRetrySave}
        isOpen={isDrawerOpen}
        noteData={noteData}
        hasNote={hasNote}
        saveStatus={saveStatus}
        onUpdate={(updates) => onUpdateNote(problem.link, updates)}
        onClear={() => onClearNote(problem.link)}
        onClose={() => { onCloseDrawer(); noteButton.current?.focus(); }}
      />
    </div>
  );
};

export default ProblemRow;
