import { useRef, useSyncExternalStore } from 'react';
import { useScroll } from 'framer-motion';

const REDUCED = '(prefers-reduced-motion: reduce)';
const COMPACT = '(max-width: 767px), (pointer: coarse)';
const readReduced = () => window.matchMedia(REDUCED).matches;
const readCompact = () => window.matchMedia(COMPACT).matches;
const serverSnapshot = () => false;
function subscribe(query, listener) {
  const media = window.matchMedia(query);
  media.addEventListener('change', listener);
  return () => media.removeEventListener('change', listener);
}
const subscribeReduced = listener => subscribe(REDUCED, listener);
const subscribeCompact = listener => subscribe(COMPACT, listener);

// Native scroll drives chapter decoration only. No wheel interception, timers or
// animation-completion callbacks may advance a lesson or change application state.
export function useHomeMotionPolicy() {
  // The installed Motion hook snapshots this preference on mount. Subscribe
  // directly so a live OS preference change also cancels the WAAPI timelines.
  const reduced = useSyncExternalStore(subscribeReduced, readReduced, serverSnapshot);
  const compact = useSyncExternalStore(subscribeCompact, readCompact, serverSnapshot);
  return { reduced, compact, spatial: !reduced && !compact };
}

export function useHomeChapter() {
  const ref = useRef(null);
  const policy = useHomeMotionPolicy();
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
  return { ref, progress: scrollYProgress, ...policy };
}
