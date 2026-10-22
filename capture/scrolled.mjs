import {chromium} from 'playwright';
const b = await chromium.launch();
const ctx = await b.newContext({storageState: 'state-palash.json', viewport: {width: 1920, height: 1080}, deviceScaleFactor: 2});
const p = await ctx.newPage();
for (let k = 0; k < 3; k++) { try { await p.goto('https://quantcase.ai/screener/technicals?symbol=PTCIL', {waitUntil: 'domcontentloaded', timeout: 60000}); break; } catch {} }
try { await p.waitForLoadState('networkidle', {timeout: 20000}); } catch {}
await p.waitForTimeout(5000);
await p.mouse.wheel(0, 880);
await p.waitForTimeout(2500);
await p.screenshot({path: 'shots/tech-ptcil-setup.png'});
const bb = await p.getByText(/Uptrend Active, Watching/).first().boundingBox();
const tf = await p.getByText('TIMEFRAME', {exact: true}).first().boundingBox().catch(() => null);
console.log(JSON.stringify({scrollY: await p.evaluate(() => scrollY), read: bb, tf}));
await b.close();
