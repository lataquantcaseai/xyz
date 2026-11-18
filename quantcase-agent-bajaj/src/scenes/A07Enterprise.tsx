import React from 'react';
import {useVideoConfig} from 'remotion';
import {QCMark} from '../components/Brand';
import {KineticHeadline} from '../components/KineticHeadline';
import {DashTile, TILE, tilePos} from '../components/Props';
import {Paper, SceneProps, cueOf, useSceneFrame} from '../components/Scene';
import {colors, enter, fonts, prog} from '../theme';
import {DOT_REST} from './A06Diagnosis';

const COMP = {x: 510, y: 560, w: 900, h: 92};
/** The chat display in A09 (bezel included), so the composer can grow into it across the cut. */
export const DISPLAY = {x: 230, y: 158, w: 1460, h: 848};
// where the mark's gold dot sits in this layout (measured from a still)
const MARK = {x: 515, y: 157};

/** A07: the gold dot becomes the mark; the ten tiles are pulled into one composer, which then grows into the chat. */
export const A07Enterprise: React.FC<SceneProps> = ({cues, dur}) => {
  const f = useSceneFrame();
  const {fps} = useVideoConfig();
  const a = cueOf(cues)('a07a', 12);
  const tuck = prog(f, a + 20, a + 70);
  const comp = enter(f, fps, a + 44);
  const chipsAt = a + 110;
  // matched cut: in the last frames before the fade, the composer grows into the chat display
  const grow = prog(f, dur - 40, dur - 12);
  const rest = 1 - grow;
  const fly = prog(f, a - 4, a + 20);
  const dotX = DOT_REST.x + (MARK.x - DOT_REST.x) * fly;
  const dotY = DOT_REST.y + (MARK.y - DOT_REST.y) * fly - Math.sin(fly * Math.PI) * 80;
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
        <QCMark size={92} frame={f} start={a} dot={fly >= 1} />
        <KineticHeadline text="Quantcase Enterprise." size={88} delay={a + 8} frame={f} />
      </div>
      {fly < 1 ? <div style={{position: 'absolute', left: dotX - 9, top: dotY - 9, width: 18, height: 18, borderRadius: 9, background: colors.gold}} /> : null}
      <div style={{position: 'absolute', left: 0, right: 0, top: 232, opacity: rest}}>
        <KineticHeadline text="*One place to ask.*" size={60} align="center" delay={a + 30} frame={f} />
      </div>
      {/* thin lines pull each tile into the composer */}
      <svg width={1920} height={1080} style={{position: 'absolute', inset: 0}}>
        {Array.from({length: 10}, (_, i) => {
          const p = tilePos(i);
          const x = p.x + (865 - p.x) * tuck + (TILE.w / 2) * (1 - 0.5 * tuck);
          const y = p.y + 60 + (600 - p.y - 60) * tuck + (TILE.h / 2) * (1 - 0.5 * tuck);
          const o = prog(f, a + 6, a + 20) * (1 - prog(f, a + 56, a + 72));
          return <line key={i} x1={x} y1={y} x2={960} y2={606} stroke={colors.gold} strokeWidth={1.2} opacity={0.5 * o} />;
        })}
      </svg>
      {Array.from({length: 10}, (_, i) => {
        const p = tilePos(i);
        const x = p.x + (865 - p.x) * tuck;
        const y = p.y + 60 + (600 - p.y - 60) * tuck;
        return <DashTile key={i} i={i} style={{left: x, top: y, opacity: 0.45 * (1 - tuck), transform: `scale(${1 - 0.5 * tuck})`}} />;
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
          Ask about any client…
          <div style={{width: 2, height: 34, background: colors.ink, marginLeft: 6, opacity: Math.floor(f / 15) % 2 ? 0.9 : 0.15}} />
        </div>
      </div>
      <div style={{position: 'absolute', left: 0, right: 0, top: 700, display: 'flex', justifyContent: 'center', gap: 14, fontFamily: fonts.sans, fontSize: 22, color: colors.muted, opacity: rest}}>
        {['Claude', 'ChatGPT', 'Others'].map((c, i) => {
          const k = prog(f, chipsAt + i * 10, chipsAt + 16 + i * 10);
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
