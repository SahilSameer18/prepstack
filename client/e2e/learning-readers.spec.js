import { test, expect } from '@playwright/test';
import path from 'node:path';

const shots = path.resolve('../.tmp/reading-ui');
const API = 'http://localhost:3100';

test('Notes, Thinking and Sheets directory frames share the same alignment', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  const positions = [];
  for (const route of ['/notes', '/dsa/thinking', '/dsa']) {
    await page.goto(route);
    const title = page.getByRole('heading', { level: 1 });
    await expect(title).toBeVisible();
    positions.push((await title.boundingBox()).x);
  }
  expect(Math.max(...positions) - Math.min(...positions)).toBeLessThanOrEqual(1);
  await page.goto('/dsa/thinking');
  await page.screenshot({ path: path.join(shots, 'thinking-directory-desktop.png') });
  await page.setViewportSize({ width: 390, height: 844 });
  await page.screenshot({ path: path.join(shots, 'thinking-directory-mobile.png') });
});

test('Notes place diagrams with concepts across five subjects and retain mobile navigation and try-first checks', async ({ page }) => {
  const errors = [];
  page.on('pageerror', error => errors.push(error.message));
  await page.setViewportSize({ width: 390, height: 844 });
  for (const subject of ['os', 'dbms', 'cn', 'oops', 'hld']) {
    const notes = (await (await page.request.get(`${API}/api/notes/${subject}`)).json()).data;
    const section = notes.sections[0];
    await page.goto(`/notes/${subject}/${section.id}`);
    await expect(page.getByRole('heading', { level: 1 })).toHaveText(section.title);
    await expect(page.locator('.notes-topic')).toHaveCount(section.topics.length);
    await expect(page.locator('.notes-topic figure')).toHaveCount(section.diagrams?.length || 0);
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1)).toBe(true);
  }
  await page.goto('/notes/dbms/dbms-introduction');
  const outline = page.locator('.notes-mobile-outline');
  await outline.locator('summary').focus();
  await page.keyboard.press('Enter');
  await expect(outline).toHaveAttribute('open', '');
  await outline.getByRole('link', { name: 'Tiers, users and the administrator', exact: true }).click();
  await expect(page).toHaveURL(/#topic-tiers-users-and-the-administrator$/);
  const answer = page.locator('.reading-answer').first();
  await expect(answer.locator('p').first()).not.toBeVisible();
  await answer.locator('summary').focus();
  await page.keyboard.press('Enter');
  await expect(answer.locator('p').first()).toBeVisible();
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto('/notes/dbms/dbms-er-model#topic-from-an-er-diagram-to-tables');
  await expect(page.getByRole('navigation', { name: 'On this page' }).locator('[aria-current="location"]')).toHaveText('From an ER diagram to tables');
  await page.screenshot({ path: path.join(shots, 'notes-desktop-light.png') });
  await page.setViewportSize({ width: 390, height: 844 });
  await page.screenshot({ path: path.join(shots, 'notes-mobile-light.png') });
  await page.goto('/notes/os/os-processes#diagrams');
  await expect(page.locator('#diagrams figure')).toBeVisible();
  await expect.poll(async () => (await page.locator('#diagrams').boundingBox()).y).toBeGreaterThanOrEqual(100);
  expect(errors).toEqual([]);
});

test('dense Notes code, sources and warm dark reader fit wide and narrow screens', async ({ page }) => {
  await page.addInitScript(() => localStorage.setItem('prepstack-theme', 'dark'));
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto('/notes/oops/oops-design-patterns');
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark');
  await expect(page.locator('.reading-code pre').first()).toBeVisible();
  await expect(page.locator('.reading-code pre').first()).toContainText('class LazyUnsafe');
  await page.screenshot({ path: path.join(shots, 'notes-desktop-dark.png') });
  await page.getByText('Sources and review', { exact: true }).click();
  await expect(page.getByRole('link', { name: 'Java Language Specification: classes' })).toBeVisible();
  for (const width of [320, 768, 1440]) {
    await page.setViewportSize({ width, height: 900 });
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1)).toBe(true);
    expect(await page.locator('.reading-code pre').first().evaluate(node => {
      node.scrollLeft = node.scrollWidth;
      return node.scrollWidth <= node.clientWidth + 1 || node.scrollLeft > 0;
    })).toBe(true);
  }
  expect(await page.locator('body').evaluate(node => getComputedStyle(node).backgroundColor)).not.toBe('rgb(0, 0, 0)');
});

test('all five sheets preserve signed-out filters and do not write personal progress', async ({ page }) => {
  const personal = [];
  page.on('request', request => {
    if (/\/api\/(problem-notes|plan|sheets\/[^/]+\/progress)/.test(request.url())) personal.push(request.method() + ' ' + request.url());
  });
  await page.setViewportSize({ width: 390, height: 844 });
  for (const slug of ['blind-75', 'love-babbar', 'striver-a2z', 'striver-sde', 'neetcode-150']) {
    await page.goto(`/dsa/${slug}`);
    await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
    await page.getByRole('textbox', { name: 'Search problems' }).fill('no-match-9293');
    await expect(page.getByText('No problems match these filters')).toBeVisible();
    await page.getByRole('button', { name: 'Clear filters' }).click();
    await page.getByRole('button', { name: 'Start the first problem' }).click();
    await expect(page.getByTitle('Mark as solved').first()).toBeVisible();
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1)).toBe(true);
  }
  await page.getByTitle('Mark as solved').first().click();
  await expect(page.getByTestId('sign-in-notice')).toBeVisible();
  expect(personal).toEqual([]);
});

test('signed-in sheet progress survives reader visits and reloads; reduced motion stays still', async ({ page }) => {
  const suffix = Date.now();
  const account = await page.request.post(`${API}/api/auth/register`, { data: { username: `reader_${suffix}`, email: `reader_${suffix}@example.com`, password: 'Passw0rdX' } });
  expect(account.status()).toBe(201);
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/dsa/blind-75');
  await page.getByRole('button', { name: 'Start the first problem' }).click();
  await page.getByTitle('Mark as solved').first().click();
  await expect(page.getByTitle('Mark as unsolved').first()).toBeVisible();
  await expect.poll(async () => (await (await page.request.get(`${API}/api/sheets/blind-75/progress`)).json()).data.solvedProblems.length).toBe(1);
  await page.goto('/dsa/thinking/inward-pointers');
  await expect(page.getByTestId('worked-example')).toBeVisible();
  expect(await page.locator('.trace-position').first().evaluate(node => getComputedStyle(node).transitionDuration)).toBe('0s');
  await expect(page.getByRole('navigation', { name: 'Study topics' })).toBeVisible();
  await expect(page.getByRole('navigation', { name: 'On this page' })).toBeVisible();
  await page.screenshot({ path: path.join(shots, 'thinking-desktop-light.png') });
  await page.setViewportSize({ width: 390, height: 844 });
  await page.locator('summary', { hasText: 'In this guide' }).click();
  await page.getByRole('navigation', { name: 'In this guide' }).getByRole('link', { name: 'Walk through an example' }).click();
  await expect(page.getByRole('heading', { name: 'Worked example', exact: true })).toBeInViewport();
  await page.screenshot({ path: path.join(shots, 'thinking-mobile-light.png') });
  await page.goto('/notes/cn/cn-basics');
  await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
  await page.goto('/dsa/blind-75');
  await page.getByRole('button', { name: 'Continue where you left off' }).click();
  await expect(page.getByTitle('Mark as unsolved').first()).toBeVisible();
});
