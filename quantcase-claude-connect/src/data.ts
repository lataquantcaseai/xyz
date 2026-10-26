// Every capture, rect and step used on screen. Captured on claude.ai (Sonnet 5.5 Medium) and quantcase.ai,
// 26 Oct 2026, 1920×1080 CSS viewport. Rects are CSS px of that viewport.
import type {Rect} from './components/ProductScreen';

export const CAPTURED = '26 Oct 2026';
export const MODEL = 'Claude Sonnet 5.5';
export const MCP_URL = 'https://mcp.quantcase.ai/mcp';
export const TEST_PROMPT = 'What are some good stocks for swing trading?';

export const clips = {
  path: 'clips/k-path.mp4', // home → name → Settings → Connectors → Add → Add custom connector → name + URL → Continue → step 2 → Add
  connect: 'clips/k-connect.mp4', // "You're not connected to Quantcase yet." → Connect
  signin: 'clips/k-signin.mp4', // quantcase.ai "Welcome back" → sign in → consent → "Returning you to Claude…"
  allow: 'clips/k-allow.mp4', // Read-only tools: Needs approval → Always allow
  test: 'clips/k-test2.mp4', // new chat, Quantcase on: "What are some good stocks for swing trading?" → Used Quantcase → answer
};

/** Clip segments in seconds of the source recording (from the click logs and ffmpeg scene detection). */
export const seg = {
  nav: {from: 1.0, to: 15.0}, // name clicked 3.4 · Settings 6.1 · Connectors 10.4
  form: {from: 15.0, to: 35.8}, // Add 16.3 · Add custom connector 18.9 · name 21.5–23.7 · URL 25.4–29.3 · Continue 32.4 · step 2 at 35.8
  detected: {from: 35.8, to: 44.0}, // step 2 (auth detected) · Add clicked 42.6
  connect: {from: 1.8, to: 3.6}, // Connect clicked at 3.26
  welcome: {from: 1.0, to: 2.4}, // empty "Welcome back" form
  email: {from: 2.4, to: 30.2}, // email typed (blurred on screen)
  signIn: {from: 87.6, to: 88.6}, // password already entered (blurred), Sign in clicked 88.3
  signingIn: {from: 88.6, to: 92.9}, // "Signing in…" → loading
  returning: {from: 94.7, to: 96.4}, // "Returning you to Claude…"
  allow: {from: 0.5, to: 8.5}, // group menu 2.2 · Always allow 4.6
  testType: {from: 1.7, to: 5.5}, // the question typed and sent
  testWait: {from: 5.5, to: 31.9}, // Claude uses Quantcase (sped up)
};

export const stills = {
  list: 'stills/p-list.png', // Settings → Connectors (Yours)
  filled: 'stills/p-filled.png', // name + URL entered
  step2: 'stills/p-step2.png', // Authentication: Sign in now · Detected; OAuth client: Register automatically · Detected
  notYet: 'stills/k-notyet.png', // "You're not connected to Quantcase yet." + Connect
  consent: 'stills/k-consent.png', // quantcase.ai "Connect Claude to QuantCase" (1×, from the recording)
  connected: 'stills/k-connected.png', // Quantcase connected, tools on Needs approval, "Connected to Quantcase." toast
  allowed: 'stills/k-allowed.png', // Read-only tools · Always allow
  test: 'stills/k-test2-0.png', // "Used Quantcase" + swing plans
};

export const r = {
  // Claude settings dialog
  dialog: {x: 466, y: 146, w: 1068, h: 834} as Rect,
  sidebar: {x: 0, y: 0, w: 300, h: 1080} as Rect, // whole sidebar → blurred once Settings is open
  recents: {x: 0, y: 375, w: 300, h: 660} as Rect, // recent chat titles (home page)
  recentsAboveMenu: {x: 0, y: 375, w: 300, h: 387} as Rect, // the same, while the account menu covers the rest
  menuEmail: {x: 14, y: 764, w: 230, h: 20} as Rect, // account email at the top of the menu (Settings sits below, at y 786)
  accountName: {x: 38, y: 1045, w: 74, h: 24} as Rect, // "Ajay QC" on the account button
  homeGreetingName: {x: 1168, y: 404, w: 150, h: 56} as Rect, // "Ajay QC" in the greeting (sidebar open)
  homeArtifacts: {x: 778, y: 698, w: 660, h: 155} as Rect, // recent artifact cards
  accountBtn: {x: 8, y: 1040, w: 146, h: 32} as Rect,
  settingsItem: {x: 14, y: 786, w: 260, h: 28} as Rect,
  connectorsItem: {x: 464, y: 762, w: 179, h: 32} as Rect, // "Connectors" under Customize in Settings
  githubRow: {x: 676, y: 286, w: 778, h: 34} as Rect,
  addBtn: {x: 1370, y: 200, w: 82, h: 28} as Rect,
  addCustom: {x: 1276, y: 240, w: 170, h: 28} as Rect,
  nameField: {x: 708, y: 429, w: 504, h: 28} as Rect,
  urlField: {x: 700, y: 492, w: 520, h: 42} as Rect,
  continueBtn: {x: 1133, y: 703, w: 79, h: 28} as Rect,
  signInNow: {x: 700, y: 232, w: 540, h: 62} as Rect, // "Sign in now · Detected" + description
  registerAuto: {x: 700, y: 547, w: 540, h: 62} as Rect, // "Register automatically · Detected" + description
  addFinal: {x: 1167, y: 999, w: 45, h: 28} as Rect,
  notYet: {x: 900, y: 495, w: 335, h: 185} as Rect,
  connectBtn: {x: 1028, y: 642, w: 75, h: 28} as Rect,
  toast: {x: 1544, y: 1019, w: 360, h: 45} as Rect, // "Connected to Quantcase."
  toolsGroup: {x: 1271, y: 388, w: 159, h: 28} as Rect, // "Needs approval" / "Always allow"
  alwaysAllow: {x: 1232, y: 428, w: 192, h: 28} as Rect,
  toolsHeader: {x: 684, y: 382, w: 752, h: 40} as Rect, // the "Read-only tools 12 · Always allow" row

  // quantcase.ai sign-in
  qcEmail: {x: 1308, y: 465, w: 360, h: 45} as Rect,
  qcPassword: {x: 1308, y: 554, w: 360, h: 45} as Rect,
  qcSignIn: {x: 1308, y: 621, w: 360, h: 45} as Rect,
  qcForm: {x: 1280, y: 330, w: 420, h: 380} as Rect,
  consentCard: {x: 752, y: 300, w: 416, h: 480} as Rect,
  consentConnect: {x: 783, y: 653, w: 354, h: 39} as Rect,

  // test chat (k-test-0)
  composer: {x: 624, y: 470, w: 672, h: 120} as Rect,
  greetingName: {x: 1000, y: 404, w: 175, h: 56} as Rect, // "Ajay QC" in "Good afternoon, Ajay QC" → blurred
  testQuestion: {x: 833, y: 79, w: 494, h: 44} as Rect,
  testLoaded: {x: 588, y: 154, w: 168, h: 24} as Rect, // "Used Quantcase"
  testTools: {x: 590, y: 268, w: 745, h: 180} as Rect, // "Best swing fit: Tech Mahindra" + dip / breakout setups
};
