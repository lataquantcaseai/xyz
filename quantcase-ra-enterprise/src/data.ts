// All on-screen data. People, clients, plans, the firm's calls and every firm-level count are FICTIONAL
// (shown with an "Illustrative data" tag).
// Quantcase values are REAL: pulled from the Quantcase MCP on 17 Nov 2026 (brief refreshed 17 Nov 2026, data through
// Q1 FY2027; technicals as of 17 Nov 2026). Re-pull and update before rendering on a later date.

export type Chip = 'gold' | 'red' | 'ink' | 'green';

export const PULLED = '17 Nov 2026';

// ---- live Quantcase: CEAT (CEATLTD) ----
export const CEAT = {
  signal: 'HOLD',
  mod: 48,
  modPrev: 59, // FY2026 Q4 → FY2027 Q1 (get_score_history), HOLD in both
  m: 56,
  o: 44,
  d: 40,
  mPrev: 67,
  oPrev: 54,
  dPrev: 53,
  verdict: 'Fundamentals are cautious on margin compression', // first clause of the live verdict sentence
  cmp: 3539,
  support: 3433,
  resistance: 3825,
  trend: 'Bullish technicals · score 64',
  // search_signals: Q2 FY27 investor presentation, slide 4
  evidence: 'EBITDA margin 9.5%, +94 bps QoQ, −403 bps YoY',
  evidenceSrc: 'Investor presentation · Q2 FY27',
};

// ---- the firm's calls (fictional records; levels set against the live prices of 17 Nov 2026) ----
// Apollo Tyres CMP ₹419 (stop ₹430 is breached) · Balkrishna CMP ₹2,326 (target 1 ₹2,300 reached) · CEAT CMP ₹3,539.
export const CALL = {
  dir: 'BUY',
  issued: '12 Aug 2026',
  entry: '₹3,400',
  stop: '₹3,150',
  target: '₹3,950',
  horizon: 'Positional',
  rationale: 'Replacement demand and a richer premium mix should lift margins through FY27.',
  clients: 212,
};

export const BRIEF: {name: string; reason: string; chip: string; tone: Chip; src: string}[] = [
  {name: 'Apollo Tyres', reason: 'Trading below your stop-loss of ₹430', chip: 'Stop-loss', tone: 'red', src: 'Your call log · Market data'},
  {name: 'Balkrishna', reason: 'Target 1 of ₹2,300 reached; no exit note sent', chip: 'Target', tone: 'green', src: 'Your call log · Market data'},
  {name: 'CEAT', reason: 'Quantcase score fell 59 → 48 last quarter', chip: 'Review', tone: 'gold', src: 'Quantcase'},
  {name: 'CEAT', reason: '37 client questions since Friday', chip: 'Questions', tone: 'ink', src: 'Client database'},
];

// ---- his clients in the CEAT call ----
export const AFFECTED = {
  total: 212,
  acted: 168,
  notActed: 44,
  plans: [['Core', 96], ['Plus', 74], ['Starter', 42]] as [string, number][],
  risk: [['Conservative', 31], ['Moderate', 118], ['Aggressive', 63]] as [string, number][],
  questions: 37,
};

export const UPDATE: {head: string; line: string; src: string}[] = [
  {head: 'What changed', line: `Quantcase score ${CEAT.modPrev} → ${CEAT.mod}; Deal ${CEAT.dPrev} → ${CEAT.d}, Opportunity ${CEAT.oPrev} → ${CEAT.o}.`, src: 'Quantcase'},
  {head: 'Evidence', line: `${CEAT.evidence}.`, src: 'Quantcase · Filing'},
  {head: 'Your view', line: 'Status: under review. Levels to be confirmed by the analyst.', src: 'Your call log'},
  {head: 'Disclosures', line: 'Analyst holding: none · Firm holding: as per register.', src: 'Compliance records'},
];

export const REPLIES: {q: string; n: number}[] = [
  {q: 'Should I still hold?', n: 21},
  {q: 'Why did the score drop?', n: 11},
  {q: "I didn't buy yet. Should I?", n: 5},
];

export const TOOLS = {
  brief: ['calls.open', 'market.prices', 'quantcase.get_score_history', 'clients.messages'],
  stock: ['calls.history', 'quantcase.get_company_brief', 'quantcase.get_score_history', 'quantcase.search_signals'],
  clients: ['calls.recipients', 'clients.book', 'clients.risk_profiles', 'clients.messages'],
  update: ['compliance.disclosures', 'quantcase.call_update_pdf'],
};

// ---- the whole firm (fictional) ----
export const FIRM = {
  analysts: 220,
  attention: [
    {text: '63 calls past their stop with no update', chip: 'Stale', tone: 'red' as Chip},
    {text: '29 open BUYs where the Quantcase score fell', chip: 'Review', tone: 'gold' as Chip},
    {text: '4 stocks with opposite calls from two analysts', chip: 'Conflict', tone: 'ink' as Chip},
  ],
};

export const AUDIT: {time: string; tool: string; result: 'allowed' | 'blocked'}[] = [
  {time: '09:04', tool: 'calls.recipients', result: 'allowed'},
  {time: '09:07', tool: 'clients.book · other analyst', result: 'blocked'},
  {time: '09:12', tool: 'compliance.approvals', result: 'allowed'},
];
