import { test, expect } from '@playwright/test';

async function openPractice(page, path = '/behavioral', signedIn = false) {
  await page.route('**/api/**', (route) => {
    const request = route.request();
    const headers = { 'access-control-allow-origin': 'http://localhost:5176', 'access-control-allow-credentials': 'true', 'access-control-allow-headers': 'Content-Type' };
    if (request.method() === 'OPTIONS') return route.fulfill({ status: 204, headers });
    const url = new URL(request.url());
    if (signedIn && url.pathname === '/api/auth/current-user') return route.fulfill({ headers, json: { data: { user: { _id: 'career-synthetic', username: 'Learner', email: 'learner@example.com', isEmailVerified: true } } } });
    if (signedIn && url.pathname === '/api/usage') return route.fulfill({ headers, json: { data: {} } });
    return route.fulfill({ status: 401, json: { message: 'Not signed in' }, headers });
  });
  await page.goto(path);
  await expect(page.getByRole('heading', { level: 1, name: 'Make your experience clear.' })).toBeVisible();
}

test('public questions preserve the bank, tailored structures, search and follow-ups', async ({ page }) => {
  await openPractice(page);
  await expect(page.getByText('Present → past → next', { exact: false })).toBeVisible();
  await page.getByRole('button', { name: 'Workplace', exact: true }).click();
  await expect(page.getByRole('blockquote')).toContainText('backend features');
  await page.getByRole('button', { name: 'Go deeper', exact: true }).click();
  await expect(page.getByText('What would you need to learn first in this role?')).toBeVisible();
  await page.getByRole('searchbox').fill('technical debt');
  await expect(page.getByRole('heading', { name: 'Tell me about a time you had to choose between quality and time.' })).toBeVisible();
  await page.getByRole('searchbox').fill('nonsense-no-result');
  await expect(page.getByRole('heading', { name: 'No questions match' })).toBeVisible();
  await page.getByRole('button', { name: 'Reset filters' }).click();
  await expect(page.getByRole('heading', { name: 'Tell me about yourself.' })).toBeVisible();
});

test('story drafts survive view changes, copy safely, clear and disappear on refresh', async ({ page }) => {
  await openPractice(page, '/behavioral?view=stories');
  const writes = [];
  page.on('request', (request) => { if (['POST', 'PUT', 'PATCH'].includes(request.method())) writes.push(request.url()); });
  await page.evaluate(() => { window.__copies = []; Object.defineProperty(navigator, 'clipboard', { configurable: true, value: { writeText: async (value) => { window.__copies.push(value); } } }); });
  await page.getByLabel('Give this story a short name').fill('Private setup story');
  await page.getByLabel('Action — what did you do, and why?').fill('I reproduced the missing setup step.');
  await page.getByRole('checkbox', { name: 'Teamwork', exact: true }).check();
  await page.getByRole('button', { name: 'Copy draft', exact: true }).click();
  await expect(page.getByRole('status').filter({ hasText: 'Copied.' })).toBeVisible();
  expect(await page.evaluate(() => window.__copies[0])).toContain('Private setup story');
  await page.getByRole('button', { name: 'Questions', exact: true }).click();
  await page.getByRole('button', { name: 'Story Bank', exact: true }).click();
  await expect(page.getByLabel('Give this story a short name')).toHaveValue('Private setup story');
  expect(page.url()).not.toContain('Private');
  expect(await page.evaluate(() => JSON.stringify({ ...localStorage, ...sessionStorage }))).not.toContain('Private setup story');
  await page.reload();
  await expect(page.getByLabel('Give this story a short name')).toHaveValue('');
  await page.getByLabel('Give this story a short name').fill('Clear this');
  await page.getByRole('button', { name: 'Clear this story' }).click();
  await expect(page.getByLabel('Give this story a short name')).toHaveValue('');
  expect(writes).toEqual([]);
});

test('project areas keep drafts and show usable feedback when clipboard is denied', async ({ page }) => {
  await openPractice(page, '/behavioral?view=projects');
  await page.getByLabel('Draft for explain the project').fill('My local notice board.');
  const area = page.getByRole('combobox', { name: 'Project defense area' });
  await area.focus();
  await page.keyboard.press('Enter');
  await expect(page.getByRole('listbox')).toBeVisible();
  await expect(page.getByRole('option', { name: '01 · Explain the project' })).toBeFocused();
  await page.keyboard.press('End');
  // Radix moves focus asynchronously. Confirm the destination before selecting it.
  await expect(page.getByRole('option', { name: '15 · Limits and next improvements' })).toBeFocused();
  await page.keyboard.press('Enter');
  await expect(page.getByRole('heading', { name: 'Limits and next improvements', exact: true })).toBeVisible();
  await area.click();
  await page.getByRole('option', { name: '01 · Explain the project' }).click();
  await expect(page.getByLabel('Draft for explain the project')).toHaveValue('My local notice board.');
  await page.evaluate(() => Object.defineProperty(navigator, 'clipboard', { configurable: true, value: { writeText: async () => { throw new Error('Denied'); } } }));
  await page.getByRole('button', { name: 'Copy draft', exact: true }).click();
  await expect(page.getByText('Copy was blocked.', { exact: false })).toBeVisible();
  await page.getByText('Review my answer', { exact: true }).click();
  await page.getByRole('checkbox', { name: /Architecture/ }).check();
  await page.getByRole('button', { name: 'Clear this draft', exact: true }).click();
  await expect(page.getByLabel('Draft for explain the project')).toHaveValue('');
});

test('four views reflow on desktop and narrow mobile, with working mobile question selection', async ({ page }) => {
  const errors = [];
  page.on('pageerror', (error) => errors.push(error.message));
  await openPractice(page);
  for (const width of [1440, 390, 320]) {
    await page.setViewportSize({ width, height: 900 });
    for (const view of ['questions', 'stories', 'projects', 'guide']) {
      await page.goto(`/behavioral?view=${view}`);
      await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
      expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1)).toBe(true);
    }
  }
  await page.goto('/behavioral');
  const picker = page.getByRole('combobox', { name: 'Choose a question' });
  await picker.click();
  await page.getByRole('option', { name: '3. What is your greatest weakness?' }).click();
  await expect(page.getByRole('heading', { name: 'What is your greatest weakness?', exact: true })).toBeVisible();
  await page.getByRole('textbox', { name: 'Draft your answer or follow-up' }).fill('An honest limitation.');
  await page.getByRole('button', { name: 'Clear this draft', exact: true }).click();
  await expect(page.getByRole('textbox', { name: 'Draft your answer or follow-up' })).toHaveValue('');
  expect(errors).toEqual([]);
});

test('sequential question numbers, visible selection and old identities agree', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await openPractice(page);
  const list = page.getByRole('navigation', { name: 'Questions', exact: true });
  const numbers = await list.locator('button > span').allTextContents();
  expect(numbers).toEqual(Array.from({ length: 65 }, (_, index) => String(index + 1).padStart(2, '0')));
  await page.getByRole('textbox', { name: 'Draft your answer or follow-up' }).scrollIntoViewIfNeeded();
  await list.getByRole('button').nth(3).click();
  const heading = page.getByRole('heading', { name: 'Why should we hire you?', exact: true });
  await expect(heading).toBeFocused();
  await expect(page.getByText('Question 04 of 65', { exact: true })).toBeVisible();
  await expect(page).toHaveURL(/question=6/);
  await expect.poll(() => heading.evaluate((element) => element.getBoundingClientRect().top)).toBeGreaterThan(75);
  await expect.poll(() => heading.evaluate((element) => element.getBoundingClientRect().top)).toBeLessThan(250);
  await page.getByRole('textbox', { name: 'Draft your answer or follow-up' }).fill('My genuine example.');
  await page.getByRole('button', { name: 'Story Bank', exact: true }).click();
  await page.getByRole('button', { name: 'Questions', exact: true }).click();
  await expect(heading).toBeVisible();
  await expect(page.getByRole('textbox', { name: 'Draft your answer or follow-up' })).toHaveValue('My genuine example.');
  await page.goto('/behavioral?view=questions&question=65');
  await expect(page.getByRole('heading', { name: /Describe a decision you made with incomplete information/ })).toBeVisible();
  await expect(page.getByText('Question 65 of 65', { exact: true })).toBeVisible();
});

test('Career Ask uses only its explicit question and never attaches story drafts', async ({ page }) => {
  await openPractice(page, '/behavioral?view=stories', true);
  await page.getByLabel('Give this story a short name').fill('Private synthetic story, never attached');
  await page.getByRole('button', { name: 'How to answer', exact: true }).click();
  await page.getByText('Ask about these guides (optional)', { exact: true }).click();
  const requests = [];
  await page.route('**/api/knowledge/ask', (route) => {
    if (route.request().method() === 'OPTIONS') return route.fallback();
    requests.push(route.request().postDataJSON());
    return route.fulfill({ headers: { 'access-control-allow-origin': 'http://localhost:5176', 'access-control-allow-credentials': 'true' }, json: { data: { mode: 'extractive', citations: [{ sectionId: '51', title: 'Explain a career move', subject: 'behavioral', url: '/behavioral?view=questions&question=51', quote: 'Use true experiences.' }] } } });
  });
  await page.getByRole('textbox', { name: 'Ask PrepStack a question' }).fill('How do I explain a career move?');
  await page.getByRole('button', { name: 'Ask', exact: true }).click();
  await expect(page.getByRole('link', { name: /Explain a career move/ })).toBeVisible();
  expect(requests).toEqual([{ question: 'How do I explain a career move?', subject: 'behavioral', interviewMode: false }]);
  expect(JSON.stringify(requests)).not.toContain('Private synthetic story');
});
