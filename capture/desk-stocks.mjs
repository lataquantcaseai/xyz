// Desk → Equity Intelligence: select each stock card, capture, click "View <X> verdict", capture the page it opens.
import {chromium} from 'playwright';
import fs from 'node:fs';
const b = await chromium.launch();
const ctx = await b.newContext({storageState: 'state-palash.json', viewport: {width: 1920, height: 1080}, deviceScaleFactor: 2});
const out = {};
const open = async () => {
  const p = await ctx.newPage();
  for (let k = 0; k < 3; k++) { try { await p.goto('https://quantcase.ai/dashboard', {waitUntil: 'domcontentloaded', timeout: 60000}); break; } catch {} }
  try { await p.waitForLoadState('networkidle', {timeout: 20000}); } catch {}
  await p.waitForTimeout(4000);
  return p;
};
for (const t of ['INFY', 'HDFCBANK', 'RELIANCE']) {
  const p = await open();
  const card = p.locator('div', {hasText: new RegExp(`^#\d\s*.*${t}`)}).filter({hasText: t}).last();
  const tick = p.getByText(t, {exact: true}).first();
  const cb = await tick.boundingBox();
  await tick.click();
  await p.waitForTimeout(1500);
  await p.screenshot({path: `shots/desk-sel-${t}.png`});
  const btn = p.getByText(new RegExp(`View ${t} verdict`)).first();
  const bb = await btn.boundingBox().catch(() => null);
  const held = await p.getByText(/held by/).first().innerText().catch(() => '');
  out[t] = {tickerBox: cb, btnBox: bb, heldBy: held};
  if (bb) {
    await btn.click();
    await p.waitForTimeout(3000);
    try { await p.waitForLoadState('networkidle', {timeout: 20000}); } catch {}
    await p.waitForTimeout(4000);
    out[t].opened = p.url();
    await p.screenshot({path: `shots/verdict-from-desk-${t}.png`});
  }
  console.log(t, JSON.stringify(out[t]));
  await p.close();
}
fs.writeFileSync('desk-stocks.json', JSON.stringify(out, null, 2));
await b.close();
