import React from 'react';
import {useVideoConfig} from 'remotion';
import {Card, Label, ReasonChip, Row, Src, ToolRows, chatInk} from '../components/ChatParts';
import {KineticHeadline} from '../components/KineticHeadline';
import {TopNote, env} from '../components/Props';
import {Paper, SceneProps, useSceneFrame} from '../components/Scene';
import {Tag} from '../components/Tag';
import {ATTENTION, AT_RISK, KPIS, OPPS, RM_ROWS, TOOLS_V2} from '../data-v2';
import {voFrames} from '../script';
import {colors, enter, fonts, prog} from '../theme';

// Same display and logical page as Ananya's chat (ChatScene): 960 wide, shown at 1.5×.
const SCREEN = {x: 240, y: 168, w: 1440, h: 828};
const S = 1.5;
const LW = SCREEN.w / S;
const LH = SCREEN.h / S;
const TOP = 40;
const COMP = 60;
const VH = LH - TOP - COMP;
const COL = {x: 30, w: 900};

const DEFS: [string, number][] = [
  ['div', 64], ['scope', 150],
  ['u1', 54], ['tools20', 68], ['khead', 20], ['kpis', 136], ['ahead', 20], ['attn', 186],
  ['u2', 54], ['tools21', 44], ['rm', 292],
  ['u3', 54], ['tools21b', 20], ['client', 232],
  ['u4', 54], ['tools22', 44], ['opps', 236], ['oend', 26],
  ['u5', 54], ['done', 48],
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
  u1: 'How did the business do in October, and what needs my attention?',
  u2: 'Show me stopped SIPs in the North region, by RM.',
  u3: "Show me Rahul's largest one.",
  u4: 'Where are our biggest opportunities this month?',
  u5: "Add these to each RM's brief for tomorrow.",
};

const HEADS: [string, string][] = [
  ['a19', 'Same layer. *A wider view.*'],
  ['a20', 'The whole business. *One question.*'],
  ['a21', 'From the firm. *To one client.*'],
  ['a22', 'Ahead of the market. *Not behind it.*'],
];

const body: React.CSSProperties = {fontFamily: fonts.sans, fontSize: 17, lineHeight: 1.5, color: chatInk};
const AMBER = '#9A6A36';

/** A19–A22 (v2): the Head of Wealth's own Claude chat. Business review → drill-down → opportunities → action. */
export const LeaderChatScene: React.FC<SceneProps> = ({cues}) => {
  const f = useSceneFrame();
  const {fps} = useVideoConfig();
  const c = (id: string) => cues[id] ?? 0;
  const s = (id: string) => cues[`@${id}`] ?? 0;
  const d = (id: string) => voFrames(id);

  // ---- timeline (group-local frames) ----
  const send1 = c('a20a') + d('a20a') + 2;
  const send2 = c('a21a') + d('a21a');
  const send3 = c('a21c') + Math.round(0.19 * d('a21c'));
  const send4 = c('a22a') + d('a22a');
  const send5 = c('a22c') + Math.round(0.55 * d('a22c'));
  const t = {
    div: 24,
    scope: c('a19b') + 6,
    pill: [c('a19b') + Math.round(0.42 * d('a19b')), s('a20') + 30],
    type1: [c('a20a') + Math.round(0.25 * d('a20a')), c('a20a') + Math.round(0.9 * d('a20a'))],
    tools20: send1 + 12,
    kpis: c('a20b') + 8,
    attn: c('a20c') + Math.round(0.12 * d('a20c')),
    type2: [c('a21a') + 4, c('a21a') + Math.round(0.8 * d('a21a'))],
    tools21: send2 + 10,
    rm: send2 + 26,
    type3: [c('a21c') + 2, c('a21c') + Math.round(0.16 * d('a21c'))],
    tools21b: send3 + 10,
    client: c('a21c') + Math.round(0.3 * d('a21c')),
    type4: [c('a22a') + 4, c('a22a') + d('a22a') - 8],
    tools22: send4 + 8,
    opps: c('a22b') + 4,
    oend: c('a22b') + d('a22b') + 4,
    type5: [c('a22c') + 2, c('a22c') + Math.round(0.5 * d('a22c'))],
    done: c('a22c') + Math.round(0.8 * d('a22c')),
  };

  // ---- camera ----
  const keys: [number, number][] = [
    [0, 0],
    [send1 + 14, Y.u1 - 12],
    [t.kpis - 2, Y.tools20 - 10],
    [c('a20c') - 2, Y.khead - 12],
    [send2 + 14, Y.u2 - 12],
    [t.rm + 2, Y.tools21 - 10],
    [send3 + 14, Y.u3 - 12],
    [send4 + 14, Y.u4 - 12],
    [send5 + 14, Y.opps - 12],
  ];
  let scroll = 0;
  for (let i = 1; i < keys.length; i++) scroll += (keys[i][1] - keys[i - 1][1]) * prog(f, keys[i][0] - 30, keys[i][0]);

  // ---- focus ----
  const focusList: [string, number, number][] = [
    ['client', c('a21c') + Math.round(0.36 * d('a21c')), s('a22') - 10],
    ['done', t.done + 16, t.done + 400],
  ];
  const active = focusList.map(([id, a, b]) => ({id, k: env(f, a, b)})).find((x) => x.k > 0);

  const typed = (text: string, [a, b]: number[]) => text.slice(0, Math.round(text.length * Math.min(1, Math.max(0, (f - a) / (b - a)))));
  const turns: [string, number[], number][] = [
    [MSG.u1, t.type1, send1],
    [MSG.u2, t.type2, send2],
    [MSG.u3, t.type3, send3],
    [MSG.u4, t.type4, send4],
    [MSG.u5, t.type5, send5],
  ];
  const turn = turns.find(([, ty, send]) => f >= ty[0] && f < send);
  const composerText = turn ? typed(turn[0], turn[1]) : '';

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
      <div style={{...body, maxWidth: 620, background: colors.paper, borderRadius: 18, padding: '13px 19px'}}>{text}</div>
    </div>
  );

  // highlights that follow the voiceover
  const frac = (id: string, a: number, b: number) => env(f, c(id) + a * d(id), c(id) + b * d(id));
  const attnLit = [frac('a20c', 0.27, 0.5), frac('a20c', 0.5, 0.7), frac('a20c', 0.7, 1.06)];
  const anyAttn = Math.max(...attnLit);
  const greenLit = frac('a21b', 0.28, 0.6);
  const amberLit = frac('a21b', 0.6, 1.14);
  const riskLit = [frac('a21c', 0.4, 0.56), frac('a21c', 0.56, 0.76), 0];
  const chipPulse = frac('a21c', 0.78, 1.1);
  const oppLit = [frac('a22b', 0, 0.36), frac('a22b', 0.36, 0.72), frac('a22b', 0.72, 1.05)];
  const anyOpp = Math.max(...oppLit);
  const pill = env(f, t.pill[0], t.pill[1]);
  // "the whole firm, down to a single client"
  const scopeAt = [0.6, 0.72, 0.8, 0.88].map((x) => c('a19b') + x * d('a19b'));

  const headIdx = HEADS.reduce((acc, [id], i) => (f >= s(id) - 8 ? i : acc), 0);
  const screenIn = enter(f, fps, 4);
  const research = prog(f, t.attn + 20, t.attn + 40);
  const rmCols = [290, 160, 180, 230];

  return (
    <Paper>
      {HEADS.map(([id, text], i) => {
        const from = i === 0 ? 6 : s(id) + 2;
        const out = i < HEADS.length - 1 ? 1 - prog(f, s(HEADS[i + 1][0]) - 14, s(HEADS[i + 1][0]) - 2) : 1;
        return i === headIdx ? (
          <div key={id} style={{position: 'absolute', left: 0, right: 0, top: 48, opacity: out}}>
            <KineticHeadline text={text} size={58} align="center" delay={from} frame={f} />
          </div>
        ) : null;
      })}
      <div style={{position: 'absolute', left: SCREEN.x + 4, top: 136, display: 'flex', gap: 30, opacity: screenIn}}>
        <Tag label="Kavita · Head of Wealth" on />
        <Tag label="Illustrative data" note="Designed mock-up, fictional firm and clients" />
      </div>
      <TopNote text="Research view · Not investment advice" x={1920 - SCREEN.x - SCREEN.w + 4} y={137} align="right" opacity={research} />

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
          opacity: screenIn,
          transform: `translateY(${(1 - screenIn) * 50}px)`,
        }}
      >
        <div style={{position: 'absolute', left: 10, top: 10, width: SCREEN.w, height: SCREEN.h, borderRadius: 18, overflow: 'hidden', background: '#fff'}}>
          <div style={{width: LW, height: LH, transform: `scale(${S})`, transformOrigin: '0 0', position: 'relative', fontFamily: fonts.sans}}>
            <div style={{position: 'absolute', left: 0, top: TOP, width: LW, height: VH, overflow: 'hidden'}}>
              <div style={{position: 'absolute', left: 0, top: 0, width: LW, transform: `translateY(${-scroll}px)`}}>
                <B id="div" at={t.div}>
                  <div style={{position: 'absolute', left: 0, right: 0, top: 30, display: 'flex', alignItems: 'center', gap: 16, fontSize: 13, color: colors.soft}}>
                    <div style={{flex: 1, height: 1, background: colors.rule}} />
                    Wed 18 Nov · 10:30 am
                    <div style={{flex: 1, height: 1, background: colors.rule}} />
                  </div>
                </B>

                <B id="scope" at={t.scope}>
                  <Card>
                    <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16}}>
                      <Label>What this assistant can see</Label>
                      <Src text="Scoped in the Quantcase layer" />
                    </div>
                    <div style={{display: 'flex', alignItems: 'center', gap: 14}}>
                      {[['Whole firm', '140 RMs · 18,600 clients'], ['Region', '4 regions'], ['RM', 'Each book'], ['Client', 'A single client']].map(([a, b], i) => {
                        const k = prog(f, scopeAt[i], scopeAt[i] + 14);
                        return (
                          <React.Fragment key={a}>
                            {i ? <div style={{fontSize: 18, color: colors.soft, opacity: 0.3 + 0.7 * k}}>→</div> : null}
                            <div style={{flex: 1, height: 68, borderRadius: 12, border: `1px solid ${k > 0.5 ? colors.green : colors.rule}`, background: `rgba(226,240,232,${0.7 * k})`, padding: '10px 14px', boxSizing: 'border-box', opacity: 0.45 + 0.55 * k}}>
                              <div style={{fontSize: 17, fontWeight: 600, color: chatInk}}>{a}</div>
                              <div style={{fontSize: 12.5, color: colors.muted, marginTop: 2, whiteSpace: 'nowrap'}}>{b}</div>
                            </div>
                          </React.Fragment>
                        );
                      })}
                    </div>
                  </Card>
                </B>

                {/* turn 1: the business review */}
                <B id="u1" at={send1}>
                  <User text={MSG.u1} />
                </B>
                <B id="tools20" at={t.tools20}>
                  <ToolRows tools={TOOLS_V2.review} f={f} at={t.tools20} />
                </B>
                <B id="khead" at={t.kpis - 6}>
                  <Label>October · whole firm</Label>
                </B>
                <B id="kpis" at={t.kpis}>
                  {KPIS.map((k, i) => {
                    const a = prog(f, t.kpis + i * 10, t.kpis + 18 + i * 10);
                    return (
                      <div key={k.label} style={{position: 'absolute', left: i * 229, top: 0, width: 213, height: H.kpis, background: '#fff', border: `1px solid ${colors.rule}`, borderRadius: 14, padding: '13px 15px', boxSizing: 'border-box', opacity: a, transform: `translateY(${(1 - a) * 12}px)`}}>
                        <div style={{fontSize: 11, fontWeight: 600, letterSpacing: '0.1em', textTransform: 'uppercase', color: colors.soft, whiteSpace: 'nowrap'}}>{k.label}</div>
                        <div style={{fontSize: 28, fontWeight: 600, letterSpacing: '-0.02em', color: chatInk, marginTop: 4}}>{k.big}</div>
                        <div style={{fontSize: 12.5, lineHeight: 1.3, color: colors.muted, marginTop: 1}}>{k.small}</div>
                        <div style={{position: 'absolute', left: 15, bottom: 11}}>
                          <Src text={k.src} />
                        </div>
                      </div>
                    );
                  })}
                </B>
                <B id="ahead" at={t.attn - 6}>
                  <Label>Needs attention</Label>
                </B>
                <B id="attn" at={t.attn}>
                  {ATTENTION.map((r, i) => {
                    const a = prog(f, t.attn + i * 12, t.attn + 16 + i * 12);
                    const lit = attnLit[i];
                    return (
                      <div
                        key={r.chip}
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
                          background: `rgba(246,236,223,${0.75 * lit})`,
                          opacity: a * (1 - 0.5 * anyAttn * (1 - lit)),
                          transform: `translateY(${(1 - a) * 10}px)`,
                        }}
                      >
                        <div style={{width: 18, fontSize: 15, color: colors.soft}}>{i + 1}</div>
                        <div style={{flex: 1, fontSize: 15.5, color: chatInk}}>
                          {r.text}
                          <div style={{marginTop: 3}}>
                            <Src text={r.src} />
                          </div>
                        </div>
                        <ReasonChip text={r.chip} tone={r.tone} />
                      </div>
                    );
                  })}
                </B>

                {/* turn 2: region → RM */}
                <B id="u2" at={send2}>
                  <User text={MSG.u2} />
                </B>
                <B id="tools21" at={t.tools21}>
                  <ToolRows tools={TOOLS_V2.drill} f={f} at={t.tools21} />
                </B>
                <B id="rm" at={t.rm}>
                  <Card>
                    <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8}}>
                      <Label>North region · stopped SIPs, by RM</Label>
                      <Src text="Product systems · CRM" />
                    </div>
                    <Row
                      h={28}
                      style={{borderTop: 'none'}}
                      cells={['RM', 'Stopped SIPs', 'Monthly value', 'Contacted'].map((h, i) => ({w: rmCols[i], node: <span style={{fontSize: 11, fontWeight: 600, letterSpacing: '0.08em', textTransform: 'uppercase', color: colors.soft}}>{h}</span>}))}
                    />
                    {RM_ROWS.map((r, i) => {
                      const good = r.contacted / r.stopped > 0.7;
                      const lit = good ? greenLit : amberLit;
                      const a = prog(f, t.rm + 14 + i * 8, t.rm + 30 + i * 8);
                      const tone = good ? colors.green : AMBER;
                      return (
                        <Row
                          key={r.name}
                          h={44}
                          style={{opacity: a, background: `rgba(${good ? '226,240,232' : '246,236,223'},${0.8 * lit})`, margin: '0 -10px', padding: '0 10px', borderRadius: lit > 0 ? 8 : 0}}
                          cells={[
                            {w: rmCols[0], node: <span style={{fontSize: 16.5, fontWeight: 600, color: chatInk}}>{r.name}</span>},
                            {w: rmCols[1], node: <span style={{fontSize: 15.5, color: chatInk}}>{r.stopped}</span>},
                            {w: rmCols[2], node: <span style={{fontSize: 15.5, color: chatInk}}>{r.value}</span>},
                            {
                              w: rmCols[3],
                              node: (
                                <div style={{display: 'flex', alignItems: 'center', gap: 10}}>
                                  <div style={{width: 70, height: 6, borderRadius: 3, background: '#ECE8E0', overflow: 'hidden'}}>
                                    <div style={{width: `${(r.contacted / r.stopped) * 100 * prog(f, t.rm + 24 + i * 8, t.rm + 50 + i * 8)}%`, height: '100%', background: tone}} />
                                  </div>
                                  <span style={{fontSize: 14.5, fontWeight: 600, color: tone, whiteSpace: 'nowrap'}}>
                                    {r.contacted} of {r.stopped}
                                  </span>
                                </div>
                              ),
                            },
                          ]}
                        />
                      );
                    })}
                    <div style={{position: 'absolute', left: 20, bottom: 14, fontSize: 13, color: colors.soft}}>Top 4 of 31 RMs · 412 stopped SIPs in the region</div>
                  </Card>
                </B>

                {/* turn 3: RM → one client */}
                <B id="u3" at={send3}>
                  <User text={MSG.u3} />
                </B>
                <B id="tools21b" at={t.tools21b}>
                  <ToolRows tools={TOOLS_V2.client} f={f} at={t.tools21b} />
                </B>
                <B id="client" at={t.client}>
                  <Card>
                    <div style={{display: 'flex', alignItems: 'center', gap: 12, marginBottom: 10}}>
                      <div style={{fontSize: 21, fontWeight: 600, color: chatInk, letterSpacing: '-0.01em'}}>{AT_RISK.name}</div>
                      <div style={{fontSize: 14, color: colors.muted, flex: 1}}>{AT_RISK.rm}</div>
                      <span style={{transform: `scale(${1 + 0.1 * chipPulse})`, boxShadow: `0 0 0 ${3 * chipPulse}px rgba(180,70,60,0.18)`, borderRadius: 12, display: 'inline-flex'}}>
                        <ReasonChip text="Attrition risk" tone="red" />
                      </span>
                    </div>
                    {AT_RISK.rows.map((r, i) => (
                      <div key={r.text} style={{display: 'flex', alignItems: 'center', justifyContent: 'space-between', height: 42, borderTop: `1px solid #F0EDE7`, margin: '0 -10px', padding: '0 10px', borderRadius: riskLit[i] > 0 ? 8 : 0, background: `rgba(246,228,225,${0.85 * riskLit[i]})`, opacity: prog(f, t.client + 12 + i * 10, t.client + 28 + i * 10)}}>
                        <span style={{fontSize: 16, color: chatInk}}>{r.text}</span>
                        <Src text={r.src} />
                      </div>
                    ))}
                    <div style={{fontSize: 14.5, color: colors.muted, marginTop: 12, opacity: prog(f, t.client + 50, t.client + 66)}}>{AT_RISK.next}</div>
                  </Card>
                </B>

                {/* turn 4: opportunities */}
                <B id="u4" at={send4}>
                  <User text={MSG.u4} />
                </B>
                <B id="tools22" at={t.tools22}>
                  <ToolRows tools={TOOLS_V2.opps} f={f} at={t.tools22} />
                </B>
                <B id="opps" at={t.opps}>
                  {OPPS.map((o, i) => {
                    const a = prog(f, t.opps + i * 14, t.opps + 18 + i * 14);
                    const lit = oppLit[i];
                    return (
                      <div key={o.kind} style={{position: 'absolute', left: i * 306, top: 0, width: 288, height: H.opps, background: '#fff', border: `1px solid ${lit > 0.5 ? colors.ink : colors.rule}`, borderRadius: 14, padding: '14px 16px', boxSizing: 'border-box', boxShadow: `0 ${14 * lit}px ${30 * lit}px rgba(20,37,57,${0.14 * lit})`, opacity: a * (1 - 0.45 * anyOpp * (1 - lit)), transform: `translateY(${(1 - a) * 12 - 4 * lit}px)`}}>
                        <div style={{fontSize: 11, fontWeight: 600, letterSpacing: '0.08em', textTransform: 'uppercase', color: AMBER}}>{o.kind}</div>
                        <div style={{fontSize: 17.5, fontWeight: 600, lineHeight: 1.25, color: chatInk, marginTop: 8}}>{o.head}</div>
                        {o.lines.map((l) => (
                          <div key={l} style={{fontSize: 13.5, lineHeight: 1.4, color: colors.muted, marginTop: 8}}>
                            {l}
                          </div>
                        ))}
                        <div style={{position: 'absolute', left: 16, bottom: 12}}>
                          <Src text={o.src} />
                        </div>
                      </div>
                    );
                  })}
                </B>
                <B id="oend" at={t.oend}>
                  <div style={{fontSize: 14, color: colors.soft}}>Ideas for review. Suitability is confirmed client by client by the RM.</div>
                </B>

                {/* turn 5: action */}
                <B id="u5" at={send5}>
                  <User text={MSG.u5} />
                </B>
                <B id="done" at={t.done}>
                  <div style={{position: 'absolute', left: 0, top: 0, height: H.done, display: 'flex', alignItems: 'center', gap: 12, background: '#fff', border: `1px solid ${colors.rule}`, borderRadius: 14, padding: '0 18px', ...body}}>
                    <svg width={22} height={22} viewBox="0 0 13 13">
                      <circle cx={6.5} cy={6.5} r={6.5} fill="#E2F0E8" />
                      <path d="M3.6 6.8 L5.7 8.8 L9.5 4.6" stroke={colors.green} strokeWidth={1.5} fill="none" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                    <span>
                      <b>Done.</b> 96 RMs will see their own lists in tomorrow's 9:00 am brief.
                    </span>
                  </div>
                </B>
              </div>
            </div>

            {/* top bar */}
            <div style={{position: 'absolute', left: 0, top: 0, width: LW, height: TOP, borderBottom: `1px solid ${colors.rule}`, background: '#fff', display: 'flex', alignItems: 'center', gap: 14, padding: '0 24px', boxSizing: 'border-box'}}>
              <div style={{fontSize: 17, fontWeight: 600, color: chatInk, flex: 1}}>Claude</div>
              <div style={{display: 'flex', alignItems: 'center', gap: 6, fontSize: 12, fontWeight: 600, color: colors.green, background: '#E2F0E8', borderRadius: 12, padding: '4px 10px', boxShadow: `0 0 0 ${3 * pill}px rgba(31,122,77,0.2)`, transform: `scale(${1 + 0.06 * pill})`}}>
                <span style={{width: 6, height: 6, borderRadius: 6, background: colors.green}} />
                Access: Head of Wealth · whole firm
              </div>
              <div style={{fontSize: 12.5, color: colors.muted}}>Business review</div>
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
              </div>
            </div>
          </div>
        </div>
      </div>
    </Paper>
  );
};
