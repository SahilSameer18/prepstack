import { test, expect } from '@playwright/test';
import fs from 'node:fs';

const paths = JSON.parse(fs.readFileSync(new URL('../src/data/roadmapPreview.json', import.meta.url), 'utf8')).paths;

const frontend = '/roadmaps/frontend#javascript-core';

test('exact sheet-topic links open the right topic and retain safe legacy fallback', async ({ page }) => {
  const personal = [];
  await page.route('**/api/**', (route) => {
    const url = new URL(route.request().url());
    const headers = { 'access-control-allow-origin': 'http://localhost:5176', 'access-control-allow-credentials': 'true' };
    if (/progress|problem-notes/.test(url.pathname)) personal.push(url.pathname);
    if (url.pathname === '/api/sheets/blind-75') return route.fulfill({ headers, json: { success: true, data: {
      slug: 'blind-75', name: 'Blind 75', topics: [
        { id: 'arrays-hashing', title: 'Arrays and hashing', problems: [{ title: 'Synthetic array task', link: 'https://example.com/array', difficulty: 'Easy' }] },
        { id: 'graph', title: 'Graphs', problems: [{ title: 'Synthetic graph task', link: 'https://example.com/graph', difficulty: 'Medium' }] },
      ],
    } } });
    return route.fulfill({ status: 401, headers, json: { message: 'Not signed in' } });
  });
  for (const width of [1440, 390]) {
    await page.setViewportSize({ width, height: 900 });
    await page.goto('/roadmaps/dsa?view=read#graphs-traversal');
    const link = page.getByRole('link', { name: 'Blind 75: Graph', exact: true }).first();
    await expect(link).toHaveAttribute('href', '/dsa/blind-75?topic=graph');
    await link.click();
    const graph = page.locator('#sheet-topic-graph');
    await expect(graph).toHaveAttribute('aria-expanded', 'true');
    await expect(graph).toBeFocused();
    await expect(page.getByRole('link', { name: 'Open Synthetic graph task on its own site', exact: true })).toBeVisible();
    await expect(page.locator('#sheet-topic-arrays-hashing')).toHaveAttribute('aria-expanded', 'false');
    await graph.click();
    await expect(graph).toHaveAttribute('aria-expanded', 'false');
    await graph.click();
    await expect(graph).toHaveAttribute('aria-expanded', 'true');
    await page.goto('/dsa/blind-75?topic=no-such-topic');
    await expect(page.getByText('This topic link is no longer available.', { exact: false })).toBeVisible();
    await page.getByRole('link', { name: 'Browse the sheet', exact: true }).click();
    await expect(page).toHaveURL(/\/dsa\/blind-75$/);
    await expect(page.locator('#sheet-topic-graph')).toHaveAttribute('aria-expanded', 'false');
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1)).toBe(true);
  }
  expect(personal).toEqual([]);
});

for (const [theme, width] of [['dark', 1440], ['light', 1440], ['dark', 390]]) {
  test(`approved presentation and original resources work in ${theme} at ${width}px`, async ({ page }, testInfo) => {
    await page.setViewportSize({ width, height: 1000 });
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await page.addInitScript(value => localStorage.setItem('prepstack-theme', value), theme);
    await page.goto('/roadmaps');
    await expect(page.locator('html')).toHaveAttribute('data-theme', theme);
    await expect(page.getByRole('heading', { level: 1 }).locator('..')).toHaveCSS('opacity', '1');
    await expect(page.getByRole('link', { name: /Frontend Development.*Explore roadmap/ }).locator('..')).toHaveCSS('opacity', '1');
    await page.screenshot({ path: testInfo.outputPath(`catalogue-${theme}-${width}.png`) });
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1)).toBe(true);

    await page.goto(frontend + '/functions-and-scope');
    await expect(page.getByRole('button', { name: 'Functions and scope', exact: true })).toHaveAttribute('aria-expanded', 'true');
    await expect(page.getByRole('heading', { level: 1 }).locator('..')).toHaveCSS('opacity', '1');
    // Capture the page from its top, rather than place the fixed navbar halfway
    // down a full-page image after the deep-link scroll.
    await page.evaluate(() => window.scrollTo({ top: 0, behavior: 'instant' }));
    await page.screenshot({ path: testInfo.outputPath(`detail-${theme}-${width}.png`), fullPage: true });
    await page.getByText('Check your understanding', { exact: true }).click();
    await expect(page.getByText('Use the browser\'s developer tools to find why a script fails.', { exact: true })).toBeVisible();
    await page.getByText('Mini-project', { exact: true }).click();
    await expect(page.getByRole('link', { name: 'Generate an idea with Frontend' })).toHaveAttribute('href', '/ai-projects?stack=Frontend');
    await expect(page.getByRole('link', { name: /The Modern JavaScript Tutorial/ })).toHaveAttribute('href', 'https://javascript.info/');
    await page.getByText('Step overview', { exact: true }).click();
    await expect(page.getByText('Variables, numbers, text, lists and objects', { exact: true })).toBeVisible();
    await page.getByRole('link', { name: /Next core step.*React Basics/ }).click();
    await expect(page.getByRole('heading', { name: 'React Basics', exact: true })).toBeFocused();
    await page.goBack();
    await expect(page.getByRole('heading', { name: 'JavaScript Core', exact: true })).toBeVisible();
    await page.reload();
    await expect(page.getByRole('button', { name: 'Functions and scope', exact: true })).toHaveAttribute('aria-expanded', 'true');
  });
}

test('catalogue exposes all 16 public paths without competing previews', async ({ page }) => {
  await page.goto('/roadmaps');
  await expect(page.getByRole('heading', { name: 'Choose what you want to build.' })).toBeVisible();
  await expect(page.locator('main a[href^="/roadmaps/"]:not([href="/roadmaps/preview"])')).toHaveCount(16);
  await expect(page.getByText('Browse roadmap previews')).toHaveCount(0);
  await page.getByRole('link', { name: /Frontend Development.*Explore roadmap/ }).click();
  await expect(page.getByRole('heading', { name: 'Internet & Web Fundamentals', exact: true })).toBeVisible();
});

for (const width of [320, 390, 768, 1024, 1440]) {
  test(`topic groups remain readable at ${width}px`, async ({ page }, testInfo) => {
    await page.setViewportSize({ width, height: 900 });
    const writes = [];
    page.on('request', request => {
      if (request.method() !== 'GET' && /\/api\/(plan|learning|sheets)/.test(request.url())) writes.push(request.url());
    });
    await page.goto(frontend);
    await expect(page.getByRole('heading', { name: 'JavaScript Core', exact: true })).toBeVisible();
    const functions = page.getByRole('button', { name: /^Functions and scope/ });
    await functions.click();
    await expect(functions).toHaveAttribute('aria-expanded', 'true');
    await page.getByText('Terms in this topic', { exact: true }).click();
    await expect(page.getByText('A function retaining access to the scope where it was created.', { exact: true })).toBeVisible();
    await page.getByRole('button', { name: /^Arrays and objects/ }).click();
    await expect(functions).toHaveAttribute('aria-expanded', 'false');
    await expect(page.getByRole('button', { name: 'Arrays and objects', exact: true }).getByText(/Array methods.*Reference behavior/)).toBeVisible();
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1)).toBe(true);
    expect(await page.getByRole('main').count()).toBe(1);
    expect(writes).toEqual([]);
    await page.screenshot({ path: testInfo.outputPath(`roadmap-${width}.png`), fullPage: true });
  });
}

test('keyboard disclosure, prerequisite navigation and direct links work', async ({ page }) => {
  await page.goto(frontend + '/functions-and-scope');
  const functions = page.getByRole('button', { name: /^Functions and scope/ });
  await expect(functions).toHaveAttribute('aria-expanded', 'true');
  await functions.focus();
  await page.keyboard.press('Enter');
  await expect(functions).toHaveAttribute('aria-expanded', 'true');
  await expect(page.getByRole('heading', { name: 'Your task', exact: true })).toBeFocused();
  await functions.focus();
  await page.keyboard.press('Space');
  await expect(functions).toHaveAttribute('aria-expanded', 'true');
  const first = page.getByRole('link', { name: 'HTML Basics', exact: true });
  await first.focus();
  await page.keyboard.press('Enter');
  await expect(page.getByRole('heading', { name: 'HTML Basics', exact: true })).toBeFocused();
  await page.goBack();
  await expect(page.getByRole('heading', { name: 'JavaScript Core', exact: true })).toBeVisible();
});

test('mobile milestone picker and touch toggles stay in place after scrolling', async ({ browser }) => {
  const context = await browser.newContext({ viewport: { width: 390, height: 844 }, hasTouch: true, isMobile: true });
  const page = await context.newPage();
  await page.goto(frontend);
  const picker = page.getByText(/^All steps/);
  await picker.tap();
  await picker.tap();
  await expect(page.getByRole('link', { name: 'React Advanced', exact: true })).not.toBeVisible();
  await picker.tap();
  await page.getByRole('link', { name: 'React Advanced', exact: true }).tap();
  await expect(page.getByRole('heading', { name: 'React Advanced', exact: true })).toBeVisible();
  await expect(page.getByRole('heading', { name: 'React Advanced', exact: true })).toBeFocused();
  const button = page.getByRole('button', { name: /^TypeScript bridge/ });
  await button.scrollIntoViewIfNeeded();
  await button.tap();
  await expect(button).toHaveAttribute('aria-expanded', 'true');
  await button.tap();
  await expect(button).toHaveAttribute('aria-expanded', 'true');
  await expect(page.getByRole('heading', { name: 'Your task', exact: true })).toBeFocused();
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1)).toBe(true);
  await context.close();
});

test('new public paths and old preview bookmarks work; FDE AI stays optional', async ({ page }) => {
  await page.goto('/roadmaps');
  await page.getByRole('link', { name: /Forward Deployed Engineering.*Explore roadmap/ }).click();
  await expect(page).toHaveURL(/\/roadmaps\/forward-deployed-engineering$/);
  await expect(page.locator('meta[name="robots"]')).toHaveAttribute('content', /index, follow/);
  await expect(page.locator('link[rel="canonical"]')).toHaveAttribute('href', /\/roadmaps\/forward-deployed-engineering$/);
  await page.goto('/roadmaps/preview/forward-deployed-engineering#fde-04/ai-workflow');
  await expect(page).toHaveURL(/\/roadmaps\/forward-deployed-engineering#fde-04\/ai-workflow$/);
  await expect(page.getByRole('button', { name: /^AI-focused workflow/ })).toHaveAttribute('aria-expanded', 'true');
  await expect(page.getByText('Before this topic: AI application foundations. Use the foundation links below if you need a refresher.', { exact: true })).toBeVisible();
  await expect(page.getByRole('button', { name: /^AI-focused workflow/ })).toContainText('Optional');
  await page.getByRole('button', { name: /^Conventional integration/ }).click();
  await expect(page.getByRole('button', { name: 'Conventional integration', exact: true })).toBeVisible();
  const requiredChecks = page.getByText('Check your understanding', { exact: true }).locator('..');
  await expect(requiredChecks).not.toContainText('Evaluate support and abstention');
  await page.getByText('Mini-project', { exact: true }).click();
  await page.getByText('Optional extension', { exact: true }).click();
  await expect(page.getByRole('region', { name: 'Resources and practice' }).getByText('Evaluate support and abstention; keep the conventional workflow usable.', { exact: true })).toBeVisible();
});

test('all 16 paths, 127 steps and 290 activities render with working reading links', async ({ page }, testInfo) => {
  test.setTimeout(300000);
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.addInitScript(() => localStorage.setItem('prepstack-theme', 'dark'));
  const errors = [];
  page.on('pageerror', error => errors.push(error.message));
  let visited = 0;
  let activities = 0;
  for (const [index, path] of paths.entries()) {
    await page.setViewportSize({ width: index % 2 ? 390 : 1440, height: 900 });
    for (const milestone of path.milestones) {
      await page.goto(`/roadmaps/${path.slug}#${milestone.id}`);
      await expect(page.getByRole('heading', { name: milestone.title, exact: true, level: 2 })).toBeVisible();
      for (const group of milestone.groups) {
        const button = page.locator(`[id="${milestone.id}/${group.id}"]`);
        await button.click();
        await expect(button).toHaveAttribute('aria-expanded', 'true');
        const panel = page.locator(`[id="${milestone.id}/${group.id}-content"]`);
        await expect(panel.getByText(group.activity.practice, { exact: true })).toBeVisible();
        await expect(panel.getByText(group.activity.check, { exact: true })).toBeVisible();
        await expect(panel.locator('a').filter({ hasText: group.activity.learn.label })).toHaveAttribute('href', group.activity.learn.href);
        activities++;
      }
      if (path.candidate) {
        await page.getByText('Mini-project', { exact: true }).click();
        await expect(page.getByRole('region', { name: 'Resources and practice' }).getByText(milestone.project.brief, { exact: true })).toBeVisible();
      }
      expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1)).toBe(true);
      visited++;
    }
  }
  expect(visited).toBe(127);
  expect(activities).toBe(290);
  expect(errors).toEqual([]);
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark');
  await page.goto('/roadmaps/preview/forward-deployed-engineering#fde-04/ai-workflow');
  await expect(page.getByText('Before this topic: AI application foundations. Use the foundation links below if you need a refresher.', { exact: true })).toBeVisible();
  await page.screenshot({ path: testInfo.outputPath('fde-dark.png'), fullPage: true });
});

test('six teaching corrections appear without changing original saved curriculum sources', async ({ page }) => {
  for (const [path, step, expected] of [
    ['frontend', 'react-advanced', /synchronize with external systems/],
    ['backend', 'authentication-security', /OpenID Connect adds an identity layer/],
    ['fullstack', 'full-stack-authentication', /SameSite limits/],
    ['data-analytics', 'statistics-probability', /not the probability that the null is true/],
    ['dsa', 'dynamic-programming', /number of ways/],
    ['dsa', 'sorting-binary-search', /follow-ups need recursion/],
  ]) {
    await page.goto(`/roadmaps/${path}#${step}`);
    await expect(page.getByRole('complementary', { name: 'Important distinction' })).toContainText(expected);
    await page.getByText('Step overview', { exact: true }).click();
    await expect(page.getByText(/if nothing was going on|stops other sites from sending your cookie|best answer is built from best answers/)).toHaveCount(0);
  }
});

test('legacy links, unknown fragments, unknown candidates and reduced motion are safe', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/roadmaps/0#javascript-core');
  await expect(page.getByRole('heading', { name: 'JavaScript Core', exact: true })).toBeVisible();
  await page.goto('/roadmaps/preview/frontend#javascript-core/functions-and-scope');
  await expect(page).toHaveURL(/\/roadmaps\/frontend#javascript-core\/functions-and-scope$/);
  await expect(page.getByRole('button', { name: 'Functions and scope', exact: true })).toHaveAttribute('aria-expanded', 'true');
  await page.goto('/roadmaps/preview/frontend#%E0%A4%A');
  await expect(page.getByRole('heading', { name: 'Internet & Web Fundamentals', exact: true })).toBeVisible();
  await page.goto('/roadmaps/preview/missing');
  await expect(page.getByRole('heading', { name: 'Choose what you want to build.' })).toBeVisible();
});

test('saved plan items are unchanged after reading a preview', async ({ page }) => {
  const id = Date.now();
  const account = await page.request.post('http://localhost:3100/api/auth/register', {
    data: { username: `road_${id}`, email: `road_${id}@example.com`, password: 'Passw0rdX' },
  });
  expect(account.status()).toBe(201);
  const created = await page.request.post('http://localhost:3100/api/plan', {
    data: { goalType: 'role', roadmapSlug: 'frontend', style: 'one-topic', weeks: 4, weekdayHours: 2, weekendHours: 2, restDay: null, subjects: [] },
  });
  expect(created.status()).toBe(201);
  const before = (await created.json()).data.plan;
  await page.goto(frontend + '/functions-and-scope');
  await expect(page.getByRole('button', { name: 'Functions and scope', exact: true }).getByText(/Parameters.*Return values.*Closures/)).toBeVisible();
  await page.getByRole('navigation', { name: 'Roadmap view' }).getByRole('link', { name: 'Map', exact: true }).click();
  await page.getByRole('button', { name: 'React Basics', exact: true }).click();
  await page.getByRole('region', { name: 'Selected step' }).filter({ visible: true }).getByRole('link', { name: 'Open step', exact: true }).click();
  const after = await page.request.get('http://localhost:3100/api/plan');
  expect((await after.json()).data.plan.items).toEqual(before.items);
});


test('first visits show topics and a real start; normal step clicks do not force scrolling', async ({ page }, testInfo) => {
  test.setTimeout(120000);
  await page.setViewportSize({ width: 1440, height: 1000 });
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.addInitScript(() => localStorage.setItem('prepstack-theme', 'light'));
  await page.goto('/roadmaps/java-spring?view=read');
  await expect(page.getByText('Start here:', { exact: true })).toBeVisible();
  await expect(page.getByRole('button', { name: 'Setup and first run', exact: true })).toBeVisible();
  await expect(page.getByRole('button', { name: 'Decisions and loops', exact: true })).toBeVisible();
  await expect(page.getByRole('heading', { name: 'Your first task', exact: true })).toBeVisible();
  await expect(page.locator('a[download]')).toHaveCount(0);
  await page.screenshot({ path: testInfo.outputPath('java-desktop-light.png'), fullPage: true });
  const before = await page.evaluate(() => scrollY);
  await page.getByRole('link', { name: 'Collections, Generics and Exceptions', exact: true }).click();
  await expect(page.getByRole('heading', { name: 'Collections, Generics and Exceptions', exact: true })).toBeFocused();
  expect(Math.abs(await page.evaluate(() => scrollY) - before)).toBeLessThanOrEqual(2);
  await page.evaluate(() => window.scrollTo({ top: 120, behavior: 'instant' }));
  const scrolled = await page.evaluate(() => scrollY);
  await page.getByRole('link', { name: 'Maven and JUnit', exact: true }).click();
  await expect(page.getByRole('heading', { name: 'Maven and JUnit', exact: true })).toBeFocused();
  expect(Math.abs(await page.evaluate(() => scrollY) - scrolled)).toBeLessThanOrEqual(2);
  await page.goto('/roadmaps/frontend#react-advanced');
  await page.getByRole('link', { name: /Next core step.*Production/ }).click();
  await expect(page).toHaveURL(/#production-deployment$/);
  await page.goto('/roadmaps/data-engineering?view=read');
  await expect(page.getByRole('button', { name: 'Types and missing values', exact: true })).toBeVisible();
  await expect(page.getByRole('heading', { name: 'Your first task', exact: true })).toBeVisible();
  await expect(page.locator('a[download]')).toHaveCount(0);
  await page.getByRole('button', { name: 'Switch to dark theme', exact: true }).click();
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark');
  await page.screenshot({ path: testInfo.outputPath('data-desktop-dark.png'), fullPage: true });
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/roadmaps/java-spring?view=read');
  await expect(page.getByRole('heading', { name: 'Your first task', exact: true })).toBeVisible();
  await page.screenshot({ path: testInfo.outputPath('java-mobile-light.png'), fullPage: true });
  await page.goto('/roadmaps/data-engineering?view=read');
  await expect(page.getByRole('heading', { name: 'Your first task', exact: true })).toBeVisible();
  await page.screenshot({ path: testInfo.outputPath('data-mobile-light.png'), fullPage: true });
});

test('visual map covers all 16 roadmaps and selects every existing step without progress writes', async ({ page }) => {
  test.setTimeout(300000);
  await page.emulateMedia({ reducedMotion: 'reduce' });
  const errors = [];
  const writes = [];
  page.on('pageerror', error => errors.push(error.message));
  page.on('request', request => {
    if (request.method() !== 'GET' && /\/api\/(plan|learning|sheets)/.test(request.url())) writes.push(request.url());
  });
  let visited = 0;
  for (const [index, path] of paths.entries()) {
    await page.setViewportSize({ width: index % 2 ? 390 : 1440, height: 900 });
    await page.goto(`/roadmaps/${path.slug}`);
    const map = page.getByRole('navigation', { name: 'Visual learning path', exact: true });
    await expect(map.getByRole('button')).toHaveCount(path.milestones.length);
    for (const step of path.milestones) {
      const node = map.getByRole('button', { name: step.title, exact: true });
      await node.click();
      await expect(node).toHaveAttribute('aria-pressed', 'true');
      const summary = page.locator('section[aria-label="Selected step"]:visible');
      await expect(summary.getByRole('heading', { name: step.title, exact: true })).toBeVisible();
      await expect(summary.getByRole('link', { name: 'Open step', exact: true })).toHaveAttribute('href', `/roadmaps/${path.slug}?view=read#${step.id}`);
      if (index % 2 && step.groups.length > 3) await summary.locator('summary').click();
      for (const group of step.groups) {
        await expect(summary.getByRole('link').filter({ hasText: group.title })).toHaveAttribute('href', `/roadmaps/${path.slug}?view=read#${step.id}/${group.id}`);
      }
      const prerequisiteTitles = step.prerequisites.map(id => path.milestones.find(item => item.id === id)?.title || id);
      for (const title of prerequisiteTitles) await expect(summary.getByText('Before this:', { exact: true }).locator('..')).toContainText(title);
      expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1)).toBe(true);
      visited++;
    }
  }
  expect(visited).toBe(127);
  expect(errors).toEqual([]);
  expect(writes).toEqual([]);
});

for (const [theme, width] of [['light', 320], ['dark', 390], ['light', 768], ['dark', 1024], ['light', 1440], ['dark', 1440]]) {
  test(`visual map is readable and keyboard accessible in ${theme} at ${width}px`, async ({ page }, testInfo) => {
    await page.setViewportSize({ width, height: 1000 });
    await page.addInitScript(value => localStorage.setItem('prepstack-theme', value), theme);
    await page.goto('/roadmaps/frontend');
    const map = page.getByRole('navigation', { name: 'Visual learning path', exact: true });
    const node = map.getByRole('button', { name: 'JavaScript Core', exact: true });
    await node.focus();
    await page.keyboard.press('Enter');
    await expect(node).toBeFocused();
    await expect(node).toHaveAttribute('aria-expanded', 'true');
    const summary = page.locator('section[aria-label="Selected step"]:visible');
    await expect(summary.getByText('Before this:', { exact: true }).locator('..')).toHaveText('Before this: HTML Basics.');
    await expect(summary.getByRole('link', { name: /Variables and data types/ })).toBeVisible();
    if (width < 1024) {
      const nodeBox = await node.boundingBox();
      const detailBox = await summary.boundingBox();
      expect(detailBox.y).toBeGreaterThan(nodeBox.y);
      await summary.locator('summary').click();
      await expect(summary.getByRole('link', { name: /Debugging and modules/ })).toBeVisible();
      await summary.locator('summary').click();
      await expect(summary.getByRole('link', { name: /Debugging and modules/ })).not.toBeVisible();
    } else {
      const nodeBox = await node.boundingBox();
      expect((await summary.boundingBox()).x).toBeGreaterThan(nodeBox.x + nodeBox.width);
      await expect(summary.getByRole('link', { name: /Debugging and modules/ })).toBeVisible();
    }
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1)).toBe(true);
    await page.emulateMedia({ reducedMotion: 'reduce' });
    // The global reduced-motion rule uses 0.01ms rather than literal zero.
    expect(await node.evaluate(element => parseFloat(getComputedStyle(element).transitionDuration))).toBeLessThanOrEqual(0.001);
    await page.evaluate(() => window.scrollTo({ top: 0, behavior: 'instant' }));
    await expect(page.getByRole('heading', { level: 1 }).locator('..')).toHaveCSS('opacity', '1');
    await page.screenshot({ path: testInfo.outputPath(`visual-map-${theme}-${width}.png`), fullPage: true });
  });
}

test('map selection survives refresh, reading, Back and Forward with stable topic URLs', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 1000 });
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/roadmaps/frontend?campaign=student');
  const map = page.getByRole('navigation', { name: 'Visual learning path', exact: true });
  await page.evaluate(() => window.scrollTo({ top: 120, behavior: 'instant' }));
  const before = await page.evaluate(() => scrollY);
  await map.getByRole('button', { name: 'JavaScript Core', exact: true }).click();
  expect(Math.abs(await page.evaluate(() => scrollY) - before)).toBeLessThanOrEqual(2);
  await expect(page).toHaveURL(/campaign=student&view=map#javascript-core$/);
  await page.reload();
  await expect(map.getByRole('button', { name: 'JavaScript Core', exact: true })).toHaveAttribute('aria-pressed', 'true');
  await page.locator('section[aria-label="Selected step"]:visible').getByRole('link', { name: /Functions and scope/ }).click();
  await expect(page).toHaveURL(/campaign=student&view=read#javascript-core\/functions-and-scope$/);
  await expect(page.getByRole('button', { name: 'Functions and scope', exact: true })).toHaveAttribute('aria-expanded', 'true');
  await expect(page.getByRole('heading', { name: 'Your task', exact: true })).toBeFocused();
  await page.goBack();
  await expect(map.getByRole('button', { name: 'JavaScript Core', exact: true })).toHaveAttribute('aria-pressed', 'true');
  await page.goForward();
  await expect(page.getByRole('button', { name: 'Functions and scope', exact: true })).toHaveAttribute('aria-expanded', 'true');
  await page.getByRole('navigation', { name: 'Roadmap view' }).getByRole('link', { name: 'Map', exact: true }).click();
  await expect(map.getByRole('button', { name: 'JavaScript Core', exact: true })).toHaveAttribute('aria-pressed', 'true');
  await page.getByRole('navigation', { name: 'Roadmap view' }).getByRole('link', { name: 'Read steps', exact: true }).click();
  await expect(page.getByRole('button', { name: 'Functions and scope', exact: true })).toHaveAttribute('aria-expanded', 'true');
});

for (const [theme, width] of [['light', 1440], ['dark', 390]]) {
  test(`DSA visual refinement uses its full map lane in ${theme} at ${width}px`, async ({ page }, testInfo) => {
    await page.setViewportSize({ width, height: 1000 });
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await page.addInitScript(value => localStorage.setItem('prepstack-theme', value), theme);
    await page.goto('/roadmaps/dsa');
    const map = page.getByRole('navigation', { name: 'Visual learning path' });
    const first = map.getByRole('button', { name: 'Big O, Arrays and Hash Tables', exact: true });
    await expect(first).toHaveAttribute('aria-pressed', 'true');
    await expect(first).toContainText('Problem reasoning');
    const summary = page.locator('section[aria-label="Selected step"]:visible');
    await expect(summary.getByRole('link', { name: /Problem reasoning/ })).toContainText(/Read the problem/);
    await expect(summary.getByRole('link', { name: 'Open step', exact: true })).toHaveCSS('background-image', /linear-gradient/);
    const nodeBox = await first.boundingBox();
    const mapBox = await map.boundingBox();
    if (width >= 1024) {
      const second = await map.getByRole('button', { name: 'Two Pointers and Sliding Window', exact: true }).boundingBox();
      expect(second.x).toBeGreaterThan(nodeBox.x + nodeBox.width);
      expect((second.x + second.width - nodeBox.x) / mapBox.width).toBeGreaterThan(.9);
    } else expect(nodeBox.width / mapBox.width).toBeGreaterThan(.8);
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1)).toBe(true);
    await page.screenshot({ path: testInfo.outputPath(`dsa-studio-${theme}-${width}.png`), fullPage: true });
    await page.screenshot({ path: testInfo.outputPath(`dsa-studio-${theme}-${width}-viewport.png`) });
    await page.goto('/roadmaps/frontend');
    await page.getByRole('navigation', { name: 'Visual learning path' }).getByRole('button', { name: 'CSS Frameworks', exact: true }).click();
    await expect(page.locator('section[aria-label="Selected step"]:visible').getByText('Before this:', { exact: true }).locator('..')).toContainText('CSS: Basics and Layouts');
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1)).toBe(true);
  });
}
