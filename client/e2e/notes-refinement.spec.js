import { test, expect } from '@playwright/test';
import fs from 'node:fs';

const lessons = JSON.parse(fs.readFileSync('src/data/notesLessons.json', 'utf8'));
const folder = '../.tmp/notes92/screens';
test.use({ video: 'on' });

test('Engineering Library keeps five real subjects, themed responsive art and controlled search states', async ({ page }) => {
  fs.mkdirSync(folder, { recursive: true });
  for (const theme of ['light', 'dark']) {
    await page.addInitScript(value => localStorage.setItem('prepstack-theme', value), theme);
    for (const width of [1440, 768, 390]) {
      await page.setViewportSize({ width, height: 900 });
      await page.goto('/notes');
      await expect(page.getByRole('heading', { level: 1 })).toHaveText('Understand how software works.');
      await expect(page.locator('html')).toHaveAttribute('data-theme', theme);
      await expect(page.locator('.notes-atlas-entry')).toHaveCount(5);
      for (const slug of ['dbms', 'os', 'cn', 'oops', 'hld']) await expect(page.locator(`.notes-atlas-entry[href="/notes/${slug}"]`)).toBeVisible();
      expect(await page.evaluate(() => document.documentElement.scrollWidth > innerWidth)).toBe(false);
      await page.screenshot({ path: `${folder}/library-${theme}-${width}.png`, fullPage: true });
    }
  }
  await page.route('**/api/knowledge/search?**', async route => {
    const q = new URL(route.request().url()).searchParams.get('q');
    if (q === 'fail') return route.fulfill({ status: 503, json: { message: 'Unavailable' } });
    if (q === 'older') await new Promise(resolve => setTimeout(resolve, 500));
    return route.fulfill({ json: { data: { results: q === 'empty' ? [] : [{ sourceType: 'notes', subject: 'DBMS', title: q === 'older' ? 'Old response' : 'Current response', snippet: 'Example result', sectionId: 'dbms-er-model', url: '/notes/dbms/dbms-er-model' }] } } });
  });
  const search = page.getByRole('searchbox', { name: 'Search CS Notes concepts' });
  await search.fill('older'); await search.press('Enter');
  await search.fill('current'); await search.press('Enter');
  await expect(page.getByText('Current response', { exact: true })).toBeVisible();
  await expect(page.getByText('Old response', { exact: true })).toHaveCount(0);
  await search.fill('empty'); await search.press('Enter');
  await expect(page.getByText('No matching topics. Try another phrase or browse a subject.')).toBeVisible();
  await search.fill('fail'); await search.press('Enter');
  await expect(page.getByRole('button', { name: 'Try search again' })).toBeVisible();
  await page.getByRole('button', { name: /Clear search/ }).click();
  await expect(page.locator('.notes-atlas-entry')).toHaveCount(5);
});

test('all six causal examples check predictions explicitly and keep deterministic traces and alternatives', async ({ page }) => {
  test.setTimeout(90000);
  const writes = [];
  page.on('request', request => { if (request.method() !== 'GET' && /\/api\/(learning|plan|problem-notes|sheets\/[^/]+\/progress)/.test(request.url())) writes.push(request.url()); });
  for (const lesson of lessons) {
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto(`/notes/${lesson.sectionId.split('-')[0]}/${lesson.sectionId}#lesson-${lesson.id}`);
    const plate = page.locator(`#lesson-${lesson.id}`);
    await expect(plate.getByRole('heading', { name: lesson.title })).toBeVisible();
    await expect(plate.locator('tbody tr')).toHaveCount(1);
    const wrong = (lesson.prediction.answer + 1) % lesson.prediction.options.length;
    await plate.getByRole('radio', { name: lesson.prediction.options[wrong], exact: true }).check();
    await expect(plate.locator('[role="status"]')).toHaveCount(0);
    await plate.getByRole('button', { name: 'Check my prediction' }).click();
    await expect(plate.getByRole('status')).toContainText('Not quite.');
    for (let i = 1; i < lesson.steps.length; i++) await plate.getByRole('button', { name: 'Next', exact: true }).click();
    await expect(plate.locator('tbody tr').last()).toContainText(lesson.steps.at(-1).cells.at(-1));
    await expect(plate.getByRole('button', { name: 'Next', exact: true })).toBeDisabled();
    if (lesson.id === 'dbms-lost-update') await plate.screenshot({ path: `${folder}/lost-update-complete.png` });
    await plate.getByRole('button', { name: lesson.alternative.title }).click();
    await expect(plate.locator('tbody tr')).toHaveCount(1);
    for (let i = 1; i < lesson.alternative.steps.length; i++) await plate.getByRole('button', { name: 'Next', exact: true }).click();
    await expect(plate.locator('tbody tr').last()).toContainText(lesson.alternative.steps.at(-1).cells.at(-1));
    await plate.getByRole('button', { name: 'Replay', exact: true }).click();
    await expect(plate.locator('tbody tr')).toHaveCount(1);
    await page.setViewportSize({ width: 390, height: 844 });
    expect(await page.evaluate(() => document.documentElement.scrollWidth > innerWidth)).toBe(false);
  }
  expect(writes).toEqual([]);
});

test('reader keeps inline diagrams, keyboard outlines, explicit quiz checking and code copy', async ({ page }) => {
  await page.addInitScript(() => {
    localStorage.setItem('prepstack-theme', 'dark');
    Object.defineProperty(navigator, 'clipboard', { value: { writeText: async text => { window.__notesCopied = text; } } });
  });
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto('/notes/dbms/dbms-er-model#topic-from-an-er-diagram-to-tables');
  await expect(page.getByRole('navigation', { name: 'On this page' }).locator('[aria-current="location"]')).toHaveText('From an ER diagram to tables');
  await page.getByRole('button', { name: 'In this section ↓' }).click();
  await expect(page.getByRole('dialog', { name: 'In this section' })).toBeVisible();
  await page.keyboard.press('Escape');
  await expect(page.getByRole('button', { name: 'In this section ↓' })).toBeFocused();
  await page.goto('/notes/dbms/dbms-introduction#quiz');
  const quiz = page.locator('#quiz + p + div');
  await quiz.getByRole('button', { name: /^A / }).first().click();
  await expect(quiz.getByRole('status')).toHaveCount(0);
  await quiz.getByRole('button', { name: 'Check answer', exact: true }).first().click();
  await expect(quiz.getByRole('status').first()).toBeVisible();
  await page.goto('/notes/oops/oops-design-patterns');
  await page.getByRole('button', { name: 'Copy java example', exact: false }).first().click();
  expect(await page.evaluate(() => window.__notesCopied)).toContain('class LazyUnsafe');
  await page.screenshot({ path: `${folder}/reader-dark-code.png` });
  await page.setViewportSize({ width: 390, height: 844 });
  await page.getByRole('button', { name: 'Sections', exact: true }).click();
  await expect(page.getByRole('dialog', { name: 'Sections' })).toBeVisible();
  await page.keyboard.press('Escape');
  await expect(page.getByRole('button', { name: 'Sections', exact: true })).toBeFocused();
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.screenshot({ path: `${folder}/reader-mobile-dark.png` });
  expect(await page.evaluate(() => document.documentElement.scrollWidth > innerWidth)).toBe(false);
});
