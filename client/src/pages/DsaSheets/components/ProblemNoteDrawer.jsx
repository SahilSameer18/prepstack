import { useEffect, useId, useRef } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { TIME_COMPLEXITIES, SPACE_COMPLEXITIES, COMMON_PATTERNS, APPROACH_MAX } from '../../../data/problemNoteOptions';

export default function ProblemNoteDrawer({ isOpen, title, noteData, hasNote, saveStatus='loading', onUpdate, onClear, onClose, onRetry }) {
  const id=useId();
  const calm=useReducedMotion();
  const heading=useRef(null);
  const waiting=saveStatus==='loading'||saveStatus==='load-error';
  useEffect(()=>{if(isOpen)heading.current?.focus({preventScroll:true});},[isOpen]);
  const text=saveStatus==='loading'?'Loading account notes…':saveStatus==='load-error'?'Could not load account notes. Reload before editing.':saveStatus==='saving'?'Saving…':saveStatus==='error'?'Not saved. Your latest edit is kept for retry.':hasNote?'Saved to your account':'No note yet';
  const choices=[['pattern','Pattern',COMMON_PATTERNS],['timeComplexity','Time complexity',TIME_COMPLEXITIES],['spaceComplexity','Space complexity',SPACE_COMPLEXITIES]];
  return <AnimatePresence initial={false}>{isOpen&&<motion.div initial={calm?false:{height:0,opacity:0}} animate={{height:'auto',opacity:1}} exit={{height:0,opacity:0}} transition={{duration:calm?0:.22,ease:[.22,1,.36,1]}} className="ds-notebook-wrap"><section className="ds-notebook" aria-label={`Your approach to ${title}`}><div className="ds-notebook-heading"><h3 ref={heading} tabIndex={-1}>Your approach · {title}</h3><span role="status">{text}</span><div>{['error','load-error'].includes(saveStatus)&&<button type="button" onClick={onRetry}>{saveStatus==='load-error'?'Reload notes':'Retry save'}</button>}{hasNote&&!waiting&&<button type="button" onClick={()=>{if(window.confirm('Clear your saved approach notes for this problem?'))onClear();}}>Clear</button>}<button type="button" onClick={onClose} aria-label={`Close notes for ${title}`}>Close ×</button></div></div>
    <div className="ds-note-fields">{choices.map(([key,label,options])=><label key={key} htmlFor={`${id}-${key}`}>{label}<select disabled={waiting} id={`${id}-${key}`} value={noteData?.[key]||''} onChange={event=>onUpdate({[key]:event.target.value})}><option value="">Not set</option>{options.map(option=><option key={option} value={option}>{option}</option>)}</select></label>)}</div>
    <label className="ds-note-text" htmlFor={`${id}-approach`}>Approach, edge cases and things to remember<textarea disabled={waiting} id={`${id}-approach`} rows={4} maxLength={APPROACH_MAX} value={noteData?.approach||''} onChange={event=>onUpdate({approach:event.target.value})} placeholder="What clue did you notice? Why does your approach work? What should you check next time?" /></label><p>These are your personal notes. Writing a note does not mark this problem solved.</p>
  </section></motion.div>}</AnimatePresence>;
}
