// Captures interaction states + element boxes (CSS px @1920x1080) → shots/*.png, boxes.json
import {chromium} from 'playwright';
import fs from 'node:fs';
const b = await chromium.launch();
const ctx = await b.newContext({storageState: 'state-palash.json', viewport: {width: 1920, height: 1080}, deviceScaleFactor: 2});
const boxes = {};
const box = async (p, key, loc) => { try { const bb = await loc.first().boundingBox(); boxes[key] = bb; } catch (e) { boxes[key] = null; } };
const go = async (p, url) => { for (let k = 0; k < 3; k++) { try { await p.goto('https://quantcase.ai' + url, {waitUntil: 'domcontentloaded', timeout: 60000}); break; } catch {} } try { await p.waitForLoadState('networkidle', {timeout: 20000}); } catch {} await p.waitForTimeout(4000); };

// 1) Terminal home → type PTCIL → dropdown
let p = await ctx.newPage();
await go(p, '/screener/home');
const input = p.locator('input[placeholder*="Search by company"]');
await box(p, 'home.search', input);
await input.click();
await input.type('PTC', {delay: 120});
await p.waitForTimeout(3500);
await p.screenshot({path: 'shots/scr-home-typing.png'});
const opts = await p.locator('[role=option], li, button').filter({hasText: /PTC/}).all();
console.log('options', opts.length, await Promise.all(opts.slice(0, 6).map((o) => o.innerText().catch(() => ''))));
if (opts.length) await box(p, 'home.option', opts[0]);
// 2) Overview tabs + verdict boxes
p = await ctx.newPage();
await go(p, '/screener/overview?symbol=PTCIL');
for (const t of ['Management', 'Opportunity', 'Deal', 'Verdict', 'Technicals']) await box(p, 'tab.' + t, p.getByText(t, {exact: false}).first());
await box(p, 'ov.verdict', p.getByText('QUANTCASE VERDICT', {exact: false}));
// 3) INFY verdict
p = await ctx.newPage();
await go(p, '/screener/overview?symbol=INFY');
await p.screenshot({path: 'shots/ov-infy.png'});
// 4) Desk home: bridge button + equity intelligence
p = await ctx.newPage();
await go(p, '/dashboard');
await p.screenshot({path: 'shots/desk-home.png'});
await box(p, 'desk.viewVerdict', p.getByText(/View INFY verdict/));
await box(p, 'desk.heldBy', p.getByText(/held by/));
await box(p, 'desk.equityIntel', p.getByText('EQUITY INTELLIGENCE', {exact: false}));
await box(p, 'desk.heartbeat', p.getByText('RM HEARTBEAT', {exact: false}));
await box(p, 'desk.needsYou', p.getByText('Needs you', {exact: false}));
// 5) coverage checks
for (const [n, u] of [['pe', '/private-equity/pre-ipo'], ['mf-list', '/screener/mutual-funds'], ['wo-mf', '/wealthos/mutual-funds']]) {
  p = await ctx.newPage(); await go(p, u); await p.screenshot({path: `shots/${n}.png`}); console.log(n, p.url(), (await p.title()));
}
fs.writeFileSync('boxes.json', JSON.stringify(boxes, null, 2));
console.log(JSON.stringify(boxes));
await b.close();
