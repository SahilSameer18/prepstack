import { test, expect, chromium } from '@playwright/test';
import process from 'node:process';
import fs from 'node:fs';

const activities = JSON.parse(fs.readFileSync(new URL('../src/data/dsaThinkingActivities.json', import.meta.url))).activities;

const api = 'http://localhost:3100';

test('a signed-in hint remains recorded after refresh without saving answers again', async ({ page }) => {
  test.skip(process.env.BROWSER_REPL_SET !== '1', 'Use the disposable replica-set fixture for account persistence.');
  const suffix = Date.now();
  const registered = await page.request.post(`${api}/api/auth/register`, { data: {
    username: `hint_${suffix}`, email: `hint_${suffix}@example.com`, password: 'Passw0rdX',
  } });
  expect(registered.status()).toBe(201);
  await page.goto('/dsa/practice/reasoning-046');
  await page.getByText('Have you seen this question before?', { exact: true }).click();
  await page.getByLabel('First time, as far as I remember', { exact: true }).check();
  await page.getByRole('spinbutton').fill('-6');
  await page.getByRole('button', { name: 'Save this attempt', exact: true }).click();
  await expect(page).toHaveURL(/attempt=/);
  await page.getByRole('button', { name: 'Need a hint?', exact: true }).click();
  await expect(page.getByText('Help is recorded for this question.', { exact: true })).toBeVisible();
  await page.reload();
  await expect(page.getByRole('spinbutton')).toHaveValue('-6');
  await page.getByRole('button', { name: 'Check my answers', exact: true }).click();
  await expect(page.locator('.dt-feedback')).toBeVisible();
  const history = await page.request.get(`${api}/api/dsa-thinking/progress`);
  const attempt = (await history.json()).data.attempts[0];
  expect(attempt.result.assistance).toBe('hinted');
  const savedUrl = page.url();
  expect((await page.request.post(`${api}/api/auth/logout`)).status()).toBe(200);
  expect((await page.request.post(`${api}/api/auth/register`, { data: { username: `hintb_${suffix}`, email: `hintb_${suffix}@example.com`, password: 'Passw0rdX' } })).status()).toBe(201);
  await page.goto('/dsa/practice/reasoning-046');
  await expect(page.getByText('No in-app help recorded. Outside help is not tracked.', { exact: true })).toBeVisible();
  expect((await (await page.request.get(`${api}/api/dsa-thinking/progress`)).json()).data.attempts).toHaveLength(0);
  expect((await page.request.post(`${api}/api/auth/logout`)).status()).toBe(200);
  expect((await page.request.post(`${api}/api/auth/login`, { data: { email: `hint_${suffix}@example.com`, password: 'Passw0rdX' } })).status()).toBe(200);
  await page.goto(savedUrl);
  await expect(page.locator('.dt-feedback')).toBeVisible();
  expect((await (await page.request.get(`${api}/api/dsa-thinking/progress`)).json()).data.attempts[0].result.assistance).toBe('hinted');
});

async function answerCurrent(page) {
  const id = new URL(page.url()).pathname.split('/').at(-1);
  const activity = activities.find(item => item.id === id);
  for (const [index, question] of activity.questions.entries()) {
    const group = page.locator('.dt-question').nth(index);
    if (question.kind === 'number') await group.getByRole('spinbutton').fill(String(question.expected));
    else if (question.kind === 'select' || question.kind === 'multi') {
      const chosen = [question.expected].flat();
      for (const option of question.options.filter(item => chosen.includes(item.id))) await group.getByLabel(option.label, { exact: true }).check();
      if (!chosen.length) await group.getByRole('button', { name: 'Select none', exact: true }).click();
    } else {
      for (let target = 0; target < question.expected.length; target++) {
        const label = question.options.find(item => item.id === question.expected[target]).label;
        let at = (await group.locator('.dt-order li > span').allTextContents()).indexOf(label);
        while (at > target) { await group.getByRole('button', { name: `Move step ${at + 1} up`, exact: true }).click(); at--; }
      }
      await group.getByRole('button', { name: 'Use this order', exact: true }).click();
    }
  }
  await page.getByRole('button', { name: 'Check my answers', exact: true }).click();
  await expect(page.getByRole('heading', { name: 'You checked every step.' })).toBeVisible();
}

test('a guest finishes a balanced mixed set with checks, a skip and a reloadable recap', async ({ page }) => {
  const privateCalls = [];
  page.on('request', request => { if (request.url().includes('/api/dsa-thinking')) privateCalls.push(request.url()); });
  await page.goto('/dsa/practice');
  await page.getByRole('group', { name: 'Set length', exact: true }).getByRole('button', { name: '3 questions', exact: true }).click();
  await page.getByRole('button', { name: 'Start mixed practice', exact: false }).click();
  await expect(page.getByRole('region', { name: 'Current mixed practice set' })).toContainText('Question 1 of 3');
  await answerCurrent(page);
  await page.getByRole('button', { name: 'Next question', exact: false }).click();
  await expect(page.getByRole('region', { name: 'Current mixed practice set' })).toContainText('Question 2 of 3');
  await page.getByRole('button', { name: 'Skip for now', exact: false }).click();
  await answerCurrent(page);
  await page.getByRole('button', { name: 'See set recap', exact: false }).click();
  const recap = page.getByRole('region', { name: 'Mixed practice recap' });
  await expect(recap).toContainText('2 checked · 1 skipped · 0 left to try');
  await page.reload();
  await expect(recap).toContainText('2 checked · 1 skipped · 0 left to try');
  expect(privateCalls).toEqual([]);
});

test('shared fonts, narrow screens, keyboard access, text scaling and reduced motion stay usable', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  const errors = [];
  page.on('pageerror', error => errors.push(error.message));
  for (const theme of ['light', 'dark']) {
    await page.emulateMedia({ colorScheme: theme });
    for (const width of [320, 768, 1440]) {
      await page.setViewportSize({ width, height: 1000 });
      await page.goto('/dsa/practice/reasoning-061');
      const heading = page.getByRole('heading', { level: 1 });
      await expect(heading).toBeVisible();
      expect(await heading.evaluate(node => getComputedStyle(node).fontFamily)).toContain('Geist');
      expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1)).toBe(true);
      await page.screenshot({ path: `../.tmp/dsa-release/practice-${theme}-${width}.png`, fullPage: true });
    }
  }
  await page.setViewportSize({ width: 1440, height: 1000 });
  await page.evaluate(() => { document.documentElement.style.fontSize = '200%'; });
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1)).toBe(true);
  await page.getByRole('button', { name: 'Need a hint?', exact: true }).focus();
  await expect(page.getByRole('button', { name: 'Need a hint?', exact: true })).toBeFocused();
  await page.keyboard.press('Enter');
  await expect(page.getByRole('heading', { name: 'A nudge', exact: true })).toBeVisible();
  const cdp = await page.context().newCDPSession(page);
  const tree = await cdp.send('Accessibility.getFullAXTree');
  expect(tree.nodes.some(node => !node.ignored && node.role?.value === 'heading' && node.name?.value === 'A nudge')).toBe(true);
  expect(errors).toEqual([]);
});

test('save failure keeps answers and gives an explicit local fallback', async ({ page }) => {
  const suffix = Date.now();
  expect((await page.request.post(`${api}/api/auth/register`, { data: { username: `net_${suffix}`, email: `net_${suffix}@example.com`, password: 'Passw0rdX' } })).status()).toBe(201);
  await page.goto('/dsa/practice/reasoning-001');
  await page.getByRole('spinbutton').fill('0');
  await page.route('**/api/dsa-thinking/attempts', route => route.abort());
  await page.getByRole('button', { name: 'Check my answers', exact: true }).click();
  await expect(page.getByRole('alert')).toContainText('Your answers are still on this screen');
  await expect(page.getByRole('spinbutton')).toHaveValue('0');
  await page.getByRole('button', { name: 'Continue with checks in this tab', exact: true }).click();
  await page.getByRole('button', { name: 'Check my answers', exact: true }).click();
  await expect(page.getByRole('heading', { name: 'You checked every step.' })).toBeVisible();
  await expect(page.locator('.dt-feedback')).toContainText('Checked in this browser');
});

test('installed Edge supports the touch-sized mixed practice flow', async () => {
  test.skip(process.platform !== 'win32' || !fs.existsSync('C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe'), 'The installed Edge browser is unavailable.');
  const browser = await chromium.launch({ channel: 'msedge' });
  try {
    const context = await browser.newContext({ baseURL: 'http://localhost:5175', viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true, colorScheme: 'dark', reducedMotion: 'reduce' });
    const page = await context.newPage();
    await page.goto('/dsa/practice');
    await page.getByRole('button', { name: 'Start mixed practice', exact: false }).tap();
    await expect(page.getByRole('region', { name: 'Current mixed practice set' })).toContainText('Question 1 of 5');
    await page.getByRole('button', { name: 'Skip for now', exact: false }).tap();
    await expect(page.getByRole('region', { name: 'Current mixed practice set' })).toContainText('Question 2 of 5');
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1)).toBe(true);
  } finally { await browser.close(); }
});
