// Closes any open menu and prints the composer's model label.
import {attach, RAW} from './cdp.mjs';
import path from 'node:path';
const {browser, page} = await attach();
for (let i = 0; i < 3; i++) { await page.keyboard.press('Escape'); await page.waitForTimeout(300); }
console.log(await page.locator('button[aria-label^="Model:"]').first().getAttribute('aria-label'));
await page.screenshot({path: path.join(RAW, 'peek.png'), scale: 'css'});
await browser.close().catch(() => {});
