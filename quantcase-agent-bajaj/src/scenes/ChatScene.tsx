import React from 'react';
import {useVideoConfig} from 'remotion';
import {Card, Label, ReasonChip, Row, ScoreBar, SignalChip, Src, TOOL_SPIN, ToolRows, chatInk} from '../components/ChatParts';
import {Icon, IconName, LightSweep, Pointer, PointerSeg, Sfx, TypingSfx, countStr} from '../components/Motion';
import {KineticHeadline} from '../components/KineticHeadline';
import {PrepClock, TopNote, env} from '../components/Props';
import {Paper, SceneProps, useSceneFrame} from '../components/Scene';
import {Tag} from '../components/Tag';
import {BOOK_EVENT, BRIEF, CEAT_MOVE, CHANGED, FIT_AMOUNTS, FUNDS, FUND_HOLDINGS, HELD_AWAY, PRODUCTS, SPLIT, STOCKS, TALKING, TOOLS, WITH_FIRM} from '../data';
import {voFrames} from '../script';
import {colors, enter, fonts, prog} from '../theme';

// The display and the chat's logical page (drawn at 960 wide, shown at 1.5× so replies read comfortably).
const SCREEN = {x: 240, y: 168, w: 1440, h: 828};
const S = 1.5;
const LW = SCREEN.w / S;
const LH = SCREEN.h / S;
const TOP = 40;
const COMP = 60;
const VH = LH - TOP - COMP;
const COL = {x: 30, w: 900};

// One continuous conversation: fixed block heights, stacked with a 16px gap.
const DEFS_V1: [string, number][] = [
  ['div', 64],
  ['sched', 20], ['tools7', 68], ['bhead', 62], ['brief', 400], ['bfoot', 28],
  ['u2', 54], ['tools8', 68], ['intro8', 28], ['c1', 286], ['c2', 262], ['c3', 172], ['file', 70],
  ['u3', 54], ['tools9', 44], ['changed', 168], ['stocks', 346], ['funds', 310], ['overlap', 116],
  ['tphead', 34], ['tp0', 72], ['tp1', 72], ['tp2', 72], ['tp3', 72], ['tpend', 26],
  ['u4', 54], ['tools13', 44], ['banner', 56], ['cards', 236], ['pend', 26],
];
// short cut: the held-away card drops its with-firm / held-away split bar, so it is shorter
const DEFS_SHORT: [string, number][] = DEFS_V1.map(([id, h]) => [id, id === 'c2' ? 210 : h]);
const GAP = 16;
const layout = (defs: [string, number][]) => {
  const Y: Record<string, number> = {};
  const H: Record<string, number> = {};
  let y = 22;
  for (const [id, h] of defs) {
    Y[id] = y;
    H[id] = h;
    y += h + GAP;
  }
  return {Y, H};
};
const L_V1 = layout(DEFS_V1);
const L_SHORT = layout(DEFS_SHORT);

const MSG = {
  u2: 'Tell me more about Suraj.',
  u3: "I'm meeting him on Thursday. What should we talk about?",
  u4: 'Which of our products fit him?',
};

const HEADS: [string, string][] = [
  ['a09', '9:00 am. *The brief is waiting.*'],
  ['a10', 'One client. *The full picture.*'],
  ['a11', 'Every holding. *Researched.*'],
  ['a12', 'What to say. *And why.*'],
  ['a13', 'From servicing. *To growing.*'],
];
const HEADS_SHORT: [string, string][] = [
  ['s05', '9:00 am. *The brief is waiting.*'],
  ['s06', 'One client. *The full picture.*'],
  ['s07', 'Every holding. *Researched.*'],
  ['s08', 'What to say. *And why.*'],
  ['s09', 'From servicing. *To growing.*'],
];

type Cue = (id: string) => number;
type Range = [number, number];

/** v1 timeline (A09–A13), group-local frames. Every value here is exactly what v1 has always used. */
const v1Timeline = (c: Cue, s: Cue) => {
  const t = {
    div: s('a09') - 6,
    tools7: s('a09') + 18,
    bhead: c('a09a') + 60,
    rows: c('a09a') + 96,
    bfoot: c('a09d') + 6,
    type2: [c('a10a') + 20, c('a10a') + 96],
    send2: c('a10a') + 108,
    tools8: c('a10a') + 124,
    intro8: c('a10b') - 16,
    c1: c('a10b') + 8,
    c2: c('a10c') + 6,
    fd: c('a10c') + 112,
    c3: c('a10d') - 52,
    file: c('a10d') + 12,
    pdf: [c('a10d') + 70, c('a10d') + 186],
    type3: [c('a11a') + 14, c('a11a') + 132],
    send3: c('a11a') + 144,
    tools9: c('a11a') + 158,
    stocks: c('a11c') + 4,
    mod: [0.58, 0.72, 0.86].map((x) => c('a11c') + Math.round(x * voFrames('a11c'))),
    funds: c('a11d') + 4,
    look: c('a11e') + Math.round(0.1 * voFrames('a11e')),
    hold: [0.34, 0.8].map((x) => c('a11e') + Math.round(x * voFrames('a11e'))),
    overlap: c('a11e') + Math.round(0.74 * voFrames('a11e')),
    tphead: c('a12a') + 4,
    tp: [c('a12a') + 40, c('a12a') + 108, c('a12a') + 152, c('a12a') + 196],
    tpend: c('a12b') - 20,
    srcGlow: [c('a12b') + 8, c('a12b') + 84],
    clock: c('a12b') + 86,
    changed: c('a11b') + 6,
    event: c('a09c') + 16,
    type4: [c('a13a') + 52, c('a13a') + 128],
    send4: c('a13a') + 138,
    tools13: c('a13a') + 150,
    banner: c('a13b') + 4,
    cards: c('a13b') + 24,
    pend: c('a13c') - 14,
  };
  const bDur = voFrames('a09b');
  const fitD = voFrames('a13b');
  return {
    ...t,
    rowStep: 12,
    rowCuts: [0, 0.22, 0.4, 0.64, 0.86, 1].map((x) => c('a09b') + x * bDur),
    eventLit: [t.event + 10, c('a09d') - 4] as Range,
    aaGlow: [c('a10c') + 50, t.fd] as Range,
    fdLit: [t.fd, c('a10d') - 64] as Range,
    eq: [t.changed + 20, t.changed + 70] as Range,
    pts: t.changed + 56,
    changedLine: [t.changed + 40, 90] as Range,
    stockStep: 10,
    toolLit: [c('a11d') + 40, c('a11e') - 4] as Range,
    lookEnd: t.hold[0] - 10,
    lookStep: 12,
    ovIn: [t.overlap + 14, t.overlap + 64] as Range,
    ovGold: t.overlap + 56,
    ovPct: t.overlap + 60,
    fitLit: [0.5, 0.64, 0.82].map((x, i, arr) => [c('a13b') + x * fitD, c('a13b') + (arr[i + 1] ?? 1.05) * fitD] as Range),
    cardStep: 18,
    clk: {in: 18, out: [56, 100] as Range, fade: [96, 112] as Range, check: [84, 100] as Range, draw: [88, 104] as Range, gone: [140, 156] as Range},
    suraj: [c('a10a') + 2, c('a10a') + 14, c('a10a') + 16],
    sendLead: [18, 4] as Range,
    keys: (Y: Record<string, number>): [number, number][] => [
      [0, 0],
      [s('a09') + 12, Y.div - 12],
      [c('a09a') + 78, Y.sched - 10],
      [c('a09b') - 6, Y.bhead - 12],
      [c('a09c') - 2, Y.brief + 130],
      [c('a10a') + 4, Y.brief - 14],
      [t.send2 + 14, Y.u2 - 12],
      [c('a10b') + 4, Y.intro8 - 12],
      [c('a10c') + 10, Y.c2 - 110],
      [c('a10d') - 40, Y.c3 - 60],
      [t.send3 + 14, Y.u3 - 12],
      [c('a11b') - 4, Y.tools9 - 10],
      [c('a11c') - 6, Y.stocks - 40],
      [c('a11d') + 6, Y.funds - 40],
      [t.overlap + 6, Y.funds - 8],
      [c('a12a') + 10, Y.tphead - 14],
      [t.send4 + 14, Y.u4 - 12],
      [c('a13b') - 4, Y.tools13 - 10],
    ],
    focus: [
      ['c1', c('a10b') + 60, c('a10c') - 10],
      ['c2', c('a10c') + 40, c('a10d') - 60],
      ['file', c('a10d') + 44, s('a11') - 12],
      ['overlap', t.overlap + 20, s('a12') - 14],
      ['changed', c('a11b') + 40, c('a11c') - 12],
      ['banner', c('a13c') + 8, c('a13c') + 190],
    ] as [string, number, number][],
  };
};
type Timeline = ReturnType<typeof v1Timeline>;

/** Short-cut timeline (S05–S09, PROMPT-short.md): one VO line per beat, faster builds, everything named at rest ≥30 frames. */
const shortTimeline = (c: Cue, s: Cue): Timeline => {
  const at = (id: string, x: number) => c(id) + Math.round(x * voFrames(id));
  const a6 = c('s06a');
  const a7 = c('s07a');
  const b7 = c('s07b');
  const c7 = c('s07c');
  const a8 = c('s08a');
  const a9 = c('s09a');
  const send2 = a6 + 28;
  const send3 = a7 + 30;
  const send4 = a9 + 22;
  const fd = at('s06b', 0.36); // "six days"
  const changed = at('s07a', 0.27); // "His equity…"
  const look = at('s07c', 0.45); // "Quantcase adds what's inside"
  const hold0 = look + 20;
  const overlap = at('s07c', 0.72); // "where two funds overlap"
  const banner = send4 + 30;
  const L0 = at('s05a', 0.58); // "each with a reason": rows light ~12 frames each
  const t = {
    div: s('s05') - 6,
    tools7: s('s05') + 6,
    bhead: at('s05a', 0.16),
    rows: at('s05a', 0.4), // "five clients, ranked"
    bfoot: at('s05a', 0.8),
    type2: [a6 + 8, a6 + 23],
    send2,
    tools8: send2 + 8,
    intro8: a6 + 50,
    c1: a6 + 58, // "his whole household"
    c2: at('s06a', 0.5), // "what's held away"
    fd,
    c3: at('s06b', 0.56),
    file: at('s06b', 0.64), // "his client brief"
    pdf: [at('s06b', 0.8), at('s06b', 0.8) + 62],
    type3: [a7 + 2, a7 + 24],
    send3,
    tools9: send3 + 8,
    stocks: b7 - 8,
    mod: [0.38, 0.58, 0.86].map((x) => at('s07b', x)), // management, opportunity, price
    funds: c7 - 8,
    look,
    hold: [hold0, hold0 + 66],
    overlap,
    tphead: a8,
    tp: [14, 39, 64, 89].map((x) => a8 + x),
    tpend: a8 + 113,
    srcGlow: [at('s08a', 0.22), at('s08a', 0.5)],
    clock: at('s08a', 0.78), // "now one answer"
    changed,
    event: at('s05a', 0.74), // "plus this week's RBI decision"
    type4: [a9 + 2, a9 + 17],
    send4,
    tools13: send4 + 8,
    banner,
    cards: banner + 8,
    pend: banner + 58,
  };
  return {
    ...t,
    rowStep: 5,
    rowCuts: [0, 1, 2, 3, 4, 5].map((i) => L0 + i * 12),
    eventLit: [at('s05a', 0.84), s('s06') + 4],
    aaGlow: [at('s06a', 0.74), fd],
    fdLit: [fd, fd + 64],
    eq: [at('s07a', 0.5), at('s07a', 0.66)],
    pts: at('s07a', 0.64),
    changedLine: [at('s07a', 0.72), 12],
    stockStep: 8,
    toolLit: [at('s07c', 0.12), look - 4],
    lookEnd: hold0 - 6,
    lookStep: 6,
    ovIn: [overlap + 4, overlap + 28],
    ovGold: overlap + 20,
    ovPct: overlap + 22,
    fitLit: [[0.27, 0.45], [0.37, 0.6], [0.52, 0.8]].map(([x, y]) => [at('s09a', x), at('s09a', y)] as Range),
    cardStep: 10,
    clk: {in: 12, out: [20, 44], fade: [40, 50], check: [36, 46], draw: [38, 50], gone: [86, 98]},
    suraj: [a6 - 8, a6 + 2, a6 + 4],
    sendLead: [12, 3],
    keys: (Y: Record<string, number>): [number, number][] => [
      [0, 0],
      [s('s05') + 12, Y.div - 12],
      [t.rows + 34, Y.brief - 10], // the rows rise in place, then the view settles on all six
      [send2 + 12, Y.u2 - 12],
      [t.c1 + 4, Y.intro8 - 12],
      [t.c2 + 10, Y.c2 - 110],
      [t.c3 + 12, Y.c3 - 60],
      [send3 + 12, Y.u3 - 12],
      [changed + 4, Y.tools9 - 10],
      [t.stocks + 6, Y.stocks - 40],
      [t.funds + 10, Y.funds - 40],
      [overlap + 16, Y.funds - 8],
      [a8 + 10, Y.tphead - 14],
      [send4 + 12, Y.u4 - 12],
      [banner + 4, Y.tools13 - 10],
    ],
    focus: [
      ['c1', t.c1 + 24, t.c2 - 10],
      ['c2', t.c2 + 24, t.c3 - 20],
      ['file', t.file + 16, s('s07') - 12],
      ['overlap', overlap + 30, s('s08') - 14],
      ['changed', changed + 24, b7 - 12],
      ['banner', at('s09a', 0.72), at('s09a', 0.72) + 70],
    ],
  };
};

const REASON_ICON: IconName[] = ['calendar', 'pause', 'bubble', 'shield', 'coin'];
const TONE: Record<string, string> = {gold: colors.gold, red: colors.red, ink: colors.ink, green: colors.green};
// the A14 "With" card, so the chat can shrink into it across the cut
const WITH_CARD = {cx: 1350, cy: 510, w: 700};

const body: React.CSSProperties = {fontFamily: fonts.sans, fontSize: 17, lineHeight: 1.5, color: chatInk};

/** A09–A13: one Claude chat, opening on the scheduled daily brief, top to bottom, with no cuts. */
export const ChatScene: React.FC<SceneProps> = ({cues, dur, variant}) => {
  const f = useSceneFrame();
  const {fps} = useVideoConfig();
  const c = (id: string) => cues[id] ?? 0;
  const s = (id: string) => cues[`@${id}`] ?? 0;
  // the short cut (PROMPT-short.md): same conversation on its own cues, faster builds; its drops are marked `short`
  const short = variant === 'short';
  const {Y, H} = short ? L_SHORT : L_V1;
  const heads = short ? HEADS_SHORT : HEADS;
  const TSTEP = short ? 3 : 6;
  const TSPIN = short ? 6 : TOOL_SPIN;

  // ---- timeline (group-local frames) ----
  const t = short ? shortTimeline(c, s) : v1Timeline(c, s);

  // ---- camera: where the top of the viewport sits in the conversation ----
  const keys = t.keys(Y);
  let scroll = 0;
  for (let i = 1; i < keys.length; i++) scroll += (keys[i][1] - keys[i - 1][1]) * prog(f, keys[i][0] - 30, keys[i][0]);

  // ---- focus: one block at a time comes forward, the rest recede ----
  const focusList = t.focus;
  const active = focusList.map(([id, a, b]) => ({id, k: env(f, a, b)})).find((x) => x.k > 0);

  const typed = (text: string, [a, b]: number[]) => text.slice(0, Math.round(text.length * Math.min(1, Math.max(0, (f - a) / (b - a)))));
  const composerText = f >= t.type2[0] && f < t.send2 ? typed(MSG.u2, t.type2) : f >= t.type2[0] && f < t.send2 ? typed(MSG.u2, t.type2) : f >= t.type3[0] && f < t.send3 ? typed(MSG.u3, t.type3) : f >= t.type4[0] && f < t.send4 ? typed(MSG.u4, t.type4) : '';

  /** A block of the conversation at its fixed place. */
  const B: React.FC<{id: string; at: number; children: React.ReactNode}> = ({id, at, children}) => {
    const a = prog(f, at, at + 16);
    if (a <= 0) return null;
    const isF = active?.id === id;
    const k = active?.k ?? 0;
    return (
      <div
        style={{
          position: 'absolute',
          left: COL.x,
          width: COL.w,
          top: Y[id],
          height: H[id],
          opacity: a * (isF ? 1 : 1 - 0.62 * k),
          transform: `translateY(${(1 - a) * 12}px) scale(${isF ? 1 + 0.02 * k : 1})`,
          filter: isF && k > 0 ? `drop-shadow(0 ${14 * k}px ${26 * k}px rgba(20,37,57,${0.16 * k}))` : undefined,
          zIndex: isF ? 2 : 1,
        }}
      >
        {children}
      </div>
    );
  };

  const User: React.FC<{text: string}> = ({text}) => (
    <div style={{display: 'flex', justifyContent: 'flex-end'}}>
      <div style={{...body, maxWidth: 520, background: colors.paper, borderRadius: 18, padding: '13px 19px'}}>{text}</div>
    </div>
  );

  // brief rows light up as the VO names each reason (short cut: ~12 frames each, in turn)
  const bCuts = t.rowCuts;
  const rowLit = (i: number) => (short ? Math.min(prog(f, bCuts[i] - 2, bCuts[i] + 4), 1 - prog(f, bCuts[i + 1], bCuts[i + 1] + 6)) : env(f, bCuts[i] - 4, bCuts[i + 1] + 6));
  const eventLit = env(f, t.eventLit[0], t.eventLit[1]);
  const anyLit = Math.max(eventLit, ...[0, 1, 2, 3, 4].map(rowLit));
  const fitLit = t.fitLit.map(([a, b]) => env(f, a, b));
  const eq = prog(f, t.eq[0], t.eq[1]);

  const toolLit = env(f, t.toolLit[0], t.toolLit[1]);
  const lookLit = env(f, t.look, t.lookEnd);
  const holdK = env(f, t.hold[0], t.hold[1]);
  const pdfK = env(f, t.pdf[0], t.pdf[1]);
  const fdLit = env(f, t.fdLit[0], t.fdLit[1]);
  const glow = env(f, t.srcGlow[0], t.srcGlow[1]);
  const ov = prog(f, t.ovIn[0], t.ovIn[1]);

  // headline above the display follows the scene
  const headIdx = heads.reduce((acc, [id], i) => (f >= s(id) - 8 ? i : acc), 0);
  const screenIn = enter(f, fps, 0);
  const focusK = active?.k ?? 0;
  // G5: ease in a little on the focused block, and a slow drift so held frames never freeze
  const push = short ? 1 : 1 + 0.03 * focusK + 0.006 * Math.sin(f / 70);
  // G6: in the last frames, the window shrinks into A14's "With" card
  const shrink = short ? 0 : prog(f, dur - 42, dur - 12); // A14 is cut from the short film
  const sc = 1 + ((WITH_CARD.w / (SCREEN.w + 20)) - 1) * shrink;
  const dx = (WITH_CARD.cx - 960) * shrink;
  const dy = (WITH_CARD.cy - (SCREEN.y + SCREEN.h / 2)) * shrink;
  // pointer (logical chat coordinates)
  const SEND = {x: 907, y: LH - 30};
  const view = (y: number) => TOP + y - scroll;
  const segs: PointerSeg[] = [
    {from: t.suraj[0], to: t.suraj[1], start: {x: 640, y: 380}, target: () => ({x: COL.x + 96, y: view(Y.brief + 26)}), click: t.suraj[2]},
    {from: t.send2 - t.sendLead[0], to: t.send2 - t.sendLead[1], start: {x: 520, y: 400}, target: () => SEND, click: t.send2},
    {from: t.pdf[0] - 30, to: t.pdf[0] - 14, start: {x: 760, y: 470}, target: () => ({x: COL.x + 400, y: view(Y.file + 35)}), click: t.pdf[0] - 12},
    {from: t.send3 - t.sendLead[0], to: t.send3 - t.sendLead[1], start: {x: 560, y: 380}, target: () => SEND, click: t.send3},
    {from: t.send4 - t.sendLead[0], to: t.send4 - t.sendLead[1], start: {x: 560, y: 380}, target: () => SEND, click: t.send4},
  ];
  const sends: [number, string][] = [[t.send2, 'u2'], [t.send3, 'u3'], [t.send4, 'u4']];
  const toolRuns: [number, number][] = [[t.tools7, TOOLS.brief.length], [t.tools8, TOOLS.client.length], [t.tools9, TOOLS.research.length], [t.tools13, TOOLS.fit.length]];
  const running = Math.max(0, ...toolRuns.map(([at, n]) => env(f, at - 4, at + n * TSTEP + TSPIN + 6)));
  const runP = toolRuns.reduce((acc, [at, n]) => (f >= at - 4 ? prog(f, at, at + n * TSTEP + TSPIN) : acc), 0);
  // PDF chip: arrow → progress ring → check
  const dl = prog(f, t.pdf[0] - 12, t.pdf[0] + 4);
  const page = short ? 0 : Math.min(3, Math.max(0, Math.floor((f - t.pdf[0] - 30) / 22))); // short: the cover alone opens
  const pageK = prog(f, t.pdf[0] + 30 + page * 22, t.pdf[0] + 44 + page * 22);
  // A13 banner builds as each card lands
  const fitAt = FIT_AMOUNTS.map((_, i) => t.cards + 10 + i * t.cardStep);
  const fitTotal = FIT_AMOUNTS.reduce((acc, v, i) => acc + v * prog(f, fitAt[i], fitAt[i] + 14), 0);
  const k = t.clk;
  const checkK = prog(f, t.clock + k.check[0], t.clock + k.check[1]) * (1 - prog(f, t.clock + k.gone[0], t.clock + k.gone[1]));
  const clockIn = prog(f, t.clock, t.clock + k.in);
  const clockOut = prog(f, t.clock + k.out[0], t.clock + k.out[1]);
  const research = prog(f, t.stocks, t.stocks + 20);

  const stockCols = [286, 70, 118, 58, 104, 104, 104];
  const fundCols = [212, 80, 66, 240, 250];

  return (
    <Paper>
      {heads.map(([id, text], i) => {
        const from = i === 0 ? 6 : s(id) + 2;
        const o = i === headIdx ? 1 : 0;
        const out = i < heads.length - 1 ? 1 - prog(f, s(heads[i + 1][0]) - 14, s(heads[i + 1][0]) - 2) : 1;
        return o ? (
          <div key={id} style={{position: 'absolute', left: 0, right: 0, top: 48, opacity: out * (1 - shrink)}}>
            <KineticHeadline text={text} size={58} align="center" delay={from} frame={f} />
          </div>
        ) : null;
      })}
      <Tag label="Illustrative data" note="Designed mock-up, fictional clients" style={{position: 'absolute', left: SCREEN.x + 4, top: 136, opacity: screenIn * (1 - shrink)}} />
      <TopNote text="Research view · Not investment advice" x={1920 - SCREEN.x - SCREEN.w + 4} y={137} align="right" opacity={research * (1 - shrink)} />

      {/* the display */}
      <div
        style={{
          position: 'absolute',
          left: SCREEN.x - 10,
          top: SCREEN.y - 10,
          width: SCREEN.w + 20,
          height: SCREEN.h + 20,
          borderRadius: 26,
          background: '#17181C',
          boxShadow: '0 50px 110px rgba(20,37,57,0.22), 0 8px 24px rgba(20,37,57,0.10)',
          transform: `translate(${dx}px, ${dy}px) scale(${sc * push})`,
        }}
      >
        <LightSweep f={f} a={10} b={56} strength={0.28} radius={26} />
        <div style={{position: 'absolute', left: 10, top: 10, width: SCREEN.w, height: SCREEN.h, borderRadius: 18, overflow: 'hidden', background: '#fff'}}>
          <div style={{width: LW, height: LH, transform: `scale(${S})`, transformOrigin: '0 0', position: 'relative', fontFamily: fonts.sans}}>
            {/* conversation */}
            <div style={{position: 'absolute', left: 0, top: TOP, width: LW, height: VH, overflow: 'hidden'}}>
              <div style={{position: 'absolute', left: 0, top: 0, width: LW, transform: `translateY(${-scroll}px)`}}>
                <B id="div" at={t.div}>
                  <div style={{position: 'absolute', left: 0, right: 0, top: 30, display: 'flex', alignItems: 'center', gap: 16, fontSize: 13, color: colors.soft}}>
                    <div style={{flex: 1, height: 1, background: colors.rule}} />
                    Tue 17 Nov · 9:00 am
                    <div style={{flex: 1, height: 1, background: colors.rule}} />
                  </div>
                </B>
                <B id="sched" at={t.tools7 - 8}>
                  <Label>Scheduled task · Daily brief</Label>
                </B>
                <B id="tools7" at={t.tools7}>
                  <ToolRows tools={TOOLS.brief} f={f} at={t.tools7} step={TSTEP} spin={TSPIN} />
                </B>
                <B id="bhead" at={t.bhead}>
                  <div style={{fontSize: 22, fontWeight: 600, color: chatInk, letterSpacing: '-0.01em'}}>Daily brief · Tuesday, 17 November</div>
                  <div style={{fontSize: 15, color: colors.muted, marginTop: 4}}>5 clients to call today, in order.</div>
                </B>
                <B id="brief" at={t.rows}>
                  {BRIEF.map((r, i) => {
                    const a = prog(f, t.rows + i * t.rowStep, t.rows + i * t.rowStep + 16);
                    const lit = rowLit(i);
                    return (
                      <div
                        key={r.name}
                        style={{
                          position: 'absolute',
                          left: -12,
                          right: -12,
                          top: i * 62,
                          height: 62,
                          padding: '0 12px',
                          boxSizing: 'border-box',
                          display: 'flex',
                          alignItems: 'center',
                          gap: 14,
                          borderTop: `1px solid #F0EDE7`,
                          borderRadius: lit > 0 ? 10 : 0,
                          overflow: 'hidden',
                          background: `rgba(246,236,223,${0.75 * lit})`,
                          opacity: a * (1 - 0.5 * anyLit * (1 - lit)),
                          transform: `translateY(${(1 - a) * 10}px)`,
                        }}
                      >
                        {short ? null : <div style={{position: 'absolute', left: 0, top: 8, bottom: 8, width: 4, borderRadius: 2, background: TONE[r.tone], transform: `scaleY(${prog(f, bCuts[i] - 4, bCuts[i] + 10)})`, opacity: 0.9}} />}
                        <div style={{width: 18, height: 20, overflow: 'hidden', fontSize: 15, color: colors.soft}}>
                          <div style={{transform: `translateY(${(1 - a) * 20}px)`}}>{i + 1}</div>
                        </div>
                        <div style={{width: 150, fontSize: 17.5, fontWeight: 600, color: chatInk}}>{r.name}</div>
                        {short ? null : <Icon name={REASON_ICON[i]} size={20} p={prog(f, t.rows + i * 12 + 6, t.rows + i * 12 + 30)} color={TONE[r.tone]} />}
                        <div style={{flex: 1, fontSize: 15.5, color: chatInk}}>
                          {r.reason}
                          <div style={{marginTop: 3}}>
                            <Src text={r.src} />
                          </div>
                        </div>
                        <ReasonChip text={r.chip} tone={r.tone} />
                      </div>
                    );
                  })}
                  <div style={{position: 'absolute', left: 0, top: 322, opacity: prog(f, t.event - 6, t.event + 10)}}>
                    <Label>Across your book</Label>
                  </div>
                  <div
                    style={{
                      position: 'absolute',
                      left: -12,
                      right: -12,
                      top: 340,
                      height: 60,
                      padding: '0 12px',
                      boxSizing: 'border-box',
                      display: 'flex',
                      alignItems: 'center',
                      gap: 14,
                      borderRadius: 10,
                      background: `rgba(232,235,239,${0.9 * eventLit})`,
                      opacity: prog(f, t.event, t.event + 16),
                    }}
                  >
                    <div style={{position: 'relative', width: 18, fontSize: 15, color: colors.soft}}>
                      +
                      <div style={{position: 'absolute', left: 4 - 14 * prog(f, t.event + 8, t.event + 34), top: 10 - 14 * prog(f, t.event + 8, t.event + 34), width: 28 * prog(f, t.event + 8, t.event + 34), height: 28 * prog(f, t.event + 8, t.event + 34), borderRadius: '50%', border: `1.5px solid ${colors.gold}`, opacity: f > t.event + 8 ? 1 - prog(f, t.event + 8, t.event + 34) : 0}} />
                    </div>
                    <div style={{flex: 1, fontSize: 15.5, color: chatInk}}>
                      <b style={{fontSize: 17.5}}>{BOOK_EVENT.title}</b> · {BOOK_EVENT.reason}
                      <div style={{marginTop: 3}}>
                        <Src text={BOOK_EVENT.src} />
                      </div>
                    </div>
                    <ReasonChip text={BOOK_EVENT.chip} tone="ink" />
                  </div>
                </B>
                <B id="bfoot" at={t.bfoot}>
                  <div style={{fontSize: 14.5, color: colors.muted}}>This month: {countStr('₹1.8 Cr', prog(f, t.bfoot, t.bfoot + 22))} of ₹2.5 Cr target.</div>
                </B>

                <B id="u2" at={t.send2}>
                  <User text={MSG.u2} />
                </B>
                <B id="tools8" at={t.tools8}>
                  <ToolRows tools={TOOLS.client} f={f} at={t.tools8} step={TSTEP} spin={TSPIN} />
                </B>
                <B id="intro8" at={t.intro8}>
                  <div style={body}>
                    <b>Suraj Khanna</b>, 46. Client since 2014. Household of three. <span style={{color: colors.soft, fontFamily: fonts.mono, fontSize: 13}}>PAN ••••••234F · +91 ••••• ••345</span>
                  </div>
                </B>
                <B id="c1" at={t.c1}>
                  <Card>
                    <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8}}>
                      <Label>With your firm</Label>
                      <Src text="Your CRM" />
                    </div>
                    {WITH_FIRM.map(([a, b, n]) => (
                      <Row key={a} h={38} cells={[{w: 400, node: <span style={{fontSize: 16, color: chatInk}}>{a}</span>}, {w: 190, node: <span style={{fontSize: 16, fontWeight: 600, color: chatInk}}>{countStr(b, prog(f, t.c1 + 4, t.c1 + 30))}</span>}, {w: 250, node: <span style={{fontSize: 14.5, color: colors.muted}}>{countStr(n, prog(f, t.c1 + 4, t.c1 + 30))}</span>}]} />
                    ))}
                    <div style={{display: 'flex', alignItems: 'center', gap: 8, marginTop: 12, paddingTop: 12, borderTop: `1px solid #F0EDE7`}}>
                      {['Suraj Khanna', 'Neha Khanna (spouse)', 'R. K. Khanna (father)'].map((n, i) => (
                        <React.Fragment key={n}>
                          {i > 0 ? <div style={{width: 18, height: 1, background: colors.soft, transform: `scaleX(${prog(f, t.c1 + 24 + i * 10, t.c1 + 40 + i * 10)})`, transformOrigin: 'left'}} /> : null}
                          <div style={{fontSize: 13.5, color: chatInk, background: colors.paper, borderRadius: 14, padding: '5px 12px'}}>{n}</div>
                        </React.Fragment>
                      ))}
                      <div style={{flex: 1, textAlign: 'right', fontSize: 14.5, color: colors.muted}}>
                        Household with your firm: <b style={{color: chatInk}}>{countStr('₹61.7 L', prog(f, t.c1 + 30, t.c1 + 56))}</b>
                      </div>
                    </div>
                  </Card>
                </B>
                <B id="c2" at={t.c2}>
                  <Card>
                    <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center'}}>
                      <Label>Held away</Label>
                      <Src text="CRM · Account Aggregator" glow={env(f, t.aaGlow[0], t.aaGlow[1])} />
                    </div>
                    <div style={{fontSize: 12.5, color: colors.soft, margin: '3px 0 8px'}}>Consent given 12 Aug 2026</div>
                    {HELD_AWAY.map(([a, b, n], i) => (
                      <Row
                        key={a}
                        h={38}
                        style={i === 0 ? {background: `rgba(246,236,223,${0.85 * fdLit})`, margin: '0 -10px', padding: '0 10px', borderRadius: 8} : undefined}
                        cells={[{w: 400, node: <span style={{fontSize: 16, color: chatInk}}>{a}</span>}, {w: 190, node: <span style={{fontSize: 16, fontWeight: 600, color: chatInk}}>{countStr(b, prog(f, t.c2 + 4, t.c2 + 30))}</span>}, {w: 250, node: (<span style={{display: 'flex', alignItems: 'center', gap: 6, fontSize: 14.5, fontWeight: i === 0 ? 600 : 400, color: i === 0 ? '#9A6A36' : colors.muted}}>{i === 0 && !short ? (<svg width={16} height={16} viewBox="0 0 16 16"><circle cx={8} cy={8} r={6} fill="none" stroke="#EADBC8" strokeWidth={2.4} /><circle cx={8} cy={8} r={6} fill="none" stroke={colors.gold} strokeWidth={2.4} pathLength={30} strokeDasharray={30} strokeDashoffset={30 - (30 - 24 * prog(f, t.fd - 20, t.fd + 10))} transform="rotate(-90 8 8)" /></svg>) : null}{n}</span>)}]}
                      />
                    ))}
                    {/* one bar: with your firm vs held away (not in the short cut) */}
                    {short ? null : (() => {
                      const tot = SPLIT.withFirm + SPLIT.heldAway;
                      const wf = (SPLIT.withFirm / tot) * 100;
                      const ha = prog(f, t.c2 + 34, t.c2 + 64);
                      return (
                        <div style={{marginTop: 14}}>
                          <div style={{display: 'flex', height: 14, borderRadius: 7, overflow: 'hidden', background: '#F0EDE7'}}>
                            <div style={{width: `${wf * prog(f, t.c2 + 14, t.c2 + 40)}%`, background: colors.ink}} />
                            <div style={{width: `${(100 - wf) * ha}%`, background: colors.gold}} />
                          </div>
                          <div style={{display: 'flex', justifyContent: 'space-between', marginTop: 7, fontSize: 13.5, color: colors.muted}}>
                            <span>With your firm <b style={{color: chatInk}}>₹{SPLIT.withFirm.toFixed(1)} L</b></span>
                            <span style={{opacity: ha}}>Held away <b style={{color: '#9A6A36'}}>₹{SPLIT.heldAway.toFixed(1)} L</b> · Total ₹{tot.toFixed(1)} L</span>
                          </div>
                        </div>
                      );
                    })()}
                  </Card>
                </B>
                <B id="c3" at={t.c3}>
                  <Card>
                    <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8}}>
                      <Label>Last conversation · 28 Oct 2026</Label>
                      <Src text="Your CRM" />
                    </div>
                    <div style={{fontSize: 15.5, lineHeight: 1.5, fontStyle: 'italic', color: chatInk}}>
                      Asked what to do with the bank deposit when it matures. Wants to revisit his daughter's education fund (goal: 2031). You promised a full review after Diwali.
                    </div>
                    <div style={{fontSize: 13.5, color: colors.muted, marginTop: 10}}>Goals on file: Daughter's education 2031 · Retirement 2040</div>
                  </Card>
                </B>
                <B id="file" at={t.file}>
                  <div style={{position: 'absolute', left: 0, top: 0, width: 460, height: H.file, background: '#fff', border: `1px solid ${colors.rule}`, borderRadius: 14, padding: '0 18px', boxSizing: 'border-box', display: 'flex', alignItems: 'center', gap: 14}}>
                    <svg width={30} height={36} viewBox="0 0 30 36">
                      <path d="M3 1 H19 L28 10 V33 a2 2 0 0 1 -2 2 H3 a2 2 0 0 1 -2 -2 V3 a2 2 0 0 1 2 -2 Z" fill={colors.paper} stroke={colors.ink} strokeWidth={1.4} />
                      <path d="M19 1 V10 H28" fill="none" stroke={colors.ink} strokeWidth={1.4} />
                    </svg>
                    <div style={{flex: 1}}>
                      <div style={{fontFamily: fonts.mono, fontSize: 14, color: chatInk}}>Suraj-Khanna-client-brief.pdf</div>
                      <div style={{fontSize: 12.5, color: colors.soft, marginTop: 2}}>PDF · 4 pages</div>
                    </div>
                    <div style={{display: 'flex', alignItems: 'center', gap: 6, fontSize: 14, fontWeight: 600, color: dl >= 1 ? colors.green : colors.ink}}>
                      {dl >= 1 ? 'Opened' : 'Download'}
                      <svg width={18} height={18} viewBox="0 0 18 18">
                        {dl > 0 && dl < 1 ? <circle cx={9} cy={9} r={7} fill="none" stroke={colors.gold} strokeWidth={2} pathLength={1} strokeDasharray={1} strokeDashoffset={1 - dl} transform="rotate(-90 9 9)" /> : null}
                        {dl >= 1 ? <path d="M5 9.5 L8 12 L13 6" stroke={colors.green} strokeWidth={2} fill="none" strokeLinecap="round" strokeLinejoin="round" /> : <path d="M9 4 V12 M5.5 8.5 L9 12 L12.5 8.5" stroke={colors.ink} strokeWidth={1.6} fill="none" strokeLinecap="round" strokeLinejoin="round" opacity={dl > 0 ? 0.4 : 1} />}
                      </svg>
                    </div>
                  </div>
                </B>

                <B id="u3" at={t.send3}>
                  <User text={MSG.u3} />
                </B>
                <B id="tools9" at={t.tools9}>
                  <ToolRows tools={TOOLS.research} f={f} at={t.tools9} step={TSTEP} spin={TSPIN} />
                </B>
                <B id="changed" at={t.changed}>
                  <Card>
                    <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10}}>
                      <Label>What changed this quarter</Label>
                      <Src text="CRM · Account Aggregator" />
                    </div>
                    <div style={{display: 'flex', alignItems: 'center', gap: 16}}>
                      <div style={{fontSize: 16, color: chatInk, width: 300, whiteSpace: 'nowrap'}}>
                        Equity is now <b>{Math.round(CHANGED.target + (CHANGED.equity - CHANGED.target) * eq)}%</b> of his holdings
                      </div>
                      <div style={{position: 'relative', width: 340, height: 12, borderRadius: 6, background: '#ECE8E0'}}>
                        <div style={{width: `${CHANGED.target + (CHANGED.equity - CHANGED.target) * eq}%`, height: '100%', borderRadius: 6, background: colors.gold}} />
                        <div style={{position: 'absolute', left: `${CHANGED.target}%`, top: -6, width: 2, height: 24, background: colors.ink}} />
                      </div>
                      <div style={{fontSize: 14, color: colors.muted, whiteSpace: 'nowrap'}}>Target {CHANGED.target}%</div>
                      <div style={{fontSize: 13, fontWeight: 700, color: '#9A6A36', background: '#F6ECDF', borderRadius: 8, padding: '3px 8px', whiteSpace: 'nowrap', opacity: prog(f, t.pts, t.pts + 14)}}>+{Math.round((CHANGED.equity - CHANGED.target) * prog(f, t.pts, t.pts + 24))} pts</div>
                    </div>
                    {CHANGED.lines.map((l, i) => (
                      <div key={l} style={{fontSize: 15.5, color: chatInk, marginTop: i === 0 ? 14 : 6, opacity: prog(f, t.changedLine[0] + i * t.changedLine[1], t.changedLine[0] + 16 + i * t.changedLine[1])}}>
                        {l}
                      </div>
                    ))}
                  </Card>
                </B>
                <B id="stocks" at={t.stocks}>
                  <Card>
                    <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 6}}>
                      <Label>His stocks</Label>
                      <Src text="Quantcase" />
                    </div>
                    <Row
                      h={28}
                      style={{borderTop: 'none'}}
                      cells={['Company', 'Held', 'Signal', 'MOD', 'Management', 'Opportunity', 'Deal'].map((h, i) => ({
                        w: stockCols[i],
                        node: <span style={{fontSize: 11, fontWeight: 600, letterSpacing: '0.06em', textTransform: 'uppercase', color: i >= 4 && env(f, t.mod[i - 4], (t.mod[i - 3] ?? t.mod[2] + 50) + 4) > 0.5 ? colors.ink : colors.soft}}>{h}</span>,
                      }))}
                    />
                    {STOCKS.map((st, i) => {
                      const a = prog(f, t.stocks + 14 + i * t.stockStep, t.stocks + 30 + i * t.stockStep);
                      const bar = (k: number, v: number) => <ScoreBar score={v} p={prog(f, t.mod[k] + i * 4, t.mod[k] + 26 + i * 4)} lit={env(f, t.mod[k], (t.mod[k + 1] ?? t.mod[2] + 50) + 4)} />;
                      return (
                        <Row
                          key={st.name}
                          h={64}
                          style={{opacity: a}}
                          cells={[
                            {w: stockCols[0], node: (<><div style={{display: 'flex', alignItems: 'center', gap: 10, fontSize: 16.5, fontWeight: 600, color: chatInk}}>{st.name}{st.name === 'CEAT' && !short ? (<span style={{display: 'flex', alignItems: 'center', gap: 5, fontSize: 11.5, fontWeight: 600, color: colors.red}}><svg width={34} height={14} viewBox="0 0 34 14"><path d="M2 3 L32 11" stroke={colors.red} strokeWidth={1.6} strokeLinecap="round" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - prog(f, t.stocks + 50, t.stocks + 70)} /><circle cx={2} cy={3} r={2} fill={colors.soft} /><circle cx={32} cy={11} r={2} fill={colors.red} opacity={prog(f, t.stocks + 66, t.stocks + 70)} /></svg><span style={{opacity: prog(f, t.stocks + 60, t.stocks + 74)}}>{CEAT_MOVE.from}→{CEAT_MOVE.to}</span></span>) : null}</div><div style={{fontSize: 12, lineHeight: 1.3, color: colors.muted, marginTop: 2}}>{st.line}</div></>)},
                            {w: stockCols[1], node: <span style={{fontSize: 15, color: chatInk}}>{st.held}</span>},
                            {w: stockCols[2], node: <span style={{display: 'inline-block', transform: `scaleY(${prog(f, t.stocks + 20 + i * t.stockStep, t.stocks + 34 + i * t.stockStep)})`}}><SignalChip signal={st.signal} /></span>},
                            {w: stockCols[3], node: <span style={{fontSize: 19, fontWeight: 700, color: chatInk}}>{Math.round(st.mod * prog(f, t.stocks + 14 + i * t.stockStep, t.stocks + 40 + i * t.stockStep))}</span>},
                            {w: stockCols[4], node: bar(0, st.m)},
                            {w: stockCols[5], node: bar(1, st.o)},
                            {w: stockCols[6], node: bar(2, st.d)},
                          ]}
                        />
                      );
                    })}
                  </Card>
                </B>
                <B id="funds" at={t.funds}>
                  <Card>
                    {/* column highlights: the research tool first, then the Quantcase look-through */}
                    <div style={{position: 'absolute', left: 20 + fundCols[0] + fundCols[1] + fundCols[2] - 8, top: 44, width: fundCols[3], bottom: 10, borderRadius: 10, background: `rgba(246,236,223,${0.7 * toolLit})`}} />
                    <div style={{position: 'absolute', left: 20 + fundCols[0] + fundCols[1] + fundCols[2] + fundCols[3] - 8, top: 44, width: fundCols[4] - 6, bottom: 10, borderRadius: 10, background: `rgba(226,240,232,${0.8 * lookLit})`}} />
                    <div style={{position: 'relative'}}>
                      <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 6}}>
                        <Label>His mutual funds</Label>
                        <div style={{display: 'flex', gap: 6}}>
                          <Src text="Your research tool" />
                          <Src text="Quantcase" style={{opacity: prog(f, t.look - 10, t.look + 6)}} />
                        </div>
                      </div>
                      <Row
                        h={28}
                        style={{borderTop: 'none'}}
                        cells={['Fund', 'Value', 'XIRR', 'Research tool view', 'Quantcase look-through'].map((h, i) => ({
                          w: fundCols[i],
                          node: <span style={{fontSize: 11, fontWeight: 600, letterSpacing: '0.06em', textTransform: 'uppercase', color: colors.soft, opacity: i === 4 ? prog(f, t.look - 10, t.look + 6) : 1}}>{h}</span>,
                        }))}
                      />
                      {FUNDS.map((fd, i) => (
                        <Row
                          key={fd.name}
                          h={44}
                          style={{opacity: prog(f, t.funds + 12 + i * 8, t.funds + 28 + i * 8)}}
                          cells={[
                            {w: fundCols[0], node: <span style={{fontSize: 15.5, fontWeight: 600, color: chatInk}}>{fd.name}</span>},
                            {w: fundCols[1], node: <span style={{fontSize: 15, color: chatInk}}>{countStr(fd.value, prog(f, t.funds + 12 + i * 8, t.funds + 38 + i * 8))}</span>},
                            {w: fundCols[2], node: <span style={{fontSize: 15, color: chatInk}}>{countStr(fd.xirr, prog(f, t.funds + 12 + i * 8, t.funds + 38 + i * 8))}</span>},
                            {w: fundCols[3], node: <span style={{fontSize: 14.5, color: chatInk}}>{fd.tool}</span>},
                            {w: fundCols[4], node: <span style={{fontSize: 14.5, color: chatInk, opacity: prog(f, t.look + i * t.lookStep, t.look + 16 + i * t.lookStep)}}>{fd.look}</span>},
                          ]}
                        />
                      ))}
                      {f > t.hold[0] - 22 && f < t.hold[0] + 4 ? <div style={{position: 'absolute', left: -8 + 880 * prog(f, t.hold[0] - 22, t.hold[0]), top: 28 + 44 + 4, width: 3, height: 36, borderRadius: 2, background: colors.gold, boxShadow: `0 0 12px ${colors.gold}`}} /> : null}
                    </div>
                  </Card>
                </B>
                <B id="overlap" at={t.overlap}>
                  <Card>
                    <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center'}}>
                      <Label>Fund overlap</Label>
                      <Src text="Quantcase" />
                    </div>
                    <div style={{position: 'relative', height: 50, marginTop: 12}}>
                      {/* two 300px bars slide together until 58% is shared */}
                      <div style={{position: 'absolute', left: 150 - 110 * (1 - ov), top: 0, width: 300, height: 20, borderRadius: 6, background: '#C9D2DC'}} />
                      <div style={{position: 'absolute', left: 276 + 110 * (1 - ov), top: 28, width: 300, height: 20, borderRadius: 6, background: '#C9D2DC'}} />
                      <div style={{position: 'absolute', left: 276, top: 0, width: 174, height: 48, borderRadius: 6, background: colors.gold, opacity: 0.85 * prog(f, t.ovGold, t.ovGold + 16)}} />
                      <div style={{position: 'absolute', left: 0, top: 1, fontSize: 13.5, color: chatInk}}>Large Cap Fund</div>
                      <div style={{position: 'absolute', left: 0, top: 29, fontSize: 13.5, color: chatInk}}>Flexi Cap Fund</div>
                      {short ? null : <svg width={130} height={52} style={{position: 'absolute', left: 740, top: -1}}>
                        <defs>
                          <clipPath id="ovA">
                            <circle cx={30 + 22 * (1 - ov)} cy={26} r={24} />
                          </clipPath>
                        </defs>
                        <circle cx={30 + 22 * (1 - ov)} cy={26} r={24} fill="#C9D2DC" opacity={0.7} />
                        <circle cx={58 + 44 * (1 - ov)} cy={26} r={24} fill="#C9D2DC" opacity={0.7} />
                        <circle cx={58 + 44 * (1 - ov)} cy={26} r={24} fill={colors.gold} clipPath="url(#ovA)" opacity={0.9 * prog(f, t.overlap + 56, t.overlap + 72)} />
                      </svg>}
                      <div style={{position: 'absolute', left: 604, top: 2, fontSize: 21, fontWeight: 600, color: chatInk, opacity: prog(f, t.ovPct, t.ovPct + 18), lineHeight: 1.1}}>
                        {Math.round(58 * prog(f, t.ovPct, t.ovPct + 24))}%<div style={{fontSize: 13, fontWeight: 400, color: colors.muted}}>holdings in common</div>
                      </div>
                    </div>
                  </Card>
                </B>

                <B id="tphead" at={t.tphead}>
                  <div style={{fontSize: 22, fontWeight: 600, color: chatInk, letterSpacing: '-0.01em'}}>For Thursday</div>
                </B>
                {TALKING.map((p, i) => (
                  <B key={p.lead} id={`tp${i}`} at={t.tp[i]}>
                    <div style={{display: 'flex', gap: 14}}>
                      <div style={{width: 26, height: 26, borderRadius: 26, background: colors.paper, color: chatInk, fontSize: 14, fontWeight: 600, display: 'flex', alignItems: 'center', justifyContent: 'center', flex: 'none', marginTop: 1}}>{i + 1}</div>
                      <div style={{...body, fontSize: 16.5}}>
                        <b>{p.lead}</b> {p.text} <Src text={p.src} glow={Math.max(glow, env(f, t.tp[i] + 10, t.tp[i] + 40))} style={{marginLeft: 4}} />
                      </div>
                    </div>
                  </B>
                ))}
                <B id="tpend" at={t.tpend}>
                  <div style={{fontSize: 14, color: colors.soft}}>Research view, for discussion. Not investment advice.</div>
                </B>

                <B id="u4" at={t.send4}>
                  <User text={MSG.u4} />
                </B>
                <B id="tools13" at={t.tools13}>
                  <ToolRows tools={TOOLS.fit} f={f} at={t.tools13} step={TSTEP} spin={TSPIN} />
                </B>
                <B id="banner" at={t.banner}>
                  <div style={{position: 'absolute', inset: 0, borderRadius: 14, background: colors.ink, color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '0 22px'}}>
                    <div style={{fontSize: 21, fontWeight: 600, letterSpacing: '-0.01em', fontVariantNumeric: 'tabular-nums'}}>₹{fitTotal.toFixed(1)} L across three conversations</div>
                    <div style={{fontSize: 13.5, color: 'rgba(255,255,255,0.7)'}}>Matched to your product shelf</div>
                  </div>
                </B>
                <B id="cards" at={t.cards}>
                  {PRODUCTS.map((p, i) => {
                    const a = prog(f, t.cards + i * t.cardStep, t.cards + 18 + i * t.cardStep);
                    const row = (k: number, label: string, value: string) => (
                      <div style={{fontSize: 13, lineHeight: 1.35, marginTop: 6, color: chatInk, background: `rgba(246,236,223,${0.9 * fitLit[k]})`, borderRadius: 6, padding: '2px 6px', marginLeft: -6}}>
                        <span style={{color: colors.muted}}>{label}</span> {value}
                      </div>
                    );
                    return (
                      <div key={p.product} style={{position: 'absolute', left: i * 306, top: 0, width: 288, height: H.cards, background: '#fff', border: `1px solid ${colors.rule}`, borderRadius: 14, padding: '14px 16px', boxSizing: 'border-box', opacity: a, transform: `translateY(${(1 - a) * 12}px)`}}>
                        <div style={{fontSize: 11, fontWeight: 600, letterSpacing: '0.08em', textTransform: 'uppercase', color: '#9A6A36'}}>Need · {p.need}</div>
                        <div style={{display: 'flex', alignItems: 'center', gap: 6, fontSize: 16.5, fontWeight: 600, lineHeight: 1.25, color: chatInk, marginTop: 8, whiteSpace: 'nowrap'}}>
                          <svg width={14} height={14} viewBox="0 0 14 14" style={{flex: 'none'}}><path d="M2 1 V8 H12 M9 5 L12 8 L9 11" stroke="#9A6A36" strokeWidth={1.5} fill="none" strokeLinecap="round" strokeLinejoin="round" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - prog(f, t.cards + i * t.cardStep + 10, t.cards + i * t.cardStep + 30)} /></svg>
                          {p.product}
                        </div>
                        <div style={{fontSize: 14, fontWeight: 600, color: colors.green, marginTop: 3, marginBottom: 6}}>{p.amount}</div>
                        {row(0, 'Why it fits:', p.why)}
                        {row(1, 'Research:', p.basis)}
                        {row(2, 'Risk profile:', 'Moderate')}
                        <div style={{position: 'absolute', left: 16, bottom: 12}}>
                          <Src text={p.src} />
                        </div>
                      </div>
                    );
                  })}
                </B>
                <B id="pend" at={t.pend}>
                  <div style={{fontSize: 14, color: colors.soft}}>Ideas for discussion. Suitability to be confirmed by the RM.</div>
                </B>

                {/* look-through: what the Flexi Cap Fund actually holds */}
                {holdK > 0 ? (
                  <div
                    style={{
                      position: 'absolute',
                      left: COL.x + 270,
                      top: Y.funds + 44 + 28 + 88 + 6,
                      width: 600,
                      background: '#fff',
                      border: `1px solid ${colors.rule}`,
                      borderRadius: 14,
                      boxShadow: '0 24px 60px rgba(20,37,57,0.20)',
                      padding: '14px 18px',
                      boxSizing: 'border-box',
                      opacity: holdK,
                      transform: `translateY(${(1 - holdK) * 10}px)`,
                      zIndex: 5,
                    }}
                  >
                    <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 4}}>
                      <Label>Flexi Cap Fund · top holdings</Label>
                      <Src text="Quantcase" />
                    </div>
                    {FUND_HOLDINGS.map((h, i) => (
                      <Row
                        key={h.name}
                        h={34}
                        style={{opacity: prog(f, t.hold[0] + 8 + i * 6, t.hold[0] + 22 + i * 6)}}
                        cells={[
                          {w: 280, node: <span style={{fontSize: 15, fontWeight: 600, color: chatInk}}>{h.name}</span>},
                          {w: 100, node: <span style={{fontSize: 14, color: colors.muted}}>{h.weight}</span>},
                          {w: 160, node: <ScoreBar score={h.mod} p={prog(f, t.hold[0] + 16 + i * 6, t.hold[0] + 40 + i * 6)} />},
                        ]}
                      />
                    ))}
                  </div>
                ) : null}
              </div>

              {/* PDF preview: the client brief opens beside the file chip */}
              {pdfK > 0 ? (
                <div
                  style={{
                    position: 'absolute',
                    overflow: 'hidden',
                    left: 590,
                    top: 10,
                    width: 320,
                    height: 424,
                    background: '#FDFCFA',
                    border: `1px solid ${colors.rule}`,
                    borderRadius: 6,
                    boxShadow: '0 30px 70px rgba(20,37,57,0.26)',
                    padding: '28px 28px',
                    boxSizing: 'border-box',
                    opacity: pdfK,
                    transform: `translateY(${(1 - pdfK) * 40}px) rotate(${1.5 - 1.5 * pdfK}deg)`,
                    zIndex: 6,
                  }}
                >
                  <svg width={30} height={30} viewBox="-4.5 0 48 48" fill="none">
                    <path d="M17 9 H10 V39 H17" stroke={colors.ink} strokeWidth={2.6} strokeLinecap="round" strokeLinejoin="round" />
                    <path d="M31 9 H38 V39 H31" stroke={colors.ink} strokeWidth={2.6} strokeLinecap="round" strokeLinejoin="round" />
                    <circle cx={24} cy={24} r={5} fill={colors.gold} />
                  </svg>
                  <div style={{position: 'absolute', right: 22, top: 22, fontSize: 11.5, color: colors.soft, fontFamily: fonts.mono}}>{page + 1} / 4</div>
                  {page > 0 ? (
                    <div style={{position: 'absolute', left: 28, right: 28, top: 70, opacity: pageK, transform: `translateX(${(1 - pageK) * 30}px)`}}>
                      <div style={{fontSize: 12, fontWeight: 600, letterSpacing: '0.14em', textTransform: 'uppercase', color: colors.soft}}>Section {page + 1}</div>
                      <div style={{fontSize: 24, fontWeight: 600, color: colors.ink, letterSpacing: '-0.02em', marginTop: 6}}>{['Portfolio', 'Held away', 'Notes and goals', 'For the meeting'][page]}</div>
                      {[92, 80, 86, 60, 74, 88, 52].map((w, k) => (
                        <div key={k} style={{height: 5, borderRadius: 3, background: k % 3 === 0 ? '#ECE8E0' : '#F2EFE9', marginTop: k === 0 ? 22 : 11, width: `${w}%`}} />
                      ))}
                      <div style={{height: 70, borderRadius: 8, background: '#F6F3EE', marginTop: 22}} />
                    </div>
                  ) : null}
                  <div style={{opacity: page > 0 ? 0 : 1}}>
                  <div style={{fontSize: 12, fontWeight: 600, letterSpacing: '0.14em', textTransform: 'uppercase', color: colors.soft, marginTop: 28}}>Client brief</div>
                  <div style={{fontSize: 30, fontWeight: 600, color: colors.ink, letterSpacing: '-0.02em', marginTop: 6}}>Suraj Khanna</div>
                  <div style={{fontSize: 13, color: colors.muted, marginTop: 6}}>Prepared 17 Nov 2026</div>
                  <div style={{height: 1, background: colors.rule, margin: '24px 0 18px'}} />
                  {['Portfolio', 'Held away', 'Notes and goals', 'For the meeting'].map((h, i) => (
                    <div key={h} style={{marginBottom: 16}}>
                      <div style={{fontSize: 13.5, fontWeight: 600, color: colors.ink}}>
                        {i + 1}. {h}
                      </div>
                      <div style={{height: 5, borderRadius: 3, background: '#ECE8E0', marginTop: 7, width: `${88 - i * 9}%`}} />
                      <div style={{height: 5, borderRadius: 3, background: '#F2EFE9', marginTop: 5, width: `${64 + i * 6}%`}} />
                    </div>
                  ))}
                  </div>
                </div>
              ) : null}
            </div>

            {/* top bar */}
            <div style={{position: 'absolute', left: 0, top: 0, width: LW, height: TOP, borderBottom: `1px solid ${colors.rule}`, background: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '0 24px', boxSizing: 'border-box'}}>
              <div style={{fontSize: 17, fontWeight: 600, color: chatInk}}>Claude</div>
              <div style={{fontSize: 12.5, color: colors.muted}}>Daily brief</div>
              <div style={{position: 'absolute', left: 0, bottom: -1, height: 2, width: `${100 * runP}%`, background: colors.gold, opacity: running}} />
            </div>

            {/* composer */}
            <div style={{position: 'absolute', left: 0, bottom: 0, width: LW, height: COMP, background: '#fff', borderTop: `1px solid #F0EDE7`}}>
              <div style={{position: 'absolute', left: COL.x, right: COL.x, top: 9, height: 42, borderRadius: 21, border: `1px solid ${colors.rule}`, display: 'flex', alignItems: 'center', padding: '0 8px 0 8px', gap: 10, boxSizing: 'border-box'}}>
                <div style={{display: 'flex', alignItems: 'center', gap: 6, fontSize: 12.5, fontWeight: 500, color: colors.ink, background: colors.paper, borderRadius: 16, padding: '5px 11px', flex: 'none'}}>
                  <span style={{width: 7, height: 7, borderRadius: 7, background: colors.green}} />
                  Quantcase Enterprise
                </div>
                <div style={{fontSize: 15.5, color: composerText ? chatInk : colors.soft, whiteSpace: 'nowrap', overflow: 'hidden'}}>
                  {composerText || 'Reply to Claude…'}
                  {composerText ? <span style={{display: 'inline-block', width: 1.5, height: 17, background: chatInk, marginLeft: 1, verticalAlign: -3}} /> : null}
                </div>
                <div style={{marginLeft: 'auto', width: 28, height: 28, borderRadius: 14, flex: 'none', background: composerText ? colors.ink : '#E6E2DA', display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
                  <svg width={12} height={12} viewBox="0 0 12 12"><path d="M6 10 V2 M2.5 5.5 L6 2 L9.5 5.5" stroke="#fff" strokeWidth={1.6} fill="none" strokeLinecap="round" strokeLinejoin="round" /></svg>
                </div>
              </div>
            </div>
            {/* G1: the gold dot rides each message up into the conversation */}
            {sends.map(([at, id]) => {
              const k = prog(f, at - 2, at + 14);
              if (k <= 0 || k >= 1) return null;
              const tx = COL.x + COL.w - 14;
              const ty = view(Y[id] + 27);
              return <div key={id} style={{position: 'absolute', left: SEND.x + (tx - SEND.x) * k - 4, top: SEND.y + (ty - SEND.y) * k - 4, width: 8, height: 8, borderRadius: 4, background: colors.gold, opacity: 1 - k * 0.6}} />;
            })}
            <Pointer f={f} segs={segs} />
          </div>
        </div>
      </div>

      {/* the 45-minute clock from A02 returns, and collapses */}
      {clockIn > 0 ? <PrepClock p={1} size={170} collapse={clockOut} opacity={clockIn * (1 - prog(f, t.clock + k.fade[0], t.clock + k.fade[1]))} style={{left: 1716, top: 490}} /> : null}
      {checkK > 0 ? (
        <div style={{position: 'absolute', left: 1801 - 40, top: 575 - 40, width: 80, height: 80, borderRadius: 40, background: '#E2F0E8', opacity: checkK, transform: `scale(${0.6 + 0.4 * checkK})`, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
          <svg width={44} height={44} viewBox="0 0 40 40"><path d="M10 21 L17 28 L30 13" stroke={colors.green} strokeWidth={4} fill="none" strokeLinecap="round" strokeLinejoin="round" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - prog(f, t.clock + k.draw[0], t.clock + k.draw[1])} /></svg>
        </div>
      ) : null}
      {/* G8: quiet UI sound */}
      {[t.type2, t.type3, t.type4].map((r) => <TypingSfx key={r[0]} range={r} />)}
      {sends.map(([at]) => <Sfx key={at} at={at - 1} src="whoosh.mp3" dur={24} volume={0.14} />)}
      {toolRuns.flatMap(([at, n]) => Array.from({length: n}, (_, i) => <Sfx key={`${at}-${i}`} at={at + i * TSTEP + TSPIN} src="tick.mp3" dur={12} volume={0.1} />))}
    </Paper>
  );
};
