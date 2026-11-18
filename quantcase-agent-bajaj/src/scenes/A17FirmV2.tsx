import React from 'react';
import {QCMark} from '../components/Brand';
import {KineticHeadline} from '../components/KineticHeadline';
import {Paper, SceneProps, cueOf, useSceneFrame} from '../components/Scene';
import {voFrames} from '../script';
import {colors, fonts, prog} from '../theme';

const COLS = 10;
const ROWS = 4;
const W = 122;
const H = 78;
const GX = 18;
const GY = 18;

/** A17 (v2): one RM becomes a floor of RMs over the same layer; then the view rises towards leadership. */
export const A17FirmV2: React.FC<SceneProps> = ({cues}) => {
  const f = useSceneFrame();
  const a = cueOf(cues)('v17a', 12);
  const d = voFrames('v17a');
  const total = COLS * W + (COLS - 1) * GX;
  const x0 = (1920 - total) / 2;
  const y0 = 270;
  const bar = prog(f, a + d * 0.3, a + d * 0.3 + 26);
  const up = prog(f, a + d * 0.74, a + d + 24); // "all the way up to leadership"
  const me = COLS * 1 + 4; // Ananya's desk
  return (
    <Paper>
      <div style={{position: 'absolute', left: 0, right: 0, top: 74}}>
        <KineticHeadline text="One layer. *The whole firm.*" size={72} align="center" delay={8} frame={f} />
      </div>
      <div style={{position: 'absolute', inset: 0, transformOrigin: '50% 30%', transform: `translateY(${-70 * up}px) scale(${1 - 0.22 * up})`, opacity: 1 - 0.45 * up}}>
        {Array.from({length: COLS * ROWS}, (_, i) => {
          const col = i % COLS;
          const row = Math.floor(i / COLS);
          const dist = Math.abs(col - 4) + Math.abs(row - 1);
          const s = i === me ? prog(f, 4, 20) : prog(f, a + 30 + dist * 9, a + 48 + dist * 9);
          return (
            <div key={i} style={{position: 'absolute', left: x0 + col * (W + GX), top: y0 + row * (H + GY), width: W, height: H, borderRadius: 10, background: colors.cardLight, border: `1px solid ${i === me ? colors.gold : colors.rule}`, boxShadow: '0 8px 20px rgba(20,37,57,0.06)', opacity: s, transform: `scale(${0.9 + 0.1 * s})`, padding: 10, boxSizing: 'border-box'}}>
              <div style={{width: 44, height: 8, borderRadius: 4, background: colors.paper, marginLeft: 'auto'}} />
              <div style={{width: 70 + ((i * 13) % 26), height: 6, borderRadius: 3, background: '#E6E2DA', marginTop: 9}} />
              <div style={{width: 50 + ((i * 7) % 30), height: 6, borderRadius: 3, background: '#EFECE6', marginTop: 6}} />
              <div style={{height: 12, borderRadius: 6, border: `1px solid ${colors.rule}`, marginTop: 9}} />
            </div>
          );
        })}
        <div style={{position: 'absolute', left: x0, top: y0 + ROWS * (H + GY) + 30, width: total, height: 92, borderRadius: 20, background: colors.ink, boxShadow: '0 30px 70px rgba(20,37,57,0.28)', opacity: bar, transform: `translateY(${(1 - bar) * 30}px)`, fontFamily: fonts.sans, color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 14, fontSize: 34, fontWeight: 600, letterSpacing: '-0.02em'}}>
          <QCMark size={50} frame={f} start={Math.round(a + d * 0.3) + 8} color="#FFFFFF" />
          Quantcase Enterprise
        </div>
      </div>
    </Paper>
  );
};
