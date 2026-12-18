import React from 'react';
import {QCMark} from '../../components/Brand';
import {KineticHeadline} from '../../components/KineticHeadline';
import {Paper, SceneProps, cueOf, useSceneFrame} from '../../components/Scene';
import {colors, fonts, prog} from '../../theme';
import {FLOOR} from '../A17Firm';

const LABELS = ['Client intelligence', 'Portfolio monitoring', 'Product discovery', 'Research', 'Growth'];

/** S12 (short cut of A17): Ananya's tile (the Claude node) seeds a floor of forty tiles in ~30 frames; the five labels sit on the bar together. */
export const S12Firm: React.FC<SceneProps> = ({cues}) => {
  const f = useSceneFrame();
  const a = cueOf(cues)('s12a', 8);
  const {COLS, ROWS, W, H, GX, GY, x0, y0} = FLOOR;
  const total = COLS * W + (COLS - 1) * GX;
  const bar = prog(f, a + 4, a + 24);
  const labels = prog(f, a + 22, a + 38);
  const me = COLS * 1 + 4; // Ananya's desk
  return (
    <Paper>
      <div style={{position: 'absolute', left: 0, right: 0, top: 74}}>
        <KineticHeadline text="One layer. *The whole firm.*" size={72} align="center" delay={2} stagger={3} frame={f} />
      </div>
      {Array.from({length: COLS * ROWS}, (_, i) => {
        const col = i % COLS;
        const row = Math.floor(i / COLS);
        const dist = Math.abs(col - 4) + Math.abs(row - 1);
        const s = i === me ? 1 : prog(f, a - 4 + dist * 3, a + 10 + dist * 3);
        return (
          <div key={i} style={{position: 'absolute', left: x0 + col * (W + GX), top: y0 + row * (H + GY), width: W, height: H, borderRadius: 10, background: colors.cardLight, border: `1px solid ${i === me ? colors.gold : colors.rule}`, boxShadow: '0 8px 20px rgba(20,37,57,0.06)', opacity: s, transform: `scale(${0.9 + 0.1 * s})`, padding: 10, boxSizing: 'border-box'}}>
            <div style={{width: 44, height: 8, borderRadius: 4, background: colors.paper, marginLeft: 'auto'}} />
            <div style={{width: 70 + ((i * 13) % 26), height: 6, borderRadius: 3, background: '#E6E2DA', marginTop: 9}} />
            <div style={{width: 50 + ((i * 7) % 30), height: 6, borderRadius: 3, background: '#EFECE6', marginTop: 6}} />
            <div style={{height: 12, borderRadius: 6, border: `1px solid ${colors.rule}`, marginTop: 9}} />
          </div>
        );
      })}
      <div style={{position: 'absolute', left: x0, top: y0 + ROWS * (H + GY) + 30, width: total, height: 150, borderRadius: 20, background: colors.ink, boxShadow: '0 30px 70px rgba(20,37,57,0.28)', opacity: bar, transform: `translateY(${(1 - bar) * 30}px)`, fontFamily: fonts.sans, color: '#fff', boxSizing: 'border-box', padding: '22px 30px'}}>
        <div style={{display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 12, fontSize: 32, fontWeight: 600, letterSpacing: '-0.02em'}}>
          <QCMark size={46} frame={f} start={a + 8} color="#FFFFFF" />
          Quantcase Enterprise
        </div>
        <div style={{display: 'flex', justifyContent: 'center', gap: 12, marginTop: 18, opacity: labels, transform: `translateY(${(1 - labels) * 8}px)`}}>
          {LABELS.map((l) => (
            <div key={l} style={{fontSize: 21, fontWeight: 600, padding: '8px 18px', borderRadius: 12, background: 'rgba(255,255,255,0.12)', border: '1px solid rgba(195,139,83,0.7)'}}>
              {l}
            </div>
          ))}
        </div>
      </div>
    </Paper>
  );
};
