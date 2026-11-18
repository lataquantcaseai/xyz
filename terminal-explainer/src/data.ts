// Every capture and value used on screen (rects: src/rects.ts). Fill in on capture day (see PROMPT.md §1).
// Screens are quantcase.ai at a 1920×1080 CSS viewport, deviceScaleFactor 2; rects are CSS px of that viewport.

export const CAPTURED = '29 Oct 2026';
export const ACCOUNT = 'raj@quantcase.ai'; // Zerodha via smallcase, 47 holdings

/** PTCIL, as on the captured screens (29 Oct 2026). */
export const PTCIL = {
  signal: 'BUY',
  trigger: 'Buy around ₹24,000',
  cmp: '₹24,005',
  mod: 80,
  technical: 69,
  action: 'Buy — purely based on fundamentals.',
  pillars: {M: 76, O: 86, D: 76},
  lenses: {
    M: {'Guidance Credibility': 80, 'Disclosure Honesty': 84, 'Capital Allocation': 58, 'Promoter Activity': 82},
    D: {'Earnings Forecast': 68, 'Earnings Quality': 84},
  },
  cases: {cagr: [18, 30, 40], pe: [170, 290, 450]}, // Bear / Base / Bull
  plans: {
    swing: {timeframe: '0-3 Months', entry: 24000, stop: 23451, target: 30081},
    positional: {timeframe: '3-6 Months', entry: 24000, stop: 23451, target: 30081},
    investor: {timeframe: '> 6 Months', entry: 24000, stop: 22658, target: 30081},
  },
};

/** Raj's book on the diary (Thesis lens). Rupee amounts are this account's real values: blur them if it's a real book. */
export const BOOK = {
  value: '₹3.22 Cr',
  holdings: 47,
  mod: 60,
  buckets: {intact: 5, pressure: 2, broke: 2, unwritten: 38},
  intact: ['HDFCBANK', 'TCS', 'GROWW', 'CIEINDIA', 'DABUR'],
  pressure: ['MOTILALOFS', 'CENTRALBK'],
  broke: ['ACE', 'CEATLTD'],
};

export const screens = {
  // Terminal
  home: 'screens/t-inv-home.png',
  typing: 'screens/t-inv-typing.png',
  landed: 'screens/t-inv-landed.png',
  overview: 'screens/t-ptcil-overview.png',
  m: 'screens/t-ptcil-m.png',
  o: 'screens/t-ptcil-o.png',
  d: 'screens/t-ptcil-d.png',
  cases: 'screens/t-ptcil-d-cases.png',
  tech: 'screens/t-ptcil-tech.png',
  setup: 'screens/t-ptcil-setup.png', // Investor plan
  setupSwing: 'screens/t-ptcil-setup-swing.png',
  setupPositional: 'screens/t-ptcil-setup-positional.png',
  // T05 bridge
  ceatOverview: 'screens/t-ceatltd-overview.png',
  aceOverview: 'screens/t-ace-overview.png',
  hdfcOverview: 'screens/t-hdfcbank-overview.png',
  // Investor Diary
  diary: 'screens/d-diary-top.png',
  bookCap: 'screens/d-book-cap.png',
  bookIndustry: 'screens/d-book-industry.png',
  holdings: 'screens/d-holdings.png',
  composer: 'screens/d-composer.png',
  composerFilled: 'screens/d-composer-filled.png',
};

