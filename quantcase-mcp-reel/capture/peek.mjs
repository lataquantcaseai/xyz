// Screenshot the attached claude.ai tab at 1920×1080 CSS and list the visible labels in its header.
import {attach, emulate, RAW} from './cdp.mjs';
import path from 'node:path';
const {browser, page} = await attach();
await emulate(page);
await page.waitForTimeout(800);
console.log(page.url());
console.log('model:', await page.locator('button[aria-label^="Model:"]').first().getAttribute('aria-label').catch(() => null));
console.log('incognito texts:', await page.getByText(/incognito/i).allInnerTexts().catch(() => []));
await page.screenshot({path: path.join(RAW, 'peek.png'), scale: 'css'});
await browser.close().catch(() => {});
