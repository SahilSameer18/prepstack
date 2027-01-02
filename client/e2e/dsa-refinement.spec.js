import { test, expect } from '@playwright/test';
import fs from 'node:fs';

const folder = '../.tmp/dsa93/screens';
test.use({ video: 'on' });

test('discovery and optional entry keep exact window states, query context and responsive themes', async ({ page }) => {
  test.setTimeout(120000);
  fs.mkdirSync(folder, { recursive: true });
  const errors=[];page.on('pageerror',e=>errors.push(e.message));
  for(const theme of ['light','dark']) {
    await page.addInitScript(value=>localStorage.setItem('prepstack-theme',value),theme);
    for(const width of [1440,768,390]) {
      await page.setViewportSize({width,height:1000});
      await page.goto('/dsa/thinking');
      await expect(page.locator('html')).toHaveAttribute('data-theme',theme);
      const demo=page.getByRole('region',{name:'Explore a sliding window'});
      await expect(demo).toContainText('Best so far: 8');
      await demo.getByRole('button',{name:'Next range'}).click();
      await expect(demo).toContainText('Best so far: 9');
      await demo.getByRole('button',{name:'Next range'}).click();
      await expect(demo).toContainText('Total: 8');
      await expect(demo).toContainText('Largest sum: 9');
      await demo.getByRole('button',{name:'Reset',exact:true}).click();
      await expect(demo).toContainText('Best so far: 8');
      expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1)).toBe(true);
      await page.screenshot({path:`${folder}/thinking-${theme}-${width}.png`,fullPage:true});
    }
  }
  await page.goto('/dsa/thinking/start');
  await page.getByRole('radio',{name:/I know the basics/}).check();
  await expect(page.locator('.dt-start-recommendation')).toContainText('Find a useful starting point');
  await page.getByRole('radio',{name:/I’m new/}).check();
  await expect(page.getByRole('link',{name:'Start with foundations'})).toHaveAttribute('href','/dsa/thinking/foundations');
  await page.screenshot({path:`${folder}/start-dark-390.png`,fullPage:true});
  await page.goto('/dsa/thinking?area=arrays');
  await page.getByRole('button',{name:'By problem clues'}).click();
  await page.getByRole('searchbox',{name:'Find an approach in Arrays'}).fill('prefix');
  await expect(page).toHaveURL(/area=arrays.*view=clues.*q=prefix/);
  await expect(page.locator('.dt-approach-card')).toHaveCount(1);
  await page.reload();
  await expect(page.getByRole('button',{name:'By problem clues'})).toHaveAttribute('aria-pressed','true');
  await expect(page.getByRole('searchbox')).toHaveValue('prefix');
  expect(errors).toEqual([]);
});

test('guides keep exact reset, Java, family walkthroughs and reduced-motion controls',async({page})=>{
  test.setTimeout(90000);
  await page.emulateMedia({reducedMotion:'reduce'});
  const errors=[];page.on('pageerror',e=>errors.push(e.message));
  for(const width of [1440,390,320]) {
    await page.setViewportSize({width,height:1000});
    await page.goto('/dsa/thinking/fixed-window?area=arrays');
    const worked=page.getByTestId('worked-example');
    await worked.getByRole('button',{name:'Next step',exact:true}).click();
    await expect(worked).toContainText('Step 2 of');
    await worked.getByRole('button',{name:'Reset',exact:true}).click();
    await expect(worked).toContainText('Step 1 of');
    await worked.getByText('Compare with Java',{exact:true}).click();
    await expect(worked.getByRole('button',{name:'Copy Java code'})).toBeVisible();
    expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1)).toBe(true);
    await page.screenshot({path:`${folder}/guide-reduced-${width}.png`,fullPage:true});
  }
  await page.goto('/dsa/thinking/graph-traversal');
  const graph=page.getByRole('region',{name:'Trace connected components'});
  const next=graph.getByRole('button',{name:'Next graph step'});
  while(await next.isEnabled())await next.click();
  await expect(graph).toContainText('this component is finished');
  await expect(graph.locator('dd').last()).toHaveText('3');
  await graph.getByRole('button',{name:'Reset graph'}).click();
  await expect(graph.locator('dd').last()).toHaveText('0');
  await page.screenshot({path:`${folder}/graph-320.png`,fullPage:true});
  expect(errors).toEqual([]);
});

test('independent practice saves local help truthfully and keeps scratchpad local',async({page})=>{
  const writes=[];page.on('request',r=>{if(r.method()!=='GET'&&/\/api\/(dsa-thinking|learning|plan|problem-notes|sheets)/.test(r.url()))writes.push(r.url());});
  await page.setViewportSize({width:390,height:844});
  await page.goto('/dsa/practice/reasoning-046');
  await page.getByRole('spinbutton').fill('-6');
  await page.locator('.dt-scratchpad-disclosure > summary').click();
  await page.getByLabel('Scratchpad (optional)').fill('Private screen-only reasoning');
  await page.getByRole('button',{name:'Need a hint?',exact:true}).click();
  await page.reload();
  await expect(page.getByRole('spinbutton')).toHaveValue('-6');
  await expect(page.getByText('Help is recorded for this question.',{exact:true})).toBeVisible();
  await page.locator('.dt-scratchpad-disclosure > summary').click();
  await expect(page.getByLabel('Scratchpad (optional)')).toHaveValue('');
  await page.getByRole('button',{name:'Check my answers',exact:true}).click();
  await expect(page.locator('.dt-feedback')).toBeVisible();
  await page.screenshot({path:`${folder}/practice-390.png`,fullPage:true});
  expect(writes).toEqual([]);
});


test('sidebar links navigate once and chevrons expand once without changing route',async({page})=>{
  await page.setViewportSize({width:1440,height:1000});
  await page.goto('/dsa/thinking?area=arrays');
  const sidebar=page.locator('.dt-sidebar');
  await expect(sidebar.getByText('Browse topics',{exact:true})).toHaveCount(0);
  const expand=sidebar.getByRole('button',{name:'Expand Strings subtopics',exact:true});
  const before=page.url();await expand.click();
  await expect(sidebar.getByRole('button',{name:'Collapse Strings subtopics'})).toHaveAttribute('aria-expanded','true');
  expect(page.url()).toBe(before);
  await sidebar.getByRole('link',{name:'Strings',exact:true}).click();
  await expect(page).toHaveURL(/area=strings/);
  await expect(sidebar.getByRole('link',{name:'Strings',exact:true})).toHaveAttribute('aria-current','page');
  await sidebar.getByRole('button',{name:'Collapse Strings subtopics'}).click();
  await sidebar.getByRole('button',{name:'Expand Strings subtopics'}).focus();
  await page.keyboard.press('Space');
  await expect(sidebar.getByRole('button',{name:'Collapse Strings subtopics'})).toHaveAttribute('aria-expanded','true');
  await page.keyboard.press('Escape');
  await expect(sidebar.getByRole('button',{name:'Expand Strings subtopics'})).toBeFocused();
  await page.screenshot({path:`${folder}/sidebar-desktop.png`});
  await page.setViewportSize({width:390,height:844});
  await page.getByRole('button',{name:'Topics',exact:true}).click();
  await sidebar.getByRole('button',{name:'Expand Graphs subtopics'}).click();
  await expect(sidebar.getByRole('button',{name:'Collapse Graphs subtopics'})).toHaveAttribute('aria-expanded','true');
  expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1)).toBe(true);
  await page.screenshot({path:`${folder}/sidebar-mobile.png`});
});

test('sheet ledger preserves public rows, source links, filters and account notes with retry',async({page})=>{
  test.setTimeout(120000);
  const suffix=Date.now();
  await page.goto('/dsa');
  await expect(page.locator('.ds-sheet-row')).toHaveCount(5);
  await expect(page.getByRole('heading',{level:1})).toHaveText('Choose your practice track.');
  await page.screenshot({path:`${folder}/sheets-light-1440.png`,fullPage:true});
  await page.goto('/dsa/blind-75');
  await expect(page.locator('.ds-progress-strip')).toContainText('Sign in to save progress');
  const first=page.locator('.sheet-problem').first();
  await first.getByRole('button',{name:/Mark .* as solved/}).click();
  await expect(page.getByText('Sign in to save your progress',{exact:false}).first()).toBeVisible();
  await page.goto('/dsa/blind-75');
  await page.getByRole('textbox',{name:'Search problems',exact:true}).fill('Two Sum');
  const sheetData=(await (await page.request.get('http://localhost:3100/api/sheets/blind-75')).json()).data;
  const expected=sheetData.topics.flatMap(topic=>topic.problems).filter(problem=>problem.title.toLowerCase().includes('two sum')).length;
  await expect(page.locator('.sheet-problem')).toHaveCount(expected);
  await page.getByRole('textbox',{name:'Search problems',exact:true}).fill('No such item xyz');
  await expect(page.getByText('No problems match these filters',{exact:true})).toBeVisible();
  const registered=await page.request.post('http://localhost:3100/api/auth/register',{data:{username:`ledger_${suffix}`,email:`ledger_${suffix}@example.com`,password:'Passw0rdX'}});
  expect(registered.status()).toBe(201);
  await page.goto('/dsa/blind-75');
  await expect(page.locator('.ds-progress-strip')).toContainText('0 of 75 solved');
  const row=page.locator('.sheet-problem').first();
  await row.getByRole('button',{name:/Mark .* as solved/}).click();
  await expect(page.locator('.ds-progress-strip')).toContainText('1 of 75 solved');
  await expect(row.getByRole('button',{name:/Mark .* as unsolved/})).toBeEnabled();
  await row.getByRole('button',{name:/Add approach notes/}).click();
  const note=row.getByRole('region',{name:/Your approach to/});
  const input=note.getByRole('textbox');
  await expect(input).toBeEnabled();
  await input.fill('Compare distinct values before choosing an approach.');
  await expect(note.getByRole('status')).toHaveText('Saved to your account');
  await page.reload();
  await page.locator('.sheet-problem').first().getByRole('button',{name:/View or edit approach notes/}).click();
  await expect(page.locator('.ds-notebook textarea')).toHaveValue('Compare distinct values before choosing an approach.');
  let fail=true;
  await page.route('**/api/problem-notes',route=>route.request().method()==='PUT'&&fail?route.abort():route.continue());
  await page.locator('.ds-notebook textarea').fill('A newer explanation that must survive a failed save.');
  await expect(page.getByRole('button',{name:'Retry save',exact:true})).toBeVisible();
  fail=false;
  await page.getByRole('button',{name:'Retry save',exact:true}).click();
  await expect(page.locator('.ds-notebook [role=status]')).toHaveText('Saved to your account');
  for(const theme of ['light','dark']){
    await page.evaluate(theme=>{localStorage.setItem('prepstack-theme',theme);document.documentElement.dataset.theme=theme;},theme);
    await page.setViewportSize({width:390,height:900});
    expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1)).toBe(true);
    await page.screenshot({path:`${folder}/sheet-notes-${theme}-390.png`,fullPage:true});
  }
});


test('rapid clue/search changes keep their context',async({page})=>{
  await page.goto('/dsa/thinking?area=arrays');
  await page.getByRole('button',{name:'By problem clues'}).click();
  await page.getByRole('searchbox',{name:'Find an approach in Arrays'}).fill('prefix');
  await expect(page).toHaveURL(/area=arrays.*view=clues.*q=prefix/);
  await expect(page.locator('.dt-approach-card')).toHaveCount(1);
  await page.reload();
  await expect(page.getByRole('button',{name:'By problem clues'})).toHaveAttribute('aria-pressed','true');
});
