// Single source for on-screen text and for the regions of the real captures we point at.
// Every value below is read from quantcase.ai captures taken 21 Oct 2026 (see public/screens/README.md).
// Rects are CSS px in the captured 1920×1080 viewport.
import type {Rect} from './components/ProductScreen';

export const disclaimer = 'Research view · Not investment advice';
export const demoTag = 'Demo book';

export const brand = {
  tagline: 'Research that powers *better advice.*',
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
  infy: {src: 'screens/t-infy-verdict.png', url: 'quantcase.ai/screener/overview?symbol=INFY'},
  mf: {src: 'screens/t-mf.png', url: 'quantcase.ai/screener/mutual-funds'},
  desk: {src: 'screens/d-home.png', url: 'quantcase.ai/dashboard'},
  opps: {src: 'screens/d-opps.png', url: 'quantcase.ai/wealthos/opportunities'},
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
  // Desk home
  deskHeadline: {x: 100, y: 16, w: 680, h: 64},
  deskNeeds: {x: 104, y: 96, w: 1784, h: 70},
  deskRahul: {x: 268, y: 100, w: 392, h: 62},
  heartbeat: {x: 104, y: 190, w: 1013, h: 680},
  heartbeatHead: {x: 120, y: 205, w: 990, h: 72},
  equityIntel: {x: 1138, y: 190, w: 750, h: 680},
  infyCard: {x: 1162, y: 423, w: 215, h: 284},
  heldBy: {x: 1160, y: 800, w: 706, h: 52},
  viewVerdictBtn: {x: 1682, y: 804, w: 181, h: 45},
  // Opportunities
  oppsHeader: {x: 96, y: 82, w: 600, h: 60},
  oppsPriya: {x: 96, y: 520, w: 1793, h: 140},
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
  line1: 'Terminal decides *what you believe.*',
  line2: 'Desk helps you *act on it.*',
};

export const opening = {
  sources: ['Earnings calls.', 'Annual reports.', 'Investor decks.'],
  headline: 'Thousands of pages. *One clear decision.*',
};

// Desk → Equity Intelligence → "View <X> verdict" opens the Terminal verdict as a panel inside Desk.
export const deskPanel = {
  left: 384, // panel's left edge in the capture
  verdictCard: {x: 413, y: 152, w: 764, h: 420},
  verdictCall: {x: 432, y: 214, w: 420, h: 82},
  goToTerminal: {x: 1730, y: 13, w: 123, h: 29},
};

export const deskStocks = [
  {t: 'INFY', sel: 'screens/d-sel-INFY.png', panel: 'screens/d-verdict-INFY.png', card: {x: 1163, y: 424, w: 213, h: 283}, btn: {x: 1702, y: 816, w: 117, h: 21}, call: 'Hold', level: 'above ₹980', heldBy: 'Varun, Anita, Priya, Rahul'},
  {t: 'HDFCBANK', sel: 'screens/d-sel-HDFCBANK.png', panel: 'screens/d-verdict-HDFCBANK.png', card: {x: 1390, y: 424, w: 214, h: 283}, btn: {x: 1661, y: 816, w: 158, h: 21}, call: 'Hold', level: 'above ₹682', heldBy: 'Varun, Rahul'},
  {t: 'RELIANCE', sel: 'screens/d-sel-RELIANCE.png', panel: 'screens/d-verdict-RELIANCE.png', card: {x: 1617, y: 424, w: 214, h: 283}, btn: {x: 1667, y: 816, w: 152, h: 21}, call: 'Accumulate', level: 'around ₹1,200', heldBy: 'Varun, Rahul'},
];

export const relianceTerminal = {src: 'screens/t-reliance-verdict.png', url: 'quantcase.ai/screener/overview?symbol=RELIANCE'};
