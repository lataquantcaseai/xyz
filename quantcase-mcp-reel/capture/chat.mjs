// Records one real Claude chat turn: types the question, sends, waits for the full answer,
// scrolls through it, and saves the video, 2× stills and element rects.
// node capture/chat.mjs <name> "<question>" [--new] [--incognito] [--qc=on|off]
// --incognito: a new incognito chat. The reel uses normal chats with memory paused (tools only fire on their own there).
import {attach, emulate, record, setConnector, setQuantcase, still, RAW} from './cdp.mjs';
import fs from 'node:fs';
import path from 'node:path';

const [name, question] = process.argv.slice(2);
const fresh = process.argv.includes('--new');
const incognito = process.argv.includes('--incognito');
const qc = process.argv.find((a) => a.startsWith('--qc='))?.split('=')[1];
const {browser, page} = await attach();
await emulate(page);

// claude.ai's bot check: stop at once rather than retrying into it
const challenged = async () =>
  /just a moment|verify you are human|captcha/i.test(await page.title().catch(() => '')) ||
  (await page.locator('iframe[src*="challenges.cloudflare.com"], iframe[title*="challenge" i]').count()) > 0;
if (await challenged()) throw new Error('claude.ai is showing a human-verification check: solve it in the Chrome window, then re-run');

if (fresh) {
  // Start the chat in-app (Claude's new-chat shortcut) instead of a page load: fewer bot checks.
  if (!incognito) {
    await page.keyboard.press('Escape');
    await page.keyboard.press('Control+Shift+O');
    await page.waitForURL(/claude\.ai\/new/, {timeout: 8000}).catch(() => null);
  }
  if (incognito || !/claude\.ai\/new/.test(page.url())) await page.goto(`https://claude.ai/new${incognito ? '?incognito' : ''}`, {waitUntil: 'domcontentloaded'});
  await page.waitForTimeout(1500);
  if (await challenged()) throw new Error('claude.ai is showing a human-verification check: solve it in the Chrome window, then re-run');
  await page.locator('div[contenteditable="true"]:visible').first().waitFor({timeout: 30000});
  await page.waitForTimeout(2500);
  const hide = page.getByRole('button', {name: 'Hide sidebar'});
  if (await hide.isVisible().catch(() => false)) await hide.click();
  await page.waitForTimeout(800);
}
// only web search and (optionally) Quantcase: Claude in Chrome stays off in every take
console.log('claude in chrome:', await setConnector(page, 'Claude in Chrome', false).catch(() => 'absent'));
if (qc) console.log('quantcase switch:', await setQuantcase(page, qc === 'on'));
const box = page.locator('div[contenteditable="true"]:visible').first();
const stop = await record(page, name);
await page.waitForTimeout(1200);
await box.click();
await page.waitForTimeout(400);
await page.keyboard.type(question, {delay: 45});
await page.waitForTimeout(900);
const t0 = Date.now();
await page.keyboard.press('Enter');

// Done = no stop button, no streaming marker and no approval prompt for 5 s in a row.
// Tool calls need approval on this account: click "Allow once" whenever Claude asks, and log it.
const busy = () => page.locator('button[aria-label*="Stop" i], [data-is-streaming="true"]').count();
const approvals = [];
let quietSince = null;
for (let i = 0; i < 40 && !(await busy()); i++) await page.waitForTimeout(250);
while (Date.now() - t0 < 8 * 60_000) {
  const allow = page.getByRole('button', {name: /^Allow once/}).first();
  if (await allow.isVisible().catch(() => false)) {
    const card = page.getByText('Claude wants to use').first();
    approvals.push({
      t: (Date.now() - t0) / 1000,
      prompt: (await card.locator('xpath=..').innerText().catch(() => '')).slice(0, 200),
      rect: await allow.boundingBox(),
      card: await card.locator('xpath=../..').boundingBox().catch(() => null),
    });
    await still(page, `${name}-approve-${approvals.length}`);
    await page.waitForTimeout(1300);
    await allow.click().catch(() => {});
    quietSince = null;
  } else if (await busy()) {
    quietSince = null;
  } else {
    quietSince ??= Date.now();
    if (Date.now() - quietSince > 5000) break;
  }
  await page.waitForTimeout(300);
}
const tDone = (Date.now() - t0) / 1000;
await page.waitForTimeout(1500);

// slow scroll through the finished answer
const scroller = await page.evaluateHandle(() => {
  const els = [...document.querySelectorAll('*')].filter((e) => e.scrollHeight > e.clientHeight + 40 && /(auto|scroll)/.test(getComputedStyle(e).overflowY));
  return els.sort((a, b) => b.scrollHeight - a.scrollHeight)[0] ?? document.scrollingElement;
});
const turnTop = await page.evaluate((s) => {
  const msgs = document.querySelectorAll('[data-testid="user-message"]');
  const last = msgs[msgs.length - 1];
  return last ? last.getBoundingClientRect().top + s.scrollTop - 90 : 0;
}, scroller);
await page.evaluate(([s, y]) => s.scrollTo({top: y, behavior: 'instant'}), [scroller, turnTop]);
await page.waitForTimeout(1200);
const max = await page.evaluate((s) => s.scrollHeight - s.clientHeight, scroller);
const stills = [];
for (let y = turnTop, k = 0; ; y += 700, k++) {
  const top = Math.min(y, max);
  await page.evaluate(([s, t]) => s.scrollTo({top: t, behavior: 'smooth'}), [scroller, top]);
  await page.waitForTimeout(2200);
  await still(page, `${name}-${k}`);
  stills.push({file: `stills/${name}-${k}.png`, scrollTop: top});
  if (top >= max) break;
}
await page.waitForTimeout(1500);
await stop();

const meta = {
  name, question, quantcase: qc ?? 'unchanged', answeredInSec: tDone, approvals, capturedAt: new Date().toISOString(),
  model: await page.locator('button[aria-label^="Model:"]').getAttribute('aria-label').catch(() => null),
  url: page.url(), stills,
  text: await page.evaluate(() => {
    const r = document.querySelectorAll('.font-claude-response, [data-testid="assistant-message"], .font-claude-message');
    return r.length ? r[r.length - 1].innerText : '';
  }),
};
fs.writeFileSync(path.join(RAW, `${name}.json`), JSON.stringify(meta, null, 2));
console.log(JSON.stringify({answeredInSec: tDone, model: meta.model, stills: stills.length, chars: meta.text.length}));
await browser.close().catch(() => {});
