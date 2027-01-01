import { test, expect } from '@playwright/test';
import path from 'node:path';
import process from 'node:process';

const shots = path.resolve('../.tmp/dsa-discovery');

test('visual discovery, canonical guide and local reasoning work in both themes and on mobile', async ({ browser }) => {
  for (const theme of ['light', 'dark']) {
    const context = await browser.newContext({ viewport: { width: 1440, height: 1000 }, colorScheme: theme });
    const page = await context.newPage();
    const errors = [];
    const writes = [];
    page.on('pageerror', error => errors.push(error.message));
    page.on('request', request => { if (request.url().includes('/api/dsa-thinking')) writes.push(request.method()); });
    await page.goto('/dsa/thinking');
    await expect(page.getByRole('heading', { level: 1 })).toHaveText('Learn how to think through DSA problems.');
    await expect(page.getByRole('region', { name: 'Explore a sliding window' })).toContainText('Total: 8');
    await page.getByRole('button', { name: 'Next range' }).click();
    await expect(page.getByRole('region', { name: 'Explore a sliding window' })).toContainText('Total: 9');
    await page.screenshot({ path: path.join(shots, `home-${theme}-1440.png`) });
    await page.getByRole('link', { name: /^Arrays Work with values/ }).click();
    await expect(page.getByRole('heading', { name: 'Arrays', exact: true })).toBeVisible();
    await page.locator('.dt-topic-main').getByRole('link', { name: 'Opposite-end pointers', exact: true }).click();
    await expect(page).toHaveURL(/inward-pointers\?area=arrays$/);
    await expect(page.locator('.dt-sidebar a[aria-current=page]')).toHaveText('Opposite-end pointers');
    const worked = page.getByTestId('worked-example');
    await worked.getByRole('button', { name: 'Next step', exact: true }).click();
    await expect(worked).toContainText('Step 2 of 3');
    await page.screenshot({ path: path.join(shots, `guide-${theme}-1440.png`) });
    await page.goto('/dsa/practice/reasoning-001');
    await expect(page.getByRole('heading', { level: 1 })).toHaveText('Find the first matching position');
    await page.getByRole('spinbutton').fill('0');
    await page.getByLabel('Scratchpad (optional)').fill('This stays on the screen.');
    await page.getByRole('button', { name: 'Check my answers', exact: true }).click();
    await expect(page.getByRole('heading', { name: 'You checked every step.' })).toBeVisible();
    await page.setViewportSize({ width: 390, height: 844 });
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1)).toBe(true);
    await page.screenshot({ path: path.join(shots, `practice-${theme}-390.png`), fullPage: true });
    await page.reload();
    await expect(page.getByLabel('Scratchpad (optional)')).toHaveValue('');
    await expect(page.getByRole('spinbutton')).toHaveValue('0');
    expect(writes).toEqual([]);
    expect(errors).toEqual([]);
    await context.close();
  }
});

test('navbar closes upward before fading away and Escape returns focus', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto('/dsa/thinking');
  await expect(page.getByRole('heading', { level: 1 })).toBeFocused();
  const opener = page.getByRole('button', { name: 'Learn', exact: true });
  await opener.focus();
  await page.keyboard.press('Enter');
  const panel = page.locator('#navigation-desktop-learn');
  await expect(panel).toBeVisible();
  // Sample the settled reveal, then the intentional 480ms reverse transition.
  await page.waitForTimeout(850);
  const before = await panel.boundingBox();
  await page.keyboard.press('Escape');
  await page.waitForTimeout(220);
  const during = await panel.evaluate(node => ({ y: node.getBoundingClientRect().y, opacity: Number(getComputedStyle(node).opacity) }));
  expect(during.y).toBeLessThan(before.y - 2);
  expect(during.opacity).toBeGreaterThan(0);
  await expect(opener).toBeFocused();
  await expect(panel).toHaveCount(0);
});

test('account practice saves, resumes and retains help on a retry', async ({ page }) => {
  test.skip(process.env.BROWSER_REPL_SET !== '1', 'Saved evidence requires the disposable replica-set fixture.');
  const api = 'http://localhost:3100';
  const unique = Date.now();
  const register = await page.request.post(`${api}/api/auth/register`, { data: { username: `reason_${unique}`, email: `reason_${unique}@example.com`, password: 'Passw0rdX' } });
  expect(register.status()).toBe(201);
  const writes = [];
  page.on('request', request => { if (request.method() !== 'GET' && request.url().includes('/api/dsa-thinking')) writes.push(request.postData()); });
  await page.goto('/dsa/practice/reasoning-001');
  await page.getByRole('spinbutton').fill('0');
  await page.getByLabel('Scratchpad (optional)').fill('Private scratchpad marker');
  await page.getByRole('button', { name: 'Save this attempt', exact: true }).click();
  await expect(page).toHaveURL(/attempt=/);
  await page.reload();
  await expect(page.getByRole('spinbutton')).toHaveValue('0');
  await expect(page.getByLabel('Scratchpad (optional)')).toHaveValue('');
  await page.getByRole('button', { name: 'Check my answers', exact: true }).click();
  await expect(page.getByRole('heading', { name: 'You checked every step.' })).toBeVisible();
  await page.getByRole('button', { name: 'Try this question again', exact: true }).click();
  await expect(page.getByRole('spinbutton')).toHaveValue('');
  await expect(page.getByText('Help is recorded for this question.', { exact: true })).toBeVisible();
  await page.getByRole('spinbutton').fill('0');
  await page.getByRole('button', { name: 'Check my answers', exact: true }).click();
  await expect(page.getByRole('heading', { name: 'You checked every step.' })).toBeVisible();
  const history = await page.request.get(`${api}/api/dsa-thinking/progress`);
  const attempts = (await history.json()).data.attempts;
  expect(attempts).toHaveLength(2);
  expect(attempts.every(item => item.result.assistance !== 'independent')).toBe(true);
  expect(writes.join(' ')).not.toContain('Private scratchpad marker');
  await page.goto('/dsa/thinking/progress');
  await expect(page.getByText('1 of 1 structured answers correct').first()).toBeVisible();
  await expect(page.getByRole('link', { name: 'Review suggestions in My Plan' })).toBeVisible();
});

test('mobile topic navigation and visual question controls work without dragging', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/dsa/thinking?area=arrays');
  await page.getByLabel('Choose a topic', { exact: true }).selectOption('graphs');
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Graphs');
  await page.goto('/dsa/practice/reasoning-006');
  await page.getByRole('button', { name: 'Next example step', exact: false }).click();
  await expect(page.getByRole('region', { name: 'Follow the example' })).toContainText('Remove 2 and add 7');
  await page.goto('/dsa/practice/reasoning-015');
  const first = await page.locator('.dt-order li').first().innerText();
  await page.getByRole('button', { name: 'Move step 1 down', exact: true }).focus();
  await page.keyboard.press('Enter');
  expect(await page.locator('.dt-order li').first().innerText()).not.toBe(first);
  await page.getByRole('button', { name: 'Use this order', exact: true }).click();
  await page.getByRole('button', { name: 'Check my answers', exact: true }).click();
  await expect(page.locator('.dt-feedback')).toBeVisible();
  await page.goto('/dsa/practice/reasoning-020');
  await page.getByRole('checkbox').first().check();
  await page.getByRole('button', { name: 'Check my answers', exact: true }).click();
  await expect(page.locator('.dt-feedback')).toBeVisible();
  await page.goto('/dsa/practice/reasoning-053');
  await page.getByText('Read the connections as text', { exact: true }).click();
  await expect(page.locator('.dt-scene-text')).toContainText('A → B');
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1)).toBe(true);
  await page.screenshot({ path: path.join(shots, 'graph-practice-light-390.png'), fullPage: true });
});
