// Records the real "add custom connector" flow up to Continue, logging every click
// (time since recording start + target rect) so the film can draw the cursor on them.
import {attach, emulate, record, still, RAW} from './cdp.mjs';
import fs from 'node:fs';
import path from 'node:path';

const URL = 'https://mcp.quantcase.ai/mcp';
const {browser, page} = await attach();
await emulate(page);
await page.goto('https://claude.ai/new', {waitUntil: 'domcontentloaded'});
await page.locator('div[contenteditable="true"]:visible').first().waitFor({timeout: 30000});
await page.waitForTimeout(2500);

const stop = await record(page, 'connect');
const t0 = Date.now();
const log = [];
const click = async (loc, label) => {
  await loc.waitFor({state: 'visible', timeout: 15000});
  const b = await loc.boundingBox();
  log.push({label, t: (Date.now() - t0) / 1000, rect: b});
  await page.waitForTimeout(700);
  await loc.click();
  await page.waitForTimeout(1100);
};
const type = async (loc, text, label) => {
  await click(loc, label);
  await page.keyboard.type(text, {delay: 55});
  log.push({label: label + ' typed', t: (Date.now() - t0) / 1000});
  await page.waitForTimeout(900);
};

await page.waitForTimeout(1200);
await click(page.getByRole('button', {name: 'Add files, connectors, and more'}), 'plus');
await click(page.getByRole('menuitem', {name: /^Connectors/}), 'connectors');
await click(page.getByRole('menuitem', {name: /Manage connectors/}), 'manage');
await page.waitForTimeout(1500);
await still(page, 'connect-list-before');
await click(page.getByRole('button', {name: /^Add/}).last(), 'add');
await click(page.getByRole('menuitem', {name: 'Add custom connector'}), 'add-custom');
const dlg = page.getByRole('dialog').filter({hasText: 'Add custom connector'});
await type(dlg.locator('input').nth(0), 'Quantcase', 'name');
await type(dlg.locator('input').nth(1), URL, 'url');
await page.waitForTimeout(1500);
await still(page, 'connect-filled');
log.push({label: 'continue-rect', t: (Date.now() - t0) / 1000, rect: await dlg.getByRole('button', {name: 'Continue'}).boundingBox()});
await page.waitForTimeout(1500);
await stop();
fs.writeFileSync(path.join(RAW, 'connect.json'), JSON.stringify(log, null, 1));
console.log(log.map((l) => `${l.t.toFixed(1)} ${l.label}`).join('\n'));
await browser.close().catch(() => {});
