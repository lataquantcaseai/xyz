// Record-only capture: YOU drive claude.ai by hand (new chat, model, connectors, typing, Allow once);
// this script never navigates, clicks or types, so it doesn't trip claude.ai's bot check.
//
//   node capture/watch.mjs <name>
//
// 1. Attaches to the Chrome on :9222, fixes the viewport at 1920×1080 CSS (2× pixels) and starts recording.
// 2. Waits (up to 10 min) for you to send a message, then for the answer to finish
//    (no Stop button / streaming marker for 6 s in a row).
// 3. Scrolls through the finished answer (scroll only), saving 2× stills, then stops and writes
//    capture/raw/<name>.mp4 + capture/raw/<name>.json (question, answer text, model, timings, still scroll offsets).
import {attach, emulate, record, still, RAW} from './cdp.mjs';
import fs from 'node:fs';
import path from 'node:path';

const name = process.argv[2];
if (!name) throw new Error('usage: node capture/watch.mjs <name>');
const {browser, page} = await attach();
await emulate(page);
await page.waitForTimeout(800);

const userMsgs = () => page.locator('[data-testid="user-message"]').count();
const busy = () => page.locator('button[aria-label*="Stop" i], [data-is-streaming="true"]').count();
let base = await userMsgs();

const stop = await record(page, name);
const t0 = Date.now();
console.log(`\n● RECORDING "${name}". Type your question and send it. (I'll wait up to 10 min.)\n`);

// 1) wait for the send
// (you may open a new chat while it waits: the count drops to 0, so track the lowest count seen)
for (let n; (n = await userMsgs()) <= base; base = Math.min(base, n)) {
  if (Date.now() - t0 > 10 * 60_000) { await stop(); throw new Error('no message sent within 10 min'); }
  await page.waitForTimeout(250);
}
const tSent = (Date.now() - t0) / 1000;
console.log(`sent at ${tSent.toFixed(1)}s, waiting for the answer… (click "Allow once" yourself if Claude asks)`);

// 2) wait for the answer to finish; log any approval prompts (you click them)
const approvals = [];
let quietSince = null, sawBusy = false;
while (Date.now() - t0 < 15 * 60_000) {
  const asking = await page.getByRole('button', {name: /^Allow once/}).first().isVisible().catch(() => false);
  if (asking && (!approvals.length || approvals[approvals.length - 1].end)) approvals.push({t: (Date.now() - t0) / 1000});
  if (!asking && approvals.length && !approvals[approvals.length - 1].end) approvals[approvals.length - 1].end = (Date.now() - t0) / 1000;
  if (asking || (await busy())) { sawBusy = true; quietSince = null; }
  else if (sawBusy) { quietSince ??= Date.now(); if (Date.now() - quietSince > 6000) break; }
  await page.waitForTimeout(300);
}
const tDone = (Date.now() - t0) / 1000;
console.log(`answer finished at ${tDone.toFixed(1)}s, scrolling through it for stills. Hands off for ~20 s.`);
await page.waitForTimeout(1500);

// 3) scroll through the answer (scroll only) and take 2× stills
const scroller = await page.evaluateHandle(() => {
  const els = [...document.querySelectorAll('*')].filter((e) => e.scrollHeight > e.clientHeight + 40 && /(auto|scroll)/.test(getComputedStyle(e).overflowY));
  return els.sort((a, b) => b.scrollHeight - a.scrollHeight)[0] ?? document.scrollingElement;
});
const turnTop = await page.evaluate((s) => {
  const msgs = document.querySelectorAll('[data-testid="user-message"]');
  const last = msgs[msgs.length - 1];
  return last ? Math.max(0, last.getBoundingClientRect().top + s.scrollTop - 90) : 0;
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
  name, capturedAt: new Date().toISOString(), url: page.url(), sentAtSec: tSent, answeredAtSec: tDone, approvals, stills,
  incognito: await page.getByText('Incognito', {exact: true}).first().isVisible().catch(() => false),
  model: await page.locator('button[aria-label^="Model:"]').first().getAttribute('aria-label').catch(() => null),
  question: await page.evaluate(() => [...document.querySelectorAll('[data-testid="user-message"]')].pop()?.innerText ?? ''),
  text: await page.evaluate(() => {
    const r = document.querySelectorAll('.font-claude-response, [data-testid="assistant-message"], .font-claude-message');
    return r.length ? r[r.length - 1].innerText : '';
  }),
};
fs.writeFileSync(path.join(RAW, `${name}.json`), JSON.stringify(meta, null, 2));
console.log(JSON.stringify({name, model: meta.model, incognito: meta.incognito, question: meta.question, stills: stills.length, chars: meta.text.length}));
await browser.close().catch(() => {});
