import { test, expect } from '@playwright/test';
import { createRequire } from 'node:module';
import path from 'node:path';

const require = createRequire(import.meta.url);
const manifest = require('../src/pages/dsaThinking/content/advanced/manifest.json');
const { loadGuides } = require('../../docs/content/checks/dsa-advanced-check.cjs');
const screenshots = path.resolve(import.meta.dirname, '../../.tmp/phase4344/screenshots');

async function fits(page) {
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 2)).toBe(true);
  expect(await page.locator('article p, article dd').evaluateAll(nodes => nodes.filter(node => node.clientWidth > 0 && node.scrollWidth > node.clientWidth + 2).map(node => node.textContent.slice(0, 80)))).toEqual([]);
}

// Exercise every authored destination. These assertions check presentation and
// self-review boundaries; the separate Java checker checks algorithm results.
for (const entry of manifest) {
  test(`${entry.patternId}: every variation and all three neutral tasks`, async ({ page }) => {
    const guide = (await loadGuides()).find(item => item.patternId === entry.patternId);
    const errors = [], personalCalls = [];
    page.on('pageerror', error => errors.push(error.message));
    page.on('request', request => {
      if (/\/api\/(learning|plan|user|problem-notes|sheets\/[^/]+\/progress)/.test(request.url())) personalCalls.push(request.url());
    });
    await page.goto(`/dsa/thinking/${entry.patternId}`);
    await expect(page.getByRole('heading', { level: 1 })).toHaveText(guide.title);
    await page.locator('summary').filter({ hasText: 'Open a worked example' }).click();
    await page.locator('summary').filter({ hasText: 'Compare with Java' }).click();
    await expect(page.locator('summary').filter({hasText: 'Open a worked example'}).locator('..').locator('pre')).toHaveText(guide.example.code);
    await page.getByRole('button').filter({ hasText: guide.partial.options[guide.partial.answer] }).click();
    await expect(page.getByText('You got 1 of 1 right.')).toHaveCount(0);
    for (const width of [320, 390, 768, 1366]) {
      await page.setViewportSize({ width, height: 900 });
      await fits(page);
    }
    for (const [index, unit] of guide.subpatterns.entries()) {
      await page.setViewportSize({ width: index % 2 ? 1366 : 320, height: 900 });
      const details = page.locator(`#subpattern-${unit.id}`);
      await details.locator(':scope > summary').focus();
      await page.keyboard.press('Enter');
      await expect(details).toHaveAttribute('open', '');
      await expect(details.getByText(unit.why, { exact: true })).toBeVisible();
      if (index > 0) {
        await details.locator('summary').filter({ hasText: 'Compare this variation with Java' }).click();
        await expect(details.locator('pre')).toHaveText(unit.example.code);
        const next = details.getByRole('button', { name: 'Next step', exact: true });
        for (let step = 1; step < unit.example.trace.steps.length; step++) await next.click();
        await expect(next).toBeDisabled();
      }
      await fits(page);
      if (entry.patternId === 'variable-window' && unit.id === 'last-seen-jump') {
        await page.screenshot({ path: path.join(screenshots, 'last-seen-320.png'), fullPage: true });
      }
      await details.locator(':scope > summary').click();
    }
    if (entry.patternId === 'tree-dfs') {
      await page.setViewportSize({ width: 390, height: 900 });
      await page.screenshot({ path: path.join(screenshots, 'hashing-390.png'), fullPage: true });
    }
    for (const [index, task] of guide.tasks.entries()) {
      await page.goto(`/dsa/practice/${task.id}`);
      await expect(page.getByRole('heading', { level: 1 })).toHaveText(task.title);
      await expect(page.getByRole('link', { name: 'Open the related guide' })).toHaveCount(0);
      await expect(page.getByText(task.answer.explanation, { exact: true })).toHaveCount(0);
      await page.setViewportSize({ width: [320, 768, 1366][index], height: 900 });
      await fits(page);
      await page.getByRole('button', { name: 'Compare my approach', exact: true }).click();
      await expect(page.getByRole('heading', { name: 'Compare and self-review' })).toBeFocused();
      await expect(page.getByText(task.answer.explanation, { exact: true })).toBeVisible();
      await expect(page.locator(`a[href="/dsa/practice/${guide.tasks[(index + 1) % 3].id}"]`)).toBeVisible();
      await fits(page);
    }
    expect(errors).toEqual([]);
    expect(personalCalls).toEqual([]);
  });
}
