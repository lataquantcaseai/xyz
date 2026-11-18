// Hovers the Quantcase row in + → Connectors and screenshots whatever it says (status / tooltip).
import {attach, emulate, RAW} from './cdp.mjs';
import path from 'node:path';
const {browser, page} = await attach();
await emulate(page);
for (let i = 0; i < 3; i++) await page.keyboard.press('Escape');
await page.getByRole('button', {name: 'Add files, connectors, and more'}).click();
await page.waitForTimeout(800);
await page.getByRole('menuitem', {name: /Connectors/}).first().hover();
await page.waitForTimeout(1500);
await page.getByRole('menuitem', {name: /Quantcase/}).first().hover();
await page.waitForTimeout(1500);
console.log(await page.locator('[role="tooltip"], [role="menu"]').allInnerTexts());
await page.screenshot({path: path.join(RAW, 'peek.png'), scale: 'css'});
for (let i = 0; i < 3; i++) await page.keyboard.press('Escape');
await browser.close().catch(() => {});
