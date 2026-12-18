import React from 'react';
import {useVideoConfig} from 'remotion';
import {QCMark} from '../../components/Brand';
import {KineticHeadline} from '../../components/KineticHeadline';
import {DashTile, TILE, tilePos} from '../../components/Props';
import {Paper, SceneProps, cueOf, useSceneFrame} from '../../components/Scene';
import {voFrames} from '../../script-short';
import {colors, enter, fonts, prog} from '../../theme';
import {BAR, DOT_REST} from '../A06Diagnosis';
import {DISPLAY} from '../A07Enterprise';

const COMP = {x: 510, y: 560, w: 900, h: 92};
// where the mark's gold dot sits in the A07 layout (measured from a still)
const MARK = {x: 515, y: 157};

/**
 * S04 (A06 + A07 merged): the tiles are busy but nothing connects them; the dashed bar draws with the gold dot in it.
 * On "Quantcase Enterprise" the dot becomes the mark, the headline morphs, and the tiles tuck behind one composer,
 * which grows into the chat display across the cut.
 */
export const S04Layer: React.FC<SceneProps> = ({cues, dur}) => {
  const f = useSceneFrame();
  const {fps} = useVideoConfig();
  const a = cueOf(cues)('s04a', 8);
  const d = voFrames('s04a');
  const turn = a + Math.round(0.32 * d); // "What's missing…"
  const m = a + Math.round(0.79 * d); // "Quantcase Enterprise"
  const line = prog(f, turn, turn + 34);
  const dim = prog(f, turn, turn + 24);
  const dot = prog(f, turn + 30, turn + 44);
  const barOut = prog(f, m + 4, m + 20);
  const head1 = 1 - prog(f, m - 12, m);
  const tuck = prog(f, m + 8, m + 44);
  const comp = enter(f, fps, m + 18);
  const chipsAt = m + 32;
  const again = prog(f, m + 50, m + 64);
  // matched cut: in the last frames before the fade, the composer grows into the chat display
  const grow = prog(f, dur - 40, dur - 12);
  const rest = 1 - grow;
  const fly = prog(f, m - 4, m + 18);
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
      {head1 > 0 ? (
        <div style={{position: 'absolute', left: 0, right: 0, top: 96, opacity: head1}}>
          <KineticHeadline text="Not a data problem. *A missing layer.*" size={72} align="center" delay={4} frame={f} />
        </div>
      ) : null}
      <div style={{position: 'absolute', left: 0, right: 0, top: 110, display: 'flex', justifyContent: 'center', alignItems: 'center', gap: 22, opacity: rest * (f >= m - 4 ? 1 : 0)}}>
        <QCMark size={92} frame={f} start={m} dot={fly >= 1} />
        <KineticHeadline text="Quantcase Enterprise." size={88} delay={m + 4} frame={f} />
      </div>
      <div style={{position: 'absolute', left: 0, right: 0, top: 232, opacity: rest}}>
        <KineticHeadline text="*One place to ask.*" size={60} align="center" delay={m + 20} frame={f} />
      </div>

      {/* tiles: busy inside, nothing crossing between them; then pulled into the composer */}
      <svg width={1920} height={1080} style={{position: 'absolute', inset: 0}}>
        {Array.from({length: 10}, (_, i) => {
          const p = tilePos(i);
          const x = p.x + (865 - p.x) * tuck + (TILE.w / 2) * (1 - 0.5 * tuck);
          const y = p.y + (600 - p.y) * tuck + (TILE.h / 2) * (1 - 0.5 * tuck);
          const o = prog(f, m + 2, m + 12) * (1 - prog(f, m + 36, m + 48));
          return <line key={i} x1={x} y1={y} x2={960} y2={606} stroke={colors.gold} strokeWidth={1.2} opacity={0.5 * o} />;
        })}
      </svg>
      {Array.from({length: 10}, (_, i) => {
        const p = tilePos(i);
        const s = prog(f, 2 + i * 3, 18 + i * 3);
        const x = p.x + (865 - p.x) * tuck;
        const y = p.y + (1 - s) * 20 + (600 - p.y) * tuck;
        const period = 46;
        const ph = ((f + i * 13) % period) / period;
        const pulseO = s * (1 - dim) * Math.sin(ph * Math.PI);
        return (
          <React.Fragment key={i}>
            <DashTile i={i} style={{left: x, top: y, opacity: s * (1 - 0.5 * dim) * (1 - tuck), transform: `scale(${1 - 0.5 * tuck})`}} />
            {tuck <= 0 ? <div style={{position: 'absolute', left: p.x + 12 + ph * (TILE.w - 30), top: p.y + TILE.h - 14, width: 6, height: 6, borderRadius: 3, background: colors.gold, opacity: 0.8 * pulseO}} /> : null}
          </React.Fragment>
        );
      })}

      {/* the empty layer, with the gold dot waiting in it */}
      <svg width={1920} height={1080} style={{position: 'absolute', inset: 0, opacity: 1 - barOut}}>
        <rect x={960 - 573 * line} y={BAR.y} width={1146 * line} height={BAR.h} rx={16} fill="none" stroke={colors.soft} strokeWidth={2} strokeDasharray="9 8" style={{strokeDashoffset: -f * 0.6}} opacity={line * 0.8} />
      </svg>
      <div style={{position: 'absolute', left: BAR.x, top: BAR.y, width: BAR.w, height: BAR.h, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: fonts.mono, fontSize: 20, color: colors.soft, opacity: prog(f, turn + 28, turn + 40) * (1 - barOut)}}>nothing connects them</div>
      {fly < 1 ? <div style={{position: 'absolute', left: dotX - 9, top: dotY - 9, width: 18, height: 18, borderRadius: 9, background: colors.gold, opacity: dot, transform: `scale(${dot})`}} /> : null}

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
          const k = prog(f, chipsAt + i * 6, chipsAt + 14 + i * 6);
          return (
            <div key={c} style={{padding: '8px 20px', borderRadius: 22, border: `1px solid ${colors.rule}`, background: '#FBFAF8', opacity: k, transform: `translateY(${(1 - k) * 10}px)`}}>
              {c}
            </div>
          );
        })}
      </div>
      <div style={{position: 'absolute', left: 0, right: 0, top: 800, textAlign: 'center', fontFamily: fonts.sans, fontSize: 30, fontWeight: 600, letterSpacing: '-0.02em', color: colors.muted, opacity: again * rest, transform: `translateY(${(1 - again) * 10}px)`}}>
        Same morning. <span style={{color: colors.soft}}>Run again.</span>
      </div>
    </Paper>
  );
};
