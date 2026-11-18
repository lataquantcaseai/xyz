// Single source for on-screen text and for the regions of the real captures we point at.
// Every value below is read from quantcase.ai captures taken 21 Oct 2026 (see public/screens/README.md).
// Rects are CSS px in the captured 1920×1080 viewport.
import type {Rect} from './components/ProductScreen';

export const disclaimer = 'Research view · Not investment advice';

export const brand = {
  tagline: 'Research for *every investor.*',
  url: 'quantcase.ai',
};

export const screens = {
  home: {src: 'screens/t-inv-home.png', typing: 'screens/t-inv-typing.png', url: 'quantcase.ai/investor/dashboard'},
  // what the click on PTC Industries really opens (Management tab), then the Verdict tab
  landed: {src: 'screens/t-inv-mgmt.png', url: 'quantcase.ai/screener/management?symbol=PTCIL'},
  landedVerdict: {src: 'screens/t-inv-verdict.png', url: 'quantcase.ai/screener/overview?symbol=PTCIL'},
  ptcil: {src: 'screens/t-ptcil-verdict.png', url: 'quantcase.ai/screener/overview?symbol=PTCIL'},
  m: {src: 'screens/t-ptcil-m.png', url: 'quantcase.ai/screener/management?symbol=PTCIL'},
  o: {src: 'screens/t-ptcil-o.png', url: 'quantcase.ai/screener/opportunity?symbol=PTCIL'},
  d: {src: 'screens/t-ptcil-d.png', url: 'quantcase.ai/screener/deal?symbol=PTCIL'},
  tech: {src: 'screens/t-ptcil-tech.png', url: 'quantcase.ai/screener/technicals?symbol=PTCIL'},
  setup: {src: 'screens/t-ptcil-setup.png', url: 'quantcase.ai/screener/technicals?symbol=PTCIL'},
  mf: {src: 'screens/t-mf.png', url: 'quantcase.ai/screener/mutual-funds'},
  baskets: {src: 'screens/d-baskets.png', url: 'quantcase.ai/basket'},
};

export const R = {
  // Terminal home
  homeSearch: {x: 716, y: 318, w: 560, h: 49}, // investor dashboard hero search
  homeTyped: {x: 766, y: 333, w: 27, h: 19}, // where "PTC" sits in the typing capture
  homeOptionPTCIL: {x: 717, y: 435, w: 558, h: 58},
  verdictTab: {x: 591, y: 11, w: 77, h: 36},
  // Verdict page (PTCIL and INFY share the layout)
  tabBar: {x: 100, y: 5, w: 800, h: 50},
  modTabs: {x: 104, y: 9, w: 476, h: 42},
  verdictCard: {x: 100, y: 156, w: 928, h: 420},
  verdictCall: {x: 122, y: 222, w: 300, h: 80},
  engines: {x: 1049, y: 156, w: 842, h: 420},
  enginesScores: {x: 1190, y: 215, w: 520, h: 160},
  signalState: {x: 1066, y: 494, w: 816, h: 63},
  // MOD lens pages
  lensRadar: {x: 1003, y: 129, w: 891, h: 437},
  lensScores: {x: 1003, y: 488, w: 891, h: 78},
  lensVerdict: {x: 96, y: 128, w: 894, h: 438},
  dealCases: {x: 140, y: 800, w: 1210, h: 100},
  // Technicals
  priceLevels: {x: 88, y: 184, w: 1816, h: 179},
  supportResistance: {x: 739, y: 262, w: 320, h: 82},
  chart: {x: 96, y: 422, w: 1800, h: 452},
  chartLevels: {x: 1724, y: 475, w: 152, h: 115},
  ourRead: {x: 1345, y: 191, w: 538, h: 254},
  setupLevels: {x: 1345, y: 464, w: 538, h: 300},
  setupRow: {x: 1361, y: 553, w: 505, h: 57},
  // Baskets
  basketsHeader: {x: 96, y: 22, w: 600, h: 58},
  basketsCore: {x: 96, y: 288, w: 1800, h: 104},
  // Mutual funds
  mfHeader: {x: 328, y: 125, w: 300, h: 60},
} satisfies Record<string, Rect>;

export const mod = [
  {key: 'M', name: 'Management', q: 'Can leadership deliver what it promises?', score: 76, screen: 'm' as const},
  {key: 'O', name: 'Opportunity', q: 'Is the business in an attractive, defensible market?', score: 86, screen: 'o' as const},
  {key: 'D', name: 'Deal', q: 'Does the return justify the price and the risk?', score: 76, screen: 'd' as const},
];

export const verdictPTCIL = {company: 'PTC Industries', call: 'Buy', mod: 80};

export const coverage = [
  {name: 'Stocks', meta: 'Verdict · MOD · Technicals', screen: 'ptcil' as const},
  {name: 'Mutual funds', meta: '3,867 funds screened', screen: 'mf' as const},
  {name: 'Baskets', meta: '51 ready-made portfolios', screen: 'baskets' as const},
];

export const close = {
  line1: 'Know *what to buy.*',
  line2: 'And *when to act.*',
  tagline1: 'The algorithm behind',
  tagline2: '*every great investor.*',
};

export const opening = {
  sources: ['Earnings calls.', 'Annual reports.', 'Investor decks.'],
  headline: 'Thousands of pages. *One clear decision.*',
};
