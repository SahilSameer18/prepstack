import { test, expect } from '@playwright/test';
import fs from 'node:fs';

const paths = JSON.parse(fs.readFileSync(new URL('../src/data/roadmapPreview.json', import.meta.url), 'utf8')).paths;

const frontend = '/roadmaps/preview/frontend#javascript-core';

for (const width of [320, 390, 768, 1024, 1440]) {
  test(`topic groups remain readable at ${width}px`, async ({ page }, testInfo) => {
    await page.setViewportSize({ width, height: 900 });
    const writes = [];
    page.on('request', request => {
      if (request.method() !== 'GET' && /\/api\/(plan|learning|sheets)/.test(request.url())) writes.push(request.url());
    });
    await page.goto(frontend);
    await expect(page.getByRole('heading', { name: 'JavaScript Core', exact: true })).toBeVisible();
    const functions = page.getByRole('button', { name: /^Functions and scope/ });
    await functions.click();
    await expect(functions).toHaveAttribute('aria-expanded', 'true');
    await expect(page.getByText('A function retaining access to the scope where it was created.', { exact: true })).toBeVisible();
    await page.getByRole('button', { name: /^Arrays and objects/ }).click();
    await expect(functions).toHaveAttribute('aria-expanded', 'false');
    await expect(page.getByText('Reference behavior', { exact: true })).toBeVisible();
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1)).toBe(true);
    expect(await page.getByRole('main').count()).toBe(1);
    expect(writes).toEqual([]);
    await page.screenshot({ path: testInfo.outputPath(`roadmap-${width}.png`), fullPage: true });
  });
}

test('keyboard disclosure, prerequisite navigation and direct links work', async ({ page }) => {
  await page.goto(frontend + '/functions-and-scope');
  const functions = page.getByRole('button', { name: /^Functions and scope/ });
  await expect(functions).toHaveAttribute('aria-expanded', 'true');
  await functions.focus();
  await page.keyboard.press('Enter');
  await expect(functions).toHaveAttribute('aria-expanded', 'false');
  await expect(functions).toBeFocused();
  await page.keyboard.press('Space');
  await expect(functions).toHaveAttribute('aria-expanded', 'true');
  const first = page.getByRole('link', { name: 'HTML Basics', exact: true }).last();
  await first.focus();
  await page.keyboard.press('Enter');
  await expect(page.getByRole('heading', { name: 'HTML Basics', exact: true })).toBeFocused();
  await page.goBack();
  await expect(page.getByRole('heading', { name: 'JavaScript Core', exact: true })).toBeVisible();
});

test('mobile milestone picker and touch toggles stay in place after scrolling', async ({ browser }) => {
  const context = await browser.newContext({ viewport: { width: 390, height: 844 }, hasTouch: true, isMobile: true });
  const page = await context.newPage();
  await page.goto(frontend);
  await page.getByLabel('Choose a milestone').selectOption('react-advanced');
  await expect(page.getByRole('heading', { name: 'React Advanced', exact: true })).toBeVisible();
  const button = page.getByRole('button', { name: /^TypeScript bridge/ });
  await button.scrollIntoViewIfNeeded();
  await button.tap();
  await expect(button).toHaveAttribute('aria-expanded', 'true');
  await button.tap();
  await expect(button).toHaveAttribute('aria-expanded', 'false');
  await expect(button).toBeInViewport();
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1)).toBe(true);
  await context.close();
});

test('all 16 previews retain explicit candidate status and FDE AI is optional', async ({ page }) => {
  await page.goto('/roadmaps/preview');
  await expect(page.locator('main a[href^="/roadmaps/preview/"]')).toHaveCount(16);
  await expect(page).toHaveTitle('Roadmap topic preview | PrepStack');
  await expect(page.locator('meta[name="robots"]')).toHaveAttribute('content', 'noindex, nofollow');
  await expect(page.locator('link[rel="canonical"]')).toHaveCount(0);
  await page.getByRole('link', { name: /Forward Deployed Engineering/ }).click();
  await expect(page.getByText('Candidate path · Curriculum preview', { exact: true })).toBeVisible();
  await page.goto('/roadmaps/preview/forward-deployed-engineering#fde-04/ai-workflow');
  await expect(page.getByRole('button', { name: /^AI-focused workflow/ })).toHaveAttribute('aria-expanded', 'true');
  await expect(page.getByText('Before this group: AI application foundations.', { exact: true })).toBeVisible();
  await expect(page.getByRole('button', { name: /^AI-focused workflow/ })).toContainText('Optional');
  await page.getByRole('button', { name: /^Conventional integration/ }).click();
  await expect(page.getByText('Workflow rules', { exact: true })).toBeVisible();
  await expect(page.getByRole('button', { name: /^Conventional integration/ })).not.toContainText('Optional');
});

test('every path and all 127 milestones render with working topic disclosures', async ({ page }, testInfo) => {
  test.setTimeout(180000);
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.addInitScript(() => localStorage.setItem('prepstack-theme', 'dark'));
  const errors = [];
  page.on('pageerror', error => errors.push(error.message));
  let visited = 0;
  for (const [index, path] of paths.entries()) {
    await page.setViewportSize({ width: index % 2 ? 390 : 1440, height: 900 });
    for (const milestone of path.milestones) {
      await page.goto(`/roadmaps/preview/${path.slug}#${milestone.id}`);
      await expect(page.getByRole('heading', { name: milestone.title, exact: true, level: 2 })).toBeVisible();
      const first = page.locator('button[aria-controls]').filter({ hasText: milestone.groups[0].title }).first();
      await first.click();
      await expect(first).toHaveAttribute('aria-expanded', 'true');
      expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1)).toBe(true);
      visited++;
    }
  }
  expect(visited).toBe(127);
  expect(errors).toEqual([]);
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark');
  await page.goto('/roadmaps/preview/forward-deployed-engineering#fde-04/ai-workflow');
  await expect(page.getByText('Before this group: AI application foundations.', { exact: true })).toBeVisible();
  await page.screenshot({ path: testInfo.outputPath('fde-dark.png'), fullPage: true });
});

test('legacy links, unknown fragments, unknown candidates and reduced motion are safe', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/roadmaps/0#javascript-core');
  const preview = page.getByRole('link', { name: 'Preview topic groups', exact: true });
  await expect(preview).toHaveAttribute('href', '/roadmaps/preview/frontend#javascript-core');
  await preview.click();
  await expect(page.getByRole('heading', { name: 'JavaScript Core', exact: true })).toBeVisible();
  await page.goto('/roadmaps/preview/frontend#%E0%A4%A');
  await expect(page.getByRole('heading', { name: 'Internet & Web Fundamentals', exact: true })).toBeVisible();
  await page.goto('/roadmaps/preview/missing');
  await expect(page.getByRole('heading', { name: /not found/i })).toBeVisible();
});

test('saved plan items are unchanged after reading a preview', async ({ page }) => {
  const id = Date.now();
  const account = await page.request.post('http://localhost:3100/api/auth/register', {
    data: { username: `road_${id}`, email: `road_${id}@example.com`, password: 'Passw0rdX' },
  });
  expect(account.status()).toBe(201);
  const created = await page.request.post('http://localhost:3100/api/plan', {
    data: { goalType: 'role', roadmapSlug: 'frontend', style: 'one-topic', weeks: 4, weekdayHours: 2, weekendHours: 2, restDay: null, subjects: [] },
  });
  expect(created.status()).toBe(201);
  const before = (await created.json()).data.plan;
  await page.goto(frontend + '/functions-and-scope');
  await expect(page.getByText('Closures', { exact: true })).toBeVisible();
  const after = await page.request.get('http://localhost:3100/api/plan');
  expect((await after.json()).data.plan.items).toEqual(before.items);
});
