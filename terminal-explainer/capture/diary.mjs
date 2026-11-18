// Investor Diary captures (raj@quantcase.ai, 2×): book bar + lenses, pillars, holdings, composer, entry drawers,
// plus Terminal overviews of the flagged holdings for the T05 bridge. Never clicks Save: nothing is written.
import {cardOf, go, open, rect, saveRects, scrollTo, settle, shot} from './lib.mjs';

const {browser, page} = await open();
const block = (t) => page.locator(`[aria-label^="${t}, "]`).first();
const blocks = () => page.evaluate(() =>
  [...document.querySelectorAll('[aria-label$="— write an entry"]')].map((e) => {
    const b = e.getBoundingClientRect();
    const [ticker, group] = e.getAttribute('aria-label').split(', ');
    return {ticker, group, x: Math.round(b.x), y: Math.round(b.y), w: Math.round(b.width), h: Math.round(b.height)};
  }));

// T06/T07: top of the diary: masthead, book bar (Thesis), stat cards, nudge, M/O/D pillars
await go(page, '/diary', 6000);
await shot(page, 'd-diary-top');
const bar = await blocks();
saveRects('d-diary-top', {
  masthead: await cardOf(page, 'Your investment diary', 500, 50, 120),
  book: await cardOf(page, 'Your book', 1700, 600, 760),
  headline: await cardOf(page, 'Your book scores', 500, 60, 120),
  value: await cardOf(page, 'invested', 300, 20, 60),
  broker: await cardOf(page, 'connected', 100, 20, 50),
  lensTabs: await cardOf(page, 'Market cap', 200, 25, 50),
  stats: await cardOf(page, 'No entry yet', 1700, 60, 100),
  nudge: await cardOf(page, 'running on a broken reason', 1700, 60, 100),
  pillars: await cardOf(page, 'Opportunity', 1700, 150, 200),
  bar: bar.length && {x: bar[0].x, y: bar[0].y, w: bar.at(-1).x + bar.at(-1).w - bar[0].x, h: bar[0].h},
  blocks: Object.fromEntries(bar.map((b) => [b.ticker, b])),
});
console.log('bar order:', bar.map((b) => `${b.ticker}:${b.group}`).join(' '));

for (const [tab, name] of [['Market cap', 'd-book-cap'], ['Industry', 'd-book-industry']]) {
  await page.getByRole('button', {name: tab, exact: true}).first().click();
  await page.waitForTimeout(1500);
  await page.mouse.move(1915, 1075);
  await shot(page, name);
  saveRects(name, {stats: await cardOf(page, 'Largest position', 1700, 30, 80)});
}
await page.getByRole('button', {name: 'Thesis', exact: true}).first().click();
await page.waitForTimeout(1000);

// T06/T08: your thesis strip, everything you own, the composer with Quantcase's read
console.log('scrolled to', await scrollTo(page, 'Your thesis', 40));
await shot(page, 'd-holdings');
saveRects('d-holdings', {
  strip: await cardOf(page, 'Your thesis', 1700, 150, 260),
  holdings: await cardOf(page, 'Everything you own', 1000, 500, 1000),
  account: await cardOf(page, 'broker account', 200, 15, 40),
  composer: await cardOf(page, 'Dimension that drove your decision', 500, 500, 800),
  read: await cardOf(page, 'Quantcase read', 400, 50, 160),
  keepWriting: await cardOf(page, 'Keep writing', 400, 15, 60),
});
await shot(page, 'd-composer');

// Fill the front composer card (no Save): a sub-factor, a thesis, conviction "High"
const front = page.locator('textarea[aria-label^="Your thesis for"]').first();
const who = (await front.getAttribute('aria-label')).replace('Your thesis for ', '');
const sf = page.getByText('Guidance Credibility', {exact: true}).first();
await sf.click();
await page.waitForTimeout(500);
await front.click();
await front.pressSequentially('They have hit their guidance for eight straight quarters. As long as that holds, I stay.', {delay: 18});
const range = page.locator('input[type=range][aria-label="Conviction"]').first();
await range.focus();
for (let i = 0; i < 4; i++) { await page.keyboard.press('ArrowRight'); await page.waitForTimeout(150); }
await page.locator('body').click({position: {x: 1915, y: 600}}).catch(() => {});
await page.mouse.move(1915, 1075);
await page.waitForTimeout(800);
await shot(page, 'd-composer-filled');
saveRects('d-composer-filled', {ticker: who, composer: await cardOf(page, 'Dimension that drove your decision', 500, 500, 800), subFactor: await rect(sf), thesis: await rect(front), conviction: await cardOf(page, 'Conviction', 400, 50, 120), save: await rect(page.getByRole('button', {name: /Save entry/}))});

// T08: entry drawers for the flagged holdings (block click → drawer)
for (const [t, name] of [['CEATLTD', 'd-drawer-broke'], ['CENTRALBK', 'd-drawer-pressure'], ['ACE', 'd-drawer-ace'], ['MOTILALOFS', 'd-drawer-motilal']]) {
  await go(page, '/diary', 5000);
  await block(t).click();
  await page.waitForTimeout(2500);
  await page.mouse.move(1915, 1075);
  await shot(page, name);
  const dialog = page.getByRole('dialog');
  saveRects(name, {ticker: t, sheet: await cardOf(page, 'AI check', 400, 600, 1080), nudge: await cardOf(page, 'AI check', 300, 60, 260), dialog: await rect(dialog)});
}

// T05 bridge: Terminal overviews of the flagged holdings and the largest intact one
const intact = bar.find((b) => /intact/i.test(b.group))?.ticker;
for (const t of ['CEATLTD', 'ACE', intact].filter(Boolean)) {
  await go(page, `/screener/overview?symbol=${t}`, 5000);
  await shot(page, `t-${t.toLowerCase()}-overview`);
  saveRects(`t-${t.toLowerCase()}-overview`, {verdict: await cardOf(page, 'Quantcase verdict', 800, 350, 500), engines: await cardOf(page, 'Two engines, one signal', 700, 350, 500)});
}
await browser.close();
