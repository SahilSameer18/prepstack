import { test, expect } from '@playwright/test';

test.use({ video: 'on' });
test.beforeEach(async ({ page }) => {
  await page.route(url => url.pathname.startsWith('/api/'), route => route.fulfill({ status: 401, json: { message: 'Not signed in' } }));
  await page.route(url => ['accounts.google.com', 'fonts.googleapis.com', 'fonts.gstatic.com'].includes(url.hostname), route => route.abort());
  await page.emulateMedia({ reducedMotion: 'no-preference' });
});

test('Backend lower sections stay compact below the hero in both themes', async ({ page }) => {
  await page.goto('/backend', { waitUntil: 'domcontentloaded' });
  await expect(page.locator('.be-learning-band').first()).toHaveCSS('opacity', '1');
  for (const theme of ['light', 'dark']) {
    await page.evaluate(value => { document.documentElement.dataset.theme = value; }, theme);
    for (const width of [1440, 390]) {
      await page.setViewportSize({ width, height: 1000 });
      for (const heading of await page.locator('.be-learning-band h2').all()) {
        await heading.scrollIntoViewIfNeeded();
        const lines = await heading.evaluate(element => element.getBoundingClientRect().height / parseFloat(getComputedStyle(element).lineHeight));
        expect(lines).toBeLessThanOrEqual(width > 800 ? 3.1 : 4.1);
      }
      await page.getByRole('heading', { name: 'Ask about a backend concept' }).scrollIntoViewIfNeeded();
      await page.waitForTimeout(900);
      expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1)).toBe(true);
      await page.screenshot({ path: test.info().outputPath(`backend-whole-page-${theme}-${width}.png`), fullPage: true });
    }
  }
});

test('parking artwork follows all seven existing operations without false cars', async ({ page }) => {
  await page.goto('/lld', { waitUntil: 'domcontentloaded' });
  const trace = page.locator('.lld-parking');
  await expect(trace.locator('.lld-car-art')).toHaveCount(0);
  const expectedCars = [1, 2, 3, 3, 2, 2];
  for (const count of expectedCars) {
    await trace.getByRole('button', { name: 'Next operation' }).click();
    await expect(trace.locator('.lld-car-art')).toHaveCount(count);
    await page.waitForTimeout(130);
  }
  await expect(trace).toContainText('cannot free a spot twice');
  await trace.getByRole('button', { name: 'Reset trace' }).click();
  await expect(trace.locator('.lld-car-art')).toHaveCount(0);
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await trace.getByRole('button', { name: 'Next operation' }).click();
  await expect(trace).toContainText('Ticket 1 points to P1');
  for (const theme of ['light', 'dark']) {
    await page.evaluate(value => { document.documentElement.dataset.theme = value; }, theme);
    for (const width of [1440, 390]) {
      await page.setViewportSize({ width, height: 1000 });
      await page.evaluate(() => window.scrollTo({ top: 0, behavior: 'instant' }));
      expect(await page.locator('.lld-first-steps').evaluate(element => element.getBoundingClientRect().left)).toBeGreaterThanOrEqual(0);
      await page.screenshot({ path: test.info().outputPath(`parking-state-and-art-${theme}-${width}.png`), fullPage: true });
    }
  }
});

test('request cabinets retain uncertainty and both retry outcomes', async ({ page }) => {
  await page.goto('/backend', { waitUntil: 'domcontentloaded' });
  const trace = page.locator('.be-trace');
  await expect(trace.locator('.be-cabinet-art')).toHaveCount(3);
  await trace.getByRole('button', { name: 'Next event', exact: true }).click();
  await trace.getByRole('button', { name: 'Next event', exact: true }).click();
  await expect(trace.locator('.be-lost-reply')).toBeVisible();
  await expect(trace).toHaveAttribute('data-orders', '1');
  await expect(trace.locator('dl')).toContainText('Outcome unknown');
  await trace.getByRole('button', { name: 'Next event', exact: true }).click();
  await trace.getByRole('button', { name: 'Next event', exact: true }).click();
  await expect(trace).toHaveAttribute('data-orders', '1');
  await trace.getByRole('button', { name: 'Without protection', exact: true }).click();
  for (let index = 0; index < 4; index++) await trace.getByRole('button', { name: 'Next event', exact: true }).click();
  await expect(trace).toHaveAttribute('data-orders', '2');
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await expect(trace).toHaveAttribute('data-orders', '2');
});

test('SQL opening draws its connections while keeping query and result readable', async ({ page }) => {
  await page.goto('/sql', { waitUntil: 'domcontentloaded' });
  await expect(page.locator('.sql-hero h1')).toBeVisible();
  await expect(page.locator('.sql-overview-data .sql-code pre')).toContainText('LEFT JOIN');
  await page.screenshot({ path: test.info().outputPath('sql-opening-frame.png') });
  await page.waitForTimeout(1400);
  await expect(page.locator('.sql-overview-result tbody tr')).toHaveCount(4);
  await expect(page.locator('.sql-overview-data .sql-code pre')).toHaveCSS('background-color', 'rgb(34, 34, 31)');
  await page.screenshot({ path: test.info().outputPath('sql-settled-frame.png') });
  await page.locator('.sql-path-strip').scrollIntoViewIfNeeded();
  await expect(page.locator('.sql-path-strip')).toHaveCSS('opacity', '1');
});

test('LLD and Backend topic choices survive navigation with separate expand controls', async ({ page }) => {
  for (const [path, sidebar, original, next, destination] of [
    ['/lld/guides/requirements', '.lld-sidebar', 'lld-outline-requirements', '/lld/guides/contracts', 'lld-outline-contracts'],
    ['/backend/lessons/request-lifecycle', '.be-reader-side', 'be-outline-request-lifecycle', '/backend/lessons/serialization', 'be-outline-serialization'],
  ]) {
    await page.goto(path, { waitUntil: 'domcontentloaded' });
    const control = page.locator(`${sidebar} button[aria-controls="${original}"]`);
    await control.click();
    await expect(control).toHaveAttribute('aria-expanded', 'false');
    await expect(page).toHaveURL(new RegExp(`${path}$`));
    await control.click();
    await page.locator(`${sidebar} a[href="${next}"]`).first().click();
    await expect(control).toHaveAttribute('aria-expanded', 'true');
    await expect(page.locator(`${sidebar} button[aria-controls="${destination}"]`)).toHaveAttribute('aria-expanded', 'true');
  }
});
