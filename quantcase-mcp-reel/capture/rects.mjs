// Re-opens a recorded chat at a still's scroll position and measures text/row rects (CSS px).
// node capture/rects.mjs <name> <stillIndex> "<snippet>|row:<snippet>|..."
import {attach, emulate, RAW} from './cdp.mjs';
import fs from 'node:fs';
import path from 'node:path';
const [name, idx, spec] = process.argv.slice(2);
const meta = JSON.parse(fs.readFileSync(path.join(RAW, `${name}.json`), 'utf8'));
const {browser, page} = await attach();
await emulate(page);
// never navigate (it trips claude.ai's bot check): measure only while the recorded chat is open
if (!page.url().startsWith(meta.url)) throw new Error(`open ${meta.url} in the Chrome tab first`);
const out = await page.evaluate(([top, items]) => {
  const els = [...document.querySelectorAll('*')].filter((e) => e.scrollHeight > e.clientHeight + 40 && /(auto|scroll)/.test(getComputedStyle(e).overflowY));
  const s = els.sort((a, b) => b.scrollHeight - a.scrollHeight)[0];
  s.scrollTo({top, behavior: 'instant'});
  const res = {};
  const walker = () => document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
  const findRange = (needle) => {
    // concatenate text nodes, locate needle across node boundaries
    const nodes = []; let all = ''; const w = walker(); let n;
    while ((n = w.nextNode())) { nodes.push([n, all.length]); all += n.data; }
    const at = all.lastIndexOf(needle);
    if (at < 0) return null;
    const loc = (pos) => { let i = nodes.length - 1; while (nodes[i][1] > pos) i--; return [nodes[i][0], pos - nodes[i][1]]; };
    const r = document.createRange();
    r.setStart(...loc(at)); r.setEnd(...loc(at + needle.length));
    return r;
  };
  for (const item of items) {
    const row = item.startsWith('row:');
    const needle = row ? item.slice(4) : item;
    const r = findRange(needle);
    if (!r) { res[item] = null; continue; }
    const el = row ? (r.startContainer.parentElement.closest('tr, li, p') ?? r.startContainer.parentElement) : null;
    const b = el ? el.getBoundingClientRect() : r.getBoundingClientRect();
    res[item] = {x: Math.round(b.x), y: Math.round(b.y), w: Math.round(b.width), h: Math.round(b.height)};
  }
  return [s.scrollTop, res];
}, [meta.stills[Number(idx)].scrollTop, spec.split('|')]);
await page.waitForTimeout(800);
await page.screenshot({path: path.join(RAW, `rects-${name}-${idx}.png`), scale: 'css'});
console.log(JSON.stringify({name, idx: Number(idx), scrollTop: out[0], rects: out[1]}));
fs.appendFileSync(path.join(RAW, 'rects.jsonl'), JSON.stringify({name, idx: Number(idx), scrollTop: out[0], rects: out[1]}) + '\n');
await browser.close().catch(() => {});
