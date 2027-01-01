import { test, expect } from '@playwright/test';
import fs from 'node:fs';
import process from 'node:process';

test.use({ video: 'on' });

test('homepage keeps its content, immediate actions and themed responsive composition', async ({ page }) => {
  const folder = '../.tmp/home-refinement';
  fs.mkdirSync(folder, { recursive: true });
  const baseline = process.env.HOME_BASELINE === '1';
  const errors = [];
  page.on('pageerror', error => errors.push(error.message));
  for (const theme of ['light', 'dark']) {
    await page.addInitScript(value => localStorage.setItem('prepstack-theme', value), theme);
    for (const width of [1440, 768, 390, 320]) {
      await page.setViewportSize({ width, height: 900 });
      await page.goto('/');
      await expect(page.getByRole('heading', { level: 1 })).toHaveAccessibleName('Learn. Think. Adapt.');
      await page.evaluate(() => document.fonts.ready);
      await expect(page.locator('html')).toHaveAttribute('data-theme', theme);
      const overflow = await page.evaluate(() => document.documentElement.scrollWidth > innerWidth);
      expect(overflow, `${theme} ${width} page overflow`).toBe(false);
      if (width !== 320) await page.screenshot({ path: `${folder}/${baseline ? 'before' : 'after'}-${theme}-${width}.png`, fullPage: true });
      if (baseline) continue;
      await expect(page.locator('.home-editorial')).toHaveCSS('font-family', /Geist/);
      await expect(page.locator('.home-hero-caption')).toHaveCount(3);
      for (const caption of await page.locator('.home-hero-caption').all()) {
        await expect(caption).toHaveCSS('border-left-width', '1px');
        await expect(caption.locator('.home-caption-arrow')).toBeVisible();
        await expect(caption.locator('.home-caption-arrow')).toHaveCSS('border-radius', '50%');
      }
      await expect(page.locator('.home-array li.is-in-window').first()).toHaveCSS('box-shadow', 'none');
      await expect(page.getByRole('link', { name: /Build my study plan/ }).first()).toBeVisible();
      await page.getByRole('button', { name: '12 weeks', exact: true }).click();
      await expect(page.locator('.home-plan-action')).toHaveAttribute('href', '/my-plan?weeks=12');
      await expect(page.locator('.home-estimate')).toContainText('about 75 of 75');
    }
  }
  if (!baseline) {
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.getByRole('button', { name: 'Next window', exact: true }).click();
    await expect(page.locator('.home-trace')).toContainText('Sum: 1');
    await page.getByRole('button', { name: 'Next window', exact: true }).click();
    await expect(page.locator('.home-trace')).toContainText('Best so far: 2');
    await page.getByRole('button', { name: 'Reset example', exact: true }).click();
    await expect(page.locator('.home-trace')).toContainText('Best so far: -2');
    const sql = page.getByRole('tab', { name: 'SQL', exact: true });
    await sql.focus();
    await page.keyboard.press('Enter');
    await expect(page.getByRole('tabpanel')).toContainText('SELECT id, name');
    await page.keyboard.press('ArrowRight');
    await expect(page.getByRole('tab', { name: 'LLD', exact: true })).toBeFocused();
    await expect(page.getByRole('tabpanel')).toContainText('a spot must not be assigned to two vehicles');
    await page.getByRole('button', { name: /What happens to my data/ }).click();
    await expect(page.getByText('Your progress, notes and projects are tied to your account', { exact: false })).toBeVisible();
    await page.getByRole('button', { name: /What happens to my data/ }).click();
    await expect(page.getByRole('button', { name: /What happens to my data/ })).toHaveAttribute('aria-expanded', 'false');
    await page.setViewportSize({ width: 1440, height: 720 });
    await page.goto('/');
    await expect(page.locator('.home-plan-action')).toBeInViewport();
    const originalArt = await page.locator('.home-thread').evaluate(node => getComputedStyle(node).maskImage);
    expect(originalArt).toContain('understanding-thread.webp');
    await page.route('**/understanding-thread.webp', route => route.abort());
    await page.reload();
    await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
    await expect(page.locator('.home-plan-action')).toBeVisible();
    await page.unroute('**/understanding-thread.webp');
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await page.goto('/');
    expect(await page.locator('.home-thread').evaluate(node => getComputedStyle(node).transform)).toBe('none');
  }
  expect(errors).toEqual([]);
});

test('shared reader width and loading changes retain public module access', async ({ page }) => {
  for (const route of ['/notes/dbms/dbms-er-model', '/dsa/thinking/fixed-window', '/sql', '/lld', '/backend', '/roadmaps']) {
    await page.goto(route);
    await expect(page.locator('main').getByRole('heading', { level: 1 }).first()).toBeVisible();
    await expect(page.locator('.route-enter')).toHaveCSS('opacity', '1');
    expect(await page.evaluate(() => document.documentElement.scrollWidth > innerWidth)).toBe(false);
  }
});

test('wide desktop sections keep roadmap artwork away from labels and avoid orphan library cells', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  for (const width of [1440, 1920]) {
    await page.setViewportSize({ width, height: 1080 });
    await page.goto('/');
    await page.evaluate(() => document.fonts.ready);
    const geometry = await page.evaluate(() => {
      const box = selector => document.querySelector(selector).getBoundingClientRect();
      const cells = [...document.querySelectorAll('.home-library .home-directory > li')].map(node => node.getBoundingClientRect());
      return {
        diagramRight: box('.home-roadmap-branches').right,
        labelsLeft: box('.home-route-visual > ul').left,
        libraryCells: cells.length,
        rowTops: [...new Set(cells.map(rect => Math.round(rect.top)))],
        exampleHeight: box('.home-example').height,
      };
    });
    expect(geometry.labelsLeft - geometry.diagramRight).toBeGreaterThanOrEqual(20);
    expect(geometry.libraryCells).toBe(6);
    expect(geometry.rowTops).toHaveLength(3);
    expect(geometry.exampleHeight).toBeLessThan(650);
    await page.locator('.home-roadmaps').scrollIntoViewIfNeeded();
    await page.screenshot({ path: `../.tmp/home-refinement/repaired-roadmaps-${width}.png` });
    await page.locator('.home-library').scrollIntoViewIfNeeded();
    await page.screenshot({ path: `../.tmp/home-refinement/repaired-library-${width}.png` });
    await page.locator('.home-plan-method summary').click();
    await expect(page.getByRole('heading', { name: 'Tell us your goal and hours', exact: true })).toBeVisible();
    await page.locator('.home-plan-method summary').click();
    await expect(page.locator('.home-plan-method')).not.toHaveAttribute('open');
  }
});
