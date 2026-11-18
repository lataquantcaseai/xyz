// Terminal captures (investor account, 2×): home → search "PTC" → overview, M/O/D pages, technicals + trade plans.
import {cardOf, go, open, rect, saveRects, scrollTo, settle, shot} from './lib.mjs';

const {browser, page} = await open();
const S = 'PTCIL';

// T01: home, typing, landing
await go(page, '/investor/dashboard');
await shot(page, 't-inv-home');
const search = page.locator('input[placeholder*="Search Indian stocks"]');
saveRects('t-inv-home', {search: await rect(search), hero: await cardOf(page, 'What would you like to research today?', 1200, 200), strip: await cardOf(page, 'Your book', 1200, 60, 140)});
await search.click();
await search.pressSequentially('PTC', {delay: 140});
await page.waitForTimeout(3500);
await page.mouse.move(1915, 1075);
await shot(page, 't-inv-typing');
const option = page.getByText(/P ?T ?C Industries/i).first();
saveRects('t-inv-typing', {search: await rect(search), option: await rect(option)});
await option.click();
await settle(page, 5000);
console.log('landed on', page.url());
await shot(page, 't-inv-landed');

// T01/T02: overview (verdict + two engines)
await go(page, `/screener/overview?symbol=${S}`, 5000);
await shot(page, 't-ptcil-overview');
saveRects('t-ptcil-overview', {
  tabs: await cardOf(page, 'Technicals', 700, 40),
  verdictTab: await rect(page.getByRole('link', {name: 'Verdict', exact: true}).or(page.getByRole('button', {name: 'Verdict', exact: true}))),
  verdict: await cardOf(page, 'Quantcase verdict', 800, 350, 500),
  engines: await cardOf(page, 'Two engines, one signal', 700, 350, 500),
  signalState: await cardOf(page, 'Signal state', 700, 60, 120),
  action: await cardOf(page, 'purely based on fundamentals', 700, 40),
  market: await cardOf(page, 'Price / earnings', 1700, 100, 200),
});

// T03: the three pillar pages (top: verdict, radar, lens scores)
for (const [k, route, label] of [['m', 'management', 'M-SCORE'], ['o', 'opportunity', 'O-SCORE'], ['d', 'deal', 'D-SCORE']]) {
  await go(page, `/screener/${route}?symbol=${S}`, 5000);
  await shot(page, `t-ptcil-${k}`);
  saveRects(`t-ptcil-${k}`, {
    tabs: await cardOf(page, 'Technicals', 700, 40),
    verdict: await cardOf(page, 'verdict', 800, 350, 500),
    radar: await cardOf(page, label, 800, 300, 500), lensRow: await cardOf(page, '/100', 800, 60, 120),
  });
}
// Deal: scrolled to Bear / Base / Bull
await scrollTo(page, 'Deal Lens assessment', 200);
await shot(page, 't-ptcil-d-cases');
saveRects('t-ptcil-d-cases', {cagr: await cardOf(page, '3 year CAGR', 500, 70, 140), pe: await cardOf(page, '3Y P/E forecast', 500, 70, 140), lenses: await cardOf(page, 'Deal Lens assessment', 1200, 300, 600)});

// T04: technicals: levels + chart, then decision intelligence with each horizon from one scroll position
await go(page, `/screener/technicals?symbol=${S}`, 6000);
await shot(page, 't-ptcil-tech');
saveRects('t-ptcil-tech', {levels: await cardOf(page, 'Support & resistance', 300, 60, 200), levelsCard: await cardOf(page, 'Price Levels', 1700, 120, 300), chart: await cardOf(page, 'Price Chart', 1700, 400, 700)});
console.log('scrolled to', await scrollTo(page, 'Rule Engine', 90));
const plan = async (name) => {
  await shot(page, name);
  const horizons = {};
  for (const h of ['Swing', 'Positional', 'Investor']) horizons[h.toLowerCase()] = await rect(page.getByText(new RegExp(`^${h}$`, 'i')));
  saveRects(name, {
    ruleEngine: await cardOf(page, 'Rule Engine', 1000, 400, 1100), decision: await cardOf(page, 'Decision Intelligence', 500, 600, 1100),
    read: await cardOf(page, 'Our read on this stock', 450, 150, 400), plan: await cardOf(page, 'Timeframe', 450, 50, 120), ...horizons,
  });
};
await plan('t-ptcil-setup'); // Investor is the default for this stock
for (const h of ['Swing', 'Positional']) {
  const y = await page.evaluate(() => window.scrollY);
  await page.getByText(new RegExp(`^${h}$`, 'i')).first().click();
  await page.waitForTimeout(1200);
  await page.evaluate((y) => window.scrollTo(0, y), y); // the click may scroll; keep one framing
  await page.waitForTimeout(800);
  await page.mouse.move(1915, 1075);
  await plan(`t-ptcil-setup-${h.toLowerCase()}`);
}
await browser.close();
