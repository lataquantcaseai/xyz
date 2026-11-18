// Attaches to the Chrome window opened with --remote-debugging-port=9222 (signed in by hand).
import {chromium} from 'playwright';
import path from 'node:path';
import fs from 'node:fs';
import {execFileSync} from 'node:child_process';

export const ROOT = path.resolve(import.meta.dirname, '..');
export const RAW = path.join(ROOT, 'capture', 'raw');
export const STILLS = path.join(ROOT, 'public', 'stills');
fs.mkdirSync(RAW, {recursive: true});
fs.mkdirSync(STILLS, {recursive: true});

export const attach = async () => {
  const browser = await chromium.connectOverCDP('http://127.0.0.1:9222');
  const ctx = browser.contexts()[0];
  const page = ctx.pages().find((p) => /claude\.ai/.test(p.url())) ?? ctx.pages()[0];
  return {browser, ctx, page};
};

/** Fixed 1920×1080 CSS viewport at 2× (stills come out 3840×2160). */
export const emulate = async (page) => {
  const cdp = await page.context().newCDPSession(page);
  await cdp.send('Emulation.setDeviceMetricsOverride', {width: 1920, height: 1080, deviceScaleFactor: 2, mobile: false});
  return cdp;
};

/**
 * Records the tab with the CDP screencast into raw/<name>.mp4 (30 fps CFR).
 * Frames arrive only when the page repaints; each is held until the next one.
 */
export const record = async (page, name) => {
  const cdp = await page.context().newCDPSession(page);
  const dir = path.join(RAW, `${name}-frames`);
  fs.rmSync(dir, {recursive: true, force: true});
  fs.mkdirSync(dir, {recursive: true});
  const frames = [];
  cdp.on('Page.screencastFrame', async ({data, metadata, sessionId}) => {
    const file = path.join(dir, `${String(frames.length).padStart(6, '0')}.jpg`);
    fs.writeFileSync(file, Buffer.from(data, 'base64'));
    frames.push({file, t: metadata.timestamp});
    await cdp.send('Page.screencastFrameAck', {sessionId}).catch(() => {});
  });
  await cdp.send('Page.startScreencast', {format: 'jpeg', quality: 95, maxWidth: 1920, maxHeight: 1080, everyNthFrame: 1});
  const t0 = Date.now() / 1000;
  return async () => {
    await cdp.send('Page.stopScreencast').catch(() => {});
    const end = Date.now() / 1000;
    const list = frames.map((f, i) => `file '${f.file.split(path.sep).join('/')}'\nduration ${((frames[i + 1]?.t ?? end) - f.t).toFixed(4)}`);
    list.push(`file '${frames[frames.length - 1].file.split(path.sep).join('/')}'`);
    const listFile = path.join(dir, 'list.txt');
    fs.writeFileSync(listFile, list.join('\n'));
    const out = path.join(RAW, `${name}.mp4`);
    execFileSync('ffmpeg', ['-y', '-v', 'error', '-f', 'concat', '-safe', '0', '-i', listFile, '-vf', 'scale=1920:1080:flags=lanczos,fps=30', '-c:v', 'libx264', '-crf', '12', '-pix_fmt', 'yuv420p', out]);
    console.log(`recorded ${name}: ${frames.length} frames, ${(end - t0).toFixed(1)}s`);
    return out;
  };
};

export const still = (page, name) => page.screenshot({path: path.join(STILLS, `${name}.png`)});

/** Sets the Quantcase switch in the composer's + → Connectors menu, then closes the menu. */
export const setQuantcase = (page, on) => setConnector(page, 'Quantcase', on);

/** Sets any connector's switch in the composer's + → Connectors menu (e.g. 'Claude in Chrome' off for clean takes). */
export const setConnector = async (page, name, on) => {
  for (let i = 0; i < 2; i++) await page.keyboard.press('Escape');
  await page.getByRole('button', {name: 'Add files, connectors, and more'}).click();
  await page.waitForTimeout(700);
  const conn = page.getByRole('menuitem', {name: /Connectors/}).first();
  const row = page.getByRole('menuitemcheckbox', {name});
  // the submenu opens on hover, but sometimes only on click
  await conn.hover();
  await row.waitFor({timeout: 3000}).catch(async () => { await conn.click(); await row.waitFor({timeout: 5000}); });
  if ((await row.getAttribute('aria-checked')) !== String(on)) {
    await row.click();
    await page.waitForTimeout(700);
  }
  const state = await row.getAttribute('aria-checked').catch(() => null);
  for (let i = 0; i < 2; i++) await page.keyboard.press('Escape');
  await page.waitForTimeout(600);
  return state;
};
