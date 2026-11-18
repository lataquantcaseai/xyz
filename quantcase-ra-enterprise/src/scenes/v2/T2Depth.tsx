import React from 'react';
import {Card, Label, SignalChip, Src, TOOL_SPIN, ToolRows, chatInk} from '../../components/ChatParts';
import {KineticHeadline} from '../../components/KineticHeadline';
import {Sfx, TypingSfx} from '../../components/Motion';
import {ProductScreen, camAt, focus, pageToCanvas} from '../../components/ProductScreen';
import {TopNote} from '../../components/Props';
import {Paper, SceneProps, cueOf, useSceneFrame} from '../../components/Scene';
import {Tag} from '../../components/Tag';
import {CAPTURED, R, STOCK, screens} from '../../data-v2';
import {voFrames} from '../../script-v2';
import {colors, fonts, prog} from '../../theme';

// The chat display (same geometry as the morning chat) and its logical page (960 wide at 1.5×).
const OUTER = {x: 230, y: 158, w: 1460, h: 848};
const SCREEN = {x: 240, y: 168, w: 1440, h: 828};
const S = 1.5;
const LW = SCREEN.w / S;
const LH = SCREEN.h / S;
const TOP = 40;
const COMP = 60;
const VH = LH - TOP - COMP;
const COL = {x: 30, w: 900};
// conversation blocks (logical px)
const Y = {div: 22, u1: 78, tq: 148, qa: 184, u2: 318, td: 388, da: 448};
const DA_H = 300;
// split layout: the chat shrinks to the left, the real Terminal capture opens on the right
const SPLIT = {x: 60, y: 290, sc: 0.54};
const CAP = {x: 880, y: 240, w: 980};
const CAM = camAt(0, [focus(0, {...R.lensRadar, y: R.lensRadar.y + 18}, 1.06)]);

const MSG = {
  u1: `Quick one: what's the Quantcase view on ${STOCK.name}?`,
  u2: 'Go deeper: what moved in management this quarter?',
};
const TOOLS_Q = ['quantcase.get_company_brief'];
const TOOLS_D = ['quantcase.get_pillar_analysis', 'quantcase.get_score_history', 'quantcase.search_signals'];

const body: React.CSSProperties = {fontFamily: fonts.sans, fontSize: 17, lineHeight: 1.5, color: chatInk};

/**
 * T2 · Claude and the Terminal, at any depth. A quick read in Claude; then a deeper question, answered with what moved
 * and the filing behind it; then the same analysis in the real Terminal beside the chat, joined number to number.
 */
export const T2Depth: React.FC<SceneProps> = ({cues}) => {
  const f = useSceneFrame();
  const cue = cueOf(cues);
  const a = cue('t2a', 12);
  const b = cue('t2b', 150);
  const c = cue('t2c', 400);
  const e = voFrames('t2b');

  const t = {
    type1: [a - 6, a + 20],
    send1: a + 26,
    tq: a + 32,
    qa: a + 44,
    type2: [b - 16, b + 8],
    send2: b + 14,
    td: b + 20,
    da: b + 34,
    ev: b + Math.round(0.4 * e), // "the filing behind it"
    tag: b + Math.round(0.6 * e),
    split: b + Math.round(0.64 * e), // "The same analysis lives in the Terminal"
  };
  const split = prog(f, t.split, t.split + 30);
  const capIn = prog(f, t.split + 8, t.split + 34);
  const thread = [prog(f, t.split + 36, t.split + 60), prog(f, t.split + 52, t.split + 76)];
  const label = prog(f, c - 4, c + 14);

  const scroll = (Y.u2 - 12) * prog(f, t.send2, t.send2 + 22);
  const typed = (text: string, [x, y]: number[]) => text.slice(0, Math.round(text.length * Math.min(1, Math.max(0, (f - x) / (y - x)))));
  const composerText = f >= t.type1[0] && f < t.send1 ? typed(MSG.u1, t.type1) : f >= t.type2[0] && f < t.send2 ? typed(MSG.u2, t.type2) : '';

  // chat transform: shrink to the left half on the split
  const sc = 1 + (SPLIT.sc - 1) * split;
  const dx = (SPLIT.x - OUTER.x) * split;
  const dy = (SPLIT.y - OUTER.y) * split;
  /** Canvas position of a logical point in the conversation. */
  const chatPt = (lx: number, ly: number) => {
    const X0 = SCREEN.x + S * lx;
    const Y0 = SCREEN.y + S * (TOP + ly - scroll);
    return {x: OUTER.x + dx + (X0 - OUTER.x) * sc, y: OUTER.y + dy + (Y0 - OUTER.y) * sc};
  };
  const capX = CAP.x + 120 * (1 - capIn);
  const toCap = pageToCanvas(capX, CAP.y, CAP.w, CAM);

  /** A block of the conversation. */
  const B: React.FC<{y: number; h: number; at: number; children: React.ReactNode}> = ({y, h, at, children}) => {
    const k = prog(f, at, at + 14);
    if (k <= 0) return null;
    return <div style={{position: 'absolute', left: COL.x, width: COL.w, top: y, height: h, opacity: k, transform: `translateY(${(1 - k) * 12}px)`}}>{children}</div>;
  };
  const User: React.FC<{text: string}> = ({text}) => (
    <div style={{display: 'flex', justifyContent: 'flex-end'}}>
      <div style={{...body, maxWidth: 560, background: colors.paper, borderRadius: 18, padding: '13px 19px'}}>{text}</div>
    </div>
  );
  const pillars: [string, number][] = [['Management', STOCK.m], ['Opportunity', STOCK.o], ['Deal', STOCK.d]];
  const mNow = Math.round(STOCK.mPrev + (STOCK.m - STOCK.mPrev) * prog(f, t.da + 10, t.da + 34));

  // thread anchors: a ring on the chat's number, a ring on the same number in the real capture, joined from the end of the row
  const ringSc = S * sc;
  const th = [
    {num: chatPt(COL.x + 20 + 270, Y.da + 16 + 34 + 15), from: chatPt(COL.x + 20 + 440, Y.da + 16 + 34 + 15), to: toCap(R.promoterCell.x + 28, R.promoterCell.y + 46), w: 28, cap: {w: 52, h: 36}},
    {num: chatPt(COL.x + 20 + 142, Y.da + 16 + 12), from: chatPt(COL.x + 20 + 360, Y.da + 16 + 12), to: toCap(R.mScore.x + R.mScore.w / 2, R.mScore.y + R.mScore.h / 2 - 12), w: 32, cap: {w: 70, h: 52}},
  ];

  return (
    <Paper>
      <div style={{position: 'absolute', left: 0, right: 0, top: 48}}>
        <KineticHeadline text="Quick answer, or deep dive. *Same research.*" size={58} align="center" delay={4} frame={f} />
      </div>
      <Tag label="Illustrative data" note="Designed mock-up" style={{position: 'absolute', left: 244 + (SPLIT.x + 4 - 244) * split, top: 124 + (SPLIT.y - 34 - 124) * split, opacity: prog(f, 4, 18)}} />
      <TopNote text="Research view · Not investment advice" x={240 + (1920 - SPLIT.x - OUTER.w * SPLIT.sc + 4 - 240) * split} y={125 + (SPLIT.y - 33 - 125) * split} align="right" opacity={prog(f, t.qa, t.qa + 14) * (1 - capIn)} />

      {/* the chat display */}
      <div style={{position: 'absolute', left: OUTER.x, top: OUTER.y, width: OUTER.w, height: OUTER.h, borderRadius: 26, background: '#17181C', boxShadow: '0 50px 110px rgba(20,37,57,0.22), 0 8px 24px rgba(20,37,57,0.10)', transformOrigin: '0 0', transform: `translate(${dx}px, ${dy}px) scale(${sc})`}}>
        <div style={{position: 'absolute', left: 10, top: 10, width: SCREEN.w, height: SCREEN.h, borderRadius: 18, overflow: 'hidden', background: '#fff'}}>
          <div style={{width: LW, height: LH, transform: `scale(${S})`, transformOrigin: '0 0', position: 'relative', fontFamily: fonts.sans}}>
            <div style={{position: 'absolute', left: 0, top: TOP, width: LW, height: VH, overflow: 'hidden'}}>
              <div style={{position: 'absolute', left: 0, top: 0, width: LW, transform: `translateY(${-scroll}px)`}}>
                <B y={Y.div} h={40} at={-6}>
                  <div style={{position: 'absolute', left: 0, right: 0, top: 16, display: 'flex', alignItems: 'center', gap: 16, fontSize: 13, color: colors.soft}}>
                    <div style={{flex: 1, height: 1, background: colors.rule}} />
                    Research · any stock, any depth
                    <div style={{flex: 1, height: 1, background: colors.rule}} />
                  </div>
                </B>
                <B y={Y.u1} h={54} at={t.send1}>
                  <User text={MSG.u1} />
                </B>
                <B y={Y.tq} h={20} at={t.tq}>
                  <ToolRows tools={TOOLS_Q} f={f} at={t.tq} />
                </B>
                <B y={Y.qa} h={118} at={t.qa}>
                  <Card>
                    <div style={{display: 'flex', alignItems: 'center', gap: 14}}>
                      <SignalChip signal={STOCK.signal} />
                      <div style={{fontSize: 30, fontWeight: 700, color: chatInk, width: 44, fontVariantNumeric: 'tabular-nums'}}>{Math.round(STOCK.mod * prog(f, t.qa, t.qa + 20))}</div>
                      <div style={{fontSize: 13, color: colors.muted, lineHeight: 1.3}}>
                        MOD score
                        <br />
                        {STOCK.fundamentals}
                      </div>
                      <div style={{marginLeft: 'auto'}}>
                        <Src text="Quantcase · Terminal" />
                      </div>
                    </div>
                    <div style={{display: 'flex', gap: 24, marginTop: 14}}>
                      {pillars.map(([name, v], i) => {
                        const p = prog(f, t.qa + 8 + i * 5, t.qa + 30 + i * 5);
                        return (
                          <div key={name} style={{flex: 1}}>
                            <div style={{display: 'flex', justifyContent: 'space-between', fontSize: 13.5, color: chatInk}}>
                              <span style={{fontWeight: 600}}>{name}</span>
                              <span style={{fontWeight: 600}}>{Math.round(v * p)}</span>
                            </div>
                            <div style={{height: 8, borderRadius: 4, background: '#ECE8E0', marginTop: 6, overflow: 'hidden'}}>
                              <div style={{width: `${v * p}%`, height: '100%', borderRadius: 4, background: colors.green}} />
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </Card>
                </B>
                <B y={Y.u2} h={54} at={t.send2}>
                  <User text={MSG.u2} />
                </B>
                <B y={Y.td} h={44} at={t.td}>
                  <ToolRows tools={TOOLS_D} f={f} at={t.td} />
                </B>
                <B y={Y.da} h={DA_H} at={t.da}>
                  <Card>
                    <div style={{display: 'flex', alignItems: 'center', height: 24}}>
                      <span style={{width: 130, fontSize: 17, fontWeight: 600, color: chatInk}}>Management</span>
                      <span style={{width: 40, fontSize: 22, fontWeight: 700, color: chatInk, fontVariantNumeric: 'tabular-nums'}}>{mNow}</span>
                      <span style={{fontSize: 13.5, fontWeight: 600, color: colors.green, background: '#E2F0E8', borderRadius: 8, padding: '3px 9px', opacity: prog(f, t.da + 30, t.da + 40)}}>
                        {STOCK.mPrev} → {STOCK.m} this quarter
                      </span>
                      <div style={{marginLeft: 'auto'}}>
                        <Src text="Quantcase · Terminal" />
                      </div>
                    </div>
                    <div style={{marginTop: 10}}>
                      {STOCK.lenses.map((l, i) => {
                        const k = prog(f, t.da + 14 + i * 6, t.da + 28 + i * 6);
                        const up = l.delta.startsWith('+');
                        return (
                          <div key={l.name} style={{display: 'flex', alignItems: 'center', height: 30, borderTop: '1px solid #F0EDE7', opacity: k}}>
                            <span style={{width: 260, fontSize: 15, color: chatInk}}>{l.name}</span>
                            <span style={{width: 40, fontSize: 16, fontWeight: 700, color: chatInk}}>{l.score}</span>
                            <span style={{fontSize: 12.5, fontWeight: 700, color: up ? colors.green : colors.red}}>{l.delta}</span>
                            <span style={{fontSize: 12.5, color: colors.soft, marginLeft: 6}}>vs Q4 FY26</span>
                          </div>
                        );
                      })}
                    </div>
                    <div style={{marginTop: 12, background: colors.paper, borderRadius: 10, padding: '9px 14px', opacity: prog(f, t.ev, t.ev + 14), transform: `translateY(${(1 - prog(f, t.ev, t.ev + 14)) * 8}px)`}}>
                      <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center'}}>
                        <span style={{fontSize: 12, fontWeight: 600, letterSpacing: '0.1em', textTransform: 'uppercase', color: colors.soft}}>Evidence · {STOCK.evidenceSrc}</span>
                        <Src text="Quantcase · Filing" style={{background: '#fff'}} />
                      </div>
                      <div style={{fontSize: 15.5, fontWeight: 600, color: chatInk, marginTop: 3}}>"{STOCK.evidence}"</div>
                    </div>
                    <div style={{display: 'flex', alignItems: 'center', gap: 8, marginTop: 12, opacity: prog(f, t.tag, t.tag + 14)}}>
                      <Label>Same analysis</Label>
                      <Src text="Quantcase Terminal · Management" glow={prog(f, t.tag + 4, t.tag + 16)} />
                    </div>
                  </Card>
                </B>
              </div>
            </div>
            {/* top bar */}
            <div style={{position: 'absolute', left: 0, top: 0, width: LW, height: TOP, borderBottom: `1px solid ${colors.rule}`, background: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '0 24px', boxSizing: 'border-box'}}>
              <div style={{fontSize: 17, fontWeight: 600, color: chatInk}}>Claude</div>
              <div style={{fontSize: 12.5, color: colors.muted}}>Research · Ishaan</div>
            </div>
            {/* composer */}
            <div style={{position: 'absolute', left: 0, bottom: 0, width: LW, height: COMP, background: '#fff', borderTop: '1px solid #F0EDE7'}}>
              <div style={{position: 'absolute', left: COL.x, right: COL.x, top: 9, height: 42, borderRadius: 21, border: `1px solid ${colors.rule}`, display: 'flex', alignItems: 'center', padding: '0 8px', gap: 10, boxSizing: 'border-box'}}>
                <div style={{display: 'flex', alignItems: 'center', gap: 6, fontSize: 12.5, fontWeight: 500, color: colors.ink, background: colors.paper, borderRadius: 16, padding: '5px 11px', flex: 'none'}}>
                  <span style={{width: 7, height: 7, borderRadius: 7, background: colors.green}} />
                  Quantcase Enterprise
                </div>
                <div style={{fontSize: 15.5, color: composerText ? chatInk : colors.soft, whiteSpace: 'nowrap', overflow: 'hidden'}}>
                  {composerText || 'Reply to Claude…'}
                  {composerText ? <span style={{display: 'inline-block', width: 1.5, height: 17, background: chatInk, marginLeft: 1, verticalAlign: -3}} /> : null}
                </div>
                <div style={{marginLeft: 'auto', width: 28, height: 28, borderRadius: 14, flex: 'none', background: composerText ? colors.ink : '#E6E2DA'}} />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* the real Terminal, same stock, same numbers */}
      {capIn > 0 ? (
        <>
          <div style={{position: 'absolute', left: capX + 4, top: CAP.y - 36, display: 'flex', alignItems: 'center', gap: 10, fontFamily: fonts.sans, opacity: capIn}}>
            <span style={{fontSize: 14, fontWeight: 600, letterSpacing: '0.16em', color: colors.ink}}>QUANTCASE TERMINAL</span>
            <span style={{fontSize: 13, letterSpacing: '0.1em', color: colors.soft}}>· REAL CAPTURE · {CAPTURED.toUpperCase()}</span>
          </div>
          <TopNote text="Research view · Not investment advice" x={1920 - capX - CAP.w - 12} y={CAP.y - 34} align="right" opacity={capIn} />
          <div style={{position: 'absolute', left: capX, top: CAP.y, opacity: capIn}}>
            <ProductScreen width={CAP.w} cam={CAM} layers={[{src: screens.m}]} />
          </div>
        </>
      ) : null}

      {/* gold threads: the same number in both places */}
      <svg width={1920} height={1080} style={{position: 'absolute', inset: 0, pointerEvents: 'none'}}>
        {th.map((p, i) => {
          const k = thread[i];
          if (k <= 0) return null;
          const d = `M${p.from.x} ${p.from.y} C${p.from.x + 260} ${p.from.y}, ${p.to.x - 260} ${p.to.y}, ${p.to.x - p.cap.w / 2 - 4} ${p.to.y}`;
          const ring = Math.min(1, k * 3);
          const end = prog(k, 0.85, 1);
          return (
            <g key={i}>
              <rect x={p.num.x - (p.w * ringSc) / 2} y={p.num.y - 11 * ringSc} width={p.w * ringSc} height={22 * ringSc} rx={6} fill="none" stroke={colors.gold} strokeWidth={2.5} opacity={ring} />
              <path d={d} fill="none" stroke={colors.gold} strokeWidth={2.5} pathLength={1} strokeDasharray={1} strokeDashoffset={1 - k} strokeLinecap="round" />
              <circle cx={p.from.x} cy={p.from.y} r={4.5} fill={colors.gold} opacity={ring} />
              <rect x={p.to.x - p.cap.w / 2} y={p.to.y - p.cap.h / 2} width={p.cap.w} height={p.cap.h} rx={10} fill="none" stroke={colors.gold} strokeWidth={3} opacity={end} />
            </g>
          );
        })}
      </svg>

      <div style={{position: 'absolute', left: 0, right: 0, top: 850, textAlign: 'center', fontFamily: fonts.sans, fontSize: 40, fontWeight: 600, letterSpacing: '-0.03em', color: colors.ink, opacity: label, transform: `translateY(${(1 - label) * 14}px)`}}>
        Same research. <span style={{color: colors.soft}}>Any depth.</span>
      </div>

      <TypingSfx range={t.type1} />
      <TypingSfx range={t.type2} />
      <Sfx at={t.send1 - 1} src="whoosh.mp3" dur={24} volume={0.14} />
      <Sfx at={t.send2 - 1} src="whoosh.mp3" dur={24} volume={0.14} />
      {[...TOOLS_Q.map((_, i) => t.tq + i * 6), ...TOOLS_D.map((_, i) => t.td + i * 6)].map((x) => (
        <Sfx key={x} at={x + TOOL_SPIN} src="tick.mp3" dur={12} volume={0.1} />
      ))}
    </Paper>
  );
};
