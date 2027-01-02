import { test, expect } from '@playwright/test';

const lessonSlugs = [
  'query-foundations',
  'expressions-null',
  'grouping-aggregation',
  'joins',
  'subqueries-ctes',
  'set-operations',
  'window-functions',
  'recursive-ctes',
  'dates-timezones',
  'query-patterns',
  'safe-data-changes',
  'query-plans-indexes',
  'transactions',
  'safe-schema-changes',
];

test.beforeEach(async ({ page }) => {
  await page.route(
    (url) => ['fonts.googleapis.com', 'fonts.gstatic.com', 'accounts.google.com'].includes(url.hostname),
    (route) => route.abort(),
  );
  // Public reading stays usable when account discovery reports a signed-out visitor.
  await page.route(
    (url) => url.pathname.startsWith('/api/'),
    (route) => route.fulfill({
      status: 401,
      headers: {
        'access-control-allow-origin': 'http://localhost:5176',
        'access-control-allow-credentials': 'true',
      },
      json: { message: 'Not signed in' },
    }),
  );
});

test('all 14 SQL lessons render on desktop and phone without document overflow', async ({ page }) => {
  test.setTimeout(120000);
  const errors = [];
  page.on('pageerror', (error) => errors.push(error.message));
  for (const width of [1440, 390]) {
    await page.setViewportSize({ width, height: 940 });
    for (const slug of lessonSlugs) {
      await page.goto(`/sql/learn/${slug}`);
      await expect(page.locator('.sql-article h1')).toBeVisible();
      await expect(page.locator('.sql-lesson-section')).not.toHaveCount(0);
      await expect(page.locator('.sql-example')).not.toHaveCount(0);
      await expect(page.locator('.sql-module')).not.toContainText('This example is unavailable');
      expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1)).toBe(true);
    }
  }
  expect(errors).toEqual([]);
});

test('overview, curriculum and practice have working public destinations and exports', async ({ page }) => {
  const states = [
    ['/sql', 1440, 'light', 'sql-overview-desktop'],
    ['/sql/learn', 1440, 'light', 'sql-curriculum-desktop'],
    ['/sql/learn/joins', 1440, 'light', 'sql-lesson-desktop'],
    ['/sql/learn/joins', 390, 'light', 'sql-lesson-mobile'],
    ['/sql', 390, 'light', 'sql-overview-mobile'],
    ['/sql/learn', 320, 'light', 'sql-curriculum-small-phone'],
    ['/sql/practice', 1440, 'dark', 'sql-practice-dark'],
    ['/sql/learn/transactions', 768, 'dark', 'sql-transactions-tablet'],
  ];
  for (const [url, width, theme, shot] of states) {
    await page.setViewportSize({ width, height: 940 });
    await page.addInitScript((value) => localStorage.setItem('prepstack-theme', value), theme);
    await page.goto(url);
    await page.evaluate((value) => { document.documentElement.dataset.theme = value; }, theme);
    await expect(page.locator('.sql-module h1')).toBeVisible();
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1)).toBe(true);
    await page.evaluate(() => document.fonts.ready);
    if (url === '/sql') {
      await expect(page.locator('.sql-hero')).toHaveCSS('opacity', '1');
    }
    await page.screenshot({ path: test.info().outputPath(`${shot}.png`), fullPage: true });
  }

  await page.goto('/sql/learn');
  await expect(page.locator('.sql-module-row')).toHaveCount(14);
  await page.goto('/sql');
  await expect(page.locator('.sql-proof')).toContainText('14 available lessons');
  await expect(page.locator('.sql-hero-example .sql-query-result tbody tr')).toHaveCount(4);
  await page.getByRole('link', { name: 'Start learning', exact: true }).click();
  await expect(page).toHaveURL(/\/sql\/learn\/query-foundations$/);
  await page.goto('/sql/practice');
  await expect(page.locator('.sql-practice-catalog')).toContainText('25 exercises');
  await page.goto('/sql/learn/joins');
  const downloadLink = page.getByRole('link', { name: 'Download worked examples' });
  await expect(downloadLink).toHaveAttribute('href', '/sql/downloads/prepstack-sql-lessons-v1.zip');
  const download = page.waitForEvent('download');
  await downloadLink.click();
  expect((await download).suggestedFilename()).toBe('prepstack-sql-lessons-v1.zip');
  await expect(page.getByRole('link', { name: 'Find related exercises' })).toHaveAttribute('href', '/sql/practice?module=joins');
});

test('topic expansion takes one click and never navigates', async ({ page }) => {
  await page.goto('/sql/learn/joins');
  const sidebar = page.getByRole('navigation', { name: 'SQL learning path' });
  const collapse = sidebar.locator('button[aria-controls="sql-outline-joins"]');
  await collapse.click();
  await expect(page).toHaveURL(/\/sql\/learn\/joins$/);
  await expect(collapse).toHaveAttribute('aria-expanded', 'false');
  await collapse.click();
  await expect(collapse).toHaveAttribute('aria-expanded', 'true');
  const other = sidebar.locator('button[aria-controls="sql-outline-query-foundations"]');
  await other.click();
  await expect(page).toHaveURL(/\/sql\/learn\/joins$/);
  await expect(other).toHaveAttribute('aria-expanded', 'true');
  const region = page.locator(`#${await other.getAttribute('aria-controls')}`);
  await region.getByRole('link').first().click();
  await expect(page).toHaveURL(/\/sql\/learn\/[^#]+#/);
  await expect(collapse).toHaveAttribute('aria-expanded', 'true');
});

test('mobile picker supports repeated toggles, keyboard selection and Back navigation', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/sql/learn/query-foundations');
  // Radix hides the background accessibility tree while its modal list is open.
  // Keep a stable trigger locator so the second tap can close the same control.
  const picker = page.locator('.sql-mobile-picker [role=combobox]');
  for (let i = 0; i < 2; i++) {
    await picker.click();
    await expect(page.getByRole('listbox')).toBeVisible();
    await picker.click();
    await expect(page.getByRole('listbox')).toHaveCount(0);
  }
  await picker.focus();
  await page.keyboard.press('Enter');
  await expect(page.getByRole('listbox')).toBeVisible();
  await page.keyboard.press('Escape');
  await expect(page.getByRole('listbox')).toHaveCount(0);
  await expect(picker).toBeFocused();
  await page.keyboard.press('Enter');
  await expect(page.getByRole('listbox')).toBeVisible();
  await page.keyboard.press('End');
  await page.keyboard.press('Enter');
  await expect(page).toHaveURL(/\/sql\/learn\/safe-schema-changes$/);
  await expect(page.locator('.sql-article h1')).toBeFocused();
  await page.goBack();
  await expect(page).toHaveURL(/\/sql\/learn\/query-foundations$/);
  await expect(page.locator('.sql-article h1')).toBeFocused();
});

test('SQL copy reports blocked access, preserves exact source, and unsafe slugs fail gently', async ({ page }) => {
  await page.goto('/sql/learn/joins');
  const code = page.locator('.sql-query-source .sql-code').first();
  await page.evaluate(() => {
    Object.defineProperty(navigator, 'clipboard', {
      configurable: true,
      value: { writeText: async () => { throw Error('blocked'); } },
    });
  });
  await code.getByRole('button').click();
  await expect(code.getByRole('status')).toHaveText('Copy blocked. Select the SQL and copy it manually.');
  const expected = await code.locator('code').textContent();
  await page.evaluate(() => {
    Object.defineProperty(navigator, 'clipboard', {
      configurable: true,
      value: { writeText: async (text) => { window.__sqlCopied = text; } },
    });
  });
  await code.getByRole('button').click();
  expect(await page.evaluate(() => window.__sqlCopied)).toBe(expected);
  await expect(code.getByRole('status')).toHaveText('SQL copied');
  for (const slug of ['not-a-lesson', 'constructor', '__proto__']) {
    await page.goto(`/sql/learn/${slug}`);
    await expect(page.getByRole('heading', { name: 'Lesson not found.' })).toBeVisible();
    await expect(page.getByRole('link', { name: 'Browse lessons', exact: true })).toHaveAttribute('href', '/sql/learn');
  }
});
