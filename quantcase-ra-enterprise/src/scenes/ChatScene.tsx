import React from 'react';
import {useVideoConfig} from 'remotion';
import {Card, Label, ReasonChip, SignalChip, Src, TOOL_SPIN, ToolRows, chatInk} from '../components/ChatParts';
import {LightSweep, Pointer, PointerSeg, Sfx, TypingSfx} from '../components/Motion';
import {KineticHeadline} from '../components/KineticHeadline';
import {TopNote, env} from '../components/Props';
import {Paper, SceneProps, useSceneFrame} from '../components/Scene';
import {Tag} from '../components/Tag';
import {AFFECTED, BRIEF, CALL, CEAT, REPLIES, TOOLS, UPDATE} from '../data';
import {voFrames} from '../script';
import {colors, enter, fonts, prog} from '../theme';

// The display and the chat's logical page (drawn at 960 wide, shown at 1.5×).
const SCREEN = {x: 240, y: 168, w: 1440, h: 828};
const S = 1.5;
const LW = SCREEN.w / S;
const LH = SCREEN.h / S;
const TOP = 40;
const COMP = 60;
const VH = LH - TOP - COMP;
const COL = {x: 30, w: 900};

// One continuous conversation: fixed block heights, stacked with a 16px gap.
const DEFS: [string, number][] = [
  ['div', 64],
  ['sched', 20], ['toolsB', 44], ['bhead', 62], ['brief', 248], ['bfoot', 28],
  ['u1', 54], ['toolsS', 44], ['call', 176], ['qview', 236], ['tech', 96],
  ['u2', 54], ['toolsC', 44], ['affected', 196],
  ['u3', 54], ['toolsU', 20], ['update', 282], ['replies', 150], ['rfoot', 26],
];
const GAP = 16;
const Y: Record<string, number> = {};
const H: Record<string, number> = {};
{
  let y = 22;
  for (const [id, h] of DEFS) {
    Y[id] = y;
    H[id] = h;
    y += h + GAP;
  }
}

const MSG = {
  u1: 'Where does CEAT stand?',
  u2: 'Which of my clients are in this call?',
  u3: 'Draft an update for them.',
};

const HEADS: [string, string][] = [
  ['r3', '8:30 am. *Before the bell.*'],
  ['r4', 'One stock. *The full picture.*'],
  ['r5', 'Drafted with sources. *Approved by him.*'],
];

const TONE: Record<string, string> = {gold: colors.gold, red: colors.red, ink: colors.ink, green: colors.green};
const body: React.CSSProperties = {fontFamily: fonts.sans, fontSize: 17, lineHeight: 1.5, color: chatInk};

/** r3–r5: one Claude chat, from the pre-market brief to an approved call update, with no cuts. */
export const ChatScene: React.FC<SceneProps> = ({cues}) => {
  const f = useSceneFrame();
  const {fps} = useVideoConfig();
  const c = (id: string) => cues[id] ?? 0;
  const s = (id: string) => cues[`@${id}`] ?? 0;
  const v = voFrames;

  // ---- timeline (group-local frames) ----
  const t = {
    div: -6,
    toolsB: 18,
    bhead: c('r3a') + 60,
    rows: c('r3a') + 96,
    bfoot: c('r3b') + v('r3b') + 8,
    type1: [s('r4') - 62, s('r4') - 16],
    send1: s('r4') - 6,
    toolsS: s('r4') + 8,
    call: c('r4a') + 64,
    qview: c('r4b') + 4,
    move: c('r4b') + Math.round(0.48 * v('r4b')),
    evid: c('r4b') + Math.round(0.72 * v('r4b')),
    tech: c('r4b') + v('r4b') + 16,
    type2: [s('r5') - 64, s('r5') - 22],
    send2: s('r5') - 12,
    toolsC: s('r5') + 2,
    affected: c('r5a') - 4,
    type3: [c('r5b') - 84, c('r5b') - 34],
    send3: c('r5b') - 24,
    toolsU: c('r5b') - 10,
    update: c('r5b') + 6,
    file: c('r5b') + v('r5b') - 20,
    approve: c('r5c') + 58,
    replies: c('r5c') + 104,
    rfoot: c('r5c') + 170,
  };
  const upAt = UPDATE.map((_, i) => t.update + 24 + Math.round(i * 0.22 * v('r5b')));

  // ---- camera: where the top of the viewport sits in the conversation ----
  const keys: [number, number][] = [
    [0, 0],
    [12, Y.div - 12],
    [c('r3a') + 90, Y.sched - 10],
    [c('r3b') - 6, Y.bhead - 12],
    [t.send1 + 14, Y.u1 - 12],
    [c('r4b') + 10, Y.qview - 30],
    [t.tech + 4, Y.qview - 12],
    [t.send2 + 14, Y.u2 - 12],
    [t.send3 + 14, Y.u3 - 12],
    [t.replies + 2, Y.rfoot + H.rfoot + 12 - VH],
  ];
  let scroll = 0;
  for (let i = 1; i < keys.length; i++) scroll += (keys[i][1] - keys[i - 1][1]) * prog(f, keys[i][0] - 30, keys[i][0]);

  // ---- focus: one block at a time comes forward, the rest recede ----
  const focusList: [string, number, number][] = [
    ['call', t.call + 20, c('r4b') - 8],
    ['qview', t.evid - 10, t.tech - 6],
    ['affected', c('r5a') + 30, t.type3[0] - 8],
  ];
  const active = focusList.map(([id, a, b]) => ({id, k: env(f, a, b)})).find((x) => x.k > 0);

  const typed = (text: string, [a, b]: number[]) => text.slice(0, Math.round(text.length * Math.min(1, Math.max(0, (f - a) / (b - a)))));
  const composerText = f >= t.type1[0] && f < t.send1 ? typed(MSG.u1, t.type1) : f >= t.type2[0] && f < t.send2 ? typed(MSG.u2, t.type2) : f >= t.type3[0] && f < t.send3 ? typed(MSG.u3, t.type3) : '';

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

  // brief rows light up as the VO names each reason
  const bCuts = [0, 0.24, 0.46, 0.72, 1].map((x) => c('r3b') + x * v('r3b'));
  const rowLit = (i: number) => env(f, bCuts[i] - 4, bCuts[i + 1] + 6);
  const anyLit = Math.max(...[0, 1, 2, 3].map(rowLit));

  const headIdx = HEADS.reduce((acc, [id], i) => (f >= s(id) - 8 ? i : acc), 0);
  const screenIn = enter(f, fps, 0);
  const focusK = active?.k ?? 0;
  const push = 1 + 0.03 * focusK + 0.006 * Math.sin(f / 70);
  const SEND = {x: 907, y: LH - 30};
  const view = (y: number) => TOP + y - scroll;
  const APPROVE = () => ({x: COL.x + COL.w - 64, y: view(Y.update + H.update - 30)});
  const segs: PointerSeg[] = [
    {from: t.send1 - 18, to: t.send1 - 4, start: {x: 520, y: 400}, target: () => SEND, click: t.send1},
    {from: t.send2 - 18, to: t.send2 - 4, start: {x: 560, y: 380}, target: () => SEND, click: t.send2},
    {from: t.send3 - 18, to: t.send3 - 4, start: {x: 560, y: 380}, target: () => SEND, click: t.send3},
    {from: t.approve - 30, to: t.approve - 6, start: {x: 560, y: 300}, target: APPROVE, click: t.approve},
  ];
  const sends: [number, string][] = [[t.send1, 'u1'], [t.send2, 'u2'], [t.send3, 'u3']];
  const toolRuns: [number, number][] = [[t.toolsB, TOOLS.brief.length], [t.toolsS, TOOLS.stock.length], [t.toolsC, TOOLS.clients.length], [t.toolsU, TOOLS.update.length]];
  const running = Math.max(0, ...toolRuns.map(([at, n]) => env(f, at - 4, at + n * 6 + TOOL_SPIN + 6)));
  const runP = toolRuns.reduce((acc, [at, n]) => (f >= at - 4 ? prog(f, at, at + n * 6 + TOOL_SPIN) : acc), 0);

  // Quantcase view: scores show last quarter first, then move to this quarter
  const mv = prog(f, t.move, t.move + 30);
  const lerp = (a: number, b: number) => Math.round(a + (b - a) * mv);
  const approved = f >= t.approve + 2;

  return (
    <Paper>
      {HEADS.map(([id, text], i) => {
        const from = i === 0 ? 6 : s(id) + 2;
        if (i !== headIdx) return null;
        const out = i < HEADS.length - 1 ? 1 - prog(f, s(HEADS[i + 1][0]) - 14, s(HEADS[i + 1][0]) - 2) : 1;
        return (
          <div key={id} style={{position: 'absolute', left: 0, right: 0, top: 48, opacity: out}}>
            <KineticHeadline text={text} size={58} align="center" delay={from} frame={f} />
          </div>
        );
      })}
      <Tag label="Illustrative data" note="Designed mock-up, fictional clients and calls" style={{position: 'absolute', left: SCREEN.x + 4, top: 124, opacity: screenIn}} />
      <TopNote text="Research view · Not investment advice" x={1920 - SCREEN.x - SCREEN.w + 4} y={125} align="right" opacity={prog(f, t.rows, t.rows + 20)} />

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
          transform: `scale(${push})`,
        }}
      >
        <LightSweep f={f} a={10} b={56} strength={0.28} radius={26} />
        <div style={{position: 'absolute', left: 10, top: 10, width: SCREEN.w, height: SCREEN.h, borderRadius: 18, overflow: 'hidden', background: '#fff'}}>
          <div style={{width: LW, height: LH, transform: `scale(${S})`, transformOrigin: '0 0', position: 'relative', fontFamily: fonts.sans}}>
            <div style={{position: 'absolute', left: 0, top: TOP, width: LW, height: VH, overflow: 'hidden'}}>
              <div style={{position: 'absolute', left: 0, top: 0, width: LW, transform: `translateY(${-scroll}px)`}}>
                {/* ---------- r3: the morning brief ---------- */}
                <B id="div" at={t.div}>
                  <div style={{position: 'absolute', left: 0, right: 0, top: 30, display: 'flex', alignItems: 'center', gap: 16, fontSize: 13, color: colors.soft}}>
                    <div style={{flex: 1, height: 1, background: colors.rule}} />
                    Tue 17 Nov · 8:30 am
                    <div style={{flex: 1, height: 1, background: colors.rule}} />
                  </div>
                </B>
                <B id="sched" at={t.toolsB - 8}>
                  <Label>Scheduled task · Morning brief</Label>
                </B>
                <B id="toolsB" at={t.toolsB}>
                  <ToolRows tools={TOOLS.brief} f={f} at={t.toolsB} />
                </B>
                <B id="bhead" at={t.bhead}>
                  <div style={{fontSize: 22, fontWeight: 600, color: chatInk, letterSpacing: '-0.01em'}}>Morning brief · Tuesday, 17 November</div>
                  <div style={{fontSize: 15, color: colors.muted, marginTop: 4}}>Open calls that need a decision today, in order.</div>
                </B>
                <B id="brief" at={t.rows}>
                  {BRIEF.map((r, i) => {
                    const a = prog(f, t.rows + i * 12, t.rows + i * 12 + 16);
                    const lit = rowLit(i);
                    return (
                      <div
                        key={r.reason}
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
                        <div style={{position: 'absolute', left: 0, top: 8, bottom: 8, width: 4, borderRadius: 2, background: TONE[r.tone], transform: `scaleY(${prog(f, bCuts[i] - 4, bCuts[i] + 10)})`, opacity: 0.9}} />
                        <div style={{width: 18, fontSize: 15, color: colors.soft}}>{i + 1}</div>
                        <div style={{width: 130, fontSize: 17.5, fontWeight: 600, color: chatInk}}>{r.name}</div>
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
                </B>
                <B id="bfoot" at={t.bfoot}>
                  <div style={{fontSize: 14.5, color: colors.muted}}>
                    Across your clients: <b style={{color: chatInk}}>{Math.round(CALL.clients * prog(f, t.bfoot, t.bfoot + 22))}</b> hold a call that needs an update today.
                  </div>
                </B>

                {/* ---------- r4: one stock, in full ---------- */}
                <B id="u1" at={t.send1}>
                  <User text={MSG.u1} />
                </B>
                <B id="toolsS" at={t.toolsS}>
                  <ToolRows tools={TOOLS.stock} f={f} at={t.toolsS} />
                </B>
                <B id="call" at={t.call}>
                  <Card>
                    <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10}}>
                      <Label>Your call · CEAT</Label>
                      <Src text="Your call log" />
                    </div>
                    <div style={{display: 'flex', gap: 26, alignItems: 'flex-end'}}>
                      {[
                        ['Call', <span key="d" style={{fontSize: 13, fontWeight: 700, letterSpacing: '0.06em', color: colors.green, background: '#E2F0E8', borderRadius: 6, padding: '3px 9px'}}>{CALL.dir}</span>],
                        ['Issued', CALL.issued],
                        ['Entry', CALL.entry],
                        ['Stop-loss', CALL.stop],
                        ['Target', CALL.target],
                        ['Horizon', CALL.horizon],
                      ].map(([k, val], i) => (
                        <div key={k as string} style={{opacity: prog(f, t.call + 8 + i * 5, t.call + 22 + i * 5)}}>
                          <div style={{fontSize: 11.5, fontWeight: 600, letterSpacing: '0.06em', textTransform: 'uppercase', color: colors.soft}}>{k}</div>
                          <div style={{fontSize: 17, fontWeight: 600, color: chatInk, marginTop: 4}}>{val}</div>
                        </div>
                      ))}
                    </div>
                    <div style={{fontSize: 15.5, lineHeight: 1.45, fontStyle: 'italic', color: chatInk, marginTop: 14, opacity: prog(f, t.call + 40, t.call + 56)}}>"{CALL.rationale}"</div>
                    <div style={{fontSize: 13.5, color: colors.muted, marginTop: 8, opacity: prog(f, t.call + 50, t.call + 66)}}>Status: Open · Sent to {CALL.clients} clients</div>
                  </Card>
                </B>
                <B id="qview" at={t.qview}>
                  <Card>
                    <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10}}>
                      <Label>Quantcase view · CEAT</Label>
                      <Src text="Quantcase · Terminal" />
                    </div>
                    <div style={{display: 'flex', alignItems: 'center', gap: 14}}>
                      <SignalChip signal={CEAT.signal} />
                      <div style={{fontSize: 30, fontWeight: 700, color: chatInk, fontVariantNumeric: 'tabular-nums', width: 44}}>{lerp(CEAT.modPrev, CEAT.mod)}</div>
                      <div style={{fontSize: 13, color: colors.muted, lineHeight: 1.3}}>
                        MOD score
                        <br />
                        <span style={{fontWeight: 700, color: colors.red, opacity: mv}}>
                          {CEAT.modPrev} → {CEAT.mod} this quarter
                        </span>
                      </div>
                      <div style={{flex: 1, fontSize: 14.5, color: colors.muted, textAlign: 'right'}}>{CEAT.verdict}.</div>
                    </div>
                    <div style={{display: 'flex', gap: 24, marginTop: 14}}>
                      {(
                        [
                          ['Management', CEAT.mPrev, CEAT.m],
                          ['Opportunity', CEAT.oPrev, CEAT.o],
                          ['Deal', CEAT.dPrev, CEAT.d],
                        ] as [string, number, number][]
                      ).map(([name, prev, now], i) => {
                        const p = prog(f, t.qview + 16 + i * 6, t.qview + 40 + i * 6);
                        const val = prev + (now - prev) * mv;
                        return (
                          <div key={name} style={{flex: 1}}>
                            <div style={{display: 'flex', justifyContent: 'space-between', fontSize: 13.5, color: chatInk}}>
                              <span style={{fontWeight: 600}}>{name}</span>
                              <span style={{color: mv > 0.5 ? colors.red : colors.muted, fontWeight: 600}}>
                                {prev}
                                {mv > 0 ? ` → ${Math.round(val)}` : ''}
                              </span>
                            </div>
                            <div style={{position: 'relative', height: 8, borderRadius: 4, background: '#ECE8E0', marginTop: 6, overflow: 'hidden'}}>
                              <div style={{width: `${val * p}%`, height: '100%', borderRadius: 4, background: val >= 65 ? colors.green : val >= 46 ? colors.gold : colors.red}} />
                            </div>
                          </div>
                        );
                      })}
                    </div>
                    <div style={{marginTop: 16, background: colors.paper, borderRadius: 10, padding: '10px 14px', opacity: prog(f, t.evid, t.evid + 16), transform: `translateY(${(1 - prog(f, t.evid, t.evid + 16)) * 8}px)`}}>
                      <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center'}}>
                        <span style={{fontSize: 12, fontWeight: 600, letterSpacing: '0.1em', textTransform: 'uppercase', color: colors.soft}}>Evidence · {CEAT.evidenceSrc}</span>
                        <Src text="Quantcase · Filing" style={{background: '#fff'}} />
                      </div>
                      <div style={{fontSize: 16.5, fontWeight: 600, color: chatInk, marginTop: 4}}>"{CEAT.evidence}"</div>
                    </div>
                  </Card>
                </B>
                <B id="tech" at={t.tech}>
                  <Card>
                    <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10}}>
                      <Label>Technicals · today</Label>
                      <Src text="Quantcase · Terminal" />
                    </div>
                    <div style={{display: 'flex', gap: 36, alignItems: 'baseline'}}>
                      {[
                        ['Price', `₹${CEAT.cmp.toLocaleString('en-IN')}`],
                        ['Support', `₹${CEAT.support.toLocaleString('en-IN')}`],
                        ['Resistance', `₹${CEAT.resistance.toLocaleString('en-IN')}`],
                      ].map(([k, val]) => (
                        <div key={k} style={{fontSize: 14, color: colors.muted}}>
                          {k} <b style={{fontSize: 17, color: chatInk, marginLeft: 4}}>{val}</b>
                        </div>
                      ))}
                      <div style={{marginLeft: 'auto', fontSize: 14, color: colors.muted}}>{CEAT.trend}</div>
                    </div>
                  </Card>
                </B>

                {/* ---------- r5: his clients, the update, the replies ---------- */}
                <B id="u2" at={t.send2}>
                  <User text={MSG.u2} />
                </B>
                <B id="toolsC" at={t.toolsC}>
                  <ToolRows tools={TOOLS.clients} f={f} at={t.toolsC} />
                </B>
                <B id="affected" at={t.affected}>
                  <Card>
                    <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10}}>
                      <Label>In this call · {AFFECTED.total} clients</Label>
                      <Src text="Client database" />
                    </div>
                    {(() => {
                      const p = prog(f, t.affected + 14, t.affected + 44);
                      const acted = (AFFECTED.acted / AFFECTED.total) * 100;
                      return (
                        <>
                          <div style={{display: 'flex', height: 14, borderRadius: 7, overflow: 'hidden', background: '#F0EDE7'}}>
                            <div style={{width: `${acted * p}%`, background: colors.ink}} />
                            <div style={{width: `${(100 - acted) * prog(f, t.affected + 34, t.affected + 56)}%`, background: colors.gold}} />
                          </div>
                          <div style={{display: 'flex', justifyContent: 'space-between', marginTop: 7, fontSize: 14, color: colors.muted}}>
                            <span>
                              Acted on it <b style={{color: chatInk}}>{Math.round(AFFECTED.acted * p)}</b>
                            </span>
                            <span>
                              Not yet <b style={{color: '#9A6A36'}}>{AFFECTED.notActed}</b>
                            </span>
                          </div>
                        </>
                      );
                    })()}
                    <div style={{display: 'flex', gap: 40, marginTop: 14, opacity: prog(f, t.affected + 50, t.affected + 70)}}>
                      {(
                        [
                          ['By plan', AFFECTED.plans],
                          ['By risk profile', AFFECTED.risk],
                        ] as [string, [string, number][]][]
                      ).map(([label, rows]) => (
                        <div key={label} style={{flex: 1}}>
                          <div style={{fontSize: 11.5, fontWeight: 600, letterSpacing: '0.08em', textTransform: 'uppercase', color: colors.soft}}>{label}</div>
                          <div style={{display: 'flex', gap: 8, marginTop: 6}}>
                            {rows.map(([k, n]) => (
                              <span key={k} style={{fontSize: 14, color: chatInk, background: colors.paper, borderRadius: 12, padding: '4px 11px'}}>
                                {k} <b>{n}</b>
                              </span>
                            ))}
                          </div>
                        </div>
                      ))}
                    </div>
                    <div style={{display: 'flex', alignItems: 'center', gap: 10, marginTop: 14, fontSize: 15, color: chatInk, opacity: prog(f, t.affected + 70, t.affected + 90)}}>
                      <ReasonChip text={`${AFFECTED.questions} open questions`} tone="ink" />
                      <span style={{color: colors.muted}}>oldest 4 days ·</span>
                      <span style={{fontFamily: fonts.mono, fontSize: 13, color: colors.soft}}>Client ••••7731 · ••••2290 · ••••5184 …</span>
                    </div>
                  </Card>
                </B>
                <B id="u3" at={t.send3}>
                  <User text={MSG.u3} />
                </B>
                <B id="toolsU" at={t.toolsU}>
                  <ToolRows tools={TOOLS.update} f={f} at={t.toolsU} />
                </B>
                <B id="update" at={t.update}>
                  <Card>
                    <div style={{display: 'flex', alignItems: 'center', gap: 12, marginBottom: 6}}>
                      <div style={{fontSize: 19, fontWeight: 600, color: chatInk, letterSpacing: '-0.01em'}}>CEAT · Call update</div>
                      <span style={{fontSize: 12.5, fontWeight: 700, borderRadius: 10, padding: '3px 10px', color: approved ? colors.green : colors.muted, background: approved ? '#E2F0E8' : colors.paper}}>{approved ? 'Approved by Ishaan · 9:12 am' : 'Draft'}</span>
                    </div>
                    {UPDATE.map((u, i) => (
                      <div key={u.head} style={{display: 'flex', alignItems: 'baseline', gap: 10, padding: '7px 0', borderTop: `1px solid #F0EDE7`, opacity: prog(f, upAt[i], upAt[i] + 14)}}>
                        <div style={{width: 104, flex: 'none', fontSize: 13.5, fontWeight: 600, color: chatInk}}>{u.head}</div>
                        <div style={{flex: 1, fontSize: 15, color: chatInk}}>{u.line}</div>
                        <Src text={u.src} glow={env(f, upAt[i] + 6, upAt[i] + 40)} />
                      </div>
                    ))}
                    <div style={{display: 'flex', alignItems: 'center', gap: 12, marginTop: 10, opacity: prog(f, t.file, t.file + 14)}}>
                      <svg width={22} height={26} viewBox="0 0 30 36">
                        <path d="M3 1 H19 L28 10 V33 a2 2 0 0 1 -2 2 H3 a2 2 0 0 1 -2 -2 V3 a2 2 0 0 1 2 -2 Z" fill={colors.paper} stroke={colors.ink} strokeWidth={1.6} />
                        <path d="M19 1 V10 H28" fill="none" stroke={colors.ink} strokeWidth={1.6} />
                      </svg>
                      <span style={{fontFamily: fonts.mono, fontSize: 13.5, color: chatInk}}>CEAT-call-update.pdf</span>
                      <span style={{fontSize: 12.5, color: colors.soft}}>PDF · 2 pages</span>
                      <span style={{marginLeft: 'auto', opacity: approved ? prog(f, t.approve + 18, t.approve + 32) : 1}}>
                        {approved ? <Src text="Sent to compliance review · logged" glow={1} /> : <span style={{fontSize: 13, color: colors.muted}}>Nothing is sent until you approve</span>}
                      </span>
                      <div style={{fontSize: 14, fontWeight: 600, color: '#fff', background: approved ? colors.green : colors.ink, borderRadius: 10, padding: '7px 16px', transform: `scale(${1 - 0.06 * (1 - Math.abs(1 - 2 * prog(f, t.approve - 2, t.approve + 6)))})`}}>
                        {approved ? '✓ Approved' : 'Approve'}
                      </div>
                    </div>
                  </Card>
                </B>
                <B id="replies" at={t.replies}>
                  <Label style={{marginBottom: 10}}>
                    {AFFECTED.questions} client questions · {REPLIES.length} answers, from the approved update
                  </Label>
                  {REPLIES.map((r, i) => {
                    const a = prog(f, t.replies + 10 + i * 16, t.replies + 28 + i * 16);
                    return (
                      <div key={r.q} style={{position: 'absolute', left: i * 306, top: 28, width: 288, height: 118, background: '#fff', border: `1px solid ${colors.rule}`, borderRadius: 14, padding: '14px 16px', boxSizing: 'border-box', opacity: a, transform: `translateY(${(1 - a) * 12}px)`}}>
                        <div style={{fontSize: 16.5, fontWeight: 600, color: chatInk}}>"{r.q}"</div>
                        <div style={{fontSize: 13.5, color: colors.muted, marginTop: 4}}>{r.n} questions · one reply</div>
                        <div style={{position: 'absolute', left: 16, bottom: 12, fontSize: 13, fontWeight: 600, color: colors.ink, border: `1px solid ${colors.rule}`, borderRadius: 8, padding: '4px 12px'}}>Review</div>
                      </div>
                    );
                  })}
                </B>
                <B id="rfoot" at={t.rfoot}>
                  <div style={{fontSize: 14, color: colors.soft}}>Replies queued for your review. Research view, not investment advice.</div>
                </B>
              </div>
            </div>

            {/* top bar */}
            <div style={{position: 'absolute', left: 0, top: 0, width: LW, height: TOP, borderBottom: `1px solid ${colors.rule}`, background: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '0 24px', boxSizing: 'border-box'}}>
              <div style={{fontSize: 17, fontWeight: 600, color: chatInk}}>Claude</div>
              <div style={{fontSize: 12.5, color: colors.muted}}>Morning brief · Ishaan</div>
              <div style={{position: 'absolute', left: 0, bottom: -1, height: 2, width: `${100 * runP}%`, background: colors.gold, opacity: running}} />
            </div>

            {/* composer */}
            <div style={{position: 'absolute', left: 0, bottom: 0, width: LW, height: COMP, background: '#fff', borderTop: `1px solid #F0EDE7`}}>
              <div style={{position: 'absolute', left: COL.x, right: COL.x, top: 9, height: 42, borderRadius: 21, border: `1px solid ${colors.rule}`, display: 'flex', alignItems: 'center', padding: '0 8px', gap: 10, boxSizing: 'border-box'}}>
                <div style={{display: 'flex', alignItems: 'center', gap: 6, fontSize: 12.5, fontWeight: 500, color: colors.ink, background: colors.paper, borderRadius: 16, padding: '5px 11px', flex: 'none'}}>
                  <span style={{width: 7, height: 7, borderRadius: 7, background: colors.green}} />
                  Quantcase Enterprise
                </div>
                <div style={{fontSize: 15.5, color: composerText ? chatInk : colors.soft, whiteSpace: 'nowrap', overflow: 'hidden'}}>
                  {composerText || 'Reply to Claude…'}
                  {composerText ? <span style={{display: 'inline-block', width: 1.5, height: 17, background: chatInk, marginLeft: 1, verticalAlign: -3}} /> : null}
                </div>
                <div style={{marginLeft: 'auto', width: 28, height: 28, borderRadius: 14, flex: 'none', background: composerText ? colors.ink : '#E6E2DA', display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
                  <svg width={12} height={12} viewBox="0 0 12 12">
                    <path d="M6 10 V2 M2.5 5.5 L6 2 L9.5 5.5" stroke="#fff" strokeWidth={1.6} fill="none" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </div>
              </div>
            </div>
            {/* the gold dot rides each message up into the conversation */}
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

      {/* quiet UI sound */}
      {[t.type1, t.type2, t.type3].map((r) => (
        <TypingSfx key={r[0]} range={r} />
      ))}
      {sends.map(([at]) => (
        <Sfx key={at} at={at - 1} src="whoosh.mp3" dur={24} volume={0.14} />
      ))}
      {toolRuns.flatMap(([at, n]) => Array.from({length: n}, (_, i) => <Sfx key={`${at}-${i}`} at={at + i * 6 + TOOL_SPIN} src="tick.mp3" dur={12} volume={0.1} />))}
      <Sfx at={t.approve} src="tick.mp3" dur={12} volume={0.2} />
    </Paper>
  );
};
