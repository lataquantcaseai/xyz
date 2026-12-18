import {chromium} from 'playwright';
const b = await chromium.launch();
const ctx = await b.newContext({storageState: 'state-testing.json', viewport: {width: 1920, height: 1080}, deviceScaleFactor: 2});
const p = await ctx.newPage();
for (let k = 0; k < 3; k++) { try { await p.goto('https://quantcase.ai/screener/management?symbol=PTCIL', {waitUntil: 'domcontentloaded', timeout: 60000}); break; } catch {} }
try { await p.waitForLoadState('networkidle', {timeout: 20000}); } catch {}
await p.waitForTimeout(4000);
const tab = p.getByText('Verdict', {exact: true}).first();
const tb = await tab.boundingBox();
await tab.click();
await p.waitForTimeout(2500);
try { await p.waitForLoadState('networkidle', {timeout: 20000}); } catch {}
await p.waitForTimeout(4000);
await p.mouse.move(1900, 1070);
await p.screenshot({path: 'shots/inv-verdict.png'});
const card = await p.getByText('QUANTCASE VERDICT', {exact: false}).first().boundingBox().catch(() => null);
const eng = await p.getByText('TWO ENGINES', {exact: false}).first().boundingBox().catch(() => null);
console.log(JSON.stringify({verdictTab: tb, url: p.url(), verdictLabel: card, enginesLabel: eng}));
await b.close();
