import { useEffect, useRef } from 'react';
import { EASE, HOME_MOTION } from '../../utils/motion';
import { useHomeMotionPolicy } from './useHomeChapter';

let openingPlayed = false;

// WAAPI owns only these containers' transforms. Content is never hidden, and
// cancelling an animation returns to the approved CSS layout without state work.
export default function useLandingChoreography() {
  const ref = useRef(null);
  const beganHere = useRef(false);
  const revealed = useRef(new WeakSet());
  const { reduced, compact } = useHomeMotionPolicy();

  useEffect(() => {
    const root = ref.current;
    if (!root || reduced || typeof Element.prototype.animate !== 'function') return;
    const active = new Map();
    const seen = revealed.current;
    const opening = new Set();
    const held = new Set();
    let pointerHeld = false;
    let releaseFrame;
    const easing = `cubic-bezier(${EASE.join(',')})`;

    function animate(node, from, duration, delay = 0, isOpening = false) {
      const animation = node.animate([{ transform: from }, { transform: 'none' }], {
        duration: duration * 1000, delay: delay * 1000, easing, fill: 'backwards',
      });
      active.set(node, animation);
      if (isOpening) opening.add(node);
      animation.onfinish = () => { active.delete(node); opening.delete(node); };
    }

    function settle(node) {
      active.get(node)?.cancel();
      active.delete(node);
      opening.delete(node);
      held.delete(node);
    }
    const settleOpening = () => [...opening].forEach(settle);
    function settleInteraction(event) {
      if (pointerHeld) return;
      settleOpening();
      for (const node of active.keys()) {
        if (node.contains(event.target)) settle(node);
      }
    }
    function pointerStart(event) {
      pointerHeld = true;
      for (const [node, animation] of active) {
        if (node.contains(event.target)) { animation.pause(); held.add(node); }
      }
      for (const node of opening) if (!held.has(node)) settle(node);
    }
    function releasePointer() {
      pointerHeld = false;
      if (!held.size) return;
      // Keep the hit target fixed through pointer-up AND click dispatch. Only
      // then return its container to CSS rest; otherwise the click can be lost.
      cancelAnimationFrame(releaseFrame);
      releaseFrame = requestAnimationFrame(() => [...held].forEach(settle));
    }

    const eligible = (!openingPlayed || beganHere.current) && window.scrollY < 64 && !window.location.hash;
    if (eligible) {
      openingPlayed = true;
      beganHere.current = true;
      // React's synchronous StrictMode effect replay shares this opening;
      // later preference/viewport changes must not restart the introduction.
      queueMicrotask(() => { beganHere.current = false; });
      const token = compact ? HOME_MOTION.compact : HOME_MOTION.opening;
      root.querySelectorAll('.home-hero-title > span').forEach((node, index) => {
        animate(node, `translateY(${compact ? 14 : token.travel}px)`, token.duration, token.stagger * index, true);
      });
      root.querySelectorAll('.home-hero-caption').forEach((node, index) => {
        animate(node, compact ? 'translateY(14px)' : 'translateX(22px)', compact ? token.duration : 1.1,
          compact ? token.stagger * index : 0.45 + index * 0.15, true);
      });
      const promise = root.querySelector('.home-hero-promise');
      if (promise) animate(promise, 'translateY(16px)', compact ? token.duration : 1.1, compact ? 0 : 0.6, true);
      const rule = root.querySelector('.home-hero-rule');
      if (rule && !compact) animate(rule, 'scaleX(.1)', 1.3, 0.45, true);
    }

    const targets = root.querySelectorAll('[data-home-reveal]');
    const observer = typeof IntersectionObserver === 'function' ? new IntersectionObserver(entries => {
      for (const { target, isIntersecting } of entries) {
        if (!isIntersecting) { settle(target); continue; }
        if (seen.has(target)) continue;
        seen.add(target);
        const direction = target.dataset.homeReveal;
        const token = compact ? HOME_MOTION.compact : HOME_MOTION.reveal;
        const bounds = target.getBoundingClientRect();
        const gutter = direction === 'left' ? bounds.left : innerWidth - bounds.right;
        const travel = Math.min(token.travel, Math.max(0, gutter - 8));
        const from = compact ? `translateY(${token.travel}px)` : direction === 'left'
          ? `translateX(-${travel}px)` : direction === 'right'
            ? `translateX(${Math.min(travel, target.dataset.homeQuiet ? 32 : token.travel)}px)` : `translateY(${target.dataset.homeSmall ? 16 : 32}px)`;
        const delay = Number(target.dataset.homeBeat || 0) * token.stagger;
        const duration = compact ? token.duration : target.dataset.homeQuiet ? 0.9
          : target.dataset.homePanel ? token.panelDuration : token.duration;
        animate(target, from, duration, delay);
      }
    }, { threshold: 0.08, rootMargin: '0px 0px -6% 0px' }) : null;
    targets.forEach(node => observer?.observe(node));

    window.addEventListener('scroll', settleOpening, { passive: true });
    window.addEventListener('keydown', settleInteraction);
    root.addEventListener('pointerdown', pointerStart, true);
    root.addEventListener('focusin', settleInteraction);
    window.addEventListener('pointerup', releasePointer);
    window.addEventListener('pointercancel', releasePointer);
    return () => {
      observer?.disconnect();
      window.removeEventListener('scroll', settleOpening);
      window.removeEventListener('keydown', settleInteraction);
      root.removeEventListener('pointerdown', pointerStart, true);
      root.removeEventListener('focusin', settleInteraction);
      window.removeEventListener('pointerup', releasePointer);
      window.removeEventListener('pointercancel', releasePointer);
      cancelAnimationFrame(releaseFrame);
      for (const animation of active.values()) animation.cancel();
    };
  }, [reduced, compact]);

  return ref;
}
