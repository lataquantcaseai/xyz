// Records Connect → Quantcase sign-in → "Returning you to Claude…" → connected.
// The sign-in may open in a new tab: every tab involved is recorded separately and logged.
import {attach, emulate, record, STILLS, RAW} from './cdp.mjs';
// screenshots can stall mid-navigation; never let one block the recording
const still = (pg, name) => pg.screenshot({path: path.join(STILLS, `${name}.png`), timeout: 8000}).catch((e) => console.log('still skipped', name, String(e).slice(0, 80)));
import fs from 'node:fs';
import path from 'node:path';

const login = JSON.parse(fs.readFileSync(path.join(import.meta.dirname, 'qc-login.json'), 'utf8'));
const {browser, ctx, page} = await attach();
await emulate(page);
await page.goto('https://claude.ai/new#customize/connectors/yours/id/94e839a1-030c-4fc4-80b4-a88bc5995262', {waitUntil: 'domcontentloaded'});
await page.getByRole('button', {name: 'Connect', exact: true}).last().waitFor({timeout: 30000});
await page.waitForTimeout(2500);
await still(page, 'k-notyet');
const t0 = Date.now();
const T = () => (Date.now() - t0) / 1000;
const log = [];
const stopMain = await record(page, 'k-connect');

const btn = page.getByRole('button', {name: 'Connect', exact: true}).last();
await page.waitForTimeout(2000);
log.push({label: 'connect', t: T(), rect: await btn.boundingBox()});
await page.waitForTimeout(700);
const popupP = ctx.waitForEvent('page', {timeout: 15000}).catch(() => null);
await btn.click();
let qc = await popupP;
log.push({label: 'after-click', t: T(), popup: qc ? 'new tab' : 'same tab', url: page.url()});
if (!qc) {
  // same-tab navigation
  await page.waitForURL(/quantcase\.ai/, {timeout: 20000}).catch(() => {});
  qc = page;
  await emulate(page).catch(() => {});
}
let stopQc = null;
if (qc !== page) {
  await emulate(qc);
  stopQc = await record(qc, 'k-signin');
}
await qc.waitForLoadState('domcontentloaded').catch(() => {});
log.push({label: 'qc-url', t: T(), url: qc.url()});
// sign-in form
const email = qc.locator('input[type="email"], input[name="email"]').first();
await email.waitFor({timeout: 30000});
await qc.waitForTimeout(1800);
log.push({label: 'welcome', t: T(), email: await email.boundingBox(), pw: await qc.locator('input[type="password"]').first().boundingBox()});
await email.click({force: true});
await qc.keyboard.type(login.email, {delay: 45});
log.push({label: 'email-typed', t: T()});
const pw = qc.locator('input[type="password"]').first();
await pw.click({force: true});
log.push({label: 'pw-start', t: T()});
await qc.keyboard.type(login.password, {delay: 25});
log.push({label: 'pw-end', t: T()});
const signBtn = qc.getByRole('button', {name: /^Sign in$/i}).first();
log.push({label: 'signin-btn', t: T(), rect: await signBtn.boundingBox()});
await qc.waitForTimeout(500);
await signBtn.click({force: true});
log.push({label: 'signin-click', t: T()});
// consent screen, if any
for (let i = 0; i < 20; i++) {
  await qc.waitForTimeout(1000);
  const approve = qc.getByRole('button', {name: /^(Allow|Approve|Authorize|Continue)/i}).first();
  if (await approve.isVisible().catch(() => false)) {
    log.push({label: 'consent', t: T(), text: (await qc.locator('body').innerText()).slice(0, 400), rect: await approve.boundingBox()});
    await qc.waitForTimeout(1200);
    await approve.click({force: true});
    break;
  }
  if (/claude\.ai/.test(qc.url()) || qc.isClosed()) break;
  const body = await qc.locator('body').innerText().catch(() => '');
  if (/Returning you to Claude/i.test(body)) { log.push({label: 'returning', t: T()}); break; }
}
// back in Claude
await page.bringToFront().catch(() => {});
for (let i = 0; i < 30; i++) {
  const t = await page.getByRole('dialog').first().innerText().catch(() => '');
  if (/Disconnect/.test(t)) break;
  await page.waitForTimeout(1000);
}
log.push({label: 'connected', t: T()});
await page.waitForTimeout(2500);
await still(page, 'k-connected');
if (stopQc) await stopQc().catch((e) => log.push({label: 'qc-stop-error', e: String(e)}));
await stopMain();
fs.writeFileSync(path.join(RAW, 'k-connect.json'), JSON.stringify(log, null, 1));
console.log(JSON.stringify(log.map((l) => ({...l, rect: undefined})), null, 1));
await browser.close().catch(() => {});
