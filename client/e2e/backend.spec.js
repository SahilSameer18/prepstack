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
      await expect(page.getByRole('navigation', { name: 'Backend Engineering sections' }).getByRole('link')).toHaveCount(4);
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
  await expect(page.locator('.be-topic-available')).toHaveCount(34);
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


test('all available topics render their own reader and working source references', async ({ page }) => {
  test.setTimeout(240000);
  const errors = []; page.on('pageerror', error => errors.push(error.message));
  await page.goto('/backend/curriculum', { waitUntil: 'domcontentloaded' });
  await expect(page.locator('.be-topic-available')).toHaveCount(34);
  const links = await page.locator('.be-topic-available').evaluateAll(nodes => nodes.map(node => node.getAttribute('href')));
  expect(links).toHaveLength(34);
  for (const href of links) {
    await page.goto(href, { waitUntil: 'domcontentloaded' });
    await expect(page.locator('.be-article h1')).toBeVisible();
    await expect(page.locator('.be-article section')).not.toHaveCount(0);
    await expect(page.locator('.be-reader-tools a').nth(1)).toHaveAttribute('href', href + '/practice');
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1)).toBe(true);
  }
  expect(errors).toEqual([]);
});

test('new mechanism pages fit phone/tablet and preserve contextual navigation', async ({ page }) => {
  test.setTimeout(90000);
  for (const slug of ['request-lifecycle', 'concurrency', 'connection-pooling', 'transactions', 'caching', 'object-storage']) {
    await page.goto('/backend/lessons/' + slug, { waitUntil: 'domcontentloaded' });
    await expect(page.locator('.be-article h1')).toBeVisible();
    for (const width of [390, 768, 1440]) {
      await page.setViewportSize({ width, height: 940 });
      await page.evaluate(value => { document.documentElement.dataset.theme = value; }, width === 1440 ? 'light' : 'dark');
      expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1)).toBe(true);
      if (['request-lifecycle', 'object-storage'].includes(slug) && width !== 768) await page.screenshot({ path: test.info().outputPath(`${slug}-${width}.png`), fullPage: true });
    }
    const trace = page.locator('.be-mechanism').first();
    await expect(trace).toBeVisible();
    await trace.getByRole('button', { name: 'Next trace event' }).click();
    await expect(trace).toContainText('Event 2 of');
    await trace.getByText('Read all events as text', { exact: true }).click();
    await expect(trace.locator('details[open]')).toBeVisible();
    if (['request-lifecycle', 'object-storage'].includes(slug)) await page.screenshot({ path: test.info().outputPath(slug + '-tablet-dark.png'), fullPage: true });
  }
  await page.goto('/backend/lessons/object-storage/practice', { waitUntil: 'domcontentloaded' });
  await page.getByRole('textbox', { name: 'Your explanation' }).fill('Do not delete the completed object.');
  await page.goto('/backend/lessons/caching/practice', { waitUntil: 'domcontentloaded' });
  await expect(page.getByRole('textbox', { name: 'Your explanation' })).toHaveValue('');
  await page.goto('/backend/lessons/not-a-topic', { waitUntil: 'domcontentloaded' });
  await expect(page.getByRole('heading', { name: 'This lesson isn’t available.' })).toBeVisible();
  await page.goto('/backend/lessons/not-a-lesson', { waitUntil: 'domcontentloaded' });
  await expect(page.getByRole('heading', { name: 'This lesson isn’t available.' })).toBeVisible();
});

test('identity, delivery and operations lessons retain mobile controls and topic downloads', async ({ page }) => {
  test.setTimeout(120000);
  const errors = [];
  page.on('pageerror', error => errors.push(error.message));
  for (const slug of ['authorization', 'sessions-and-tokens', 'webhooks', 'connection-recovery', 'observability', 'safe-shipping']) {
    const path = '/backend/lessons/' + slug;
    await page.goto(path, { waitUntil: 'domcontentloaded' });
    await expect(page.locator('.be-article h1')).toBeVisible();
    for (const [width, theme] of [[390, 'dark'], [768, 'light'], [1440, 'light']]) {
      await page.setViewportSize({ width, height: 940 });
      await page.evaluate(value => { document.documentElement.dataset.theme = value; }, theme);
      expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1)).toBe(true);
      if (['authorization', 'observability'].includes(slug) && width !== 768) {
        await page.screenshot({ path: test.info().outputPath(`${slug}-${width}-${theme}.png`), fullPage: true });
      }
    }
    const trace = page.locator('.be-mechanism').first();
    const next = trace.getByRole('button', { name: 'Next trace event' });
    await next.focus();
    await page.keyboard.press('Enter');
    await expect(trace).toContainText('Event 2 of');
    await trace.getByText('Read all events as text', { exact: true }).click();
    await expect(trace.locator('details[open]')).toBeVisible();
    await expect(page.locator('.be-article a[download]')).toHaveAttribute('href', '/backend/downloads/operations-reference.zip');
    const prediction = page.locator('.be-prediction');
    await prediction.getByRole('button').last().click();
    await expect(prediction.getByRole('status')).toContainText('Correct.');
    await page.getByRole('navigation', { name: /lesson views/ }).getByRole('link', { name: 'Practice this idea', exact: true }).click();
    await expect(page).toHaveURL(path + '/practice');
    await page.getByRole('textbox', { name: 'Your explanation' }).fill('Temporary decision for ' + slug);
    await page.getByRole('navigation', { name: /lesson views/ }).getByRole('link', { name: 'Sources', exact: true }).click();
    await expect(page).toHaveURL(path + '/sources');
    await expect(page.locator('.be-sources h1')).toBeVisible();
    await page.goBack();
    await expect(page.getByRole('textbox', { name: 'Your explanation' })).toHaveValue('');
  }
  const response = await page.request.get('/backend/downloads/operations-reference.zip');
  expect(response.ok()).toBe(true);
  expect((await response.body()).subarray(0, 2).toString()).toBe('PK');
  expect(errors).toEqual([]);
});

test('service work exposes real evidence, local files and unsaved decisions on phones', async ({ page }) => {
  test.setTimeout(120000);
  await page.goto('/backend/practice');
  await expect(page.locator('.be-start-link')).toHaveCount(8);
  await page.setViewportSize({width:1440,height:940});
  await page.screenshot({path:test.info().outputPath('service-cases-desktop.png'),fullPage:true});
  const links=await page.locator('.be-start-link').evaluateAll(nodes=>nodes.map(node=>node.getAttribute('href')));
  for(const path of links){
    await page.goto(path,{waitUntil:'domcontentloaded'});
    await expect(page.getByRole('region',{name:'Case evidence'})).toBeVisible();
    await page.setViewportSize({width:390,height:940});
    expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1)).toBe(true);
    const draft=page.getByRole('textbox',{name:'Your explanation'});
    await draft.fill('The observed failure is not proof of a new business action.');
    await page.getByText('Compare with the reasoning guide',{exact:true}).click();
    await expect(page.locator('.be-reasoning-guide')).toContainText('not automatic grading');
    if(path.endsWith('stale-read'))await page.screenshot({path:test.info().outputPath('service-case-phone.png'),fullPage:true});
    await page.reload();await expect(draft).toHaveValue('');
    await expect(page.locator('a[download]')).toHaveAttribute('href','/backend/downloads/service-work.zip');
  }
  const download=await page.request.get('/backend/downloads/service-work.zip');expect(download.ok()).toBe(true);
  expect((await download.body()).subarray(0,2).toString()).toBe('PK');
});

test('overview states API and database prerequisites and keeps Ask optional',async({page})=>{
  await page.goto('/backend');
  await expect(page.getByText('Assumes you have built a basic HTTP API and read/written to a database before.',{exact:false})).toBeVisible();
  await expect(page.getByRole('link',{name:'Start with the Backend Roadmap first.'})).toHaveAttribute('href','/roadmaps/backend');
  await page.setViewportSize({width:390,height:940});
  await page.evaluate(()=>{document.documentElement.dataset.theme='dark';});
  await page.screenshot({path:test.info().outputPath('backend-prerequisite-phone.png'),fullPage:true});
  await page.getByRole('button',{name:'Open Ask PrepStack'}).click();
  await expect(page.getByText("Sign in to ask questions answered from PrepStack's public Backend Engineering lessons.")).toBeVisible();
  await page.getByRole('button',{name:'Close concept help'}).click();
  await expect(page.locator('#backend-concept-help')).toHaveCount(0);
});
