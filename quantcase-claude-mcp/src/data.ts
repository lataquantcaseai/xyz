// Every capture, rect and number used on screen. Captured on claude.ai (Sonnet 5.5 Medium),
// account Ajay QC, 23 Oct 2026, 1920×1080 CSS viewport. Rects are CSS px of that viewport.
import type {Rect} from './components/ProductScreen';

export const CAPTURED = '23 Oct 2026';
export const MODEL = 'Claude Sonnet 5.5';
export const MCP_URL = 'https://mcp.quantcase.ai/mcp';
export const QUESTION = "What's your current view on PTC?";

export const clips = {
  wo: 'clips/wo2.mp4', // new chat, Quantcase switched off: typing, send, thinking
  w: 'clips/w2.mp4', // new chat, Quantcase on (tools on Always allow): typing, tools, streamed answer
  connect: 'clips/connect.mp4', // Add custom connector: name + URL typed
};

/** Clip segments in seconds of the source recording (moments found by ffmpeg scene detection). */
export const seg = {
  woTyping: {from: 2.2, to: 5.4}, // typing 2.2–4.3, sent ~5.1 (then an 18 s server wait, trimmed)
  woSearching: {from: 23.2, to: 33.6}, // "Thinking" → "PTC could mean a few listings" → "Searching the web" → answer starts
  wTyping: {from: 1.8, to: 4.6}, // typing 1.8–3.8, sent ~4.5 (then a 12 s server wait, trimmed)
  wPulling: {from: 16.9, to: 22.0}, // chat view: "Pulling PTC India's data from QuantCase…", "Loading tools"
  wAssessing: {from: 29.0, to: 36.0}, // "Assessing whether the stock is a worthwhile buy" → "Used Quantcase, searched the web"
  wStreaming: {from: 36.0, to: 40.0}, // the answer streams in
  connectType: {from: 17.3, to: 27.6}, // Add custom connector opens, "Quantcase" + URL typed
};

export const stills = {
  wo0: 'stills/wo2-0.png',
  wo1: 'stills/wo2-1.png',
  w0: 'stills/w2-0.png',
  w1: 'stills/w2-1.png',
  connectFilled: 'stills/connect-filled.png',
  connectNotYet: 'stills/connect-notyet.png',
  toggle: 'stills/toggle.png',
  f1: 'stills/f1b-0.png',
  f2: 'stills/f2b-0.png',
  f3: 'stills/f3-0.png',
};

/** Tool names exactly as Claude lists them for the Quantcase connector. */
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
  // home composer and the chat column (recordings)
  composer: {x: 624, y: 470, w: 672, h: 120} as Rect,
  answer: {x: 560, y: 145, w: 800, h: 890} as Rect,

  // without: wo2-0 (scrollTop 3)
  woSearched: {x: 588, y: 231, w: 126, h: 24} as Rect, // "Searched the web"
  woNoCall: {x: 588, y: 272, w: 744, h: 50} as Rect, // "“PTC” could be three different stocks… I can’t give you a buy or sell call"
  woStale: {x: 625, y: 357, w: 712, h: 72} as Rect, // "On 12 Oct it traded around ₹150… 52-week low… high"
  // without: wo2-1 (scrollTop 631)
  woWhich: {x: 588, y: 513, w: 744, h: 50} as Rect, // "Which one did you mean?"
  woSources: {x: 588, y: 566, w: 420, h: 260} as Rect, // web sources list

  // with: w2-0 (scrollTop 3)
  wUsed: {x: 588, y: 231, w: 240, h: 24} as Rect, // "Used Quantcase, searched the web"
  wVerdict: {x: 588, y: 324, w: 747, h: 84} as Rect, // "Where it stands (Oct 22 close, ₹140.64)" + "REDUCE on rallies to ₹145"
  wLevels: {x: 600, y: 449, w: 735, h: 120} as Rect, // ₹145 / ₹140 / ₹135 / ₹129 / ₹172 + scores 11/100 · 42/100
  // with: w2-1 (scrollTop 474)
  wBottom: {x: 588, y: 658, w: 744, h: 113} as Rect, // "Going by QuantCase’s levels…"
  wSources: {x: 588, y: 775, w: 744, h: 50} as Rect, // "Sources: QuantCase PTC brief, QuantCase technicals, QuantCase fundamentals…"

  // connect flow
  urlField: {x: 700, y: 492, w: 520, h: 42} as Rect,
  notYet: {x: 900, y: 495, w: 335, h: 185} as Rect,
  connectBtn: {x: 1028, y: 642, w: 75, h: 28} as Rect,
  quantcaseRow: {x: 886, y: 545, w: 230, h: 36} as Rect,

  // private details on the home page / settings → blurred (measured in the live page and the clips)
  greetingName: {x: 972, y: 405, w: 140, h: 52} as Rect, // "Ajay QC" in "Back at it, Ajay QC"
  recentArtifactsBesideMenu: [
    {x: 886, y: 702, w: 410, h: 152},
    {x: 630, y: 830, w: 256, h: 26},
  ] as Rect[], // artifact titles around the 8-item + menu (toggle still)
  githubRow: {x: 676, y: 286, w: 778, h: 34} as Rect, // the account's other connector

  // follow-ups (f1b-0, f2b-0)
  f1Used: {x: 588, y: 157, w: 150, h: 26} as Rect,
  f1Top: {x: 590, y: 254, w: 745, h: 176} as Rect, // "Industry tailwinds" + top 3
  f2Used: {x: 588, y: 157, w: 150, h: 26} as Rect,
  f2Table: {x: 590, y: 198, w: 745, h: 168} as Rect, // "Seven capital goods companies…" + PTCIL row
  f3Question: {x: 952, y: 76, w: 382, h: 50} as Rect, // "What are some good swing trade opportunities?"
  f3Used: {x: 588, y: 256, w: 150, h: 26} as Rect,
  f3Table: {x: 590, y: 416, w: 745, h: 362} as Rect, // swing plans: entry / stop / targets / swing fit
};

/** Values quoted on screen, as Claude reported them from Quantcase (w2 chat, 23 Oct 2026). */
export const V = {
  company: 'PTC India Ltd (NSE: PTC)',
  verdict: 'REDUCE on rallies to ₹145',
  close: '₹140.64 (22 Oct close)',
  levels: '₹145 resistance · ₹140 / ₹135 next · below ₹129 confirms · ₹172 repair',
  scores: 'technical 11/100 · fundamental 42/100',
};
