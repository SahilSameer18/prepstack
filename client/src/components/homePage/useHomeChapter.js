import { useEffect, useRef, useState } from 'react';
import { useReducedMotion, useScroll } from 'framer-motion';

// Native scroll drives chapter decoration only. No wheel interception, timers or
// animation-completion callbacks may advance a lesson or change application state.
export function useHomeMotionPolicy() {
  const reduced = useReducedMotion();
  const [compact, setCompact] = useState(false);
  useEffect(() => {
    const query = window.matchMedia('(max-width: 767px), (pointer: coarse)');
    const update = () => setCompact(query.matches);
    update();
    query.addEventListener('change', update);
    return () => query.removeEventListener('change', update);
  }, []);
  return { reduced: Boolean(reduced), spatial: !reduced && !compact };
}

export function useHomeChapter() {
  const ref = useRef(null);
  const policy = useHomeMotionPolicy();
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
  return { ref, progress: scrollYProgress, ...policy };
}
