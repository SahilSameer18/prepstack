import { test, expect } from '@playwright/test';
const API = 'http://localhost:3100';

test('sheet and roadmap references open the shared guide without writing progress', async ({ page }) => {
  const writes = [];
  page.on('request', request => { if (request.method() !== 'GET' && /\/api\/(plan|learning|sheets)/.test(request.url())) writes.push(request.url()); });
  await page.goto('/dsa/blind-75');
  await page.getByRole('button', { name: /Arrays.*Hashing/ }).first().click();
  await page.getByText('Thinking guides for this topic · preview', { exact: true }).first().click();
  await page.getByRole('link', { name: /Hash maps and frequency counts/ }).first().click();
  await expect(page).toHaveURL(/\/dsa\/thinking\/hashing$/);
  await page.goto('/roadmaps/dsa#big-o-arrays-hashing');
  await page.getByText('Thinking guides for this topic · preview', { exact: true }).click();
  await expect(page.getByRole('link', { name: /Hash maps and frequency counts/ })).toBeVisible();
  await page.setViewportSize({ width: 320, height: 900 });
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 2)).toBe(true);
  expect(writes).toEqual([]);
});

test('Knowledge deep links open their source variation; Ask loads only on demand', async ({ page }) => {
  await page.goto('/dsa/thinking/variable-window#subpattern-last-seen-jump');
  await expect(page.locator('#subpattern-last-seen-jump')).toHaveAttribute('open', '');
  await expect(page.getByRole('heading', { name: 'Ask PrepStack', exact: true })).toHaveCount(0);
  await page.getByText('Ask about DSA · Knowledge preview', { exact: true }).click();
  await expect(page.getByRole('heading', { name: 'Ask PrepStack', exact: true })).toBeVisible();
});

test('opening global search records assistance without revealing a task answer', async ({ page }) => {
  await page.goto('/dsa/practice/dev-dsa-check-001');
  await expect(page.getByRole('heading', { name: 'Find two positions', exact: true })).toBeVisible();
  await page.keyboard.press('Control+k');
  await expect(page.getByRole('dialog')).toBeVisible();
  await page.keyboard.press('Escape');
  await expect(page.getByText('Hints or a related guide were opened in this preview visit.', { exact: true })).toBeVisible();
  await expect(page.getByRole('heading', { name: 'Compare and self-review' })).toHaveCount(0);
});

test('My Plan task help preserves saved items and Today keeps its single Start', async ({ page }) => {
  const suffix = Date.now();
  const account = await page.request.post(API+'/api/auth/register', { data: { username: 'dsa_'+suffix, email: suffix+'@example.com', password: 'Passw0rdX' } });
  expect(account.status()).toBe(201);
  const created = await page.request.post(API+'/api/plan', { data: { goalType: 'placements', style: 'one-topic', weeks: 4, weekdayHours: 4, weekendHours: 4, restDay: null, sheetSlug: 'blind-75', subjects: [] } });
  expect(created.status()).toBe(201);
  const before = (await created.json()).data.plan;
  await page.goto('/my-plan/study?tab=plan');
  await page.getByRole('button', { name: /^Options:/ }).first().click();
  const dialog = page.getByRole('dialog', { name: 'Task options', exact: true });
  await dialog.getByText('Thinking guides for this topic · preview', { exact: true }).click();
  await expect(dialog.getByRole('link', { name: /Hash maps and frequency counts/ })).toBeVisible();
  const saved = await page.request.get(API+'/api/plan');
  expect((await saved.json()).data.plan.items).toEqual(before.items);
  await page.keyboard.press('Escape');
  await page.goto('/my-plan/study');
  const today = page.getByRole('region', { name: 'Today', exact: true });
  await expect(today.getByText('Thinking guides for this topic · preview')).toHaveCount(0);
  await expect(today.getByRole('button', { name: /^Start/ })).toHaveCount(1);
});
