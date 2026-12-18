import React from 'react';
import {QCMark} from '../components/Brand';
import {KineticHeadline} from '../components/KineticHeadline';
import {env} from '../components/Props';
import {Paper, SceneProps, useSceneFrame} from '../components/Scene';
import {AUDIT} from '../data';
import {Icon} from '../components/Motion';
import {voFrames} from '../script';
import {colors, fonts, prog} from '../theme';

const NW = 400;
const LEFT = [
  {title: 'Your existing CRM', sub: 'Clients · Notes · Account Aggregator', tools: 'clients · follow_ups · household · notes', y: 290},
  {title: 'Your existing research tool', sub: 'Mutual fund research', tools: 'fund_view', y: 440},
  {title: 'Product shelf and databases', sub: 'Funds · Insurance · Deposits · House view', tools: 'shelf · deposits · sip_status · policies', y: 590},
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
const C = {y: 388, h: 200};
const CY = C.y + C.h / 2;
const RAW = 'PAN ABCPK1234F · +91 98100 12345';
const MASKED = 'PAN ••••••234F · +91 ••••• ••345';

/** A11 + A12: one diagram. Their systems, the Quantcase layer, the assistants; then who controls the data. */
/** A17's first tile (Ananya's desk), so the Claude node can become it across the cut. */
const TILE_ME = {x: 829, y: 346, w: 122, h: 78};

export const DiagramScene: React.FC<SceneProps> = ({cues, dur, variant}) => {
  const f = useSceneFrame();
  const c = (id: string) => cues[id] ?? 0;
  // the short cut (PROMPT-short.md) runs S10–S11 on its own cues; the audit log, blocked request and tool-name ride are dropped
  const short = variant === 'short';
  const s12 = cues[short ? '@s11' : '@a16'] ?? 0;
  const at = (id: string, x: number) => c(id) + Math.round(x * voFrames(id));

  const t = short
    ? {
        label: c('s10a') + 4,
        left: [c('s10a') + 12, c('s10a') + 20, c('s10a') + 28],
        centre: c('s10a') + 44,
        lines: c('s10a') + 56,
        right: c('s10a') + 66,
        dot: [c('s10b') + 4, c('s10b') + 34, c('s10b') + 64],
        dotPause: 4,
        tools: c('s10b') + 30,
        research: at('s10b', 0.4), // "Quantcase's own research"
        researchEnd: at('s10b', 0.68) - 6,
        models: [0.68, 0.77, 0.9].map((x) => at('s10b', x)), // Claude, ChatGPT, the next model
        morph: c('s10a') + voFrames('s10a') + 4,
        bound: c('s11a') + 2,
        boundLen: 20,
        tags: [c('s11a') + 6, at('s11a', 0.58), at('s11a', 0.9)], // "each RM", "logged", "masked"
        rec: [at('s11a', 0.62), c('s11a') + voFrames('s11a') + 20],
        recEnd: 99999,
        req: -9999,
        log: [-9999, -9999, -9999],
      }
    : {
    label: c('a15a') + 8,
    left: [c('a15a') + 92, c('a15a') + 150, c('a15a') + 196],
    centre: c('a15b') + 4,
    lines: c('a15b') + 30,
    right: c('a15b') + 62,
    dot: [c('a15b') + 106, c('a15b') + 168, c('a15b') + 232],
    tools: c('a15b') + 150,
    research: c('a15c') + 8,
    models: [c('a15d') + 22, c('a15d') + 58, c('a15d') + 92],
    morph: c('a15d') + voFrames('a15d') + 14,
    bound: c('a16a') + 6,
    tags: [c('a16a') + 30, c('a16a') + 122, c('a16b') + 96],
    rec: [c('a16b') + 20, c('a16b') + 170],
    req: c('a16a') + 20,
    log: [c('a16a') + 16, c('a16a') + 58, c('a16a') + 122],
    dotPause: 6,
    researchEnd: c('a15d') - 6,
    boundLen: 40,
    recEnd: c('a16b') + 170 + 70,
  };
  // the request for another RM's client: out to the boundary, refused, back
  const reqOut = prog(f, t.req, t.req + 30);
  const reqBack = prog(f, t.req + 32, t.req + 56);
  const reqO = short ? 0 : env(f, t.req - 6, t.req + 70);
  const reqX = 1470 - (1470 - 1214) * reqOut + 90 * reqBack;
  const refused = env(f, t.req + 30, t.req + 130);
  // G6 (v1 only): the Claude node becomes the first tile of A17's floor
  const handoff = variant === 'v1' || short ? prog(f, dur - 44, dur - 14) : 0;
  const drift = 1 + 0.018 * prog(f, 0, dur);
  const flowOff = -f * 0.7;

  const node = (a: number, lit = 0): React.CSSProperties => ({
    position: 'absolute',
    background: colors.cardLight,
    border: `1px solid ${lit > 0.5 ? colors.ink : colors.rule}`,
    borderRadius: 14,
    boxShadow: `0 ${10 + 14 * lit}px ${28 + 24 * lit}px rgba(20,37,57,${0.07 + 0.08 * lit})`,
    boxSizing: 'border-box',
    fontFamily: fonts.sans,
    opacity: a,
    transform: `translateY(${(1 - a) * 16}px)`,
  });

  const lineP = prog(f, t.lines, t.lines + 34);
  const rightP = prog(f, t.right, t.right + 30);
  // the question travels Claude → layer → CRM, then the answer comes back
  const out = prog(f, t.dot[0], t.dot[1]);
  const back = prog(f, t.dot[1] + t.dotPause, t.dot[2]);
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
  const dotOn = (out > 0 && out < 1) || (back > 0 && back < 1) || (out >= 1 && back <= 0 && f < t.dot[1] + t.dotPause + 2);

  const morph = prog(f, t.morph - 12, t.morph);
  const in12 = f >= s12 - 6;
  const bound = prog(f, t.bound, t.bound + t.boundLen);
  const rec = prog(f, t.rec[0], t.rec[1]);
  const recO = env(f, t.rec[0] - 10, t.recEnd);
  // characters mask one by one while the record crosses the Quantcase layer
  const maskP = Math.min(1, Math.max(0, (rec - 0.36) / 0.26));
  const recText = RAW.split('').map((ch, i) => (i / RAW.length < maskP ? MASKED[i] : ch)).join('');
  const researchLit = env(f, t.research + 10, t.researchEnd);

  return (
    <Paper>
      <div style={{position: 'absolute', inset: 0, opacity: 1 - handoff, transform: `scale(${drift})`}}>
      <div style={{position: 'absolute', left: 0, right: 0, top: 74, opacity: 1 - morph}}>
        <KineticHeadline text="Your systems. *Untouched.*" size={72} align="center" delay={8} frame={f} />
      </div>
      {!in12 ? (
        <div style={{position: 'absolute', left: 0, right: 0, top: 74}}>
          <KineticHeadline text="No migration. *No new dashboard.*" size={72} align="center" delay={t.morph} frame={f} />
        </div>
      ) : null}
      {in12 ? (
        <div style={{position: 'absolute', left: 0, right: 0, top: 74}}>
          <KineticHeadline text="Your data. *Your rules.*" size={72} align="center" delay={s12 + 4} frame={f} />
        </div>
      ) : null}
      {f < s12 + 10 && f >= s12 - 20 ? <div style={{position: 'absolute', left: 0, right: 0, top: 60, height: 110, background: colors.paper, opacity: env(f, s12 - 20, s12 + 10)}} /> : null}

      <svg width={1920} height={1080} style={{position: 'absolute', inset: 0}}>
        {/* control boundary (A12) */}
        <rect x={110} y={226} width={1090} height={590} rx={26} fill="none" stroke={colors.gold} strokeWidth={2} strokeDasharray="10 8" opacity={0.9 * bound} style={{strokeDashoffset: flowOff}} />
        {LEFT.map((n, i) => (
          <line key={n.title} x1={LX + NW} y1={n.y + 58} x2={LX + NW + (CX - LX - NW) * lineP} y2={n.y + 58 + (CY - n.y - 58) * lineP} stroke={colors.ink} strokeWidth={1.5} strokeDasharray="7 6" style={{strokeDashoffset: flowOff}} opacity={0.4 * prog(f, t.left[i], t.left[i] + 10)} />
        ))}
        {RIGHT.map((n) => (
          <line key={n.title} x1={CX + NW} y1={CY} x2={CX + NW + (RX - CX - NW) * rightP} y2={CY + (n.y + 42 - CY) * rightP} stroke={colors.ink} strokeWidth={1.5} strokeDasharray="7 6" style={{strokeDashoffset: flowOff}} opacity={0.4} />
        ))}
        <line x1={CX + NW / 2} y1={690} x2={CX + NW / 2} y2={690 - (690 - C.y - C.h) * prog(f, t.research + 10, t.research + 34)} stroke={colors.ink} strokeWidth={1.5} strokeDasharray="7 6" style={{strokeDashoffset: -flowOff}} opacity={0.4} />
        {dotOn ? <circle cx={dot.x} cy={dot.y} r={8} fill={colors.gold} /> : null}
        {back > 0 && back < 1 && !short ? <text x={dot.x + 14} y={dot.y - 14} fontFamily={fonts.mono} fontSize={16} fill="#9A6A36">crm.clients ✓</text> : null}
        {/* the CRM node pulses when the question reaches it */}
        {f > t.dot[1] - 4 && f < t.dot[1] + 26 ? <rect x={LX - 10 * prog(f, t.dot[1] - 4, t.dot[1] + 26)} y={LEFT[0].y - 10 * prog(f, t.dot[1] - 4, t.dot[1] + 26)} width={NW + 20 * prog(f, t.dot[1] - 4, t.dot[1] + 26)} height={116 + 20 * prog(f, t.dot[1] - 4, t.dot[1] + 26)} rx={18} fill="none" stroke={colors.gold} strokeWidth={2} opacity={1 - prog(f, t.dot[1] - 4, t.dot[1] + 26)} /> : null}
      </svg>

      <div style={{position: 'absolute', left: LX, top: 246, fontFamily: fonts.sans, fontSize: 14, fontWeight: 600, letterSpacing: '0.14em', color: colors.soft, opacity: prog(f, t.label, t.label + 16)}}>YOUR FIRM</div>
      <div style={{position: 'absolute', left: RX, top: 274, fontFamily: fonts.sans, fontSize: 14, fontWeight: 600, letterSpacing: '0.14em', color: colors.soft, opacity: prog(f, t.right, t.right + 16)}}>ASSISTANTS</div>

      {LEFT.map((n, i) => {
        const a = prog(f, t.left[i], t.left[i] + 18);
        return (
          <div key={n.title} style={{...node(a), left: LX, top: n.y, width: NW, height: 116, padding: '16px 22px'}}>
            <div style={{fontSize: n.title.length > 20 ? 23 : 28, fontWeight: 600, color: colors.ink, letterSpacing: '-0.02em', lineHeight: 1.15}}>{n.title}</div>
            <div style={{fontSize: 16, color: colors.muted, marginTop: 4}}>{n.sub}</div>
            <div style={{fontFamily: fonts.mono, fontSize: 13, color: colors.soft, marginTop: 8, opacity: prog(f, t.tools + i * 10, t.tools + 16 + i * 10)}}>{n.tools}</div>
          </div>
        );
      })}

      {(() => {
        const a = prog(f, t.centre, t.centre + 20);
        return (
          <div style={{...node(a, 1), left: CX, top: C.y, width: NW, height: C.h, padding: '22px 26px'}}>
            <div style={{display: 'flex', alignItems: 'center', gap: 12}}>
              <QCMark size={46} frame={f} start={t.centre + 4} />
              <div style={{fontSize: 27, fontWeight: 600, color: colors.ink, letterSpacing: '-0.025em'}}>Quantcase Enterprise</div>
            </div>
            <div style={{fontFamily: fonts.mono, fontSize: 17, color: colors.muted, marginTop: 6}}>MCP layer</div>
            <div style={{display: 'flex', flexWrap: 'wrap', gap: 6, marginTop: 12}}>
              {['Scoped to each RM', 'Every request logged', 'Sensitive fields masked'].map((x, i) => {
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
        const a = prog(f, t.research, t.research + 20);
        return (
          <div style={{...node(a, researchLit), left: CX, top: 690, width: NW, height: 100, padding: '16px 22px'}}>
            <div style={{fontSize: 24, fontWeight: 600, color: colors.ink, letterSpacing: '-0.02em'}}>Quantcase research</div>
            <div style={{fontSize: 15, color: colors.muted, marginTop: 4}}>Equities · Mutual funds · SIFs, from the ground up</div>
          </div>
        );
      })()}

      {RIGHT.map((n, i) => {
        const a = prog(f, t.right + 8 + i * 10, t.right + 28 + i * 10);
        const lit = env(f, t.models[i], (t.models[i + 1] ?? t.models[2] + 44) + 6);
        if (i === 0 && handoff > 0) return null;
        return (
          <div key={n.title} style={{...node(a, lit), left: RX, top: n.y, width: RW, height: 84, padding: '0 24px', display: 'flex', alignItems: 'center', borderStyle: i === 2 ? 'dashed' : 'solid', borderColor: i === 2 ? colors.soft : lit > 0.5 ? colors.ink : colors.rule}}>
            <div style={{fontSize: 28, fontWeight: 600, color: i === 2 ? colors.muted : colors.ink, letterSpacing: '-0.02em'}}>{n.title}</div>
            <div style={{marginLeft: 'auto', display: 'flex', alignItems: 'center', gap: 6, fontSize: 14, fontWeight: 600, color: colors.green, opacity: i === 2 ? 0 : prog(f, t.models[i] + 6, t.models[i] + 20)}}>
              <svg width={18} height={18} viewBox="0 0 18 18"><circle cx={9} cy={9} r={9} fill="#E2F0E8" /><path d="M5 9.5 L8 12 L13 6" stroke={colors.green} strokeWidth={1.8} fill="none" strokeLinecap="round" strokeLinejoin="round" /></svg>
              connected
            </div>
          </div>
        );
      })}

      <div style={{position: 'absolute', left: 140, top: 214, fontFamily: fonts.sans, fontSize: 14, fontWeight: 600, letterSpacing: '0.12em', color: '#9A6A36', background: colors.paper, padding: '0 12px', opacity: prog(f, t.bound + 24, t.bound + 44)}}>INSIDE YOUR CONTROL</div>

      {/* a lock closes on the boundary */}
      <div style={{position: 'absolute', left: 1148, top: 204, width: 44, height: 44, borderRadius: 22, background: colors.paper, display: 'flex', alignItems: 'center', justifyContent: 'center', opacity: prog(f, t.bound + 24, t.bound + 40)}}>
        <svg width={30} height={30} viewBox="0 0 24 24" fill="none">
          <path d="M6 11 H18 V20 H6 Z" stroke="#9A6A36" strokeWidth={1.8} strokeLinejoin="round" />
          <path d={`M9 11 V${8 - 3 * (1 - prog(f, t.bound + 40, t.bound + 56))} A3 3 0 0 1 15 ${8 - 3 * (1 - prog(f, t.bound + 40, t.bound + 56))} V11`} stroke="#9A6A36" strokeWidth={1.8} strokeLinecap="round" transform={`translate(0 ${-3 * (1 - prog(f, t.bound + 40, t.bound + 56))})`} />
        </svg>
      </div>

      {/* a request for another RM's client is refused at the boundary */}
      {reqO > 0 ? (
        <>
          <div style={{position: 'absolute', left: reqX, top: 236, opacity: reqO, display: 'flex', alignItems: 'center', gap: 8, fontFamily: fonts.mono, fontSize: 16, color: colors.ink, background: colors.cardLight, border: `1px solid ${refused > 0.5 ? colors.red : colors.rule}`, borderRadius: 10, padding: '7px 12px', boxShadow: '0 10px 24px rgba(20,37,57,0.10)', whiteSpace: 'nowrap'}}>
            crm.clients · another RM's client
          </div>
          <div style={{position: 'absolute', left: 1214, top: 280, opacity: refused, display: 'flex', alignItems: 'center', gap: 6, fontFamily: fonts.sans, fontSize: 15, fontWeight: 700, color: colors.red, background: '#F7E4E1', borderRadius: 8, padding: '4px 10px'}}>
            <Icon name="lock" size={15} color={colors.red} width={2} /> Not in scope
          </div>
        </>
      ) : null}

      {/* the request log */}
      {in12 && !short ? (
        <div style={{position: 'absolute', left: RX, top: 712, width: 420, fontFamily: fonts.mono, fontSize: 14.5, opacity: prog(f, t.log[0] - 10, t.log[0] + 6)}}>
          <div style={{fontFamily: fonts.sans, fontSize: 14, fontWeight: 600, letterSpacing: '0.14em', color: colors.soft, marginBottom: 8}}>REQUEST LOG</div>
          {AUDIT.map((l, i) => {
            const k = prog(f, t.log[i], t.log[i] + 14);
            return (
              <div key={l.time} style={{display: 'flex', gap: 10, height: 26, alignItems: 'center', opacity: k, transform: `translateY(${(1 - k) * 8}px)`, color: colors.muted, whiteSpace: 'nowrap'}}>
                <span>{l.time}</span>
                <span>ananya</span>
                <span style={{color: colors.ink}}>{l.tool}</span>
                <span style={{marginLeft: 'auto', fontWeight: 600, color: l.result === 'allowed' ? colors.green : colors.red}}>{l.result}</span>
              </div>
            );
          })}
        </div>
      ) : null}

      {/* a sample record crosses the layer and arrives masked */}
      {recO > 0 ? (
        <div style={{position: 'absolute', left: LX + (RX - LX - 30) * rec, top: 858, opacity: recO, fontFamily: fonts.mono, fontSize: 19, color: maskP >= 1 ? colors.green : colors.ink, background: colors.cardLight, border: `1px solid ${maskP >= 1 ? colors.green : colors.rule}`, borderRadius: 10, padding: '10px 16px', boxShadow: '0 12px 30px rgba(20,37,57,0.10)', whiteSpace: 'nowrap'}}>
          {recText}
        </div>
      ) : null}
      </div>

      {handoff > 0 ? (
        <div
          style={{
            position: 'absolute',
            left: RX + (TILE_ME.x - RX) * handoff,
            top: RIGHT[0].y + (TILE_ME.y - RIGHT[0].y) * handoff,
            width: RW + (TILE_ME.w - RW) * handoff,
            height: 84 + (TILE_ME.h - 84) * handoff,
            borderRadius: 14 - 4 * handoff,
            background: colors.cardLight,
            border: `1px solid ${handoff > 0.5 ? colors.gold : colors.ink}`,
            boxShadow: '0 8px 20px rgba(20,37,57,0.08)',
            fontFamily: fonts.sans,
            display: 'flex',
            alignItems: 'center',
            padding: '0 24px',
            boxSizing: 'border-box',
            overflow: 'hidden',
          }}
        >
          <div style={{fontSize: 28, fontWeight: 600, color: colors.ink, letterSpacing: '-0.02em', opacity: 1 - prog(f, dur - 44, dur - 30), whiteSpace: 'nowrap'}}>Claude</div>
        </div>
      ) : null}
    </Paper>
  );
};
