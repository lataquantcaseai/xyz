// Every capture, rect and number used on screen.
// R01 / R03: claude.ai, Sonnet 5.5 Medium, normal chats with memory paused, 16 Nov 2026, 1920×1080 CSS viewport
// (capture/chat.mjs). Same prompt both times; the only difference is the Quantcase switch. Stills are 1920×1080 (1×).
// R04 follow-ups: reused from ../quantcase-claude-mcp (23 Oct 2026). Rects are CSS px of the 1920×1080 viewport.
import type {Rect} from './components/ProductScreen';

export const CAPTURED = '16 Nov 2026';
export const MODEL = 'Claude Sonnet 5.5';
export const QUESTION = 'can you tell me about HDFC Bank stock';

export const clips = {
  wo: 'clips/wo4.mp4', // new chat, Quantcase off: typing, send, "Searching the web", answer streams
  w: 'clips/w4.mp4', // new chat, Quantcase on: typing, tool calls ("Using Quantcase: …"), answer streams
};

/** Clip segments in seconds of the source recording (30 fps CDP screencast). */
export const seg = {
  woTyping: {from: 0.8, to: 4.4}, // greeting → question typed → sent at ~4.3
  woSearching: {from: 4.6, to: 19.0}, // "Figuring" → "Searching the web" → "Comparing sources for the latest quarterly profit figure"
  woStreaming: {from: 19.0, to: 23.5}, // the answer streams in (top of the answer stays in view)
  wTyping: {from: 0.8, to: 4.4}, // greeting → question typed → sent at ~4.3
  wTools: {from: 4.6, to: 29.6}, // "Searching the web" → "Using Quantcase: Fundamentals & financial statements" → "Used Quantcase, searched the web" → "Checking dates and market figures"
  wStreaming: {from: 29.6, to: 33.6}, // the answer streams in (top of the answer; technicals never in view)
};

export const stills = {
  wo0: 'stills/wo4-0.png', // answer without Quantcase (scrollTop 3)
  w0: 'stills/w4-0.png', // answer with Quantcase (scrollTop 3)
  // w4-0 (scrollTop 3) + w4-1 (scrollTop 703) stitched into one 1920×1780 page, so the camera can scroll;
  // rows 0–744 from w4-0, 744+ from w4-1 (overlap checked pixel-identical). Page y = still-1 y + 700.
  wPage: 'stills/w4-page.png',
  f1: 'stills/f1b-0.png', // follow-up: "Which industries rank highest this quarter?" (23 Oct)
  f2: 'stills/f2b-0.png', // follow-up: "Screen for capital goods companies with a MOD score above 70." (23 Oct)
};
export const W_PAGE_H = 1780;

/** Tool names exactly as Claude lists them for the Quantcase connector (MCP film, c-tools capture). */
export const TOOLS = [
  'Company decision brief',
  'Fundamentals & financial statements',
  'Industry outlook',
  'Lens detail (L2)',
  'Pillar analysis (L3)',
  'Score history',
  'Technical analysis',
  'List industries',
  'Rank industries',
  'Screen companies',
  'Search companies',
  'Search source evidence (L1)',
];

export const r = {
  // the chat column
  answer: {x: 560, y: 145, w: 800, h: 890} as Rect,

  // without: wo4-0 (no highlights on the web answer: the headline carries the contrast)
  woUsed: {x: 588, y: 160, w: 152, h: 24} as Rect, // "Searched the web ›"

  // with: w4 page (stitched). Tight crops end on a sentence boundary (checked against the stills).
  wUsed: {x: 588, y: 159, w: 278, h: 27} as Rect, // "Used Quantcase, searched the web ›"
  wRating: {x: 588, y: 195, w: 690, h: 82} as Rect, // "HDFC Bank (NSE: HDFCBANK)" + "India's largest private-sector lender. … QuantCase rates it HOLD."
  wTable: {x: 588, y: 822, w: 748, h: 218} as Rect, // the Score / Value table (MOD, pillars, technical)
  // Trading levels are never shown (RA registration pending): MA prices, support / resistance, the trigger and
  // breakout lines of "Technicals" are blurred whenever they could be in frame.
  wLevels: {x: 600, y: 1266, w: 690, h: 148} as Rect, // "Technicals" bullets: 200-day MA, support / reassess / resistance, breakout trigger
  wLevels2: {x: 600, y: 1617, w: 690, h: 30} as Rect, // "Overextended chart: … pullback toward ₹793" (Key risks)

  // follow-ups (f1b-0, f2b-0, 23 Oct)
  f1Used: {x: 588, y: 157, w: 150, h: 26} as Rect,
  f1Top: {x: 590, y: 254, w: 745, h: 176} as Rect, // "Industry tailwinds (the default ranking)" top 3
  f2Used: {x: 588, y: 157, w: 150, h: 26} as Rect,
  f2Table: {x: 590, y: 198, w: 745, h: 168} as Rect, // "Seven capital goods companies score above 70 on MOD…" + PTCIL row (camera)
  f2Lift: {x: 590, y: 198, w: 745, h: 318} as Rect, // same, through the ABB row (ends on a row boundary, checked on the still)

  // private details → blurred whenever in frame
  greetingName: {x: 980, y: 410, w: 142, h: 50} as Rect, // "Ajay QC" in the home greeting (typing clips, both takes)
};

/** Values shown on screen or spoken, exactly as Claude reported them from Quantcase (w4 chat, 16 Nov 2026). */
// From Claude's captured answer (w4): the lede (rating), "Bull case" (why 1) and the "CASA erosion" key risk (why 2).
export const V = {
  company: 'HDFC Bank',
  rating: 'HOLD',
  period: 'Q1 FY27',
  why: ['A strong deposit franchise and pristine asset quality.', 'But CASA erosion could delay margin recovery.'],
};

/** How users add it today (Connectors Directory, captured for the setup film on 28 Oct 2026). */
export const PATH_IN_CLAUDE = ['Settings', 'Connectors', 'Search'];
