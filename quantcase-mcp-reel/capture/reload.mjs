// Reloads the attached claude.ai tab on a new incognito chat.
import {attach} from './cdp.mjs';
const {browser, page} = await attach();
await page.goto('https://claude.ai/new' + (process.argv[2] === 'normal' ? '' : '?incognito'), {waitUntil: 'domcontentloaded'});
await page.waitForTimeout(6000);
await browser.close().catch(() => {});
