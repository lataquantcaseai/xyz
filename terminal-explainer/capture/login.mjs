// Logs into quantcase.ai with INVESTOR_EMAIL / INVESTOR_PASSWORD from .env and saves the session to state-investor.json.
import path from 'node:path';
import {RAW, STATE, go, open} from './lib.mjs';

const {browser, ctx, page} = await open({scale: 1, state: null});
await go(page, '/signin', 2000);
await page.fill('input[type=email], input[name=email]', process.env.INVESTOR_EMAIL);
await page.fill('input[type=password]', process.env.INVESTOR_PASSWORD);
await page.keyboard.press('Enter');
await page.waitForURL((u) => !u.pathname.startsWith('/signin'), {timeout: 30000}).catch(() => {});
await page.waitForTimeout(5000);
console.log('url after login:', page.url());
await page.screenshot({path: path.join(RAW, 'after-login.png')});
if (page.url().includes('/signin')) throw new Error('still on /signin, login failed (see capture/raw/after-login.png)');
await ctx.storageState({path: STATE});
console.log('saved', STATE);
await browser.close();
