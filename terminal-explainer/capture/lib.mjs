// Shared capture helpers: .env loading, a 1920×1080 @2× context on the saved session, settle + shot.
import {chromium} from 'playwright';
import fs from 'node:fs';
import path from 'node:path';

export const ROOT = path.resolve(import.meta.dirname, '..');
export const SCREENS = path.join(ROOT, 'public', 'screens');
export const RAW = path.join(ROOT, 'capture', 'raw');
export const STATE = path.join(ROOT, 'capture', 'state-investor.json');
export const BASE = 'https://quantcase.ai';
fs.mkdirSync(SCREENS, {recursive: true});
fs.mkdirSync(RAW, {recursive: true});

// The project's .env wins over anything exported in the shell.
for (const l of fs.readFileSync(path.join(ROOT, '.env'), 'utf8').split(/\r?\n/)) {
  const m = l.match(/^\s*([A-Z_]+)\s*=\s*"?([^"]*)"?\s*$/);
  if (m) process.env[m[1]] = m[2];
}

export const open = async ({scale = 2, state = STATE} = {}) => {
  const browser = await chromium.launch();
  const ctx = await browser.newContext({storageState: fs.existsSync(state) ? state : undefined, viewport: {width: 1920, height: 1080}, deviceScaleFactor: scale});
  const page = await ctx.newPage();
  return {browser, ctx, page};
};

/** networkidle + a few seconds, mouse parked in the corner. */
export const settle = async (page, ms = 4000) => {
  try { await page.waitForLoadState('networkidle', {timeout: 20000}); } catch {}
  await page.waitForTimeout(ms);
  await page.mouse.move(1915, 1075);
};

export const go = async (page, route, ms) => {
  for (let k = 0; k < 3; k++) {
    try { await page.goto(BASE + route, {waitUntil: 'domcontentloaded', timeout: 60000}); break; } catch (e) { if (k === 2) throw e; }
  }
  await settle(page, ms);
};

export const shot = (page, name) => page.screenshot({path: path.join(SCREENS, `${name}.png`)});

/** CSS-px rect of the first match, rounded; null if absent. */
export const rect = async (loc) => {
  const b = await loc.first().boundingBox().catch(() => null);
  return b && {x: Math.round(b.x), y: Math.round(b.y), w: Math.round(b.width), h: Math.round(b.height)};
};

/**
 * Rect (viewport CSS px) of the card around some text (case-insensitive; labels are often CSS-uppercased):
 * the deepest visible element containing `text`, walked up to the first ancestor of at least minW × minH,
 * never past maxH (page-level containers). null if not on screen.
 */
export const cardOf = (page, text, minW = 300, minH = 120, maxH = 1000) =>
  page.evaluate(({text, minW, minH, maxH}) => {
    const has = (e) => e.textContent?.toLowerCase().includes(text.toLowerCase());
    const leaves = [...document.querySelectorAll('body *')].filter((e) => e.offsetParent !== null && has(e) && ![...e.children].some(has));
    for (let el of leaves) {
      while (el) {
        const b = el.getBoundingClientRect();
        if (b.height > maxH) break;
        if (b.width >= minW && b.height >= minH) return {x: Math.round(b.x), y: Math.round(b.y), w: Math.round(b.width), h: Math.round(b.height)};
        el = el.parentElement;
      }
    }
    return null;
  }, {text, minW, minH, maxH});

/** Scroll so the (first non-sticky) element whose text starts with `text` sits `top` px below the viewport top. */
export const scrollTo = async (page, text, top = 120) => {
  const y = await page.evaluate(({text, top}) => {
    const starts = (e) => e.textContent?.trim().toLowerCase().startsWith(text.toLowerCase());
    const el = [...document.querySelectorAll('body *')].find((e) => e.offsetParent !== null && starts(e) && ![...e.children].some(starts) && e.getBoundingClientRect().top + window.scrollY > 200);
    if (!el) return null;
    window.scrollTo(0, Math.max(0, window.scrollY + el.getBoundingClientRect().top - top));
    return window.scrollY;
  }, {text, top});
  await page.waitForTimeout(1500);
  await page.mouse.move(1915, 1075);
  return y;
};

/** Merge rects into capture/rects.json under a screen name. */
export const saveRects = (screen, rects) => {
  const f = path.join(ROOT, 'capture', 'rects.json');
  const all = fs.existsSync(f) ? JSON.parse(fs.readFileSync(f, 'utf8')) : {};
  all[screen] = rects;
  fs.writeFileSync(f, JSON.stringify(all, null, 2));
  console.log(screen, JSON.stringify(rects));
};

/** Viewport rects of every visible text match of `re` (just the matched characters, via Range), padded by `pad` px. */
export const textRects = (page, re, pad = 3) =>
  page.evaluate(({src, flags, pad}) => {
    const re = new RegExp(src, flags.includes('g') ? flags : flags + 'g');
    const out = [];
    const walk = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
    for (let n = walk.nextNode(); n; n = walk.nextNode()) {
      if (!n.parentElement || n.parentElement.offsetParent === null) continue;
      for (const m of n.textContent.matchAll(re)) {
        const r = document.createRange();
        r.setStart(n, m.index);
        r.setEnd(n, m.index + m[0].length);
        const b = r.getBoundingClientRect();
        if (b.width && b.bottom > 0 && b.top < innerHeight) out.push({text: m[0], x: Math.round(b.x - pad), y: Math.round(b.y - pad), w: Math.round(b.width + pad * 2), h: Math.round(b.height + pad * 2)});
      }
    }
    return out;
  }, {src: re.source, flags: re.flags, pad});
