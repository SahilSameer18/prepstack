import { test, expect } from '@playwright/test';
import fs from 'node:fs';

test.use({ video: 'on' });
const folder = '../.tmp/home-choreography';
const transform = locator => locator.evaluate(node => getComputedStyle(node).transform);

test('cinematic timeline keeps text readable and settles immediately for interaction', async ({ page }) => {
  fs.mkdirSync(folder, { recursive: true });
  await page.emulateMedia({ reducedMotion: 'no-preference' });
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto('/', { waitUntil: 'domcontentloaded' });
  const title = page.locator('.home-hero-title > span').first();
  await expect(title).toBeVisible();
  await expect(title).toHaveCSS('opacity', '1');
  await expect.poll(() => title.evaluate(node => node.getAnimations().length)).toBe(1);
  const beats = await page.locator('.home-hero-title > span').evaluateAll(nodes => nodes.map(node => {
    const effect = node.getAnimations()[0].effect;
    return { duration: effect.getTiming().duration, delay: effect.getTiming().delay, from: effect.getKeyframes()[0].transform };
  }));
  expect(beats).toEqual([0, 160, 320].map(delay => ({ duration: 1650, delay, from: 'translateY(40px)' })));
  await page.screenshot({ path: `${folder}/cinema-opening.png` });
  await page.keyboard.press('Escape');
  await expect(title).toHaveCSS('transform', 'none');
  await expect(page.locator('.home-thread-entrance')).toHaveCSS('clip-path', 'inset(0%)');

  await page.evaluate(() => {
    const section = document.querySelector('.home-demonstration');
    scrollTo({ top: section.offsetTop - innerHeight * 0.6, behavior: 'instant' });
  });
  const heading = page.locator('.home-demonstration .home-section-heading');
  const panel = page.locator('.home-example');
  await expect.poll(() => panel.evaluate(node => node.getAnimations().length)).toBe(1);
  const directions = await page.locator('.home-demonstration [data-home-reveal]').evaluateAll(nodes => nodes.map(node => node.getAnimations()[0]?.effect.getKeyframes()[0].transform));
  expect(directions[0]).toMatch(/^translateX\(-[\d.]+px\)$/);
  expect(directions[1]).toMatch(/^translateX\([\d.]+px\)$/);
  for (const direction of directions) expect(Math.abs(parseFloat(direction.match(/-?[\d.]+/)[0]))).toBeLessThanOrEqual(56);
  await page.screenshot({ path: `${folder}/cinema-chapter-entry.png` });
  await page.getByRole('tab', { name: 'SQL', exact: true }).focus();
  await expect(panel).toHaveCSS('transform', 'none');
  await page.keyboard.press('Enter');
  await expect(page.getByRole('tabpanel')).toContainText('SELECT id, name');
  await expect.poll(() => heading.evaluate(node => node.getAnimations().length)).toBe(0);
  await page.locator('.home-library').scrollIntoViewIfNeeded();
  await page.locator('.home-demonstration').scrollIntoViewIfNeeded();
  await expect(heading).toHaveCSS('transform', 'none');
  await expect(panel).toHaveCSS('transform', 'none');

  await page.locator('.home-plan').scrollIntoViewIfNeeded();
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await expect.poll(() => page.locator('[data-home-reveal]').evaluateAll(nodes => nodes.reduce((count, node) => count + node.getAnimations().length, 0))).toBe(0);
  await expect(page.locator('.home-thread-middle')).toHaveCSS('transform', 'none');
  await page.emulateMedia({ reducedMotion: 'no-preference' });
  await page.evaluate(() => new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(resolve))));
  await expect(title).toHaveCSS('transform', 'none');
  await expect(page.locator('.home-plan-intro')).toHaveCSS('transform', 'none');
});

test('desktop story, springs and reversals follow actual scroll and example state', async ({ page }) => {
  fs.mkdirSync(folder, { recursive: true });
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.addInitScript(() => localStorage.setItem('prepstack-theme', 'dark'));
  const errors = [];
  page.on('pageerror', error => errors.push(error.message));
  await page.goto('/');
  await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
  await page.screenshot({ path: `${folder}/hero-opening.png` });
  await expect.poll(() => page.locator('.home-thread-entrance').evaluate(node => getComputedStyle(node).clipPath)).toMatch(/^inset\(0%(?: 0%){0,3}\)$/);
  await page.screenshot({ path: `${folder}/hero-rest.png` });
  const heroAtRest = await transform(page.locator('.home-thread-scroll'));
  await page.mouse.wheel(0, 450);
  await expect.poll(() => transform(page.locator('.home-thread-scroll'))).not.toBe(heroAtRest);
  await page.mouse.wheel(0, -450);
  await expect.poll(() => transform(page.locator('.home-thread-scroll'))).toBe(heroAtRest);
  await page.getByRole('button', { name: '4 weeks', exact: true }).click();
  await page.getByRole('button', { name: '12 weeks', exact: true }).click();
  await page.getByRole('button', { name: '8 weeks', exact: true }).click();
  await expect(page.locator('.home-plan-action')).toHaveAttribute('href', '/my-plan?weeks=8');

  await page.locator('.home-demonstration').scrollIntoViewIfNeeded();
  await page.getByRole('button', { name: 'Next window', exact: true }).click();
  await expect(page.locator('.home-trace')).toContainText('Sum: 1');
  await page.getByRole('button', { name: 'Next window', exact: true }).click();
  await page.getByRole('button', { name: 'Previous window', exact: true }).click();
  await expect(page.locator('.home-trace')).toContainText('Best so far: 1');
  await expect.poll(() => page.locator('.home-window-boundary').evaluate(node => Math.round(node.offsetLeft))).toBe(100);
  await page.getByRole('button', { name: 'Reset example', exact: true }).click();
  await expect.poll(() => page.locator('.home-window-boundary').evaluate(node => Math.round(node.offsetLeft))).toBe(0);
  await page.getByRole('tab', { name: 'SQL', exact: true }).click();
  await page.getByRole('tab', { name: 'DSA Thinking', exact: true }).click();
  await expect(page.locator('.home-trace')).toContainText('Sum: -2');
  await page.screenshot({ path: `${folder}/specimen.png` });

  const chapters = ['.home-library', '.home-plan', '.home-roadmaps', '.home-career', '.home-faq', '.home-closing'];
  for (const selector of chapters) {
    await page.locator(selector).scrollIntoViewIfNeeded();
    await expect(page.locator(selector).getByRole('heading').first()).toBeVisible();
    await page.screenshot({ path: `${folder}/${selector.slice(1)}.png` });
  }
  await page.locator('.home-plan').scrollIntoViewIfNeeded();
  const planPath = page.locator('.home-time-track path');
  await expect.poll(() => planPath.getAttribute('stroke-dasharray')).not.toBeNull();
  const forward = await planPath.getAttribute('stroke-dasharray');
  await page.evaluate(() => window.scrollTo({ top: 0, behavior: 'instant' }));
  await expect.poll(() => planPath.getAttribute('stroke-dasharray')).not.toBe(forward);
  await expect(page.getByRole('heading', { level: 1 })).toBeVisible();

  await page.evaluate(async () => {
    const frames = [];
    let last = performance.now();
    for (let i = 0; i < 90; i++) {
      await new Promise(requestAnimationFrame);
      const now = performance.now(); frames.push(now - last); last = now;
      window.scrollBy({ top: i < 45 ? 24 : -24, behavior: 'instant' });
    }
    window.__homeFrameSample = frames;
  });
  const frames = await page.evaluate(() => window.__homeFrameSample);
  fs.writeFileSync(`${folder}/frame-sample.json`, JSON.stringify({ environment: 'Local headless Chrome/dev fixture; diagnostic sample, not field performance or a device guarantee', frames }, null, 2));
  expect(errors).toEqual([]);
});

test('mobile, reduced motion and mid-animation navigation keep all actions available', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.addInitScript(() => localStorage.setItem('prepstack-theme', 'light'));
  await page.goto('/');
  await page.evaluate(() => document.fonts.ready);
  await expect(page.locator('.home-thread-scroll')).toHaveCSS('transform', 'none');
  await page.getByRole('button', { name: 'Next window', exact: true }).click();
  await expect(page.locator('.home-trace')).toContainText('Sum: 1');
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto('/');
  await expect(page.locator('.home-thread-scroll')).toHaveCSS('transform', 'none');
  await page.getByRole('button', { name: 'Next window', exact: true }).click();
  await expect.poll(() => page.locator('.home-window-boundary').evaluate(node => Math.round(node.offsetLeft))).toBe(100);
  await page.emulateMedia({ reducedMotion: 'no-preference' });
  await page.goto('/');
  await page.locator('.home-think-caption').click();
  await expect(page).toHaveURL(/\/dsa\/thinking$/);
  await page.goBack();
  await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
  expect(await page.locator('.home-thread-entrance').evaluate(node => getComputedStyle(node).clipPath)).toMatch(/^inset\(0%(?: 0%){0,3}\)$/);
  expect(await page.evaluate(() => document.documentElement.scrollWidth > innerWidth)).toBe(false);
});
