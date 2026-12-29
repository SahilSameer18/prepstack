import { test, expect } from '@playwright/test';
import { readFileSync, readdirSync } from 'node:fs';

// Use the public source contracts to keep all 25 question checks in step with content.
const sourceDirectory = new URL('../../docs/content/sql/practice/', import.meta.url);
const packets = readdirSync(sourceDirectory)
  .filter(name => name.endsWith('.json'))
  .map(name => JSON.parse(readFileSync(new URL(name, sourceDirectory), 'utf8')))
  .sort((a, b) => a.exercise.order - b.exercise.order);
const sample = packets.find(({ exercise }) => exercise.slug === 'customers-without-orders') || packets[2];
const writes = new WeakMap();

async function noOverflow(page) {
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1)).toBe(true);
}

async function answersAbsent(page, packet) {
  const sql = await page.locator('.sql-exercise-body .sql-code code').allTextContents();
  for (const fixture of packet.fixtures) {
    if (fixture.sql) expect(sql).not.toContain(fixture.sql);
    for (const step of fixture.steps || []) {
      if (step.sql && step.sql !== fixture.setup) expect(sql).not.toContain(step.sql);
    }
  }
}

async function reveal(page) {
  await page.getByRole('navigation', { name: 'Exercise views' }).getByRole('button', { name: 'Solution', exact: true }).click();
  await expect(page.getByRole('dialog')).toBeVisible();
  await page.getByRole('button', { name: 'Reveal solution', exact: true }).click();
  await expect(page.getByRole('dialog')).toHaveCount(0);
  await expect(page.getByRole('heading', { name: 'One way to solve it' })).toBeVisible();
}

async function capture(page, name) {
  await expect(page.locator('.sql-module h1')).toBeVisible();
  await page.waitForFunction(() => {
    let element = document.querySelector('.sql-module h1');
    if (!element) return false;
    while (element) {
      if (Number(getComputedStyle(element).opacity) < 0.99) return false;
      element = element.parentElement;
    }
    return true;
  });
  await page.evaluate(() => document.fonts.ready);
  await page.screenshot({ path: test.info().outputPath(`${name}.png`), fullPage: true });
}

test.beforeEach(async ({ page }) => {
  writes.set(page, []);
  page.on('request', request => {
    if (new URL(request.url()).pathname.startsWith('/api/') && !['GET', 'HEAD', 'OPTIONS'].includes(request.method())) writes.get(page).push(`${request.method()} ${new URL(request.url()).pathname}`);
  });
  await page.route(url => ['fonts.googleapis.com', 'fonts.gstatic.com', 'accounts.google.com'].includes(url.hostname), route => route.abort());
  await page.route(url => url.pathname.startsWith('/api/'), route => route.fulfill({
    status: 401,
    headers: {
      'access-control-allow-origin': 'http://localhost:5176',
      'access-control-allow-credentials': 'true',
    },
    json: { message: 'Not signed in' },
  }));
});

test.afterEach(async ({ page }) => {
  expect(writes.get(page), 'Public practice must not write account data').toEqual([]);
});

test('all 25 public questions render their data without answers, errors or document overflow', async ({ page }) => {
  test.setTimeout(180000);
  expect(packets).toHaveLength(25);
  const errors = [];
  page.on('pageerror', error => errors.push(error.message));
  for (const width of [1440, 390, 320]) {
    await page.setViewportSize({ width, height: 940 });
    for (const packet of packets) {
      const { exercise } = packet;
      const base = packet.fixtures.find(item => item.id === exercise.baseCaseId);
      await page.goto(`/sql/practice/${exercise.slug}`);
      await expect(page.locator('.sql-exercise h1')).toHaveText(exercise.title);
      await expect(page.getByRole('heading', { name: 'Your task', exact: true })).toBeVisible();
      await expect(page.locator('.sql-exercise-body')).toContainText(exercise.task);
      await expect(page.locator('.sql-input-tables .sql-table-panel')).toHaveCount(base.inputTables.length);
      for (const table of base.inputTables) await expect(page.locator('.sql-input-tables')).toContainText(table.title);
      await answersAbsent(page, packet);
      await expect(page.locator('.sql-module')).not.toContainText('This example is unavailable');
      await expect(page.locator('.sql-module')).not.toContainText('Unexpected Application Error');
      await noOverflow(page);
    }
  }
  expect(errors).toEqual([]);
});

test('catalogue filters, pagination and an empty search are usable with keyboard and Back', async ({ page }) => {
  await page.goto('/sql/practice');
  const rows = page.locator('a.sql-exercise-row');
  await expect(rows).toHaveCount(10);
  await expect(rows.first().locator('.sql-index')).toHaveText('01');
  await page.getByRole('button', { name: 'Page 2', exact: true }).click();
  await expect(rows.first().locator('.sql-index')).toHaveText('11');
  await page.getByRole('button', { name: 'Page 3', exact: true }).click();
  await expect(rows).toHaveCount(5);
  await expect(rows.last().locator('.sql-index')).toHaveText('25');
  await page.goBack();
  await expect(rows.first().locator('.sql-index')).toHaveText('11');

  const level = page.getByRole('combobox', { name: 'Filter exercises by level' });
  await level.scrollIntoViewIfNeeded();
  await level.focus();
  await page.keyboard.press('Enter');
  await page.getByRole('option', { name: 'Advanced', exact: true }).click();
  await expect(rows).toHaveCount(8);
  await expect(page.getByRole('status')).toContainText('8 exercises');
  await level.click();
  await page.getByRole('option', { name: 'All levels', exact: true }).click();
  const topic = page.getByRole('combobox', { name: 'Filter exercises by topic' });
  await topic.click();
  await page.getByRole('option').nth(1).click();
  await expect(page).toHaveURL(/module=/);
  expect(await rows.count()).toBeGreaterThan(0);
  await topic.focus();
  await page.keyboard.press('Enter');
  await page.keyboard.press('Escape');
  await expect(topic).toBeFocused();
  await page.getByRole('searchbox', { name: 'Find an exercise' }).fill('no-such-sql-exercise-xyz');
  await expect(page.getByRole('heading', { name: 'No exercises match yet.' })).toBeVisible();
  await page.getByRole('button', { name: 'Clear filters' }).click();
  await expect(rows).toHaveCount(10);
  await expect(page.getByRole('searchbox')).toHaveValue('');
  await page.getByRole('searchbox').fill(packets[0].exercise.title);
  await expect(rows).toHaveCount(1);
  await expect(rows.first()).toContainText(packets[0].exercise.title);
});

test('hints are closed, progressive and preserved when returning from the question', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto(`/sql/practice/${sample.exercise.slug}`);
  await page.getByRole('button', { name: 'Hints', exact: true }).click();
  const hints = page.locator('.sql-practice-hints h3 button');
  await expect(hints).toHaveCount(sample.exercise.hints.length);
  await expect(hints.first()).toHaveAttribute('aria-expanded', 'false');
  await expect(hints.nth(1)).toBeDisabled();
  await expect(page.locator('#sql-hint-0')).toHaveCount(0);
  await hints.first().click();
  await expect(page.locator('#sql-hint-0')).toHaveText(sample.exercise.hints[0].body);
  await expect(hints.nth(1)).toBeEnabled();
  await hints.nth(1).click();
  await expect(page.locator('#sql-hint-1')).toHaveText(sample.exercise.hints[1].body);
  await answersAbsent(page, sample);
  await page.getByRole('button', { name: 'Back to the question' }).click();
  await expect(page.getByRole('heading', { name: 'Your task', exact: true })).toBeFocused();
  await page.goBack();
  await expect(page.locator('#sql-hint-0')).toBeVisible();
  await noOverflow(page);
});

test('solution confirmation supports cancel, Escape, keyboard focus, Back and direct links', async ({ page }) => {
  await page.goto(`/sql/practice/${sample.exercise.slug}`);
  const solutionButton = page.getByRole('navigation', { name: 'Exercise views' }).getByRole('button', { name: 'Solution', exact: true });
  await solutionButton.click();
  await expect(page.getByRole('dialog')).toBeVisible();
  await answersAbsent(page, sample);
  await expect(page.getByRole('button', { name: 'Cancel', exact: true })).toBeFocused();
  await page.getByRole('button', { name: 'Keep trying', exact: true }).click();
  await expect(page.getByRole('dialog')).toHaveCount(0);
  await expect(solutionButton).toBeFocused();
  await solutionButton.click();
  await page.keyboard.press('Escape');
  await expect(page.getByRole('dialog')).toHaveCount(0);
  await expect(solutionButton).toBeFocused();
  await solutionButton.click();
  await page.keyboard.press('Shift+Tab');
  await expect(page.getByRole('button', { name: 'Reveal solution', exact: true })).toBeFocused();
  await page.keyboard.press('Tab');
  await expect(page.getByRole('button', { name: 'Cancel', exact: true })).toBeFocused();
  await page.goBack();
  await expect(page.getByRole('dialog')).toHaveCount(0);
  await answersAbsent(page, sample);
  await reveal(page);
  await expect(page.getByRole('heading', { name: 'One way to solve it' })).toBeFocused();
  const base = sample.fixtures.find(item => item.id === sample.exercise.baseCaseId);
  await expect(page.locator('.sql-example-compact code').first()).toHaveText(base.steps?.[0].sql || base.sql);
  await page.goBack();
  await expect(page.getByRole('heading', { name: 'Your task', exact: true })).toBeVisible();
  await answersAbsent(page, sample);
  await page.goto(`/sql/practice/${sample.exercise.slug}?view=solution`);
  await expect(page.getByRole('dialog')).toBeVisible();
  await answersAbsent(page, sample);
  await page.getByRole('button', { name: 'Reveal solution', exact: true }).click();
  await expect(page.getByRole('heading', { name: 'One way to solve it' })).toBeVisible();
});

test('starter and reference downloads are separate; copy failure is recoverable without account writes', async ({ page }) => {
  const { slug } = sample.exercise;
  await page.goto(`/sql/practice/${slug}`);
  const starter = page.getByRole('link', { name: 'Download task files' });
  await expect(starter).toHaveAttribute('href', `/sql/downloads/practice/${slug}-starter-v1.zip`);
  let download = page.waitForEvent('download');
  await starter.click();
  expect((await download).suggestedFilename()).toBe(`${slug}-starter-v1.zip`);
  await expect(page.getByRole('link', { name: 'Download reference files' })).toHaveCount(0);
  await reveal(page);
  const reference = page.getByRole('link', { name: 'Download reference files' });
  await expect(reference).toHaveAttribute('href', `/sql/downloads/practice/${slug}-reference-v1.zip`);
  download = page.waitForEvent('download');
  await reference.click();
  expect((await download).suggestedFilename()).toBe(`${slug}-reference-v1.zip`);
  const code = page.locator('.sql-example-compact .sql-code').first();
  await page.evaluate(() => Object.defineProperty(navigator, 'clipboard', { configurable: true, value: { writeText: async () => { throw Error('blocked'); } } }));
  await code.getByRole('button').click();
  await expect(code.getByRole('status')).toHaveText('Copy blocked. Select the SQL and copy it manually.');
  const source = await code.locator('code').textContent();
  await page.evaluate(() => Object.defineProperty(navigator, 'clipboard', { configurable: true, value: { writeText: async text => { window.__sqlPracticeCopied = text; } } }));
  await code.getByRole('button').click();
  await expect(code.getByRole('status')).toHaveText('SQL copied');
  expect(await page.evaluate(() => window.__sqlPracticeCopied)).toBe(source);
  const check = page.locator('.sql-self-checks input').first();
  await check.check();
  await expect(check).toBeChecked();
});

test('approved practice views have desktop, dark and narrow-phone capture evidence', async ({ page }) => {
  test.setTimeout(120000);
  for (const width of [1440, 390, 320]) {
    await page.setViewportSize({ width, height: 940 });
    await page.addInitScript(() => localStorage.setItem('prepstack-theme', 'light'));
    await page.goto('/sql/practice');
    await expect(page.locator('.sql-practice-catalog h1')).toBeVisible();
    await noOverflow(page);
    await capture(page, `04-catalogue-${width}`);
    await page.goto(`/sql/practice/${sample.exercise.slug}`);
    await page.evaluate(() => window.scrollTo(0, 0));
    await noOverflow(page);
    await capture(page, `05-question-${width}`);
    await page.getByRole('button', { name: 'Hints', exact: true }).click();
    await page.locator('.sql-practice-hints h3 button').first().click();
    await page.evaluate(() => window.scrollTo(0, 0));
    await noOverflow(page);
    await capture(page, `06-hints-${width}`);
    await page.getByRole('button', { name: 'Solution', exact: true }).click();
    await expect(page.getByRole('dialog')).toBeVisible();
    await capture(page, `08-reveal-${width}`);
    await page.getByRole('button', { name: 'Reveal solution', exact: true }).click();
    await expect(page.getByRole('heading', { name: 'One way to solve it' })).toBeVisible();
    await page.evaluate(() => window.scrollTo(0, 0));
    await noOverflow(page);
    await capture(page, `07-solution-${width}`);
    await page.goto(`/sql/practice/${sample.exercise.slug}`);
    await page.evaluate(() => { document.documentElement.dataset.theme = 'dark'; window.scrollTo(0, 0); });
    await noOverflow(page);
    await capture(page, `09-dark-question-${width}`);
  }
});
