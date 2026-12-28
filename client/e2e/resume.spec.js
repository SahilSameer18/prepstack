import { test, expect } from '@playwright/test';
import { fileURLToPath } from 'node:url';

// Synthetic session and intercepted APIs: no real account, resume or provider.
async function openResume(page, path = '/resume', signedIn = true) {
  await page.route('**/api/**', route => {
    const request = route.request();
    const url = new URL(request.url());
    const origin = new URL(page.url()).origin;
    const headers = { 'access-control-allow-origin': origin, 'access-control-allow-credentials': 'true', 'access-control-allow-headers': 'Content-Type' };
    if (request.method() === 'OPTIONS') return route.fulfill({ status: 204, headers });
    if (signedIn && url.pathname === '/api/auth/current-user') return route.fulfill({ headers, json: { data: { user: { _id: 'resume-synthetic', username: 'Resume learner', email: 'learner@example.com', isEmailVerified: true } } } });
    return route.fulfill({ status: 401, headers, json: { message: 'Not signed in' } });
  });
  await page.goto(path);
}

test('guest access stays protected and old anchors still open the right content', async ({ page }) => {
  await openResume(page, '/resume', false);
  await expect(page).toHaveURL(/\/login\?returnTo=/);
  await page.unroute('**/api/**');
  await openResume(page, '/resume#example');
  await expect(page.getByRole('heading', { level: 1, name: 'Fresher with an internship' })).toBeVisible();
  for (const [hash, title] of [['basics', 'Resume Guide'], ['sections', 'Build each section'], ['roles', 'Focus on the role']]) {
    await page.goto(`/resume#${hash}`);
    await expect(page.getByRole('heading', { level: 1, name: title, exact: true })).toBeVisible();
  }
  for (const [hash, title] of [['habits', 'Good habits and common problems'], ['tools', 'Other templates and writing resources']]) {
    await page.goto(`/resume#${hash}`);
    await expect(page.getByRole('heading', { level: 2, name: title })).toBeVisible();
    await expect.poll(() => page.getByRole('heading', { level: 2, name: title }).evaluate(element => element.getBoundingClientRect().top)).toBeLessThan(300);
  }
});

test('all eight destinations reflow at narrow/mobile/tablet/desktop widths in both themes', async ({ page }) => {
  const errors = [];
  page.on('pageerror', error => errors.push(error.message));
  await openResume(page);
  for (const width of [320, 390, 768, 1440]) {
    await page.setViewportSize({ width, height: 1000 });
    for (const theme of ['light', 'dark']) {
      await page.evaluate(value => { localStorage.setItem('prepstack-theme', value); document.documentElement.dataset.theme = value; }, theme);
      for (const section of ['basics', 'sections', 'bullets', 'engineering', 'roles', 'examples', 'templates', 'checklist']) {
        await page.goto(`/resume?section=${section}`);
        await expect(page.locator('#resume-content h1')).toBeVisible();
        expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1), `${width}/${theme}/${section}`).toBe(true);
      }
    }
  }
  expect(errors).toEqual([]);
});

test('examples filter honestly, annotations toggle, and Back restores the library', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 1000 });
  await openResume(page, '/resume?section=examples');
  await expect(page.getByRole('button', { name: 'Read example' })).toHaveCount(4);
  await page.getByRole('combobox', { name: 'Example role' }).click();
  await page.getByRole('option', { name: 'Frontend', exact: true }).click();
  await expect(page.getByRole('button', { name: 'Read example' })).toHaveCount(2);
  await page.getByRole('combobox', { name: 'Example experience' }).click();
  await page.getByRole('option', { name: '3–4 YOE guidance' }).click();
  await expect(page.getByRole('button', { name: 'Read example' })).toHaveCount(0);
  await expect(page.getByRole('heading', { name: 'Guidance for 3–4 YOE' })).toBeVisible();
  await page.getByRole('button', { name: 'Show all examples' }).click();
  await page.getByRole('button', { name: 'Read example' }).nth(2).click();
  await expect(page.getByRole('heading', { level: 1, name: 'Backend developer' })).toBeVisible();
  await expect(page.getByRole('complementary', { name: 'Why this example works' })).toBeVisible();
  await page.getByRole('button', { name: 'Next explanation' }).click();
  await expect(page.getByText('Explanation 2 of 3')).toBeVisible();
  await page.getByRole('button', { name: 'Use matching template' }).click();
  await expect(page).toHaveURL(/section=templates.*template=engineering/);
  await expect(page.getByRole('button', { name: /^Engineering/ })).toHaveAttribute('aria-pressed', 'true');
  await page.goBack();
  await page.getByRole('button', { name: 'Clean resume' }).click();
  await expect(page.getByRole('complementary', { name: 'Why this example works' })).toHaveCount(0);
  await page.goBack();
  await expect(page.getByRole('heading', { level: 1, name: 'Resume examples' })).toBeVisible();
});

test('worksheet copies only entered facts, handles denied clipboard and resets without saving', async ({ page }) => {
  await openResume(page, '/resume?section=bullets');
  const writes = [];
  page.on('request', request => { if (request.method() !== 'GET' && request.method() !== 'OPTIONS') writes.push(request.url()); });
  await page.evaluate(() => Object.defineProperty(navigator, 'clipboard', { configurable: true, value: { writeText: async text => { window.copiedResumeBullet = text; } } }));
  await expect(page.getByRole('button', { name: 'Copy bullet' })).toBeDisabled();
  await page.getByLabel('What did you build or change?').fill('Added ownership checks');
  await page.getByLabel('How did you do it?').fill('API tests');
  await expect(page.getByLabel('Edit the wording before you copy.', { exact: false })).toHaveValue('Added ownership checks using API tests.');
  await page.getByRole('button', { name: 'Copy bullet' }).click();
  expect(await page.evaluate(() => window.copiedResumeBullet)).toBe('Added ownership checks using API tests.');
  await page.getByLabel('Edit the wording before you copy.', { exact: false }).fill('My own reviewed wording.');
  await page.evaluate(() => Object.defineProperty(navigator, 'clipboard', { configurable: true, value: { writeText: async () => { throw new Error('Denied'); } } }));
  await page.getByRole('button', { name: 'Copy bullet' }).click();
  await expect(page.getByRole('status')).toContainText('Copy is unavailable');
  await page.getByRole('button', { name: 'Reset fields' }).click();
  await expect(page.getByLabel('What did you build or change?')).toHaveValue('');
  await expect(page.getByRole('button', { name: 'Copy bullet' })).toBeDisabled();
  expect(writes).toEqual([]);
  expect(await page.evaluate(() => Object.values(localStorage).some(value => value.includes('ownership checks')))).toBe(false);
});

test('template downloads are real and checklist export remains optional and usable', async ({ page }) => {
  await openResume(page, '/resume?section=templates');
  for (const name of ['Classic', 'Engineering', 'Professional']) {
    await page.getByRole('button', { name: new RegExp(`^${name}`) }).click();
    for (const format of ['DOCX', 'LaTeX source', 'Plain text / Markdown']) {
      await page.getByRole('radio', { name: format, exact: true }).check();
      const link = page.getByRole('link', { name: `Download ${format}`, exact: true });
      const response = await page.request.get(await link.getAttribute('href'));
      expect(response.status()).toBe(200);
      expect((await response.body()).length).toBeGreaterThan(100);
    }
  }
  const download = page.waitForEvent('download');
  await page.getByRole('link', { name: 'Download Plain text / Markdown' }).click();
  expect((await download).suggestedFilename()).toBe('prepstack-professional.md');
  await page.goto('/resume?section=checklist');
  await expect(page.getByRole('checkbox')).toHaveCount(17);
  await page.getByRole('checkbox').first().check();
  await expect(page.getByText('1 of 17 checked', { exact: true })).toBeVisible();
  const pdf = page.waitForEvent('download');
  await page.getByRole('button', { name: 'Download checklist PDF' }).click();
  const file = await pdf;
  expect(file.suggestedFilename()).toBe('prepstack-resume-checklist.pdf');
  await file.saveAs(fileURLToPath(new URL('../../.tmp/resume-phase71-checklist.pdf', import.meta.url)));
  await page.getByRole('button', { name: 'Reset checklist' }).click();
  await expect(page.getByText('0 of 17 checked', { exact: true })).toBeVisible();
});

test('mobile section menu works with keyboard and a second tap closes it', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await openResume(page);
  // Radix marks the background aria-hidden while its modal listbox is open.
  const menu = page.locator('[aria-label="Section menu"]');
  await menu.click();
  await expect(menu).toHaveAttribute('aria-expanded', 'true');
  await menu.click({ force: true });
  await expect(menu).toHaveAttribute('aria-expanded', 'false');
  await menu.click();
  await page.keyboard.press('Escape');
  await expect(menu).toBeFocused();
  await menu.focus();
  await page.keyboard.press('Space');
  await expect(page.getByRole('listbox')).toBeVisible();
  await expect(page.getByRole('option', { name: 'Fundamentals', exact: true })).toBeFocused();
  await page.keyboard.press('End');
  await expect(page.getByRole('option', { name: 'Final checklist', exact: true })).toBeFocused();
  await page.keyboard.press('Enter');
  await expect(page.getByRole('heading', { level: 1, name: 'Final resume check' })).toBeVisible();
  await expect(page.locator('#resume-content')).toBeFocused();
  await menu.click();
  await page.getByRole('option', { name: 'Templates', exact: true }).click();
  await expect(page.locator('#resume-content h1')).toHaveText('Free resume templatesEngineering');
  await page.getByRole('button', { name: 'Templates', exact: true }).click();
  await page.getByRole('button', { name: /^Classic/ }).click();
  await expect(page.getByRole('link', { name: 'Download DOCX', exact: true })).toHaveAttribute('href', '/resume-templates/prepstack-classic.docx');
});

test('optional Career handoffs keep drafts private and clear them when leaving', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await openResume(page, '/resume?section=examples&example=meera-backend');
  const mutations = [];
  page.on('request', request => {
    if (!['GET', 'OPTIONS'].includes(request.method())) mutations.push(request.url());
  });
  await page.getByRole('link', { name: 'Practise explaining a project' }).click();
  await expect(page).toHaveURL(/\/behavioral\?view=projects&area=overview/);
  const draft = page.getByRole('textbox', { name: /^Draft for/ });
  await draft.fill('Private project handoff check');
  await expect(page.getByText('Copy your draft first.', { exact: false })).toBeVisible();
  await page.getByRole('link', { name: 'Open the resume bullet worksheet' }).click();
  await expect(page).toHaveURL(/\/resume\?section=bullets/);
  await expect(page.getByLabel('What did you build or change?')).toHaveValue('');
  await page.goBack();
  await expect(draft).toHaveValue('');
  expect(await page.evaluate(() => [...Object.values(localStorage), ...Object.values(sessionStorage)].some(value => value.includes('Private project handoff check')))).toBe(false);
  expect(mutations).toEqual([]);
});

test('role guidance is discoverable without inventing extra examples', async ({ page }) => {
  await openResume(page, '/resume?section=examples&experience=3-4');
  await page.getByRole('link', { name: 'read the role guides' }).click();
  await expect(page).toHaveURL(/section=roles&experience=3-4/);
  for (const role of ['Java / Spring Boot', 'Data engineering', 'AI application development', 'DevOps']) {
    await expect(page.getByRole('heading', { name: role, exact: true })).toBeVisible();
  }
  await expect(page.getByRole('button', { name: '3–4 YOE', exact: true })).toHaveAttribute('aria-pressed', 'true');
  await page.goBack();
  await expect(page.getByRole('heading', { name: 'Guidance for 3–4 YOE' })).toBeVisible();
  await page.unroute('**/api/**');
  await openResume(page, '/behavioral?view=projects', false);
  await page.getByRole('link', { name: 'Open the resume bullet worksheet' }).click();
  await expect(page).toHaveURL(/\/login\?returnTo=.*resume/);
});
