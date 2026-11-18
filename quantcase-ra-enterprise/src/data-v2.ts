// v2 additions (PROMPT-v2.md): the research terminal on real captures, and Claude ↔ Terminal at any depth.
// v1 data (data.ts) is unchanged.
//
// CAPTURES: real quantcase.ai screens of PTC Industries (PTCIL), taken 21 Oct 2026 (see public/screens/README.md).
// CEAT could not be captured on build day (both saved sessions had expired), so T1 and T2 use PTC Industries:
// the chat in T2 shows only values that are identical in the capture and in the live pull below.
//
// LIVE: Quantcase MCP, pulled 18 Nov 2026 (brief refreshed 17 Nov 2026, data through Q1 FY2027).
// get_company_brief: BUY, MOD 80, Management 76, Opportunity 86, Deal 76; management lenses 80 / 84 / 58 / 82.
// get_score_history: Management 71 (FY2026 Q4) → 76 (FY2027 Q1); signal BUY in both.
// search_signals: annual report FY2026, "No loans and advances provided to promoters, directors & KMP."
// Prices and technical levels have moved since the capture, so no price or level is shown in the chat.
import type {Rect} from './components/ProductScreen';

export const PULLED_V2 = '18 Nov 2026';
export const CAPTURED = '21 Oct 2026';

export const STOCK = {
  name: 'PTC Industries',
  typed: 'PTC',
  signal: 'BUY',
  mod: 80,
  fundamentals: 'Very strong fundamentals',
  m: 76,
  mPrev: 71,
  o: 86,
  d: 76,
  // management lenses (capture = live); change vs Q4 FY26 as shown in the capture
  lenses: [
    {name: 'Promoter activity', score: 82, delta: '+22'},
    {name: 'Capital allocation', score: 58, delta: '+3'},
    {name: 'Guidance credibility', score: 80, delta: '−3'},
    {name: 'Disclosure honesty', score: 84, delta: '−3'},
  ],
  evidence: 'No loans and advances provided to promoters, directors & KMP.',
  evidenceSrc: 'Annual report · FY2026',
};

export const screens = {
  home: 'screens/t-inv-home.png',
  typing: 'screens/t-inv-typing.png',
  landed: 'screens/t-inv-mgmt.png', // the search pick opens on the Management tab
  verdict: 'screens/t-inv-verdict.png',
  m: 'screens/t-ptcil-m.png',
  o: 'screens/t-ptcil-o.png',
  d: 'screens/t-ptcil-d.png',
  tech: 'screens/t-ptcil-tech.png',
};

// Regions of the captures, CSS px of the 1920×1080 viewport (from quantcase-terminal-retail/src/data.ts and the captures).
export const R = {
  homeSearch: {x: 716, y: 318, w: 560, h: 49},
  homeTyped: {x: 766, y: 333, w: 27, h: 19},
  homeOption: {x: 717, y: 435, w: 558, h: 58},
  verdictTab: {x: 591, y: 11, w: 77, h: 36},
  modTabs: {x: 104, y: 9, w: 476, h: 42},
  verdictCard: {x: 100, y: 156, w: 928, h: 420},
  engines: {x: 1049, y: 156, w: 842, h: 420},
  lensScores: {x: 1003, y: 488, w: 891, h: 78},
  lensRadar: {x: 1003, y: 129, w: 891, h: 437},
  lensAssessment: {x: 97, y: 581, w: 1274, h: 410},
  promoterCell: {x: 1672, y: 488, w: 222, h: 76},
  mScore: {x: 1326, y: 186, w: 246, h: 246},
  supportResistance: {x: 739, y: 262, w: 320, h: 82},
  chart: {x: 96, y: 422, w: 1800, h: 452},
} satisfies Record<string, Rect>;

// R1: the second problem. Generic, illustrative document types (no company named). 312 + 48 + 36 + 14 = 410.
export const DOCS: {kind: 'report' | 'transcript' | 'deck' | 'filings'; title: string; meta: string; pages: number}[] = [
  {kind: 'report', title: 'Annual report', meta: '312 pages', pages: 312},
  {kind: 'transcript', title: 'Earnings-call transcript', meta: 'Q2 · 48 pages', pages: 48},
  {kind: 'deck', title: 'Investor presentation', meta: '36 slides', pages: 36},
  {kind: 'filings', title: 'Exchange filings', meta: '14 this quarter', pages: 14},
];
export const DOC_PAGES = DOCS.reduce((s, d) => s + d.pages, 0);
