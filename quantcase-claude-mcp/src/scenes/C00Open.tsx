import React from 'react';
import {useVideoConfig} from 'remotion';
import {QCMark, Wordmark} from '../components/Brand';
import {KineticHeadline} from '../components/KineticHeadline';
import {Paper, SceneProps, useSceneFrame} from '../components/Scene';
import {colors, enter, fonts, prog} from '../theme';

// Wordmark lockup (brand/wordmark.png, 769×177): its mark's bracket bars sit at image x 55 and 151,
// vertical centre y 76. QCMark draws the same bars at viewBox x 10 and 38, centre y 24 (viewBox -4.5 0 48 48).
const WM_H = 72;
const k = WM_H / 177;
const WM_W = 769 * k;
const WM = {left: 960 - WM_W / 2, top: 372};
const UNIT = ((151 - 55) / (38 - 10)) * k; // screen px per QCMark unit inside the lockup
const END_SIZE = UNIT * 48;
const END = {
  left: WM.left + 55 * k - (10 + 4.5) * UNIT,
  top: WM.top + 76 * k - 24 * UNIT,
};
const START_SIZE = 140;
const START_C = {x: 960, y: WM.top + WM_H / 2};

// Timed to the existing line c00a (starts at frame 20): "Quantcase" ~20, "on Claude" ~42, "Research, right where you work." ~78.
const T = {lockup: 18, onClaude: 40, research: 74};

const lerp = (a: number, b: number, t: number) => a + (b - a) * t;

/** C00: brand opener. The logo says "Quantcase", then "on Claude", then the line, stacked. */
export const C00Open: React.FC<SceneProps> = () => {
  const f = useSceneFrame();
  const {fps} = useVideoConfig();
  // the mark draws on, then glides onto the wordmark's own mark as the lockup fades in underneath
  const move = prog(f, 4, 22);
  const size = lerp(START_SIZE, END_SIZE, move);
  const cx = lerp(START_C.x, END.left + END_SIZE / 2, move);
  const cy = lerp(START_C.y, END.top + END_SIZE / 2, move);
  const lockup = prog(f, T.lockup, T.lockup + 10);
  const drawn = 1 - prog(f, T.lockup + 10, T.lockup + 16);
  const on = enter(f, fps, T.onClaude);
  return (
    <Paper>
      <div style={{position: 'absolute', left: WM.left, top: WM.top, opacity: lockup}}>
        <Wordmark height={WM_H} />
      </div>
      <div style={{position: 'absolute', left: cx - size / 2, top: cy - size / 2, opacity: drawn}}>
        <QCMark size={size} frame={f} start={-10} />
      </div>
      <div
        style={{
          position: 'absolute',
          left: 0,
          right: 0,
          top: WM.top + WM_H + 26,
          textAlign: 'center',
          fontFamily: fonts.sans,
          fontSize: 76,
          fontWeight: 600,
          letterSpacing: '-0.035em',
          color: colors.ink,
          opacity: on,
          filter: on < 0.99 ? `blur(${(1 - on) * 10}px)` : undefined,
          transform: `translateY(${(1 - on) * 24}px)`,
        }}
      >
        on Claude
      </div>
      <KineticHeadline
        text="*Research, where you work.*"
        size={64}
        align="center"
        delay={T.research}
        stagger={6}
        style={{position: 'absolute', left: 0, right: 0, top: WM.top + WM_H + 26 + 76 + 40}}
      />
    </Paper>
  );
};
