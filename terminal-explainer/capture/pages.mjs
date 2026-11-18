// Scroll map: viewport shots every 900px down each route → capture/raw/m-<name>-<i>.png, plus a contact sheet.
import path from 'node:path';
import {execFileSync} from 'node:child_process';
import {RAW, go, open} from './lib.mjs';
const {browser, page} = await open({scale: 1});
for (const r of process.argv.slice(2)) {
  await go(page, r, 5000);
  const name = r.replace(/^\/(screener\/)?/, '').replace(/\?symbol=/, '-').replace(/[/?=&]+/g, '_');
  const h = await page.evaluate(() => document.documentElement.scrollHeight);
  const files = [];
  for (let y = 0, i = 0; y < h; y += 900, i++) {
    await page.evaluate((y) => window.scrollTo(0, y), y);
    await page.waitForTimeout(1200);
    const f = path.join(RAW, `m-${name}-${i}.png`);
    await page.screenshot({path: f});
    files.push(f);
  }
  const sheet = path.join(RAW, `sheet-${name}.png`);
  const n = files.length;
  execFileSync('ffmpeg', ['-v', 'error', '-y', ...files.flatMap((f) => ['-i', f]), '-filter_complex',
    files.map((_, i) => `[${i}]scale=960:-1[s${i}]`).join(';') + ';' + files.map((_, i) => `[s${i}]`).join('') + (n > 1 ? `xstack=inputs=${n}:layout=${files.map((_, i) => `${(i % 2) * 960}_${Math.floor(i / 2) * 540}`).join('|')}:fill=white` : 'null'), sheet]);
  console.log(r, 'height', h, '→', sheet);
}
await browser.close();
