// Re-runs evaluateHealth for seeded entries whose nudge came back with a markdown heading.
const B = '/home/anirudh/quantcase/code/quantcase-backend';
require(`${B}/node_modules/dotenv`).config({path: `${B}/.env`});
const prisma = require(`${B}/config/prisma`);
const H = require(`${B}/services/journal/journal.health.js`);
const dirty = (s) => !s || /^\s*(#|\*\*)/.test(s);
(async () => {
  for (const {ticker, id} of require('./raj-seed-created.json')) {
    let h = await prisma.journalEntryHealth.findUnique({where: {entry_id: id}});
    for (let i = 0; i < 3 && dirty(h.ai_nudge); i++) {
      await H.evaluateHealth(id);
      h = await prisma.journalEntryHealth.findUnique({where: {entry_id: id}});
    }
    console.log(`${ticker} ${h.thesis_health} ${dirty(h.ai_nudge) ? 'STILL DIRTY' : 'clean'}\n  ${h.ai_nudge}\n`);
  }
  await prisma.$disconnect();
})();
