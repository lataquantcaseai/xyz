// Two clips, because a screencast running across the cross-origin navigation stalls the page:
//  k-connect.mp4: Claude "You're not connected" → Connect click (stops when the browser leaves Claude)
//  k-signin.mp4:  Quantcase "Welcome back" → email, password → Sign in → consent? → back in Claude, connected
import {attach, emulate, record, STILLS, RAW} from './cdp.mjs';
import fs from 'node:fs';
import path from 'node:path';

const still = (pg, name) => pg.screenshot({path: path.join(STILLS, `${name}.png`), timeout: 8000}).catch((e) => console.log('still skipped', name));
const login = JSON.parse(fs.readFileSync(path.join(import.meta.dirname, 'qc-login.json'), 'utf8'));
const {browser, ctx, page} = await attach();
await emulate(page);
await page.goto('https://claude.ai/new#customize/connectors/yours/id/94e839a1-030c-4fc4-80b4-a88bc5995262', {waitUntil: 'domcontentloaded'});
const btn = page.getByRole('button', {name: 'Connect', exact: true}).last();
await btn.waitFor({timeout: 30000});
await page.waitForTimeout(2500);
await still(page, 'k-notyet');
const log = [];

// clip 1
let t0 = Date.now();
const stop1 = await record(page, 'k-connect');
await page.waitForTimeout(1800);
log.push({clip: 'connect', label: 'connect', t: (Date.now() - t0) / 1000, rect: await btn.boundingBox()});
await page.waitForTimeout(700);
const popupP = ctx.waitForEvent('page', {timeout: 8000}).catch(() => null);
await btn.click();
log.push({clip: 'connect', label: 'clicked', t: (Date.now() - t0) / 1000});
await page.waitForTimeout(900);
await stop1();
let qc = await popupP;
log.push({label: 'tab', popup: !!qc});
if (!qc) qc = page;
await qc.waitForURL(/quantcase\.ai\/signin/, {timeout: 30000});
await emulate(qc).catch(() => {});
const email = qc.locator('input[type="email"]').first();
await email.waitFor({state: 'visible', timeout: 30000});
await qc.waitForTimeout(2500);
await still(qc, 'k-welcome');
log.push({label: 'rects', email: await email.boundingBox(), pw: await qc.locator('input[type="password"]').first().boundingBox(), signin: await qc.getByRole('button', {name: /^Sign in$/i}).first().boundingBox()});

// clip 2
t0 = Date.now();
const T = () => (Date.now() - t0) / 1000;
const stop2 = await record(qc, 'k-signin');
await qc.waitForTimeout(1500);
await email.click({force: true});
log.push({clip: 'signin', label: 'email-start', t: T()});
await qc.keyboard.type(login.email, {delay: 45});
log.push({clip: 'signin', label: 'email-end', t: T()});
await qc.locator('input[type="password"]').first().click({force: true});
log.push({clip: 'signin', label: 'pw-start', t: T()});
await qc.keyboard.type(login.password, {delay: 25});
log.push({clip: 'signin', label: 'pw-end', t: T()});
await qc.waitForTimeout(500);
await qc.getByRole('button', {name: /^Sign in$/i}).first().click({force: true});
log.push({clip: 'signin', label: 'signin-click', t: T()});
// follow until back on claude.ai
let consent = null;
for (let i = 0; i < 60; i++) {
  await qc.waitForTimeout(700);
  const url = qc.url();
  if (/claude\.ai/.test(url)) { log.push({clip: 'signin', label: 'back-to-claude', t: T(), url}); break; }
  const body = await qc.locator('body').innerText().catch(() => '');
  if (/Returning you to Claude/i.test(body) && !log.find((l) => l.label === 'returning')) log.push({clip: 'signin', label: 'returning', t: T()});
  const approve = qc.getByRole('button', {name: /^(Allow|Approve|Authorize|Continue|Connect)\b/i}).first();
  if (!consent && (await approve.isVisible().catch(() => false))) {
    consent = {clip: 'signin', label: 'consent', t: T(), url, text: body.slice(0, 600), rect: await approve.boundingBox()};
    log.push(consent);
    await qc.waitForTimeout(1500);
    await approve.click({force: true});
  }
}
await qc.waitForTimeout(1000);
const stop2b = stop2; await stop2b().catch((e) => log.push({label: 'stop2-error', e: String(e)}));

// back in Claude: wait for the connected page
const cl = ctx.pages().find((p) => /claude\.ai/.test(p.url())) ?? page;
await emulate(cl).catch(() => {});
for (let i = 0; i < 40; i++) {
  const t = await cl.getByRole('dialog').first().innerText().catch(() => '');
  if (/Disconnect/.test(t)) break;
  await cl.waitForTimeout(1000);
}
await cl.waitForTimeout(2500);
await still(cl, 'k-connected');
log.push({label: 'final', url: cl.url(), text: (await cl.getByRole('dialog').first().innerText().catch(() => '')).slice(0, 300)});
fs.writeFileSync(path.join(RAW, 'k-connect.json'), JSON.stringify(log, null, 1));
console.log(JSON.stringify(log.map(({rect, email, pw, signin, ...l}) => l), null, 1));
await browser.close().catch(() => {});
