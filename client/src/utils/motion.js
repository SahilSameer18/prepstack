// The site's motion language, in one place. Pick the speed by how important the moment is:
//   quick  (0.2 to 0.3 s)   press, hover, focus, toggles: the user is acting and needs an instant answer
//   medium (0.4 to 0.5 s)   opening and closing, tab highlights, dialogs
//   slow   (0.9 to 1.5 s)   moments worth noticing: first reveals, marks filling, numbers counting, a task done
// Springs are for things the user moves or toggles; fades use the eased tweens.
export const EASE = [0.23, 1, 0.32, 1];

export const TWEEN = {
  quick: { duration: 0.24, ease: EASE },
  medium: { duration: 0.45, ease: EASE },
  slow: { duration: 1.0, ease: EASE },
};

export const SPRING = {
  dropdown: { type: "spring", duration: 0.6, bounce: 0.08 }, // base reveal; navigation adds its top-anchored swing separately
  snappy: { type: "spring", stiffness: 300, damping: 30 }, // ticks, toggles
  smooth: { type: "spring", stiffness: 170, damping: 26 }, // highlights, panels
  soft: { type: "spring", stiffness: 90, damping: 20, mass: 1.1 }, // large fills and reveals, a small gentle overshoot
};

// Keep the hanging panel visible while it lifts back toward its top anchor.
// Fading immediately hides that reverse movement and reads like a dismissal.
export const NAV_PANEL_EXIT = {
  opacity: 0, y: -18, scale: 0.98, rotate: [0, -0.5, 1.3, -2.2],
  transition: {
    type: 'tween', duration: 0.48, ease: [0.4, 0, 0.2, 1],
    opacity: { delay: 0.16, duration: 0.3 },
    rotate: { type: 'tween', duration: 0.48, times: [0, 0.3, 0.6, 1], ease: 'easeInOut' },
  },
};

// The tick squeezes a little, then settles filled
export const TICK_SQUEEZE = [1, 0.8, 1.06, 1];

// Homepage-only choreography. Existing navbar and theme timings above stay intact.
export const HOME_MOTION = {
  specimen: { type: 'spring', stiffness: 185, damping: 27, mass: 1 },
  selection: { type: 'spring', stiffness: 440, damping: 34, mass: 0.8 },
  chapter: { duration: 0.35, ease: EASE },
  entrance: { duration: 2.08, delay: 0.12, ease: EASE },
  opening: { duration: 1.65, stagger: 0.16, travel: 40 },
  reveal: { duration: 1.1, panelDuration: 1.2, stagger: 0.14, travel: 56 },
  compact: { duration: 0.62, stagger: 0.07, travel: 16 },
  heroTravel: 64,
  focusTravel: 16,
};
