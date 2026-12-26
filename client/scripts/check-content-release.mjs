// Exercise the built release, with all external/API traffic blocked or stubbed.
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { preview } from 'vite';
import { chromium, expect } from '@playwright/test';
import { roadmapCatalog } from '../src/data/roadmapCatalog.js';
import thinking from '../src/data/dsaThinkingCatalog.json' with { type: 'json' };
import linear from '../src/pages/dsaThinking/content/linear/manifest.json' with { type: 'json' };
import advanced from '../src/pages/dsaThinking/content/advanced/manifest.json' with { type: 'json' };
import { SITE_URL } from '../src/seo/pages.js';

const output = path.resolve('../.tmp/public-release');
fs.mkdirSync(output, { recursive: true });
const server = await preview({ configFile: false, preview: { host: 'localhost', port: 5176, strictPort: true } });
let browser;
try {
  browser = await chromium.launch({ channel: 'chrome' });
  const page = await browser.newPage({ viewport: { width: 1440, height: 1000 }, reducedMotion: 'reduce' });
  await page.addInitScript(() => localStorage.setItem('prepstack-theme', 'dark'));
  const errors = [];
  const writes = [];
  page.on('pageerror', error => errors.push(error.message));
  page.on('request', request => {
    if (request.method() !== 'GET' && /\/api\/(plan|learning|sheets)/.test(request.url())) writes.push(request.url());
  });
  await page.route('**/*', route => {
    const url = new URL(route.request().url());
    if (url.pathname.startsWith('/api/')) return route.fulfill({ status: 401, json: { message: 'Not signed in' } });
    return url.origin === 'http://localhost:5176' ? route.continue() : route.abort();
  });
  const visit = route => page.goto('http://localhost:5176' + route);
  await visit('/roadmaps');
  await expect(page.getByRole('heading', { name: 'Choose what you want to build.' })).toBeVisible();
  await expect(page.locator('main a[href^="/roadmaps/"]')).toHaveCount(16);
  await expect(page.getByRole('heading', { level: 1 }).locator('..')).toHaveCSS('opacity', '1');
  await page.screenshot({ path: path.join(output, 'catalogue-desktop.png') });

  for (const roadmap of roadmapCatalog) {
    const step = roadmap.steps[0];
    const group = step.groups[0];
    await visit(`/roadmaps/${roadmap.slug}#${step.id}/${group.id}`);
    await expect(page.getByRole('heading', { name: step.title, exact: true, level: 2 })).toBeVisible();
    await expect(page.locator(`[id="${step.id}/${group.id}"]`)).toHaveAttribute('aria-expanded', 'true');
    await expect(page.locator(`[id="${step.id}/${group.id}-content"]`).getByText(group.activity.practice, { exact: true })).toBeVisible();
    await expect(page.locator('meta[name="robots"]')).toHaveAttribute('content', /index, follow/);
    await expect(page.locator('link[rel="canonical"]')).toHaveAttribute('href', `${SITE_URL}/roadmaps/${roadmap.slug}`);
  }
  for (const pattern of thinking.patterns) {
    await visit(`/dsa/thinking/${pattern.id}`);
    await expect(page.locator('article h1')).toBeVisible();
    await expect(page.getByTestId('worked-example')).toBeVisible();
    await expect(page.locator('meta[name="robots"]')).toHaveAttribute('content', /index, follow/);
  }
  const tasks = [...linear, ...advanced].flatMap(item => item.taskIds);
  for (const id of tasks) {
    await visit(`/dsa/practice/${id}`);
    await expect(page.locator('article h1')).toBeVisible();
    assert.notEqual((await page.locator('article h1').textContent()).trim(), 'Material not found');
    await expect(page.locator('meta[name="robots"]')).toHaveAttribute('content', 'noindex, nofollow');
  }
  await visit('/roadmaps/preview/forward-deployed-engineering#fde-04/ai-workflow');
  await expect(page).toHaveURL(/\/roadmaps\/forward-deployed-engineering#fde-04\/ai-workflow$/);
  await expect(page.getByRole('button', { name: /^AI-focused workflow/ })).toHaveAttribute('aria-expanded', 'true');
  await page.setViewportSize({ width: 390, height: 844 });
  await visit('/roadmaps/frontend#javascript-core/functions-and-scope');
  await page.getByText(/^All steps/).click();
  await page.getByRole('link', { name: 'HTML Basics', exact: true }).click();
  await expect(page.getByRole('heading', { name: 'HTML Basics', exact: true })).toBeFocused();
  await page.getByText(/^All steps/).click();
  await page.getByText(/^All steps/).click();
  assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1));
  await page.evaluate(() => window.scrollTo({ top: 0, behavior: 'instant' }));
  await page.screenshot({ path: path.join(output, 'roadmap-mobile.png'), fullPage: true });
  assert.deepEqual(errors, []);
  assert.deepEqual(writes, []);
  console.log(`PASS: ${roadmapCatalog.length} public roadmaps, ${thinking.patterns.length} guides, ${tasks.length} tasks, preview alias, mobile/focus, SEO and zero page errors/progress writes.`);
} finally {
  await browser?.close();
  await new Promise(resolve => server.httpServer.close(resolve));
}
