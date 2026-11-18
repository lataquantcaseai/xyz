// Dismisses the cookie banner once (Decline) and re-saves the session, so it never appears in a capture.
import {STATE, go, open} from './lib.mjs';
const {browser, ctx, page} = await open({scale: 1});
await go(page, '/investor/dashboard', 2000);
const btn = page.getByRole('button', {name: 'Decline'});
if (await btn.count()) { await btn.first().click(); await page.waitForTimeout(800); console.log('declined'); } else console.log('no banner');
await ctx.storageState({path: STATE});
await browser.close();
