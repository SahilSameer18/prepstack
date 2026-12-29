import { test, expect } from '@playwright/test';

test.beforeEach(async ({ page }) => {
  // Public reading must work even when the account API is unavailable.
  await page.route('**/api/**', (route) =>
    route.fulfill({
      status: 401,
      headers: {
        'access-control-allow-origin': 'http://localhost:5176',
        'access-control-allow-credentials': 'true',
      },
      json: { message: 'Not signed in' },
    }),
  );
});

test('guest can start, read, keep a versioned draft, copy, export and clear it', async ({
  page,
}) => {
  await page.goto('/lld');
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Learn to design software.');
  await page.getByRole('link', { name: 'Start learning', exact: false }).click();
  await expect(page).toHaveURL(/\/lld\/guides\/requirements$/);
  await expect(page.getByRole('heading', { level: 1 })).toHaveText(
    'What should this software actually do?',
  );
  await page.locator('.lld-checkpoint summary').click();
  await expect(page.locator('.lld-checkpoint')).toContainText(
    'Reading a free count does not reserve a spot',
  );
  const draft = page.locator('.lld-draft textarea');
  await draft.fill('One loan per copy. Refusal changes nothing.');
  await page.reload();
  await expect(draft).toHaveValue('One loan per copy. Refusal changes nothing.');
  await page.getByRole('link', { name: 'Next: Entities, value objects & invariants' }).click();
  await expect(page.locator('.lld-draft textarea')).toHaveValue('');
  await page.goBack();
  await expect(draft).toHaveValue('One loan per copy. Refusal changes nothing.');
  await page.evaluate(() => {
    Object.defineProperty(navigator, 'clipboard', {
      configurable: true,
      value: {
        writeText: async (text) => {
          window.__lldCopied = text;
        },
      },
    });
  });
  await page.getByRole('button', { name: 'Copy notes', exact: true }).click();
  expect(await page.evaluate(() => window.__lldCopied)).toBe(
    'One loan per copy. Refusal changes nothing.',
  );
  const noteDownload = page.waitForEvent('download');
  await page.getByRole('button', { name: 'Download .txt', exact: true }).click();
  expect((await noteDownload).suggestedFilename()).toBe('lld-guide-requirements-notes.txt');
  await page.getByRole('button', { name: 'Clear this draft' }).click();
  await page.reload();
  await expect(draft).toHaveValue('');
  const projectDownload = page.waitForEvent('download');
  await page.getByRole('link', { name: 'Download tested foundation examples (.zip)' }).click();
  expect((await projectDownload).suggestedFilename()).toBe('prepstack-lld-foundations-v1.zip');
});

test('all six guides and module screens render without overflow at representative widths', async ({
  page,
}) => {
  const errors = [];
  page.on('pageerror', (error) => errors.push(error.message));
  const states = [
    ['/lld', 1440, 'light', 'overview-desktop'],
    ['/lld', 390, 'dark', 'overview-mobile'],
    ['/lld/guides', 1440, 'light', 'learn-desktop'],
    ['/lld/guides', 320, 'light', null],
    ['/lld/guides/requirements', 1440, 'light', null],
    ['/lld/guides/entities-values-invariants', 390, 'light', 'guide-mobile'],
    ['/lld/guides/responsibilities', 1440, 'dark', null],
    ['/lld/guides/contracts', 390, 'dark', null],
    ['/lld/guides/validation-errors', 768, 'light', null],
    ['/lld/guides/dependency-injection-testability', 1440, 'light', null],
    ['/lld/cases', 390, 'light', null],
    ['/lld/cases/parking-lot', 1440, 'light', 'sample-desktop'],
    ['/lld/practice', 390, 'dark', 'build-mobile'],
  ];
  for (const [path, width, theme, shot] of states) {
    await page.setViewportSize({ width, height: 940 });
    await page.addInitScript((value) => localStorage.setItem('theme', value), theme);
    await page.goto(path);
    await expect(page.locator('.lld-module h1')).toBeVisible();
    await page.evaluate((value) => (document.documentElement.dataset.theme = value), theme);
    await expect(page.locator('.lld-module')).not.toContainText('Unexpected Application Error');
    await expect(page.locator('.lld-module')).not.toContainText('\ufffd');
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1)).toBe(
      true,
    );
    if (shot) {
      await page.evaluate(() => document.fonts.ready);
      await page.screenshot({ path: test.info().outputPath(`${shot}.png`), fullPage: true });
    }
  }
  expect(errors).toEqual([]);
  await page.goto('/lld/guides');
  await page.getByRole('searchbox', { name: 'Find a concept' }).fill('no-such-concept');
  await expect(page.getByRole('heading', { name: 'No matches' })).toBeVisible();
  await page.getByRole('button', { name: 'Clear search' }).click();
  await expect(page.getByRole('link', { name: /01 Requirements/ })).toBeVisible();
});

test('mobile guide selection supports closing, keyboard selection and canonical navigation', async ({
  page,
}) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/lld/guides/requirements');
  const picker = page.locator('.lld-mobile-guide-picker [role=combobox]');
  await picker.click();
  await expect(page.getByRole('listbox')).toBeVisible();
  await picker.click();
  await expect(page.getByRole('listbox')).toHaveCount(0);
  await picker.focus();
  await expect(picker).toBeFocused();
  await page.keyboard.press('Enter');
  await expect(page.getByRole('option').first()).toBeFocused();
  await page.keyboard.press('ArrowDown');
  await expect(page.getByRole('option').nth(1)).toBeFocused();
  await page.keyboard.press('Enter');
  await expect(page).toHaveURL(/\/lld\/guides\/entities-values-invariants$/);
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('What must always remain true?');
  await expect(page.getByRole('heading', { level: 1 })).toBeFocused();
});

test('sample trace preserves refusal state and denied browser storage stays honest', async ({
  page,
}) => {
  await page.addInitScript(() => {
    Object.defineProperty(window, 'sessionStorage', {
      configurable: true,
      get() {
        throw Error('blocked');
      },
    });
    Object.defineProperty(navigator, 'clipboard', {
      configurable: true,
      value: {
        writeText: async () => {
          throw Error('blocked');
        },
      },
    });
  });
  await page.goto('/lld/cases/parking-lot');
  for (let index = 0; index < 3; index++)
    await page.getByRole('button', { name: 'Next operation' }).click();
  await expect(page.locator('.lld-trace-result')).toContainText('Available = 3 − 3 = 0');
  await page.getByRole('button', { name: 'Next operation' }).click();
  await expect(page.locator('.lld-trace-result')).toContainText('rejected: FULL');
  await expect(page.locator('.lld-spots .occupied')).toHaveCount(3);
  await page.getByRole('button', { name: 'Next operation' }).click();
  await page.getByRole('button', { name: 'Next operation' }).click();
  await expect(page.locator('.lld-trace-result')).toContainText('returns false');
  await expect(page.locator('.lld-spots .occupied')).toHaveCount(2);
  await page.getByRole('button', { name: 'Reset trace' }).click();
  await expect(page.locator('.lld-spots .occupied')).toHaveCount(0);
  const writes = [];
  page.on('request', (request) => {
    if (['POST', 'PUT', 'PATCH', 'DELETE'].includes(request.method())) writes.push(request.url());
  });
  await page.locator('.lld-draft textarea').fill('Private rule, kept in memory.');
  await expect(page.getByRole('status').filter({ hasText: 'Memory only' })).toBeVisible();
  await page.getByRole('button', { name: 'Copy notes' }).click();
  await expect(page.getByRole('status').filter({ hasText: 'Copy was blocked' })).toBeVisible();
  expect(writes).toEqual([]);
  await page.reload();
  await expect(page.locator('.lld-draft textarea')).toHaveValue('');
});
