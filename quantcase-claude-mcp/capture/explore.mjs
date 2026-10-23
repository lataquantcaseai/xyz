// Ad-hoc exploration: node capture/explore.mjs "<js expression run in page>" [screenshot-name]
import {attach, emulate, RAW} from './cdp.mjs';
import path from 'node:path';
const [expr, name = 'explore'] = process.argv.slice(2);
const {browser, page} = await attach();
await emulate(page);
if (expr) console.log(JSON.stringify(await page.evaluate(expr), null, 1));
await page.waitForTimeout(800);
await page.screenshot({path: path.join(RAW, `${name}.png`), scale: 'css'});
await browser.close().catch(() => {});
