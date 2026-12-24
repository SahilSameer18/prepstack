import { test, expect } from '@playwright/test';
import path from 'node:path';

const GUIDE = '/dsa/thinking/inward-pointers';
const TASK = '/dsa/practice/dev-dsa-check-001';
const screenshots = path.resolve(import.meta.dirname, '../../.tmp/phase41');

async function checkWidths(page) {
  for (const width of [320, 390, 768, 1366]) {
    await page.setViewportSize({ width, height: 900 });
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 2)).toBe(true);
    expect(await page.locator('article p').evaluateAll((nodes) => nodes.filter((node) => node.clientWidth > 0 && node.scrollWidth > node.clientWidth + 2).map((node) => node.textContent.slice(0, 80)))).toEqual([]);
  }
}

test('pattern and topic browsing share a guide and have useful empty/planned/missing states', async ({ page }) => {
  await page.goto('/dsa/thinking');
  await expect(page.getByRole('heading', { name: 'Understand the choice.' })).toBeVisible();
  await expect(page.getByRole('status').filter({ hasText: '35 pattern families' })).toBeVisible();
  await checkWidths(page);
  await page.getByRole('link', { name: 'Sheet topics', exact: true }).click();
  await expect(page.getByRole('status').filter({ hasText: '87 topic sections' })).toBeVisible();
  await page.getByRole('combobox', { name: 'Sheet', exact: true }).click();
  await page.getByRole('option', { name: 'Blind 75 DSA Sheet' }).click();
  await page.getByRole('searchbox').fill('two pointers');
  await expect(page.getByRole('heading', { name: 'Two Pointers', exact: true })).toBeVisible();
  await page.getByRole('link', { name: 'Two pointers moving towards each other', exact: true }).click();
  await expect(page).toHaveURL(new RegExp(GUIDE + '$'));
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Two pointers moving towards each other');
  await page.getByRole('link', { name: 'Reading a problem and tracing code', exact: true }).click();
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Reading a problem and tracing code');
  await page.goto('/dsa/thinking/heaps');
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Heaps: Top-K, merging and two heaps');
  await page.goto('/dsa/thinking/not-a-pattern');
  await expect(page.getByRole('heading', { name: 'Material not found' })).toBeVisible();
  await page.goto('/dsa/thinking?view=topics&sheet=unknown');
  await expect(page.getByRole('heading', { name: 'No matches' })).toBeVisible();
  await page.getByRole('button', { name: 'Clear filters', exact: true }).last().click();
  await expect(page.getByRole('status').filter({ hasText: '87 topic sections' })).toBeVisible();
});

test('worked trace, partial decision and Java are keyboard usable and fit four widths', async ({ page }) => {
  const errors = [];
  page.on('pageerror', (error) => errors.push(error.message));
  await page.goto(GUIDE);
  const summary = page.locator('summary').filter({ hasText: 'Open a worked example' });
  const worked = summary.locator('..');
  await summary.focus();
  await page.keyboard.press('Enter');
  await expect(worked.getByText('Step 1 of 3.', { exact: false })).toBeVisible();
  await worked.getByRole('button', { name: 'Next step', exact: true }).focus();
  await page.keyboard.press('Space');
  await expect(worked.getByText('Step 2 of 3.', { exact: false })).toBeVisible();
  await worked.getByRole('button', { name: 'Next step', exact: true }).click();
  await expect(worked.getByRole('button', { name: 'Next step', exact: true })).toBeDisabled();
  await page.getByRole('button', { name: /Move right leftwards/ }).click();
  await expect(page.getByText('This is a reasoning-choice check, not a test of your Java implementation.', { exact: false })).toBeVisible();
  await expect(page.getByText('You got 1 of 1 right.')).toHaveCount(0);
  await page.locator('summary').filter({ hasText: 'Compare with Java' }).click();
  await expect(worked.locator('pre')).toContainText('static int[] findPair');
  await checkWidths(page);
  const code = worked.locator('pre');
  expect(await code.evaluate((node) => { node.scrollLeft = node.scrollWidth; return node.scrollWidth <= node.clientWidth + 2 || node.scrollLeft > 0; })).toBe(true);
  await page.setViewportSize({ width: 390, height: 900 });
  await page.screenshot({ path: path.join(screenshots, 'guide-390.png'), fullPage: true });
  await page.setViewportSize({ width: 1366, height: 900 });
  await page.screenshot({ path: path.join(screenshots, 'guide-1366.png'), fullPage: true });
  expect(errors).toEqual([]);
});

test('neutral practice hides clues, tracks help and never writes progress', async ({ page }) => {
  const personalCalls = [];
  page.on('request', (request) => {
    if (/\/api\/(learning|plan|user|problem-notes|sheets\/[^/]+\/progress)/.test(request.url())) personalCalls.push(request.url());
  });
  await page.goto(TASK);
  await expect(page.getByRole('heading', { name: 'Find two positions', exact: true })).toBeVisible();
  await expect(page).toHaveTitle('DSA thinking and practice | PrepStack');
  await expect(page.locator('article')).not.toContainText(/two pointers|inward|3 \+ 8 = 11|Positions \[1, 2\]/i);
  await expect(page.getByRole('link', { name: 'Open the related guide' })).toHaveCount(0);
  await expect(page.getByRole('radio', { name: 'Not sure' })).toBeChecked();
  await page.getByRole('radio', { name: 'First time, as far as I remember' }).check();
  await page.getByLabel('Your approach and test cases (optional)').fill('I will compare candidates and check repeated values.');
  await page.getByRole('button', { name: 'Show next hint' }).focus();
  await page.keyboard.press('Enter');
  await expect(page.getByRole('heading', { name: 'Clarify the output' })).toBeVisible();
  await expect(page.getByText('Hints or a related guide were opened in this preview visit.', { exact: true })).toBeVisible();
  await page.getByRole('button', { name: 'Compare my approach' }).focus();
  await page.keyboard.press('Enter');
  await expect(page.getByRole('heading', { name: 'Compare and self-review' })).toBeVisible();
  await expect(page.getByRole('heading', { name: 'Compare and self-review' })).toBeFocused();
  await page.getByRole('checkbox').first().check();
  await checkWidths(page);
  await page.setViewportSize({ width: 390, height: 900 });
  await page.screenshot({ path: path.join(screenshots, 'practice-390.png'), fullPage: true });
  await page.getByRole('button', { name: 'Try again with help history kept' }).click();
  await expect(page.getByRole('heading', { name: 'Find two positions', exact: true })).toBeFocused();
  await expect(page.getByLabel('Your approach and test cases (optional)')).toHaveValue('');
  await page.getByRole('radio', { name: 'First time, as far as I remember' }).check();
  await expect(page.getByText('The answer was already opened in this preview visit.', { exact: true })).toBeVisible();
  expect(personalCalls).toEqual([]);
});

test('guide exposure survives navigation and cannot become independent through a retry', async ({ page }) => {
  await page.goto(GUIDE);
  await page.getByRole('link', { name: 'Try a practice task' }).click();
  await expect(page.getByText('Hints or a related guide were opened in this preview visit.', { exact: true })).toBeVisible();
  await page.getByRole('radio', { name: 'First time, as far as I remember' }).check();
  await page.getByRole('button', { name: 'Compare my approach' }).click();
  await page.getByRole('link', { name: 'Open the related guide' }).click();
  await page.getByRole('link', { name: 'Try a practice task' }).click();
  await expect(page.getByText('The answer was already opened in this preview visit.', { exact: true })).toBeVisible();
  await page.getByRole('button', { name: 'Compare my approach' }).click();
  await page.getByRole('link', { name: 'Check a changed condition' }).click();
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Check a changed condition');
  await expect(page.locator('article')).not.toContainText('5 + 7 = 12');
  await expect(page.getByLabel('Your approach and test cases (optional)')).toHaveValue('');
  await page.getByRole('button', { name: 'Compare my approach' }).click();
  await expect(page.locator('article')).toContainText('5 + 7 = 12');
});

test('mobile help dropdown closes, restores focus and works after scrolling', async ({ browser }) => {
  const context = await browser.newContext({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true, reducedMotion: 'reduce' });
  const page = await context.newPage();
  await page.goto('http://localhost:5175' + TASK);
  const trigger = page.getByRole('combobox', { name: 'Where are you stuck? (optional)' });
  await trigger.scrollIntoViewIfNeeded();
  await trigger.tap();
  await expect(page.getByRole('listbox')).toBeVisible();
  await page.getByRole('option', { name: 'Choosing tests' }).tap();
  await expect(page.getByRole('listbox')).toHaveCount(0);
  await expect(page.getByRole('status').filter({ hasText: 'Try a smallest input' })).toBeVisible();
  await trigger.tap();
  await page.keyboard.press('Escape');
  await expect(page.getByRole('listbox')).toHaveCount(0);
  await expect(trigger).toBeFocused();
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 2)).toBe(true);
  await context.close();
});

test('slow content shows a loading state and a missing task cannot show a previous answer', async ({ page }) => {
  await page.route('**/content/developmentGuide*', async (route) => {
    await new Promise((resolve) => setTimeout(resolve, 800));
    await route.continue();
  });
  await page.goto(TASK, { waitUntil: 'domcontentloaded' });
  await expect(page.getByText('Opening the practice material…')).toBeVisible();
  await expect(page.getByRole('heading', { name: 'Find two positions', exact: true })).toBeVisible();
  await page.goto('/dsa/practice/not-a-task');
  await expect(page.getByRole('heading', { name: 'Material not found' })).toBeVisible();
  await expect(page.locator('main')).not.toContainText('One valid answer is positions');
});

test('failed content offers a working retry', async ({ page }) => {
  let fail = true;
  await page.route('**/content/developmentGuide*', async (route) => {
    if (fail) await route.abort();
    else await route.continue();
  });
  await page.goto(TASK);
  await expect(page.getByRole('heading', { name: 'This material could not load' })).toBeVisible();
  fail = false;
  await page.getByRole('button', { name: /try again|retry/i }).click();
  await expect(page.getByRole('heading', { name: 'Find two positions', exact: true })).toBeVisible();
});

test('the library, guide and practice remain readable in both themes', async ({ browser }) => {
  for (const colorScheme of ['light', 'dark']) {
    const context = await browser.newContext({ colorScheme, reducedMotion: 'reduce' });
    const page = await context.newPage();
    const errors = [];
    page.on('pageerror', (error) => errors.push(error.message));
    for (const route of ['/dsa/thinking', GUIDE, TASK]) {
      await page.goto('http://localhost:5175' + route);
      await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
      expect(await page.evaluate(() => document.documentElement.dataset.theme)).toBe(colorScheme);
      await checkWidths(page);
      if (colorScheme === 'dark') {
        await page.screenshot({ path: path.join(screenshots, route === GUIDE ? 'guide-dark-1366.png' : route === TASK ? 'practice-dark-1366.png' : 'library-dark-1366.png'), fullPage: true });
      }
    }
    expect(errors).toEqual([]);
    await context.close();
  }
});
