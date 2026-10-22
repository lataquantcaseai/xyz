// node grab.mjs <state> <name=url> ...   → shots/<name>.png (viewport, 2x) + shots/<name>-full.png
import {chromium} from 'playwright';
const [state, ...pairs] = process.argv.slice(2);
const b = await chromium.launch();
const ctx = await b.newContext({storageState: `state-${state}.json`, viewport: {width: 1920, height: 1080}, deviceScaleFactor: 2});
for (const pair of pairs) {
  const i = pair.indexOf('='); const name = pair.slice(0, i), url = pair.slice(i + 1);
  const p = await ctx.newPage();
  for (let k = 0; k < 3; k++) {
    try { await p.goto('https://quantcase.ai' + url, {waitUntil: 'domcontentloaded', timeout: 60000}); } catch (e) { console.log(name, 'goto err', e.message.slice(0, 80)); }
    if (!p.url().startsWith('chrome-error')) break;
    await p.waitForTimeout(3000);
  }
  try { await p.waitForLoadState('networkidle', {timeout: 20000}); } catch {}
  await p.waitForTimeout(5000);
  await p.screenshot({path: `shots/${name}.png`});
  await p.screenshot({path: `shots/${name}-full.png`, fullPage: true});
  console.log(name, p.url(), await p.evaluate(() => document.body.scrollHeight));
  await p.close();
}
await b.close();
