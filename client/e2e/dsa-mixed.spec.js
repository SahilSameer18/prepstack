import { test, expect } from '@playwright/test';

test('mixed practice keeps its neutral order and assistance across family changes', async ({ page }) => {
  const writes=[];
  page.on('request', request => { if(request.method() !== 'GET' && /\/api\/(learning|plan|problem-notes|sheets\/[^/]+\/progress)/.test(request.url())) writes.push(request.url()); });
  await page.goto('/dsa/practice');
  await expect(page.getByRole('heading', {level:1})).toHaveText('Practise without pattern labels.');
  await page.getByRole('link',{name:'Open this set →',exact:true}).first().click();
  await expect(page.getByRole('link',{name:'Open the related guide'})).toHaveCount(0);
  await page.getByRole('button',{name:'Compare my approach',exact:true}).click();
  await page.getByRole('link',{name:'Next task in this set →',exact:true}).click();
  await expect(page.getByRole('link',{name:'Open the related guide'})).toHaveCount(0);
  await expect(page.getByLabel('Your approach and test cases (optional)')).toHaveValue('');
  expect(writes).toEqual([]);
});

test('optional reference and rehearsal sets fit a mobile viewport', async ({ page }) => {
  await page.setViewportSize({width:320,height:850});
  await page.goto('/dsa/practice');
  await expect(page.getByRole('heading',{name:'Optional reference checks',exact:true})).toBeVisible();
  await expect(page.getByRole('heading',{name:'Optional interview rehearsal',exact:true})).toBeVisible();
  expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+2)).toBe(true);
  await page.goto('/dsa/practice/dev-dsa-check-046?set=invalid');
  await page.getByRole('button',{name:'Compare my approach',exact:true}).click();
  await expect(page.getByRole('link',{name:'Next task in this set →',exact:true})).toHaveCount(0);
});
