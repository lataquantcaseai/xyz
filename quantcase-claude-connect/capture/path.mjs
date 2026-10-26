// One calm take of the whole step 1, from the Claude home page:
// name (bottom-left) → Settings → Connectors → Add → Add custom connector → name + URL → Continue →
// server checks → step 2 (auth detected) → Add. Logs each click's rect (CSS px) and recording time.
import {attach, emulate, record, still, RAW} from './cdp.mjs';
import fs from 'node:fs';
import path from 'node:path';

const URL = 'https://mcp.quantcase.ai/mcp';
const {browser, page} = await attach();
await emulate(page);
await page.keyboard.press('Escape');
await page.goto('https://claude.ai/new', {waitUntil: 'domcontentloaded'});
await page.locator('div[contenteditable="true"]:visible').first().waitFor({timeout: 30000});
const show = page.getByRole('button', {name: /Show sidebar|Open sidebar/});
if (await show.count()) await show.first().click();
await page.waitForTimeout(3000);
await still(page, 'p-home');

const stop = await record(page, 'k-path');
const t0 = Date.now();
const T = () => (Date.now() - t0) / 1000;
const log = [];
const click = async (loc, label, pause = 1300) => {
  await loc.waitFor({state: 'visible', timeout: 30000});
  log.push({label, t: T(), rect: await loc.boundingBox()});
  await page.waitForTimeout(pause);
  log.push({label: label + ':click', t: T()});
  await loc.click();
  await page.waitForTimeout(1200);
};

await page.waitForTimeout(2000);
await click(page.locator('[data-testid="user-menu-button"]'), 'account');
await click(page.getByRole('menuitem', {name: /^Settings/}), 'settings');
await page.waitForTimeout(800);
const dlg0 = page.getByRole('dialog').first();
await click(dlg0.getByRole('button', {name: 'Connectors'}).or(dlg0.getByRole('link', {name: 'Connectors'})).or(dlg0.getByText('Connectors', {exact: true})).first(), 'connectors');
await page.waitForTimeout(1500);
const yours = dlg0.getByRole('tab', {name: 'Yours'});
if (await yours.count()) await click(yours, 'yours', 900);
await page.waitForTimeout(1200);
await still(page, 'p-list');
await click(page.getByRole('button', {name: /^Add/}).last(), 'add');
await click(page.getByRole('menuitem', {name: 'Add custom connector'}), 'add-custom');
const dlg = page.getByRole('dialog').filter({hasText: 'Add custom connector'});
log.push({label: 'dialog1', t: T(), rect: await dlg.boundingBox()});
await click(dlg.locator('input').nth(0), 'name', 900);
await page.keyboard.type('Quantcase', {delay: 90});
log.push({label: 'name-typed', t: T()});
await page.waitForTimeout(700);
await click(dlg.locator('input').nth(1), 'url', 900);
await page.keyboard.type(URL, {delay: 70});
log.push({label: 'url-typed', t: T(), rect: await dlg.locator('input').nth(1).boundingBox()});
await page.waitForTimeout(1500);
await still(page, 'p-filled');
await click(dlg.getByRole('button', {name: 'Continue'}), 'continue');
await dlg.getByText(/Step 2 of 2/).waitFor({timeout: 45000});
log.push({label: 'step2', t: T(), rect: await dlg.boundingBox()});
await page.waitForTimeout(2500);
await still(page, 'p-step2');
await page.waitForTimeout(2500);
await click(dlg.getByRole('button', {name: 'Add', exact: true}), 'add-final', 1500);
await page.waitForTimeout(1500);
await stop();
fs.writeFileSync(path.join(RAW, 'k-path.json'), JSON.stringify(log, null, 1));
console.log(log.map((l) => `${l.t?.toFixed(1) ?? ''} ${l.label} ${l.rect ? JSON.stringify(Object.fromEntries(Object.entries(l.rect).map(([k, v]) => [k, Math.round(v)]))) : ''}`).join('\n'));
await browser.close().catch(() => {});
