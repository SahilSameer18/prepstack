import { test, expect } from '@playwright/test';

test.beforeEach(async ({ page }) => {
  // These public local-content checks do not exercise Google sign-in or remote decorative fonts.
  await page.route((url) => ['fonts.googleapis.com', 'fonts.gstatic.com', 'accounts.google.com'].includes(url.hostname), route => route.abort());
  // Public reading must work even when the account API is unavailable.
  await page.route((url) => url.pathname.startsWith('/api/'), (route) =>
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
    ['/lld/cases/parking-lot/sample', 1440, 'light', 'sample-desktop'],
    ['/lld/practice', 390, 'dark', 'build-mobile'],
  ];
  for (const [path, width, theme, shot] of states) {
    await page.setViewportSize({ width, height: 940 });
    await page.addInitScript((value) => localStorage.setItem('prepstack-theme', value), theme);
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
  await page.goto('/lld/cases/parking-lot/sample');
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

test('remaining guides and every worked-case stage fit phone, tablet and desktop', async ({ page }) => {
  test.setTimeout(240000);
  const errors = [];
  page.on('pageerror', error => errors.push(error.message));
  const guides = ['state-machines', 'solid', 'patterns-tradeoffs', 'concurrency', 'refactoring', 'interview-delivery'];
  const cases = ['tic-tac-toe', 'parking-lot', 'splitwise', 'lru-cache', 'logging', 'elevator', 'rate-limiter', 'bookmyshow'];
  for (const width of [320, 768, 1440]) {
    await page.setViewportSize({ width, height: 960 });
    const theme = width === 768 ? 'dark' : 'light';
    await page.addInitScript(value => localStorage.setItem('prepstack-theme', value), theme);
    const paths = [
      ...guides.map(slug => `/lld/guides/${slug}`),
      ...cases.flatMap(slug => ['understand', 'model', 'implement', 'defend'].map(stage => `/lld/cases/${slug}?stage=${stage}`)),
    ];
    for (const path of paths) {
      await page.goto(path);
      await expect(page.locator('.lld-module h1')).toBeVisible();
      if (path.startsWith('/lld/cases/')) {
        await expect(page.locator('.lld-case h1')).toBeVisible();
        await expect(page.locator('.lld-case')).not.toContainText('Example unavailable');
      }
      await expect(page.locator('html')).toHaveAttribute('data-theme', theme);
      expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1), path).toBe(true);
      if (path.includes('stage=implement')) {
        const reference = page.locator('.lld-case-sections details').first();
        await expect(reference).not.toHaveAttribute('open', '');
        await reference.locator('summary').click();
        await expect(reference.locator('pre')).toBeVisible();
        expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1), path).toBe(true);
      }
    }
    await page.goto('/lld/cases/parking-lot?stage=model');
    await expect(page.locator('.lld-stage-title')).toHaveText('Model allocation and closure');
    await expect(page.locator('.lld-object-model')).toBeVisible();
    await page.screenshot({ path: `../.tmp/lld6263-case-${width}.png`, fullPage: true });
    await page.locator('.lld-object-model').screenshot({ path: `../.tmp/lld6263-model-${width}.png` });
    if (width !== 768) {
      await page.goto('/lld/guides/patterns-tradeoffs');
      await expect(page.locator('.lld-lesson h1')).toHaveText('Which pattern earns its place here?');
      await page.screenshot({ path: `../.tmp/lld6263-patterns-${width}.png`, fullPage: true });
    }
  }
  expect(errors).toEqual([]);
});

test('case stage links preserve separate drafts, keyboard focus, Back and the original sample', async ({ page }) => {
  const writes = [];
  page.on('request', request => {
    if (['POST', 'PUT', 'PATCH', 'DELETE'].includes(request.method())) writes.push(request.url());
  });
  await page.goto('/lld/cases/parking-lot/sample');
  await page.locator('.lld-draft textarea').fill('Original allocation notes');
  await page.goto('/lld/cases/parking-lot');
  const draft = page.locator('.lld-draft textarea');
  await expect(draft).toHaveValue('');
  await draft.fill('Full case: eligibility and exact tariff');
  await page.getByRole('link', { name: 'Next: Model', exact: true }).click();
  await expect(page.locator('.lld-stage-title')).toBeInViewport();
  await expect(draft).toHaveValue('');
  await draft.fill('One owner for active and closed tickets');
  const stages = page.getByRole('navigation', { name: 'Case stages' });
  await stages.getByRole('link', { name: 'Understand', exact: true }).focus();
  await page.keyboard.press('Enter');
  await expect(draft).toHaveValue('Full case: eligibility and exact tariff');
  await stages.getByRole('link', { name: 'Model', exact: true }).focus();
  await page.keyboard.press('Enter');
  await expect(page).toHaveURL(/stage=model/);
  await expect(page.locator('.lld-stage-title')).toBeFocused();
  await expect(draft).toHaveValue('One owner for active and closed tickets');
  await page.reload();
  await expect(draft).toHaveValue('One owner for active and closed tickets');
  await page.goBack();
  await expect(draft).toHaveValue('Full case: eligibility and exact tariff');
  await page.goto('/lld/cases/lru-cache?stage=model');
  await expect(draft).toHaveValue('');
  await page.goto('/lld/cases/parking-lot/sample');
  await expect(draft).toHaveValue('Original allocation notes');
  await page.goto('/lld/cases/parking-lot?stage=invalid');
  await expect(page.locator('.lld-stage-title')).toHaveText('Understand one visit');
  await expect(draft).toHaveValue('Full case: eligibility and exact tariff');
  const download = page.waitForEvent('download');
  await page.getByRole('link', { name: 'Download tested design references (.zip)' }).click();
  expect((await download).suggestedFilename()).toBe('prepstack-lld-design-v1.zip');
  await page.goto('/lld/cases/toString');
  await expect(page.locator('.lld-case')).toHaveCount(0);
  await expect(page.getByRole('heading', { level: 1 })).toContainText('not found');
  await page.goto('/lld/guides/constructor');
  await expect(page.locator('.lld-lesson')).toHaveCount(0);
  await expect(page.getByRole('heading', { level: 1 })).toContainText('not found');
  expect(writes).toEqual([]);
});

test('all ten assignments and both forms fit phone, tablet and desktop without personal APIs', async ({ page }) => {
  test.setTimeout(180000);
  const errors = [];
  const writes = [];
  page.on('pageerror', error => errors.push(error.message));
  page.on('request', request => {
    if (['POST', 'PUT', 'PATCH', 'DELETE'].includes(request.method())) writes.push(request.url());
  });
  const assignments = ['snake-ladder', 'expense-tracker', 'parking-lot', 'splitwise', 'kv-ttl', 'logging', 'inventory-reservation', 'rate-limiter', 'job-scheduler', 'pub-sub'];
  for (const width of [390, 768, 1440]) {
    await page.setViewportSize({ width, height: 940 });
    const theme = width === 768 ? 'dark' : 'light';
    await page.addInitScript(value => localStorage.setItem('prepstack-theme', value), theme);
    for (const slug of assignments) {
      await page.goto(`/lld/practice/${slug}`);
      await expect(page.locator('.lld-assignment h1')).toBeVisible();
      await expect(page.locator('.lld-assignment')).not.toContainText('Example unavailable');
      await expect(page.locator('html')).toHaveAttribute('data-theme', theme);
      await expect(page.locator('#lld-mandatory-tests li').first()).toBeAttached();
      const setup = page.getByRole('complementary', { name: 'Set up Java 21' });
      await expect(setup.getByRole('link', { name: 'Download starter', exact: true })).toHaveAttribute('href', /\.zip$/);
      expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1), `${slug} at ${width}`).toBe(true);
      if (slug === 'inventory-reservation') {
        const guidedChange = await page.getByRole('heading', { name: 'Build this version' }).locator('..').locator('p').nth(1).innerText();
        await page.locator('.lld-assignment-forms a').nth(1).click();
        await expect(page).toHaveURL(/form=independent/);
        await expect(page.getByRole('heading', { name: 'Build this version' }).locator('..').locator('p').nth(1)).not.toHaveText(guidedChange);
        expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1)).toBe(true);
        await page.screenshot({ path: test.info().outputPath(`assignment-${width}.png`), fullPage: true });
      }
    }
  }
  expect(errors).toEqual([]);
  expect(writes).toEqual([]);
});

test('assignment forms preserve drafts and help context through keyboard, reference, Back and reset', async ({ page }) => {
  test.setTimeout(90000);
  await page.goto('/lld/practice/inventory-reservation');
  const forms = page.getByRole('navigation', { name: 'Practice form' }).getByRole('link');
  const draft = page.locator('.lld-draft textarea:visible');
  const warning = page.locator('.lld-assignment-exposure');
  await draft.fill('Guided: confirm only a live hold.');
  await forms.nth(1).focus();
  await page.keyboard.press('Enter');
  await expect(page).toHaveURL(/form=independent/);
  await expect(draft).toHaveValue('');
  await draft.fill('Independent: preserve the changed retry contract.');
  await page.getByText('Open voluntary hints', { exact: true }).click();
  await expect(warning).toContainText('Help has been opened');
  await forms.nth(0).click();
  await expect(draft).toHaveValue('Guided: confirm only a live hold.');
  await expect(warning).toContainText('Help has been opened');

  const compare = page.getByRole('link', { name: 'Compare with the full reference', exact: true });
  const dialog = page.getByRole('dialog', { name: 'Reveal the full reference?' });
  await compare.focus();
  await page.keyboard.press('Enter');
  await expect(dialog).toBeVisible();
  await expect(dialog.getByRole('button', { name: 'Keep working' })).toBeFocused();
  await page.keyboard.press('Tab');
  await expect(dialog.getByRole('button', { name: 'Reveal reference', exact: true })).toBeFocused();
  await page.keyboard.press('Tab');
  await expect(dialog.getByRole('button', { name: 'Keep working' })).toBeFocused();
  await page.keyboard.press('Escape');
  await expect(dialog).toHaveCount(0);
  await expect(compare).toBeFocused();
  await expect(page).not.toHaveURL(/view=reference/);

  await compare.click();
  await dialog.getByRole('button', { name: 'Keep working' }).click();
  await expect(dialog).toHaveCount(0);
  await expect(compare).toBeFocused();
  await compare.click();
  await expect(dialog).toBeVisible();
  await page.goBack();
  await expect(dialog).toHaveCount(0);
  await expect(draft).toHaveValue('Guided: confirm only a live hold.');

  await compare.click();
  await dialog.getByRole('button', { name: 'Reveal reference', exact: true }).click();
  const referenceHeading = page.getByRole('heading', { name: 'Compare the reasoning and implementation' });
  await expect(referenceHeading).toBeVisible();
  await expect(referenceHeading).toBeFocused();
  await expect(page.getByRole('link', { name: 'Download full reference', exact: true })).toHaveAttribute('href', /\.zip$/);
  await expect(page.locator('.lld-assignment-expanded')).not.toContainText('Example unavailable');
  await page.getByRole('link', { name: 'Return to the task', exact: false }).first().click();
  await expect(referenceHeading).toHaveCount(0);
  await forms.nth(1).click();
  await expect(draft).toHaveValue('Independent: preserve the changed retry contract.');
  await expect(warning).toContainText('Help has been opened');
  await page.getByRole('link', { name: 'Review & defend', exact: true }).click();
  await expect(page.getByRole('heading', { name: 'Review what you can demonstrate' })).toBeFocused();
  await expect(page.locator('.lld-assignment-rubric > section')).toHaveCount(7);
  await page.reload();
  await expect(draft).toHaveValue('Independent: preserve the changed retry contract.');
  await expect(warning).toContainText('Help has been opened');
  await page.getByRole('button', { name: 'Reset this form’s help context' }).click();
  await expect(warning).toContainText('Help has been opened');
  await expect(draft).toHaveValue('Independent: preserve the changed retry contract.');
  await compare.click();
  await expect(dialog).toBeVisible();
});

test('assignment notes survive form switching in memory and denied clipboard remains usable', async ({ page }) => {
  await page.addInitScript(() => {
    Object.defineProperty(window, 'sessionStorage', {
      configurable: true,
      get() { throw Error('blocked'); },
    });
    Object.defineProperty(navigator, 'clipboard', {
      configurable: true,
      value: { writeText: async () => { throw Error('blocked'); } },
    });
  });
  const writes = [];
  page.on('request', request => {
    if (['POST', 'PUT', 'PATCH', 'DELETE'].includes(request.method())) writes.push(request.url());
  });
  await page.goto('/lld/practice/kv-ttl');
  const draft = page.locator('.lld-draft textarea:visible');
  const forms = page.locator('.lld-assignment-forms a');
  await draft.fill('Memory-only guided expiry notes.');
  await page.locator('.lld-draft:visible').getByRole('button', { name: 'Copy notes', exact: true }).click();
  await expect(page.locator('.lld-draft:visible')).toContainText('Copy was blocked');
  await forms.nth(1).click();
  await expect(draft).toHaveValue('');
  await draft.fill('Memory-only independent expiry notes.');
  await page.getByText('Open voluntary hints', { exact: true }).click();
  await forms.nth(0).click();
  await expect(draft).toHaveValue('Memory-only guided expiry notes.');
  await expect(page.locator('.lld-assignment-exposure')).toContainText('Help has been opened');
  await expect(page.locator('.lld-assignment-exposure')).toContainText('Context is memory only');
  await forms.nth(1).click();
  await expect(draft).toHaveValue('Memory-only independent expiry notes.');
  await page.reload();
  await expect(draft).toHaveValue('');
  await expect(page.locator('.lld-assignment-exposure')).toContainText('Context is memory only');
  expect(writes).toEqual([]);
});

test('catalogues expose eight cases and ten tasks while invalid assignment URLs stay safe', async ({ page }) => {
  await page.goto('/lld/cases');
  await expect(page.locator('.lld-curriculum-row[href]')).toHaveCount(8);
  await expect(page.getByRole('status')).toContainText('8 worked cases available now');
  await page.goto('/lld/practice');
  await expect(page.locator('.lld-curriculum-row[href]')).toHaveCount(10);
  await expect(page.getByRole('status')).toContainText('10 assignments available now');
  await page.getByRole('searchbox', { name: 'Find an assignment' }).fill('no-such-assignment');
  await expect(page.getByRole('heading', { name: 'No matches' })).toBeVisible();
  await page.getByRole('button', { name: 'Clear search' }).click();
  await expect(page.locator('.lld-curriculum-row[href]')).toHaveCount(10);
  await page.goto('/lld/practice/snake-ladder?form=constructor&view=toString');
  await expect(page.locator('.lld-assignment-forms a').first()).toHaveAttribute('aria-current', 'page');
  await expect(page.getByRole('dialog')).toHaveCount(0);
  await expect(page.locator('.lld-assignment-expanded')).toHaveCount(0);
  await page.goto('/lld/practice/snake-ladder?form=independent&view=reference');
  const dialog = page.getByRole('dialog', { name: 'Reveal the full reference?' });
  await expect(dialog).toBeVisible();
  await expect(page.getByRole('link', { name: 'Download full reference', exact: true })).toHaveCount(0);
  await page.keyboard.press('Escape');
  await expect(dialog).toHaveCount(0);
  await expect(page).toHaveURL(/form=independent$/);
  for (const slug of ['constructor', 'toString', '__proto__', 'not-a-real-task']) {
    await page.goto(`/lld/practice/${slug}`);
    await expect(page.locator('.lld-assignment')).toHaveCount(0);
    await expect(page.getByRole('heading', { level: 1 })).toContainText('not found');
  }
});
