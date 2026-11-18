// The front composer card, filled in (sub-factor, thesis, conviction) but never saved → d-composer-filled.
import {cardOf, go, open, rect, saveRects, scrollTo, shot} from './lib.mjs';

const {browser, page} = await open();
await go(page, '/diary', 6000);
const y = await scrollTo(page, 'Your thesis', 40);
// The header's "MOD n" is really the entry count (frontend bug, composer-card.tsx:110): mask it in the film.
const front = page.locator('textarea[aria-label^="Your thesis for"]').first();
const who = (await front.getAttribute('aria-label')).replace('Your thesis for ', '');
const sf = page.getByText('Guidance Credibility', {exact: true}).first();
await sf.click();
await front.click();
await front.pressSequentially('Management does what it says it will, quarter after quarter. As long as that holds, I stay.', {delay: 18});
const range = page.locator('input[type=range][aria-label="Conviction"]').first();
await range.focus();
for (let i = 0; i < 4; i++) { await page.keyboard.press('ArrowRight'); await page.waitForTimeout(150); }
await range.blur();
await page.evaluate((y) => window.scrollTo(0, y), y);
await page.waitForTimeout(1000);
await page.mouse.move(1915, 1075);
await shot(page, 'd-composer-filled');
const composer = await cardOf(page, 'Dimension that drove your decision', 500, 500, 800);
saveRects('d-composer-filled', {ticker: who, composer, modBug: {x: composer.x + composer.w - 76, y: composer.y + 43, w: 62, h: 18}, read: await cardOf(page, 'Quantcase read', 400, 50, 160), subFactor: await rect(sf), thesis: await rect(front), conviction: await cardOf(page, 'Conviction', 400, 50, 120), save: await rect(page.getByRole('button', {name: /Save entry/}))});
await browser.close();
