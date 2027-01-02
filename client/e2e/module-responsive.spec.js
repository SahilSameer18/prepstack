import { test, expect } from '@playwright/test';
import { readFileSync, readdirSync, mkdirSync, writeFileSync } from 'node:fs';
import { resolve } from 'node:path';
import process from 'node:process';

const read = path => JSON.parse(readFileSync(new URL(path, import.meta.url), 'utf8'));
const lld = read('../src/data/lld/catalog.json');
const backend = read('../src/data/backend/catalog.json').flatMap(group => group.topics);
const sqlLessons = readdirSync(new URL('../src/data/sql/modules/', import.meta.url)).filter(name => name.endsWith('.json')).map(name => read(`../src/data/sql/modules/${name}`));
const routes = {
  sql: ['/sql', '/sql/learn', '/sql/practice', ...sqlLessons.map(item => `/sql/learn/${item.slug}`), ...read('../src/data/sql/practiceCatalog.json').flatMap(item => ['', '?view=hints', '?view=solution'].map(query => `/sql/practice/${item.slug}${query}`))],
  lld: ['/lld', '/lld/guides', '/lld/cases', '/lld/practice', '/lld/cases/parking-lot/sample', ...lld.guides.map(item => `/lld/guides/${item.slug}`), ...lld.cases.flatMap(item => ['understand', 'model', 'implement', 'defend'].map(stage => `/lld/cases/${item.slug}?stage=${stage}`)), ...lld.assignments.flatMap(item => ['guided', 'independent'].flatMap(form => ['', '&view=review', '&view=reference'].map(view => `/lld/practice/${item.slug}?form=${form}${view}`)))],
  backend: ['/backend', '/backend/curriculum', '/backend/practice', ...backend.flatMap(item => ['', '/practice', '/sources'].map(view => `/backend/lessons/${item.slug}${view}`)), ...read('../src/data/backend/serviceCaseCatalog.json').map(item => `/backend/practice/${item.slug}`)],
};
const output = resolve('../.tmp/phase94/responsive');
mkdirSync(output, { recursive: true });
// Explicit visual audit only: keep ordinary browser regression runs small.
const audit = process.env.PREPSTACK_VISUAL_AUDIT === '1' ? test : test.skip;

for (const [module, paths] of Object.entries(routes)) {
  if (process.env.PREPSTACK_VISUAL_MODULE && process.env.PREPSTACK_VISUAL_MODULE !== module) continue;
  audit(`${module}: every page and practice view in both themes on desktop, tablet and phones`, async ({ page }) => {
    test.setTimeout(900000);
    const errors = [];
    const results = [];
    const moduleSelector = `.${module === 'backend' ? 'backend' : module}-module`;
    const save = complete => writeFileSync(resolve(output, `${module}-results.json`), JSON.stringify({ complete, pages: paths.length, checkedPages: new Set(results.map(result => result.path)).size, checks: results.length, errors, failures: results.filter(result => result.overflow || result.clipped.length), results }, null, 2));
    page.on('pageerror', error => errors.push({ path: page.url(), error: error.message }));
    await page.route(url => url.pathname.startsWith('/api/'), route => route.fulfill({ status: 401, json: { message: 'Not signed in' } }));
    await page.route(url => ['accounts.google.com', 'fonts.googleapis.com', 'fonts.gstatic.com'].includes(url.hostname), route => route.abort());
    await page.emulateMedia({ reducedMotion: 'reduce' });
    for (const [index, path] of paths.entries()) {
      await page.goto(path, { waitUntil: 'domcontentloaded' });
      await expect(page.locator(`.${module === 'backend' ? 'backend' : module}-module h1`).first()).toBeVisible();
      if (path.includes('view=reference')) await page.getByRole('button', { name: 'Reveal reference', exact: true }).click();
      if (path.includes('view=solution')) await page.getByRole('button', { name: 'Reveal solution', exact: true }).click();
      await page.evaluate(() => document.fonts.ready);
      const lesson = module === 'sql' && sqlLessons.find(item => path === `/sql/learn/${item.slug}`);
      if (lesson) {
        const text = await page.locator('.sql-article').textContent();
        for (const section of lesson.sections) for (const paragraph of section.paragraphs) expect(text).toContain(paragraph);
      }
      for (const theme of ['light', 'dark']) {
        await page.evaluate(value => { document.documentElement.dataset.theme = value; }, theme);
        for (const width of [1440, 768, 390, 320]) {
          await page.setViewportSize({ width, height: 1000 });
          await expect(page.locator(moduleSelector)).toBeVisible();
          const layout = await page.evaluate(selector => {
            const module = document.querySelector(selector);
            if (!module) return { overflow: false, clipped: ['Module unavailable during measurement'] };
            const clipped = [...module.querySelectorAll('h1,h2,h3,p,button,a,textarea')].filter(element => {
              if (element.closest('pre,[role=region],.sql-table-scroll,.lld-table-scroll,.be-table-scroll')) return false;
              if (element.classList.contains('sr-only')) return false;
              const box = element.getBoundingClientRect();
              return box.width > 1 && box.height > 1 && (box.right > innerWidth + 2 || box.left < -2);
            }).map(element => element.textContent.trim().slice(0, 80));
            return { overflow: document.documentElement.scrollWidth > innerWidth + 1, clipped };
          }, moduleSelector);
          const result = { path, width, theme, ...layout };
          if ([1440, 390].includes(width)) {
            await page.evaluate(() => window.scrollTo({ top: 0, behavior: 'instant' }));
            const filename = `${module}-${index}-${theme}-${width}.png`;
            await page.screenshot({ path: resolve(output, filename), animations: 'disabled' });
            result.screenshot = filename;
          }
          results.push(result);
          save(false);
        }
      }
      if (index % 20 === 0) console.log(`${module}: inspected ${index + 1}/${paths.length} routes/views`);
    }
    const failures = results.filter(result => result.overflow || result.clipped.length);
    save(true);
    expect(errors).toEqual([]);
    expect(failures).toEqual([]);
  });
}
