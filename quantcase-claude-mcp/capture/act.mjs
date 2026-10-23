// Ad-hoc actions with Playwright: node capture/act.mjs '<async body using page>' [screenshot-name]
import {attach, emulate, RAW} from './cdp.mjs';
import path from 'node:path';
const [body, name = 'act'] = process.argv.slice(2);
const {browser, page} = await attach();
await emulate(page);
const fn = new Function('page', `return (async () => { ${body} })()`);
const r = await fn(page);
if (r !== undefined) console.log(JSON.stringify(r, null, 1));
await page.waitForTimeout(1000);
await page.screenshot({path: path.join(RAW, `${name}.png`), scale: 'css'});
await browser.close().catch(() => {});
