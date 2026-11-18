// Exploratory pass: 1× viewport shots of each route + page height, into capture/raw/.
import path from 'node:path';
import {RAW, go, open} from './lib.mjs';
const routes = process.argv.slice(2);
const {browser, page} = await open({scale: 1});
for (const r of routes) {
  await go(page, r, 5000);
  const name = r.replace(/[/?=&]+/g, '_').replace(/^_/, '');
  const h = await page.evaluate(() => document.documentElement.scrollHeight);
  await page.screenshot({path: path.join(RAW, `x-${name}.png`)});
  console.log(r, '→', page.url(), 'height', h);
}
await browser.close();
