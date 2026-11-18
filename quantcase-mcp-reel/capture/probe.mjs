// Opens + → Connectors and dumps role/name/aria-checked of everything in the submenu.
import {attach, emulate, RAW} from './cdp.mjs';
import path from 'node:path';
const {browser, page} = await attach();
await emulate(page);
for (let i = 0; i < 3; i++) await page.keyboard.press('Escape');
await page.getByRole('button', {name: 'Add files, connectors, and more'}).click();
await page.waitForTimeout(800);
const conn = page.getByRole('menuitem', {name: /Connectors/}).first();
await conn.hover(); await page.waitForTimeout(1500);
let dump = await page.evaluate(() => [...document.querySelectorAll('[role^="menuitem"], [role="switch"], [role="checkbox"]')].map((e) => `${e.getAttribute('role')}|${e.getAttribute('aria-label') ?? ''}|${e.innerText.replace(/\s+/g, ' ').slice(0, 30)}|${e.getAttribute('aria-checked')}`));
if (dump.length < 8) { await conn.click(); await page.waitForTimeout(1500); dump = await page.evaluate(() => [...document.querySelectorAll('[role^="menuitem"], [role="switch"], [role="checkbox"]')].map((e) => `${e.getAttribute('role')}|${e.getAttribute('aria-label') ?? ''}|${e.innerText.replace(/\s+/g, ' ').slice(0, 30)}|${e.getAttribute('aria-checked')}`)); }
console.log(dump.join('\n'));
await page.screenshot({path: path.join(RAW, 'peek.png'), scale: 'css'});
for (let i = 0; i < 3; i++) await page.keyboard.press('Escape');
await browser.close().catch(() => {});
