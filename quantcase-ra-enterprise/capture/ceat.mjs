// Real quantcase.ai captures of CEAT for the v2 film (T1, T2, R4 cutaway).
// Uses playwright and the logged-in session from ../capture (read only). Output: capture/raw/*.png + capture/raw/boxes.json
// Usage (from quantcase-ra-enterprise/): node capture/ceat.mjs [state=testing]
import fs from 'node:fs';
import path from 'node:path';
import {pathToFileURL} from 'node:url';

const CAP = path.resolve('../capture');
const {chromium} = await import(pathToFileURL(path.join(CAP, 'node_modules/playwright/index.mjs')).href);
const state = path.join(CAP, `state-${process.argv[2] ?? 'testing'}.json`);
const SYM = 'CEATLTD';
const OUT = 'capture/raw';
fs.mkdirSync(OUT, {recursive: true});

const b = await chromium.launch();
const ctx = await b.newContext({storageState: state, viewport: {width: 1920, height: 1080}, deviceScaleFactor: 2});
const boxes = {};

const open = async (p, url) => {
  for (let k = 0; k < 3; k++) {
    try {
      await p.goto('https://quantcase.ai' + url, {waitUntil: 'domcontentloaded', timeout: 60000});
      break;
    } catch (e) {
      console.log('goto retry', url, e.message.slice(0, 80));
    }
  }
  try { await p.waitForLoadState('networkidle', {timeout: 20000}); } catch {}
  await p.waitForTimeout(5000);
  await p.mouse.move(1900, 1070);
};
const shot = async (p, name) => {
  await p.mouse.move(1900, 1070);
  await p.screenshot({path: `${OUT}/${name}.png`});
  console.log(name, p.url());
};
const box = async (p, key, text, exact = false) => {
  boxes[key] = await p.getByText(text, {exact}).first().boundingBox().catch(() => null);
};

// 1. search: empty, then "CEAT" typed with the dropdown open, then pick CEAT
{
  const p = await ctx.newPage();
  await open(p, '/investor/dashboard');
  await shot(p, 'inv-home');
  const input = p.locator('input[placeholder*="Search by company"]').first();
  boxes.search = await input.boundingBox().catch(() => null);
  await input.click();
  await p.waitForTimeout(400);
  await input.type('CEAT', {delay: 120});
  await p.waitForTimeout(3500);
  await shot(p, 'inv-typing');
  const opt = p.getByText(/^CEAT Ltd/i).first();
  boxes.option = await opt.boundingBox().catch(() => null);
  await opt.click().catch((e) => console.log('option click failed', e.message.slice(0, 80)));
  await p.waitForTimeout(3000);
  try { await p.waitForLoadState('networkidle', {timeout: 20000}); } catch {}
  await p.waitForTimeout(4000);
  boxes.landedUrl = p.url();
  await shot(p, 'inv-landed');
  await p.close();
}

// 2. overview → Verdict tab
{
  const p = await ctx.newPage();
  await open(p, `/screener/overview?symbol=${SYM}`);
  await shot(p, 'overview');
  const tab = p.getByText('Verdict', {exact: true}).first();
  boxes.verdictTab = await tab.boundingBox().catch(() => null);
  await tab.click().catch(() => {});
  await p.waitForTimeout(2500);
  try { await p.waitForLoadState('networkidle', {timeout: 20000}); } catch {}
  await p.waitForTimeout(4000);
  await shot(p, 'verdict');
  await box(p, 'verdictLabel', 'QUANTCASE VERDICT');
  await box(p, 'enginesLabel', 'TWO ENGINES');
  await p.close();
}

// 3. the three pillars and technicals
for (const [name, route] of [['mgmt', 'management'], ['opp', 'opportunity'], ['deal', 'deal'], ['tech', 'technicals']]) {
  const p = await ctx.newPage();
  await open(p, `/screener/${route}?symbol=${SYM}`);
  await shot(p, name);
  if (name === 'tech') {
    await p.mouse.wheel(0, 700);
    await p.waitForTimeout(2500);
    await shot(p, 'tech-lower');
  }
  await p.close();
}

fs.writeFileSync(`${OUT}/boxes.json`, JSON.stringify(boxes, null, 2));
console.log(JSON.stringify(boxes));
await b.close();
