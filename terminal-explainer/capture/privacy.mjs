// Privacy rects for the real book (consent given): blur only the investor's name and the book's total value /
// total investment. Per-stock names and amounts stay visible. Writes rects.json → <screen>.privacy.
import fs from 'node:fs';
import path from 'node:path';
import {ROOT, go, open, scrollTo, textRects} from './lib.mjs';

const NAME = /\bRaj\b/;
// book total, total invested, and the total row of the holdings table (rendered as "₹3 Cr" / "₹3.22 CR")
const TOTALS = /₹\s?3(\.\d+)?\s?Cr( invested)?|across 1 broker account/i;

const {browser, page} = await open({scale: 1});
const grab = async () => [...(await textRects(page, NAME)), ...(await textRects(page, TOTALS))];

const out = {};
await go(page, '/investor/dashboard', 5000);
out['t-inv-home'] = out['t-inv-typing'] = await grab();
await go(page, '/diary', 6000);
out['d-diary-top'] = await grab();
for (const t of ['Market cap', 'Industry']) {
  await page.getByRole('button', {name: t, exact: true}).first().click();
  await page.waitForTimeout(1200);
  out[t === 'Market cap' ? 'd-book-cap' : 'd-book-industry'] = await grab();
}
await page.getByRole('button', {name: 'Thesis', exact: true}).first().click();
// drawers open over the diary at scroll 0; the sheet (x ≥ 1401) covers the header totals, so only what's left of it needs a blur
for (const s of ['d-drawer-broke', 'd-drawer-pressure', 'd-drawer-ace', 'd-drawer-motilal']) out[s] = out['d-diary-top'].filter((r) => r.x + r.w <= 1401);
await scrollTo(page, 'Your thesis', 40);
out['d-holdings'] = out['d-composer'] = out['d-composer-filled'] = await grab();
await browser.close();

const f = path.join(ROOT, 'capture', 'rects.json');
const all = JSON.parse(fs.readFileSync(f, 'utf8'));
for (const [s, rects] of Object.entries(out)) {
  all[s] = {...all[s], privacy: rects};
  console.log(s, rects.map((r) => `${r.text}@${r.x},${r.y}`).join(' | '));
}
fs.writeFileSync(f, JSON.stringify(all, null, 2));
