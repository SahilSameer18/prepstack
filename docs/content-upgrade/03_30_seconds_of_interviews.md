# Repo Audit #3: `Chalarangelo/30-seconds-of-interviews`

- **Repository:** https://github.com/Chalarangelo/30-seconds-of-interviews
- **Audited:** 20 Dec 2026 (verified against all 143 headings in the full 5,172-line `README.md`)
- **Repo Type:** Concise web-developer Q&A bank formatted for 30-second reading (`Answer` + `"Good to hear"` bullets + tags/difficulty).

---

## 1. Exact Contents of `README.md` (Verified Category Breakdown)

- **JavaScript (~66 questions):** `==` vs `===`, `var`/`let`/`const`, hoisting, closures, `this`, `bind` polyfill, Promises & states, sync vs async, event delegation, `map` vs `forEach`, `0.1 + 0.2 === 0.3`, `null` vs `undefined`, `NaN` (`x !== x`), prototypal vs classical inheritance, pass-by-value vs reference, pure functions, memoization, `pipe`, `'use strict'`, object cloning/comparison, plus several React/Node/Security questions mixed under JS.
- **React (23 questions — IMPORTANT FINDING: mostly 2018-era Class React!):**
  - Covers `element` vs `component`, `state` vs `props`, `key` prop, `lifting state up`, `context`, `refs`, `portals`, `fragments`, `error boundaries`, `HOCs`.
  - **Outdated parts:** Heavy focus on `setState` callback, `componentDidMount` lifecycles, binding `this` in class methods, `findDOMNode()`, `PropTypes`. **Zero React Hooks (`useState`, `useEffect`, `useMemo`, `useRef`, `useCallback`) or modern React!**
- **HTML (11 questions):** Semantic tags (`<header>`, `<article>`, `<section>`, `<footer>`), `defer` vs `async`, `rel="noopener"`, `localStorage` vs `sessionStorage`, `alt` attribute, cache busting, DOM, XHTML.
- **CSS (10 questions):** Box Model, specificity, `em` vs `rem`, flexbox 3-col, `+` vs `~` selectors, `@media` types, BEM, focus ring, CSS sprites.
- **Accessibility (4 questions):** WCAG (A/AA/AAA), ARIA, Accessibility Tree, Landmark roles.
- **Node (4 questions only):** Error-first callbacks, REST, avoiding callback hell, Node.js event loop.
- **Security (1 question only):** XSS (plus CORS listed under JS).

---

## 2. Honest Comparison vs. PrepStack

### Where `30-seconds-of-interviews` beats PrepStack
- **Frontend & JS Interview Q&A:** PrepStack has `Frontend Development` and `Full Stack MERN` roadmaps, yet `server/src/modules/notes/content/` has **zero** JavaScript, React, HTML/CSS, Accessibility, or Node.js interview Q&A content.
- **Crisp `"30-second answer" + "Good to hear"` format:** Great for last-minute revision.

### Where PrepStack already beats `30-seconds-of-interviews` (and why we must NOT blindly copy it)
- **Its React & Node sections are severely outdated/thin:** 0 React Hooks questions, only 4 Node questions, and only 1 Security question.
- PrepStack already dominates on **OS, DBMS, CN, OOP, HLD**, **DSA tracking**, **behavioral**, **resume**, and **structured roadmaps**.

---

## 3. Concrete Upgrades to Take for PrepStack (and What to Skip)

### Adopt
1. **Add a Modern Web / MERN Interview Q&A Track** using the **"30-second answer" + "Good to hear"** format with difficulty tags (`Beginner` / `Intermediate` / `Hard`):
   - **Modern JavaScript:** Event loop & microtasks, closures, `this`/binding, `var`/`let`/`const` + hoisting, Promises/`async-await`, `==` vs `===`, `0.1+0.2`, event delegation, `map` vs `forEach`, shallow vs deep clone.
   - **Modern React (written fresh, NOT copied from 2018 class React):** Hooks (`useState`, `useEffect` cleanup/deps, `useMemo`/`useCallback`, `useRef`), reconciliation & `key`s, controlled vs uncontrolled, error boundaries, context/state lifting, preventing unnecessary re-renders.
   - **HTML / CSS / A11y Essentials:** `defer` vs `async`, `rel="noopener"`, `localStorage` vs `sessionStorage`, Box Model, specificity, `em` vs `rem`, WCAG/ARIA basics.
   - **Node.js / Express:** Event loop, middleware order, error handling, streams, CORS.
2. **Link these Q&As to Frontend & Full-Stack steps in `roadmaps.js`** to help close the missing `practice` links gap.

### Skip
- **Skip outdated 2018 React class trivia** (`findDOMNode()`, binding `this` in class components, class lifecycle memorization, `PropTypes`) and legacy trivia (XHTML, CSS sprites).
- **Do NOT touch existing CS theory notes** (`OS`, `DBMS`, `CN`, `OOP`, `HLD`).
