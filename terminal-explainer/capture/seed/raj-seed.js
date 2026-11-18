// Seeds "Under pressure" / "Reason broke" thesis entries for raj@quantcase.ai from REAL previous-call lens scores.
// node raj-seed.js            → dry run (reads only)
// node raj-seed.js --apply    → inserts, then runs the backend's evaluateHealth (real health + AI nudge)
const B = '/home/anirudh/quantcase/code/quantcase-backend';
require(`${B}/node_modules/dotenv`).config({path: `${B}/.env`});
const fs = require('fs');
const prisma = require(`${B}/config/prisma`);
const H = require(`${B}/services/journal/journal.health.js`);
const APPLY = process.argv.includes('--apply');
const HOLDINGS = '9db60ad7-3b19-4961-bd4e-f3b8a207ce05';

const PLAN = [
  {ticker: 'CEATLTD', dimension: 'M', subFactors: ['Disclosure Honesty', 'Capital Allocation'], conviction: 4,
   thesis: 'Management is upfront about rubber costs and walks through the margin hit every quarter, and they spend carefully on capacity. If they keep flagging problems early, I can sit through a soft quarter or two.'},
  {ticker: 'ACE', dimension: 'O', subFactors: ['Financial Strength', 'Customer Distribution'], conviction: 4,
   thesis: 'Infra capex keeps crane demand strong, the dealer network keeps widening, and a clean balance sheet lets them ride out a slow quarter. What has to stay true: no debt build-up to chase growth.'},
  {ticker: 'CENTRALBK', dimension: 'O', subFactors: ['Customer Distribution', 'Financial Strength'], conviction: 3,
   thesis: 'A huge semi-urban branch network brings in cheap deposits. As long as that deposit franchise holds, the re-rating has room to run.'},
  {ticker: 'MOTILALOFS', dimension: 'O', subFactors: ['Financial Strength', 'Customer Distribution'], conviction: 3,
   thesis: 'More household savings are moving into markets, and Motilal reaches them through broking, wealth and AMC. It needs a strong balance sheet to keep funding the margin book.'},
];

const scoresFor = async (callId) => Object.fromEntries(
  (await prisma.lensScore.findMany({where: {call_id: callId, is_stale: false}, select: {lens_slug: true, lens_data: true}}))
    .map((r) => [r.lens_slug, r.lens_data?.score ?? null]));
const callSpan = async (callId) => prisma.lensScore.aggregate({where: {call_id: callId}, _min: {computed_at: true}, _max: {computed_at: true}});

(async () => {
  const created = [];
  for (const p of PLAN) {
    const jt = await prisma.journalTicker.findUnique({where: {journal_id_ticker: {journal_id: HOLDINGS, ticker: p.ticker}}, include: {entries: true}});
    if (!jt) throw new Error(`${p.ticker} not in Raj's holdings journal`);
    const calls = await prisma.lensScore.findMany({where: {ticker: p.ticker}, distinct: ['call_id'], select: {call_id: true}, orderBy: {call_id: 'desc'}, take: 2});
    const [cur, prev] = [await scoresFor(calls[0].call_id), await scoresFor(calls[1].call_id)];
    const [spanCur, spanPrev] = [await callSpan(calls[0].call_id), await callSpan(calls[1].call_id)];
    const snapshot = H.buildSnapshot(p.subFactors, prev); // previous call = what the investor saw when writing
    const now = H.buildSnapshot(p.subFactors, cur);      // what evaluateHealth will see today
    const maxDrop = Math.max(0, ...p.subFactors.map((sf) => (snapshot[sf] ?? 0) - (now[sf] ?? snapshot[sf] ?? 0)));
    const health = maxDrop > 15 ? 'broken' : maxDrop > 5 ? 'partial' : 'intact';
    // written after the previous call was scored, before the latest one replaced it
    const writtenAt = new Date(spanPrev._max.computed_at.getTime() + 3 * 864e5);
    console.log(`\n${p.ticker}  ${calls[1].call_id} → ${calls[0].call_id}  existing entries: ${jt.entries.length}`);
    console.log(`  prev call scored ${spanPrev._min.computed_at.toISOString().slice(0, 10)}…${spanPrev._max.computed_at.toISOString().slice(0, 10)}, latest ${spanCur._min.computed_at.toISOString().slice(0, 10)}…${spanCur._max.computed_at.toISOString().slice(0, 10)}`);
    console.log(`  ${p.dimension} · ${p.subFactors.map((sf) => `${sf} ${snapshot[sf]} → ${now[sf]}`).join(' · ')}  conviction ${p.conviction}`);
    console.log(`  → health: ${health} (max drop ${maxDrop})   created_at: ${writtenAt.toISOString().slice(0, 10)}`);
    console.log(`  "${p.thesis}"`);
    if (!APPLY) continue;
    const e = await prisma.journalEntry.create({data: {
      journal_ticker_id: jt.id, dimension: p.dimension, sub_factors: p.subFactors, thesis: p.thesis,
      conviction: p.conviction, scores_snapshot: snapshot, created_at: writtenAt,
    }});
    const res = await H.evaluateHealth(e.id);
    created.push({ticker: p.ticker, id: e.id});
    console.log(`  ✓ inserted ${e.id} → ${res.thesisHealth}\n  nudge: ${res.aiNudge}`);
  }
  if (APPLY) {
    fs.writeFileSync(`${__dirname}/raj-seed-created.json`, JSON.stringify(created, null, 2));
    console.log(`\nids saved to raj-seed-created.json; undo with: node raj-unseed.js`);
  } else console.log('\nDRY RUN: nothing written.');
  await prisma.$disconnect();
})();
