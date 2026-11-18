import React from 'react';
import {useVideoConfig} from 'remotion';
import {QCMark} from '../components/Brand';
import {KineticHeadline} from '../components/KineticHeadline';
import {PORTALS} from '../components/Props';
import {Paper, SceneProps, cueOf, useSceneFrame} from '../components/Scene';
import {colors, enter, fonts, prog} from '../theme';

const COMP = {x: 510, y: 560, w: 900, h: 92};
/** The chat display (bezel included), so the composer can grow into it across the cut. */
const DISPLAY = {x: 230, y: 158, w: 1460, h: 848};

/** r2: the six systems are pulled into one composer, which grows into the chat. */
export const S2Layer: React.FC<SceneProps> = ({cues, dur}) => {
  const f = useSceneFrame();
  const {fps} = useVideoConfig();
  const a = cueOf(cues)('r2a', 12);
  const tuck = prog(f, a + 30, a + 90);
  const comp = enter(f, fps, a + 50);
  const grow = prog(f, dur - 40, dur - 12);
  const rest = 1 - grow;
  const box = {
    x: COMP.x + (DISPLAY.x - COMP.x) * grow,
    y: COMP.y + (DISPLAY.y - COMP.y) * grow,
    w: COMP.w + (DISPLAY.w - COMP.w) * grow,
    h: COMP.h + (DISPLAY.h - COMP.h) * grow,
    r: 46 + (26 - 46) * grow,
  };
  return (
    <Paper>
      <div style={{position: 'absolute', left: 0, right: 0, top: 110, display: 'flex', justifyContent: 'center', alignItems: 'center', gap: 22, opacity: rest}}>
        <QCMark size={92} frame={f} start={a} />
        <KineticHeadline text="Quantcase Enterprise." size={88} delay={a + 8} frame={f} />
      </div>
      <div style={{position: 'absolute', left: 0, right: 0, top: 232, opacity: rest}}>
        <KineticHeadline text="*One place to ask.*" size={60} align="center" delay={a + 30} frame={f} />
      </div>
      {/* the six systems, as small labelled cards, are pulled into the composer */}
      {PORTALS.map((p, i) => {
        const x0 = 160 + i * 270;
        const y0 = 380;
        const x = x0 + (860 - x0) * tuck;
        const y = y0 + (590 - y0) * tuck;
        const s = prog(f, 0, 14 + i * 3);
        return (
          <div key={p} style={{position: 'absolute', left: x, top: y, width: 240, height: 120, borderRadius: 14, background: colors.cardLight, border: `1px solid ${colors.rule}`, boxShadow: '0 12px 30px rgba(20,37,57,0.08)', padding: '18px 20px', boxSizing: 'border-box', fontFamily: fonts.sans, opacity: s * (1 - tuck) * 0.9, transform: `scale(${1 - 0.6 * tuck})`}}>
            <div style={{fontSize: 21, fontWeight: 600, color: colors.ink}}>{p}</div>
            <div style={{width: 120, height: 7, borderRadius: 4, background: '#E6E2DA', marginTop: 18}} />
            <div style={{width: 80, height: 7, borderRadius: 4, background: '#EFECE6', marginTop: 9}} />
          </div>
        );
      })}
      <div
        style={{
          position: 'absolute',
          left: box.x,
          top: box.y,
          width: box.w,
          height: box.h,
          borderRadius: box.r,
          background: grow > 0 ? `rgb(${255 - (255 - 23) * grow}, ${255 - (255 - 24) * grow}, ${255 - (255 - 28) * grow})` : colors.cardLight,
          border: `1px solid ${colors.rule}`,
          boxShadow: '0 30px 80px rgba(20,37,57,0.14), 0 2px 8px rgba(20,37,57,0.06)',
          opacity: comp,
          transform: `translateY(${(1 - comp) * 26}px)`,
          boxSizing: 'border-box',
          fontFamily: fonts.sans,
          fontSize: 30,
          color: colors.soft,
          overflow: 'hidden',
        }}
      >
        {grow > 0 ? <div style={{position: 'absolute', left: 10 * grow, top: 10 * grow, right: 10 * grow, bottom: 10 * grow, borderRadius: Math.max(0, box.r - 8), background: '#fff'}} /> : null}
        <div style={{position: 'absolute', left: 36, top: 0, height: COMP.h, display: 'flex', alignItems: 'center', opacity: 1 - prog(f, dur - 44, dur - 30)}}>
          Ask about any call, any client…
          <div style={{width: 2, height: 34, background: colors.ink, marginLeft: 6, opacity: Math.floor(f / 15) % 2 ? 0.9 : 0.15}} />
        </div>
      </div>
      <div style={{position: 'absolute', left: 0, right: 0, top: 700, display: 'flex', justifyContent: 'center', gap: 14, fontFamily: fonts.sans, fontSize: 22, color: colors.muted, opacity: rest}}>
        {['Claude', 'ChatGPT', 'Others'].map((c, i) => {
          const k = prog(f, a + 110 + i * 10, a + 126 + i * 10);
          return (
            <div key={c} style={{padding: '8px 20px', borderRadius: 22, border: `1px solid ${colors.rule}`, background: '#FBFAF8', opacity: k, transform: `translateY(${(1 - k) * 10}px)`}}>
              {c}
            </div>
          );
        })}
      </div>
    </Paper>
  );
};
