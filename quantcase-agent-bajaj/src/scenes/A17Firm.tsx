import React from 'react';
import {QCMark} from '../components/Brand';
import {KineticHeadline} from '../components/KineticHeadline';
import {env} from '../components/Props';
import {TypingDots} from '../components/Motion';
import {Paper, SceneProps, cueOf, useSceneFrame} from '../components/Scene';
import {voFrames} from '../script';
import {colors, fonts, prog} from '../theme';

const LABELS = ['Client intelligence', 'Portfolio monitoring', 'Product discovery', 'Research', 'Growth'];
const COLS = 10;
const ROWS = 4;
const W = 122;
const H = 78;
const GX = 18;
const GY = 18;
export const FLOOR = {COLS, ROWS, W, H, GX, GY, x0: (1920 - (COLS * W + (COLS - 1) * GX)) / 2, y0: 250};

/** A17: one RM becomes a floor of RMs, with the same layer under all of them. */
export const A17Firm: React.FC<SceneProps> = ({cues}) => {
  const f = useSceneFrame();
  const a = cueOf(cues)('a17a', 12);
  const d = voFrames('a17a');
  const total = COLS * W + (COLS - 1) * GX;
  const x0 = (1920 - total) / 2;
  const y0 = 250;
  const at = [0.5, 0.62, 0.74, 0.85, 0.92].map((x) => a + x * d);
  const bar = prog(f, a + d * 0.24, a + d * 0.24 + 26);
  const me = COLS * 1 + 4; // Ananya's desk
  return (
    <Paper>
      <div style={{position: 'absolute', left: 0, right: 0, top: 74}}>
        <KineticHeadline text="One layer. *The whole firm.*" size={72} align="center" delay={8} frame={f} />
      </div>
      {Array.from({length: COLS * ROWS}, (_, i) => {
        const col = i % COLS;
        const row = Math.floor(i / COLS);
        const dist = Math.abs(col - 4) + Math.abs(row - 1);
        // Ananya's desk is already there: the Claude node from the diagram became it
        const s = i === me ? 1 : prog(f, a + 30 + dist * 9, a + 48 + dist * 9);
        // tiles come alive in waves: typing dots, then a reply line
        const live = (i * 7) % 3 === 0 && i !== me;
        const t0 = a + 90 + dist * 14;
        const typing = live && f >= t0 && f < t0 + 26;
        const reply = live ? prog(f, t0 + 26, t0 + 44) : 0;
        return (
          <div key={i} style={{position: 'absolute', left: x0 + col * (W + GX), top: y0 + row * (H + GY), width: W, height: H, borderRadius: 10, background: colors.cardLight, border: `1px solid ${i === me ? colors.gold : colors.rule}`, boxShadow: '0 8px 20px rgba(20,37,57,0.06)', opacity: s, transform: `scale(${0.9 + 0.1 * s})`, padding: 10, boxSizing: 'border-box'}}>
            <div style={{width: 44, height: 8, borderRadius: 4, background: colors.paper, marginLeft: 'auto'}} />
            <div style={{width: 70 + ((i * 13) % 26), height: 6, borderRadius: 3, background: '#E6E2DA', marginTop: 9}} />
            <div style={{width: 50 + ((i * 7) % 30), height: 6, borderRadius: 3, background: '#EFECE6', marginTop: 6}} />
            <div style={{position: 'relative', height: 12, borderRadius: 6, border: `1px solid ${colors.rule}`, marginTop: 9}}>
              {typing ? <TypingDots f={f} size={4} color={colors.soft} style={{position: 'absolute', left: 6, top: 3}} /> : null}
              {reply > 0 ? <div style={{position: 'absolute', left: 4, top: 3, height: 4, borderRadius: 2, width: `${70 * reply}%`, background: colors.gold, opacity: 0.7}} /> : null}
            </div>
          </div>
        );
      })}
      {Array.from({length: COLS}, (_, col) => {
        const p0 = a + d * 0.3 + col * 6;
        const k = prog(f, p0, p0 + 40);
        if (k <= 0 || k >= 1) return null;
        return <div key={col} style={{position: 'absolute', left: x0 + col * (W + GX) + W / 2 - 3, top: y0 + (ROWS * (H + GY) + 30) * k - 3, width: 6, height: 6, borderRadius: 3, background: colors.gold, opacity: Math.sin(k * Math.PI)}} />;
      })}
      <div style={{position: 'absolute', left: x0, top: y0 + ROWS * (H + GY) + 30, width: total, height: 150, borderRadius: 20, background: colors.ink, boxShadow: '0 30px 70px rgba(20,37,57,0.28)', opacity: bar, transform: `translateY(${(1 - bar) * 30}px)`, fontFamily: fonts.sans, color: '#fff', boxSizing: 'border-box', padding: '22px 30px'}}>
        <div style={{display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 12, fontSize: 32, fontWeight: 600, letterSpacing: '-0.02em'}}>
          <QCMark size={46} frame={f} start={Math.round(a + d * 0.24) + 8} color="#FFFFFF" />
          Quantcase Enterprise
        </div>
        <div style={{display: 'flex', justifyContent: 'center', gap: 12, marginTop: 18}}>
          {LABELS.map((l, i) => {
            const k = prog(f, at[i], at[i] + 14);
            const lit = env(f, at[i], (at[i + 1] ?? at[i] + 40) + 4);
            return (
              <div key={l} style={{fontSize: 21, fontWeight: 600, padding: '8px 18px', borderRadius: 12, background: `rgba(255,255,255,${0.1 + 0.16 * lit})`, border: `1px solid rgba(195,139,83,${0.4 + 0.6 * lit})`, opacity: 0.2 + 0.8 * k}}>
                {l}
              </div>
            );
          })}
        </div>
      </div>
    </Paper>
  );
};
