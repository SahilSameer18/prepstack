import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { MemoryRouter } from 'react-router-dom';
import { expect, it, vi } from 'vitest';
import Home from '../../pages/Home';

const auth = vi.hoisted(() => ({ user: null }));
vi.mock('../../hooks/useAuth', () => ({ useAuth: () => auth }));
const render = () => renderToStaticMarkup(createElement(MemoryRouter, null, createElement(Home)));

it('keeps the public learning/career entry points and selected-week plan handoff', () => {
  const html = render();
  for (const route of ['/dsa/thinking', '/dsa', '/notes', '/sql', '/lld', '/backend', '/roadmaps', '/resume', '/behavioral', '/analyzer', '/ai-projects']) {
    expect(html).toContain(`href="${route}"`);
  }
  expect(html).toContain('href="/my-plan?weeks=8"');
  expect(html).toContain('href="#home-learning"');
  expect(html).toContain('aria-label="Learn. Think. Adapt."');
  expect(html).toContain('16 roadmaps.');
  expect(html).toContain('not a graded attempt');
  expect(html).not.toContain('All linked to your plan');
  expect(html).not.toContain('Explore the code');
  expect(html).not.toContain('github.com');
});

it('preserves the signed-out registration and signed-in My Plan closing actions', () => {
  expect(render()).toContain('href="/register"');
  auth.user = { username: 'Test learner' };
  try {
    const html = render();
    expect(html).toContain('Open My plan');
    expect(html).not.toContain('href="/register"');
  } finally { auth.user = null; }
});
