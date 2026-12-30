import { test, expect } from '@playwright/test';

const lesson = '/backend/lessons/idempotency';
const paths = ['/backend', '/backend/curriculum', lesson, lesson + '/practice', lesson + '/sources'];
test.beforeEach(async ({ page }) => {
  await page.route(url => url.pathname.startsWith('/api/'), route => route.fulfill({ status: 401, headers: { 'access-control-allow-origin': 'http://localhost:5175', 'access-control-allow-credentials': 'true' }, json: { message: 'Not signed in' } }));
  await page.route(url => ['fonts.googleapis.com', 'fonts.gstatic.com', 'accounts.google.com'].includes(url.hostname), route => route.abort());
});

test('all five public views retain brand tokens and fit desktop, tablet and phones', async ({ page }) => {
  test.setTimeout(120000);
  const errors = [];
  page.on('pageerror', error => errors.push(error.message));
  // Load each reading view once; resizing and theme changes exercise the same
  // responsive surface without thirty redundant full application bootstraps.
  for (const path of paths) {
    await page.goto(path, { waitUntil: 'domcontentloaded' });
    await expect(page.locator('.backend-module h1')).toBeVisible();
    for (const [width, theme] of [[1440, 'light'], [1440, 'dark'], [768, 'light'], [390, 'light'], [390, 'dark'], [320, 'dark']]) {
      await page.setViewportSize({ width, height: 940 });
      await page.evaluate(value => { document.documentElement.dataset.theme = value; }, theme);
      expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1)).toBe(true);
      await expect(page.getByRole('navigation', { name: 'Backend Engineering sections' }).getByRole('link')).toHaveCount(3);
      if ((width === 1440 && theme === 'light') || (width === 390 && theme === 'dark')) {
        await page.evaluate(() => document.fonts.ready);
        if (path === '/backend') await expect(page.locator('.be-hero')).toHaveCSS('opacity', '1');
        await page.screenshot({ path: test.info().outputPath(`${width}-${theme}-${path.split('/').at(-1)}.png`), fullPage: true });
      }
    }
  }
  expect(errors).toEqual([]);
});

test('request model, prediction and source deep links work with keyboard', async ({ page }) => {
  await page.goto(lesson, { waitUntil: 'domcontentloaded' });
  const trace = page.getByRole('region', { name: 'Interactive request and database model' });
  await trace.getByRole('button', { name: 'Next event' }).focus();
  await page.keyboard.press('Enter');
  await page.keyboard.press('Enter');
  await expect(trace).toContainText('Outcome unknown');
  await expect(trace).toHaveAttribute('data-orders', '1');
  await trace.getByRole('button', { name: 'Next event' }).click();
  await trace.getByRole('button', { name: 'Next event' }).click();
  await expect(trace).toHaveAttribute('data-orders', '1');
  await trace.getByRole('button', { name: 'Without protection', exact: true }).click();
  for (let n = 0; n < 4; n++) await trace.getByRole('button', { name: 'Next event' }).click();
  await expect(trace).toHaveAttribute('data-orders', '2');
  await trace.getByRole('button', { name: 'Restart' }).click();
  await expect(trace).toHaveAttribute('data-orders', '0');
  await page.getByRole('button', { name: 'The order failed', exact: true }).click();
  await expect(page.locator('.be-feedback')).toContainText('may have committed');
  await page.getByRole('button', { name: 'The outcome is unknown', exact: true }).click();
  await expect(page.locator('.be-feedback')).toContainText('does not know');
  await page.goto(lesson + '#remote');
  await expect.poll(() => page.locator('#remote').evaluate(el => Math.round(el.getBoundingClientRect().top))).toBeLessThan(180);
  await page.locator('#remote').getByText('A local transaction cannot make a remote charge atomic.', { exact: true }).scrollIntoViewIfNeeded();
  await page.goto(lesson + '/sources#postgres');
  await expect.poll(() => page.locator('#postgres').evaluate(el => Math.round(el.getBoundingClientRect().top))).toBeLessThan(180);
});

test('curriculum is honest, searchable and has no fake lesson links', async ({ page }) => {
  await page.goto('/backend/curriculum');
  await expect(page.locator('.be-topic-row')).toHaveCount(34);
  await expect(page.locator('.be-topic-available')).toHaveCount(1);
  await page.getByRole('searchbox', { name: 'Find a backend topic' }).fill('zzzznotatopic');
  await expect(page.getByRole('heading', { name: 'No matching topic' })).toBeVisible();
  await page.getByRole('button', { name: 'Show all topics' }).click();
  await expect(page.locator('.be-topic-row')).toHaveCount(34);
  await page.getByRole('searchbox', { name: 'Find a backend topic' }).fill('idempotency');
  await page.locator('.be-topic-available').click();
  await expect(page).toHaveURL(new RegExp(lesson + '$'));
});

test('practice is unsaved, ungraded and the actual downloaded reference exists', async ({ page }) => {
  await page.goto(lesson + '/practice');
  const draft = page.getByRole('textbox', { name: 'Your explanation' });
  await draft.fill('Recover the saved operation identity, not a new charge.');
  await page.getByText('Compare with the reasoning guide', { exact: true }).click();
  await expect(page.locator('.be-reasoning-guide')).toContainText('not automatically graded');
  await page.getByRole('navigation', { name: 'Idempotency lesson views' }).getByRole('link', { name: 'Sources', exact: true }).click();
  await expect(page.getByRole('heading', { name: 'Know which promise you are relying on.' })).toBeVisible();
  await page.goBack();
  await expect(draft).toHaveValue('');
  await draft.fill('temporary text');
  await page.reload();
  await expect(draft).toHaveValue('');
  expect(await page.evaluate(() => Object.keys(localStorage).filter(key => /backend|idempoten/i.test(key)))).toEqual([]);
  const response = await page.request.get('/backend/downloads/idempotency-reference.zip');
  expect(response.ok()).toBe(true);
  expect((await response.body()).subarray(0, 2).toString()).toBe('PK');
});
