import { useEffect, useRef } from 'react';
import { motion, useAnimationControls, useScroll, useTransform } from 'framer-motion';
import { HOME_MOTION } from '../../utils/motion';
import { useHomeMotionPolicy } from './useHomeChapter';

let openingPlayed = false;

// Original transparent artwork, not a graph lesson or a representation of user data.
// Only this wrapper owns scroll movement; typography and controls stay in native flow.
export default function ThreadArtwork() {
  const ref = useRef(null);
  const beganHere = useRef(false);
  const { spatial } = useHomeMotionPolicy();
  const entrance = useAnimationControls();
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] });
  const y = useTransform(scrollYProgress, [0, 1], [0, -HOME_MOTION.heroTravel]);
  const scale = useTransform(scrollYProgress, [0, 1], [1, 1.025]);
  const farY = useTransform(scrollYProgress, [0, 1], [0, -12]);
  const farX = useTransform(scrollYProgress, [0, 1], [0, 12]);
  useEffect(() => {
    const final = { x: 0, scale: 1, opacity: 1, clipPath: 'inset(0% 0% 0% 0%)' };
    const settle = () => { entrance.stop(); entrance.set(final); };
    if (!spatial || (openingPlayed && !beganHere.current) || window.scrollY > 64 || window.location.hash) {
      settle();
      return;
    }
    openingPlayed = true;
    beganHere.current = true;
    entrance.set({ x: -18, scale: 0.985, opacity: 0.35, clipPath: 'inset(0% 65% 0% 0%)' });
    entrance.start({ ...final, transition: HOME_MOTION.entrance });
    const events = ['scroll', 'pointerdown', 'keydown'];
    events.forEach(event => window.addEventListener(event, settle, { once: true, passive: true }));
    return () => {
      entrance.stop();
      events.forEach(event => window.removeEventListener(event, settle));
    };
  }, [spatial, entrance]);
  return <div ref={ref} className="home-thread-field" aria-hidden="true">
    <motion.div className="home-thread-depth" style={{ x: spatial ? farX : 0, y: spatial ? farY : 0 }} />
    <motion.div className="home-thread-scroll" style={{ y: spatial ? y : 0, scale: spatial ? scale : 1 }}>
      <motion.div className="home-thread-entrance" initial={false} animate={entrance}>
        <div className="home-thread" />
      </motion.div>
    </motion.div>
  </div>;
}
