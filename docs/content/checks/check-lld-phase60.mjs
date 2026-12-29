import { chromium } from '../../../client/node_modules/@playwright/test/index.mjs';
import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import http from 'node:http';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

// A local design-artifact check, not the app or a trusted learner-code evaluator.
// Uses existing Playwright/Chrome; never reads .env, calls an API or installs tooling.
const root = path.resolve(fileURLToPath(new URL('../../../', import.meta.url)));
const capture = process.argv.includes('--capture');
const folder = 'docs/refinement-plans/phase6-ui/v3';
const screens = ['overview', 'learn', 'lesson', 'design', 'case', 'build', 'assignment', 'review', 'reference'];
const report = { layouts: [], interactions: [], pageErrors: [], networkWrites: [] };

const server = http.createServer(async (request, response) => {
  try {
    const name = new URL(request.url, 'http://localhost').pathname;
    const permitted = name.startsWith(`/${folder}/`) ||
      name.startsWith('/client/node_modules/@fontsource-variable/') ||
      name === '/client/public/favicon.svg';
    const file = path.resolve(root, `.${decodeURIComponent(name)}`);
    if (!permitted || !file.startsWith(root + path.sep)) {
      response.writeHead(404).end();
      return;
    }
    const types = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript', '.css': 'text/css', '.woff2': 'font/woff2', '.svg': 'image/svg+xml' };
    response.setHeader('Content-Type', types[path.extname(file)] || 'application/octet-stream');
    response.end(await fs.readFile(file));
  } catch {
    response.writeHead(404).end();
  }
});
await new Promise(resolve => server.listen(5175, '127.0.0.1', resolve));
let browser;
try {
  browser = await chromium.launch({ channel: 'chrome' });
  const context = await browser.newContext({ reducedMotion: 'reduce' });
  const page = await context.newPage();
  const origin = `http://127.0.0.1:5175/${folder}/proposal.html`;
  const open = query => page.goto(`${origin}?${query}`);
  page.on('pageerror', error => report.pageErrors.push(error.message));
  page.on('request', request => {
    if (request.method() !== 'GET') report.networkWrites.push(request.url());
  });

  for (const [index, screen] of screens.entries()) {
    for (const width of [320, 390, 768, 1440]) {
      for (const theme of ['light', 'dark']) {
        await page.setViewportSize({ width, height: 1000 });
        await open(`screen=${screen}&theme=${theme}${screen === 'lesson' ? '&guide=invariants' : ''}`);
        await page.evaluate(() => document.fonts.ready);
        const layout = await page.evaluate(() => ({
          width: innerWidth,
          scrollWidth: document.documentElement.scrollWidth,
          heading: document.querySelector('main h1')?.textContent,
          fontLoaded: document.fonts.check('16px Geist'),
        }));
        assert(layout.heading, `${screen}: no main heading`);
        assert(layout.fontLoaded, `${screen}: font not loaded`);
        assert(layout.scrollWidth <= width + 1, `${screen}/${width}/${theme}: page overflow`);
        report.layouts.push({ screen, theme, ...layout });
        if (capture && theme === 'light' && [390, 1440].includes(width)) {
          const label = width === 390 ? 'mobile' : 'desktop';
          const filename = `${String(index + 1).padStart(2, '0')}-${screen}-${label}.png`;
          await page.screenshot({ path: path.join(root, folder, filename), fullPage: true });
        }
      }
    }
  }

  await open('screen=overview');
  await page.getByRole('link', { name: 'Start learning' }).click();
  assert.match(await page.locator('main h1').innerText(), /Turn a request/);
  report.interactions.push('Primary start opens Requirements with a concrete example.');

  await open('screen=case');
  await page.getByRole('button', { name: 'Next step' }).click();
  assert.match(await page.locator('#parking-result').innerText(), /Available is now 0/);
  assert.equal(await page.locator('.spot.free').count(), 0);
  await page.getByRole('button', { name: 'Next step' }).click();
  assert.match(await page.locator('#parking-result').innerText(), /changes nothing/);
  await page.getByRole('button', { name: 'Reset', exact: true }).click();
  assert.equal(await page.locator('.spot.free').count(), 1);
  report.interactions.push('Accepted/rejected/reset parking states agree.');

  await open('screen=assignment');
  const cells = await page.locator('.state-table tbody tr').last().locator('td').allTextContents();
  assert.deepEqual(cells, ['confirm(R1)', 'CONFIRMED', '2', '0', '3']);
  report.interactions.push('Inventory confirmation leaves available 2, active held 0, confirmed 3.');

  const notes = page.getByRole('textbox', { name: 'Plan, observations and local test evidence' });
  await notes.fill('phase6-synthetic-draft');
  await page.reload();
  assert.equal(await notes.inputValue(), 'phase6-synthetic-draft');
  assert.equal(await page.evaluate(() => Object.values(localStorage).some(value => value.includes('phase6-synthetic-draft'))), false);
  await page.getByRole('button', { name: 'Clear notes', exact: true }).click();
  await page.reload();
  assert.equal(await notes.inputValue(), '');
  report.interactions.push('Per-tab notes survive refresh, clear, and do not enter localStorage.');

  const reveal = page.getByRole('button', { name: /Reference implementation — reveal/ });
  await reveal.click();
  await page.keyboard.press('Escape');
  assert(await reveal.evaluate(element => element === document.activeElement));
  await reveal.click();
  await page.getByRole('link', { name: 'Show reference' }).click();
  assert.match(page.url(), /screen=reference/);
  await page.goBack();
  assert.match(page.url(), /screen=assignment/);
  report.interactions.push('Reference reveal, Escape focus and Back retain task context.');

  await open('screen=build');
  await page.getByRole('radio', { name: /Independent rehearsal/ }).check();
  await page.waitForURL(/mode=independent/);
  await page.getByRole('link', { name: /Inventory Reservation/ }).click();
  assert.match(page.url(), /mode=independent/);
  report.interactions.push('Independent mode remains selected on the task.');

  await open('screen=learn');
  await page.getByRole('searchbox').fill('not-a-guide');
  assert(await page.locator('#empty-results').isVisible());
  await page.getByRole('searchbox').fill('');
  assert.equal(await page.locator('.catalogue-row:visible').count(), 12);
  report.interactions.push('Guide search exposes an empty state and resets all twelve guides.');

  const blocked = await context.newPage();
  await blocked.addInitScript(() => Object.defineProperty(window, 'sessionStorage', {
    get() { throw new DOMException('Blocked', 'SecurityError'); },
  }));
  await blocked.goto(`${origin}?screen=assignment`);
  await blocked.getByRole('textbox', { name: 'Plan, observations and local test evidence' }).fill('memory only');
  assert.match(await blocked.locator('#draft-status').innerText(), /memory only/);
  await blocked.close();
  report.interactions.push('Unavailable sessionStorage leaves a usable memory draft and a clear warning.');

  assert.deepEqual(report.pageErrors, []);
  assert.deepEqual(report.networkWrites, []);
  await fs.mkdir(path.join(root, '.tmp'), { recursive: true });
  await fs.writeFile(path.join(root, '.tmp/lld-phase60-results.json'), JSON.stringify(report, null, 2) + '\n');
  console.log(JSON.stringify({ layoutStates: report.layouts.length, interactionChecks: report.interactions.length, pageErrors: 0, networkWrites: 0, screenshotsUpdated: capture }));
  await context.close();
} finally {
  await browser?.close();
  server.closeAllConnections();
  await new Promise(resolve => server.close(resolve));
}
