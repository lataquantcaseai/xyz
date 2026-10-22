// /investor/dashboard: empty, typing "PTC" + dropdown, click PTCIL → captures + element boxes
import {chromium} from 'playwright';
import fs from 'node:fs';
const b = await chromium.launch();
const ctx = await b.newContext({storageState: 'state-testing.json', viewport: {width: 1920, height: 1080}, deviceScaleFactor: 2});
const p = await ctx.newPage();
for (let k = 0; k < 3; k++) { try { await p.goto('https://quantcase.ai/investor/dashboard', {waitUntil: 'domcontentloaded', timeout: 60000}); break; } catch {} }
try { await p.waitForLoadState('networkidle', {timeout: 20000}); } catch {}
await p.waitForTimeout(5000);
await p.mouse.move(1900, 1070);
await p.screenshot({path: 'shots/inv-home.png'});
const input = p.locator('input[placeholder*="Search by company"]').first();
const boxes = {search: await input.boundingBox()};
await input.click();
await p.waitForTimeout(400);
await p.screenshot({path: 'shots/inv-focus.png'});
await input.type('PTC', {delay: 120});
await p.waitForTimeout(3500);
await p.mouse.move(1900, 1070);
await p.screenshot({path: 'shots/inv-typing.png'});
const opt = p.getByText('P T C Industries Ltd.').first();
boxes.optionPTCIL = await opt.boundingBox().catch(() => null);
boxes.optionRow = await opt.locator('xpath=ancestor::*[self::button or self::li or @role="option"][1]').boundingBox().catch(() => null);
const typed = p.getByText('PTC', {exact: true});
await opt.click();
await p.waitForTimeout(3000);
try { await p.waitForLoadState('networkidle', {timeout: 20000}); } catch {}
await p.waitForTimeout(4000);
boxes.landedUrl = p.url();
await p.mouse.move(1900, 1070);
await p.screenshot({path: 'shots/inv-landed.png'});
fs.writeFileSync('investor-boxes.json', JSON.stringify(boxes, null, 2));
console.log(JSON.stringify(boxes));
await b.close();
