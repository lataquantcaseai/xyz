// Records step 1 of the real flow: Connectors (Yours) → Add → Add custom connector → name + URL →
// Continue → server checks → step 2 (auth detected) → Add. Logs every click rect (CSS px) with its time.
import {attach, emulate, record, still, RAW} from './cdp.mjs';
import fs from 'node:fs';
import path from 'node:path';

const URL = 'https://mcp.quantcase.ai/mcp';
const {browser, page} = await attach();
await emulate(page);
await page.goto('https://claude.ai/new#customize/connectors/yours', {waitUntil: 'domcontentloaded'});
const dlg0 = page.getByRole('dialog').first();
await dlg0.getByText('GitHub Integration').waitFor({timeout: 30000});
await page.waitForTimeout(2500);
await still(page, 'k-yours');

const stop = await record(page, 'k-add');
const t0 = Date.now();
const log = [];
const mark = async (loc, label) => log.push({label, t: (Date.now() - t0) / 1000, rect: await loc.boundingBox()});
const click = async (loc, label) => {
  await loc.waitFor({state: 'visible', timeout: 20000});
  await mark(loc, label);
  await page.waitForTimeout(700);
  await loc.click();
  await page.waitForTimeout(1000);
};

await page.waitForTimeout(1500);
await click(page.getByRole('button', {name: /^Add/}).last(), 'add');
await click(page.getByRole('menuitem', {name: 'Add custom connector'}), 'add-custom');
const dlg = page.getByRole('dialog').filter({hasText: 'Add custom connector'});
await click(dlg.locator('input').nth(0), 'name');
await page.keyboard.type('Quantcase', {delay: 60});
await page.waitForTimeout(600);
await click(dlg.locator('input').nth(1), 'url');
await page.keyboard.type(URL, {delay: 50});
log.push({label: 'url-typed', t: (Date.now() - t0) / 1000});
await page.waitForTimeout(1500);
await still(page, 'k-filled');
log.push({label: 'url-field', t: (Date.now() - t0) / 1000, rect: await dlg.locator('input').nth(1).boundingBox()});
await click(dlg.getByRole('button', {name: 'Continue'}), 'continue');

// server checks → step 2
await dlg.getByText(/Step 2 of 2/).waitFor({timeout: 45000});
log.push({label: 'step2', t: (Date.now() - t0) / 1000});
await page.waitForTimeout(2000);
await still(page, 'k-step2');
const text = await dlg.innerText();
for (const t of ['Authentication', 'Sign in now', 'OAuth client', 'Register automatically', 'Detected']) {
  const l = dlg.getByText(t, {exact: true});
  log.push({label: `rect:${t}`, rects: await Promise.all((await l.all()).map((x) => x.boundingBox()))});
}
await page.waitForTimeout(2500);
await click(dlg.getByRole('button', {name: 'Add', exact: true}), 'add-final');
await page.waitForTimeout(5000);
await still(page, 'k-after-add');
await stop();
fs.writeFileSync(path.join(RAW, 'k-add.json'), JSON.stringify({log, step2Text: text}, null, 1));
console.log(log.map((l) => `${l.t?.toFixed?.(1) ?? ''} ${l.label}`).join('\n'));
console.log('--- step 2 text ---\n' + text.slice(0, 1400));
console.log('--- after add url:', page.url());
await browser.close().catch(() => {});
