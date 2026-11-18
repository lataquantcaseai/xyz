import React from 'react';
import {QCMark} from '../components/Brand';
import {ReasonChip} from '../components/ChatParts';
import {KineticHeadline} from '../components/KineticHeadline';
import {TypingDots} from '../components/Motion';
import {env} from '../components/Props';
import {Paper, SceneProps, cueOf, useSceneFrame} from '../components/Scene';
import {Tag} from '../components/Tag';
import {FIRM} from '../data';
import {voFrames} from '../script';
import {colors, fonts, prog} from '../theme';

const COLS = 8;
const ROWS = 4;
const W = 100;
const H = 66;
const GX = 14;
const GY = 14;
const X0 = 130;
const Y0 = 250;
const GRID_W = COLS * W + (COLS - 1) * GX;
const PANEL = {x: 1110, y: 250, w: 680, h: 500};

/** r6: one analyst becomes a floor of analysts over one layer; the Head of Research sees the whole desk. */
export const S6Firm: React.FC<SceneProps> = ({cues}) => {
  const f = useSceneFrame();
  const a = cueOf(cues)('r6a', 12);
  const d = voFrames('r6a');
  const me = COLS + 3;
  const bar = prog(f, a + 40, a + 70);
  const panel = prog(f, a + d * 0.38, a + d * 0.38 + 24);
  // "stale calls, falling scores, and analysts who disagree"
  const at = [0.66, 0.77, 0.88].map((x) => a + x * d);
  return (
    <Paper>
      <div style={{position: 'absolute', left: 0, right: 0, top: 74}}>
        <KineticHeadline text="One layer. *Every analyst.*" size={72} align="center" delay={8} frame={f} />
      </div>
      <Tag label="Illustrative data" note="Fictional firm" style={{position: 'absolute', left: X0, top: 196, opacity: prog(f, 4, 20)}} />
      {Array.from({length: COLS * ROWS}, (_, i) => {
        const col = i % COLS;
        const row = Math.floor(i / COLS);
        const dist = Math.abs(col - 3) + Math.abs(row - 1);
        const s = i === me ? prog(f, 0, 12) : prog(f, a + 6 + dist * 7, a + 22 + dist * 7);
        const live = (i * 7) % 3 === 0 && i !== me;
        const t0 = a + 60 + dist * 12;
        const typing = live && f >= t0 && f < t0 + 24;
        const reply = live ? prog(f, t0 + 24, t0 + 40) : 0;
        return (
          <div key={i} style={{position: 'absolute', left: X0 + col * (W + GX), top: Y0 + row * (H + GY), width: W, height: H, borderRadius: 10, background: colors.cardLight, border: `${i === me ? 2 : 1}px solid ${i === me ? colors.gold : colors.rule}`, boxShadow: '0 8px 20px rgba(20,37,57,0.06)', opacity: s, transform: `scale(${0.9 + 0.1 * s})`, padding: 9, boxSizing: 'border-box'}}>
            <div style={{width: 56 + ((i * 13) % 20), height: 6, borderRadius: 3, background: '#E6E2DA'}} />
            <div style={{width: 40 + ((i * 7) % 26), height: 6, borderRadius: 3, background: '#EFECE6', marginTop: 6}} />
            <div style={{position: 'relative', height: 12, borderRadius: 6, border: `1px solid ${colors.rule}`, marginTop: 9}}>
              {typing ? <TypingDots f={f} size={4} color={colors.soft} style={{position: 'absolute', left: 6, top: 3}} /> : null}
              {reply > 0 ? <div style={{position: 'absolute', left: 4, top: 3, height: 4, borderRadius: 2, width: `${70 * reply}%`, background: colors.gold, opacity: 0.7}} /> : null}
            </div>
          </div>
        );
      })}
      {i18nLabel(f, a)}
      <div style={{position: 'absolute', left: X0, top: Y0 + ROWS * (H + GY) + 24, width: GRID_W, height: 128, borderRadius: 20, background: colors.ink, boxShadow: '0 30px 70px rgba(20,37,57,0.28)', opacity: bar, transform: `translateY(${(1 - bar) * 30}px)`, fontFamily: fonts.sans, color: '#fff', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 8}}>
        <div style={{display: 'flex', alignItems: 'center', gap: 12, fontSize: 32, fontWeight: 600, letterSpacing: '-0.02em'}}>
          <QCMark size={46} frame={f} start={a + 48} color="#FFFFFF" />
          Quantcase Enterprise
        </div>
        <div style={{fontSize: 20, color: 'rgba(255,255,255,0.72)'}}>{FIRM.analysts} analysts · one layer</div>
      </div>

      {/* the Head of Research */}
      <div style={{position: 'absolute', left: PANEL.x, top: PANEL.y, width: PANEL.w, height: PANEL.h, borderRadius: 22, background: colors.cardLight, border: `1px solid ${colors.rule}`, boxShadow: '0 40px 90px rgba(20,37,57,0.18)', padding: '26px 30px', boxSizing: 'border-box', fontFamily: fonts.sans, opacity: panel, transform: `translateX(${(1 - panel) * 40}px)`}}>
        <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center'}}>
          <div style={{fontSize: 18, fontWeight: 600, color: colors.ink}}>Claude</div>
          <div style={{display: 'flex', alignItems: 'center', gap: 6, fontSize: 14, fontWeight: 600, color: colors.green, background: '#E2F0E8', borderRadius: 12, padding: '5px 12px'}}>Access: Head of Research · whole firm</div>
        </div>
        <div style={{fontSize: 15, color: colors.soft, marginTop: 4}}>Devika · Head of Research</div>
        <div style={{height: 1, background: colors.rule, margin: '18px 0'}} />
        <div style={{display: 'flex', justifyContent: 'flex-end'}}>
          <div style={{fontSize: 19, color: colors.ink, background: colors.paper, borderRadius: 18, padding: '12px 18px'}}>Which calls need attention across the firm?</div>
        </div>
        <div style={{fontSize: 13, fontWeight: 600, letterSpacing: '0.12em', textTransform: 'uppercase', color: colors.soft, marginTop: 22}}>Needs attention · today</div>
        {FIRM.attention.map((r, i) => {
          const k = prog(f, at[i] - 16, at[i]);
          const lit = env(f, at[i] - 4, (at[i + 1] ?? at[i] + 44) + 4);
          return (
            <div key={r.text} style={{display: 'flex', alignItems: 'center', gap: 14, height: 62, borderTop: `1px solid #F0EDE7`, padding: '0 12px', margin: '0 -12px', borderRadius: 10, background: `rgba(246,236,223,${0.7 * lit})`, opacity: k, transform: `translateY(${(1 - k) * 8}px)`}}>
              <div style={{flex: 1, fontSize: 19, color: colors.ink}}>{r.text}</div>
              <ReasonChip text={r.chip} tone={r.tone} />
            </div>
          );
        })}
        <div style={{fontSize: 13.5, color: colors.soft, marginTop: 12, opacity: prog(f, at[2] + 30, at[2] + 46)}}>Sources: your call log · market data · Quantcase</div>
      </div>
    </Paper>
  );
};

/** Small label over Ishaan's tile. */
const i18nLabel = (f: number, a: number) => {
  const col = 3;
  const row = 1;
  const k = prog(f, 4, 18) * (1 - prog(f, a + 40, a + 56));
  return (
    <div style={{position: 'absolute', left: X0 + col * (W + GX) - 10, top: Y0 + row * (H + GY) - 34, fontFamily: fonts.sans, fontSize: 16, fontWeight: 600, color: '#9A6A36', opacity: k}}>Ishaan</div>
  );
};
