import React from 'react';
import {QCMark} from '../components/Brand';
import {KineticHeadline} from '../components/KineticHeadline';
import {Icon} from '../components/Motion';
import {env} from '../components/Props';
import {Paper, SceneProps, cueOf, useSceneFrame} from '../components/Scene';
import {AUDIT} from '../data';
import {voFrames} from '../script';
import {colors, fonts, prog} from '../theme';

const NW = 400;
const LEFT = [
  {title: 'Your call log', sub: 'Calls · Levels · Rationale', tools: 'calls.open · calls.history · calls.recipients', y: 290},
  {title: 'Your client database', sub: 'Plans · Risk profiles · Questions', tools: 'clients.book · clients.messages', y: 440},
  {title: 'Your compliance records', sub: 'Disclosures · Approvals · Audit', tools: 'compliance.disclosures · approvals', y: 590},
];
const RIGHT = [
  {title: 'Claude', y: 318},
  {title: 'ChatGPT', y: 458},
  {title: 'Your next model', y: 598},
];
const LX = 150;
const CX = 760;
const RX = 1420;
const RW = 350;
const C = {y: 380, h: 220};
const CY = C.y + C.h / 2;
const TAGS = ['Scoped to each analyst', 'Every request logged', 'Nothing sent without approval'];

/** r7: their systems, the Quantcase layer and the terminal, the assistants; then who controls what. */
export const DiagramScene: React.FC<SceneProps> = ({cues, dur}) => {
  const f = useSceneFrame();
  const cue = cueOf(cues);
  const a = cue('r7a', 12);
  const b = cue('r7b', 330);
  const ad = voFrames('r7a');
  const bd = voFrames('r7b');

  const t = {
    label: a + 4,
    left: [a + 10, a + 26, a + 42],
    centre: a + Math.round(0.3 * ad),
    lines: a + Math.round(0.3 * ad) + 20,
    right: a + Math.round(0.3 * ad) + 40,
    dot: [a + Math.round(0.3 * ad) + 70, a + Math.round(0.3 * ad) + 110, a + Math.round(0.3 * ad) + 150],
    tools: a + Math.round(0.3 * ad) + 110,
    research: a + Math.round(0.74 * ad),
    morph: a + ad + 12,
    bound: b + 4,
    tags: [b + 14, b + Math.round(0.42 * bd), b + Math.round(0.72 * bd)],
    req: b + 30,
    log: [b + 20, b + 60, b + Math.round(0.72 * bd) + 10],
  };
  const reqOut = prog(f, t.req, t.req + 30);
  const reqBack = prog(f, t.req + 32, t.req + 56);
  const reqO = env(f, t.req - 6, t.req + 80);
  const reqX = 1470 - (1470 - 1214) * reqOut + 90 * reqBack;
  const refused = env(f, t.req + 30, t.req + 140);
  const drift = 1 + 0.018 * prog(f, 0, dur);
  const flowOff = -f * 0.7;

  const node = (o: number, lit = 0): React.CSSProperties => ({
    position: 'absolute',
    background: colors.cardLight,
    border: `1px solid ${lit > 0.5 ? colors.ink : colors.rule}`,
    borderRadius: 14,
    boxShadow: `0 ${10 + 14 * lit}px ${28 + 24 * lit}px rgba(20,37,57,${0.07 + 0.08 * lit})`,
    boxSizing: 'border-box',
    fontFamily: fonts.sans,
    opacity: o,
    transform: `translateY(${(1 - o) * 16}px)`,
  });

  const lineP = prog(f, t.lines, t.lines + 34);
  const rightP = prog(f, t.right, t.right + 30);
  const out = prog(f, t.dot[0], t.dot[1]);
  const back = prog(f, t.dot[1] + 6, t.dot[2]);
  const path = [
    {x: RX, y: RIGHT[0].y + 42},
    {x: CX + NW, y: CY},
    {x: CX, y: CY},
    {x: LX + NW, y: LEFT[0].y + 58},
  ];
  const along = (p: number) => {
    const seg = Math.min(2, Math.floor(p * 3));
    const k = p * 3 - seg;
    return {x: path[seg].x + (path[seg + 1].x - path[seg].x) * k, y: path[seg].y + (path[seg + 1].y - path[seg].y) * k};
  };
  const dot = back > 0 ? along(1 - back) : along(out);
  const dotOn = (out > 0 && out < 1) || (back > 0 && back < 1) || (out >= 1 && back <= 0 && f < t.dot[1] + 8);

  const morph = prog(f, t.morph - 12, t.morph);
  const inCtl = f >= b - 6;
  const bound = prog(f, t.bound, t.bound + 40);
  const researchLit = env(f, t.research + 10, b - 20);

  return (
    <Paper>
      <div style={{position: 'absolute', inset: 0, transform: `scale(${drift})`}}>
        <div style={{position: 'absolute', left: 0, right: 0, top: 74, opacity: 1 - morph}}>
          <KineticHeadline text="Your systems. *Untouched.*" size={72} align="center" delay={8} frame={f} />
        </div>
        {!inCtl ? (
          <div style={{position: 'absolute', left: 0, right: 0, top: 74}}>
            <KineticHeadline text="No migration. *No new dashboard.*" size={72} align="center" delay={t.morph} frame={f} />
          </div>
        ) : (
          <div style={{position: 'absolute', left: 0, right: 0, top: 74}}>
            <KineticHeadline text="Your data. *Your rules.*" size={72} align="center" delay={b - 2} frame={f} />
          </div>
        )}

        <svg width={1920} height={1080} style={{position: 'absolute', inset: 0}}>
          <rect x={110} y={226} width={1090} height={590} rx={26} fill="none" stroke={colors.gold} strokeWidth={2} strokeDasharray="10 8" opacity={0.9 * bound} style={{strokeDashoffset: flowOff}} />
          {LEFT.map((n, i) => (
            <line key={n.title} x1={LX + NW} y1={n.y + 58} x2={LX + NW + (CX - LX - NW) * lineP} y2={n.y + 58 + (CY - n.y - 58) * lineP} stroke={colors.ink} strokeWidth={1.5} strokeDasharray="7 6" style={{strokeDashoffset: flowOff}} opacity={0.4 * prog(f, t.left[i], t.left[i] + 10)} />
          ))}
          {RIGHT.map((n) => (
            <line key={n.title} x1={CX + NW} y1={CY} x2={CX + NW + (RX - CX - NW) * rightP} y2={CY + (n.y + 42 - CY) * rightP} stroke={colors.ink} strokeWidth={1.5} strokeDasharray="7 6" style={{strokeDashoffset: flowOff}} opacity={0.4} />
          ))}
          <line x1={CX + NW / 2} y1={700} x2={CX + NW / 2} y2={700 - (700 - C.y - C.h) * prog(f, t.research + 10, t.research + 34)} stroke={colors.ink} strokeWidth={1.5} strokeDasharray="7 6" style={{strokeDashoffset: -flowOff}} opacity={0.4} />
          {dotOn ? <circle cx={dot.x} cy={dot.y} r={8} fill={colors.gold} /> : null}
          {back > 0 && back < 1 ? (
            <text x={dot.x + 14} y={dot.y - 14} fontFamily={fonts.mono} fontSize={16} fill="#9A6A36">
              calls.open ✓
            </text>
          ) : null}
        </svg>

        <div style={{position: 'absolute', left: LX, top: 246, fontFamily: fonts.sans, fontSize: 14, fontWeight: 600, letterSpacing: '0.14em', color: colors.soft, opacity: prog(f, t.label, t.label + 16)}}>YOUR FIRM</div>
        <div style={{position: 'absolute', left: RX, top: 274, fontFamily: fonts.sans, fontSize: 14, fontWeight: 600, letterSpacing: '0.14em', color: colors.soft, opacity: prog(f, t.right, t.right + 16)}}>ASSISTANTS</div>

        {LEFT.map((n, i) => {
          const o = prog(f, t.left[i], t.left[i] + 18);
          return (
            <div key={n.title} style={{...node(o), left: LX, top: n.y, width: NW, height: 116, padding: '16px 22px'}}>
              <div style={{fontSize: 25, fontWeight: 600, color: colors.ink, letterSpacing: '-0.02em', lineHeight: 1.15}}>{n.title}</div>
              <div style={{fontSize: 16, color: colors.muted, marginTop: 4}}>{n.sub}</div>
              <div style={{fontFamily: fonts.mono, fontSize: 13, color: colors.soft, marginTop: 8, opacity: prog(f, t.tools + i * 10, t.tools + 16 + i * 10)}}>{n.tools}</div>
            </div>
          );
        })}

        {(() => {
          const o = prog(f, t.centre, t.centre + 20);
          return (
            <div style={{...node(o, 1), left: CX, top: C.y, width: NW, height: C.h, padding: '22px 26px'}}>
              <div style={{display: 'flex', alignItems: 'center', gap: 12}}>
                <QCMark size={46} frame={f} start={t.centre + 4} />
                <div style={{fontSize: 27, fontWeight: 600, color: colors.ink, letterSpacing: '-0.025em'}}>Quantcase Enterprise</div>
              </div>
              <div style={{fontFamily: fonts.mono, fontSize: 17, color: colors.muted, marginTop: 6}}>MCP layer</div>
              <div style={{display: 'flex', flexWrap: 'wrap', gap: 6, marginTop: 12}}>
                {TAGS.map((x, i) => {
                  const k = prog(f, t.tags[i], t.tags[i] + 16);
                  return (
                    <div key={x} style={{fontSize: 13, fontWeight: 600, color: colors.green, background: '#E2F0E8', borderRadius: 10, padding: '4px 9px', opacity: k, transform: `translateY(${(1 - k) * 6}px)`}}>
                      {x}
                    </div>
                  );
                })}
              </div>
            </div>
          );
        })()}

        {(() => {
          const o = prog(f, t.research, t.research + 20);
          return (
            <div style={{...node(o, researchLit), left: CX, top: 700, width: NW, height: 100, padding: '16px 22px'}}>
              <div style={{fontSize: 24, fontWeight: 600, color: colors.ink, letterSpacing: '-0.02em'}}>Quantcase terminal</div>
              <div style={{fontSize: 15, color: colors.muted, marginTop: 4}}>MOD · Technicals · Evidence from filings</div>
            </div>
          );
        })()}

        {RIGHT.map((n, i) => {
          const o = prog(f, t.right + 8 + i * 10, t.right + 28 + i * 10);
          return (
            <div key={n.title} style={{...node(o), left: RX, top: n.y, width: RW, height: 84, padding: '0 24px', display: 'flex', alignItems: 'center', borderStyle: i === 2 ? 'dashed' : 'solid', borderColor: i === 2 ? colors.soft : colors.rule}}>
              <div style={{fontSize: 28, fontWeight: 600, color: i === 2 ? colors.muted : colors.ink, letterSpacing: '-0.02em'}}>{n.title}</div>
            </div>
          );
        })}

        <div style={{position: 'absolute', left: 140, top: 214, fontFamily: fonts.sans, fontSize: 14, fontWeight: 600, letterSpacing: '0.12em', color: '#9A6A36', background: colors.paper, padding: '0 12px', opacity: prog(f, t.bound + 24, t.bound + 44)}}>INSIDE YOUR CONTROL</div>
        <div style={{position: 'absolute', left: 1148, top: 204, width: 44, height: 44, borderRadius: 22, background: colors.paper, display: 'flex', alignItems: 'center', justifyContent: 'center', opacity: prog(f, t.bound + 24, t.bound + 40)}}>
          <Icon name="lock" size={30} color="#9A6A36" width={1.8} />
        </div>

        {/* a request for another analyst's clients is refused at the boundary */}
        {reqO > 0 ? (
          <>
            <div style={{position: 'absolute', left: reqX, top: 236, opacity: reqO, fontFamily: fonts.mono, fontSize: 16, color: colors.ink, background: colors.cardLight, border: `1px solid ${refused > 0.5 ? colors.red : colors.rule}`, borderRadius: 10, padding: '7px 12px', boxShadow: '0 10px 24px rgba(20,37,57,0.10)', whiteSpace: 'nowrap'}}>
              clients.book · another analyst's clients
            </div>
            <div style={{position: 'absolute', left: 1214, top: 280, opacity: refused, display: 'flex', alignItems: 'center', gap: 6, fontFamily: fonts.sans, fontSize: 15, fontWeight: 700, color: colors.red, background: '#F7E4E1', borderRadius: 8, padding: '4px 10px'}}>
              <Icon name="lock" size={15} color={colors.red} width={2} /> Not in scope
            </div>
          </>
        ) : null}

        {inCtl ? (
          <div style={{position: 'absolute', left: RX, top: 712, width: 440, fontFamily: fonts.mono, fontSize: 14.5, opacity: prog(f, t.log[0] - 10, t.log[0] + 6)}}>
            <div style={{fontFamily: fonts.sans, fontSize: 14, fontWeight: 600, letterSpacing: '0.14em', color: colors.soft, marginBottom: 8}}>REQUEST LOG</div>
            {AUDIT.map((l, i) => {
              const k = prog(f, t.log[i], t.log[i] + 14);
              return (
                <div key={l.time} style={{display: 'flex', gap: 10, height: 26, alignItems: 'center', opacity: k, transform: `translateY(${(1 - k) * 8}px)`, color: colors.muted, whiteSpace: 'nowrap'}}>
                  <span>{l.time}</span>
                  <span>ishaan</span>
                  <span style={{color: colors.ink}}>{l.tool}</span>
                  <span style={{marginLeft: 'auto', fontWeight: 600, color: l.result === 'allowed' ? colors.green : colors.red}}>{l.result}</span>
                </div>
              );
            })}
          </div>
        ) : null}
      </div>
    </Paper>
  );
};
