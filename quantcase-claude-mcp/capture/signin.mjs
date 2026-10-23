// Adds the claude.ai sessionKey (capture/session.txt) to the attached Chrome and opens a new chat.
import {attach, RAW} from './cdp.mjs';
import fs from 'node:fs';
import path from 'node:path';
const value = fs.readFileSync(path.join(import.meta.dirname, 'session.txt'), 'utf8').trim();
const {browser, ctx, page} = await attach();
await ctx.addCookies([{name: 'sessionKey', value, domain: '.claude.ai', path: '/', httpOnly: true, secure: true, sameSite: 'Lax'}]);
await page.goto('https://claude.ai/new', {waitUntil: 'domcontentloaded'});
await page.waitForTimeout(8000);
console.log('url:', page.url());
await page.screenshot({path: path.join(RAW, 'signed-in.png'), scale: 'css'});
await browser.close().catch(() => {});
