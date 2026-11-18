// Opens the composer's + menu (and the Connectors submenu if present) and lists what it shows.
import {attach, emulate, RAW} from './cdp.mjs';
import path from 'node:path';
const {browser, page} = await attach();
await emulate(page);
for (let i = 0; i < 3; i++) await page.keyboard.press('Escape');
console.log(page.url());
await page.getByRole('button', {name: 'Add files, connectors, and more'}).click();
await page.waitForTimeout(900);
const list = () => page.locator('[role="menuitem"], [role="menuitemcheckbox"], [role="menuitemradio"]').allInnerTexts();
console.log('menu:', (await list()).map((t) => t.replace(/\s+/g, ' ')).join(' | '));
const conn = page.getByRole('menuitem', {name: /^Connectors/});
if (await conn.isVisible().catch(() => false)) {
  await conn.hover();
  await page.waitForTimeout(1200);
  console.log('connectors:', (await list()).map((t) => t.replace(/\s+/g, ' ')).join(' | '));
}
await page.screenshot({path: path.join(RAW, 'peek.png'), scale: 'css'});
for (let i = 0; i < 3; i++) await page.keyboard.press('Escape');
await browser.close().catch(() => {});
