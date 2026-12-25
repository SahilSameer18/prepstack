// Verify only the static owner-review proposal; no app, API, provider or database.
const { pathToFileURL } = require('node:url');
const path = require('node:path');
const fs = require('node:fs');
const root = path.resolve(__dirname, '../../..');
const { chromium } = require(path.join(root, 'client/node_modules/@playwright/test'));

(async () => {
  const browser = await chromium.launch({ headless: true });
  const page = await browser.newPage();
  const file = path.resolve(root, 'docs/refinement-plans/learner-experience-preview.html');
  const output = path.resolve(root, 'docs/screenshots/refinement-proposals');
  fs.mkdirSync(output, { recursive: true });
  const errors = [];
  const network = [];
  page.on('pageerror', error => errors.push(error.message));
  page.on('request', request => { if (/^https?:/.test(request.url())) network.push(request.url()); });
  let cases = 0;
  for (const width of [320, 390, 1440]) {
    await page.setViewportSize({ width, height: 940 });
    for (const screen of ['dsa', 'notes', 'roadmap']) {
      await page.goto(`${pathToFileURL(file).href}#${screen}`);
      await page.locator(`#${screen}`).waitFor({ state: 'visible' });
      if (await page.locator('.screen:visible').count() !== 1) throw Error('Multiple competing screens');
      if (await page.evaluate(() => document.documentElement.scrollWidth > innerWidth + 1)) throw Error(`Overflow: ${screen} at ${width}`);
      const summary = page.locator(`#${screen} details:visible > summary`).first();
      await summary.focus();
      await page.keyboard.press('Enter');
      if (!(await summary.evaluate(el => el.parentElement.open))) throw Error('Keyboard disclosure failed');
      await page.keyboard.press('Enter');
      if (width !== 320) {
        await page.screenshot({ path: path.join(output, `${screen}-${width}.png`), fullPage: true });
      }
      cases++;
    }
  }
  await page.goto(`${pathToFileURL(file).href}#roadmap`);
  await page.getByRole('link', { name: 'Read the indexing example' }).click();
  if (!(await page.locator('#notes').isVisible())) throw Error('Source handoff failed');
  await page.goBack();
  if (!(await page.locator('#roadmap').isVisible())) throw Error('Return failed');
  if (errors.length || network.length) throw Error(JSON.stringify({ errors, network }));
  await browser.close();
  console.log(JSON.stringify({ viewportScreenCases: cases, screenshots: 6, keyboardDisclosures: cases, sourceAndBack: true, runtimeErrors: errors.length, externalRequests: network.length }));
})().catch(error => { console.error(error); process.exit(1); });
