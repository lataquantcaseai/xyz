import React from 'react';
import {QCMark, Wordmark} from '../components/Brand';
import {KineticHeadline} from '../components/KineticHeadline';
import {Paper, SceneProps, useSceneFrame} from '../components/Scene';
import {prog} from '../theme';

// Wordmark lockup (brand/wordmark.png, 769×177): its mark's bracket bars sit at image x 55 and 151,
// vertical centre y 76. QCMark draws the same bars at viewBox x 10 and 38, centre y 24 (viewBox -4.5 0 48 48).
const WM_H = 72;
const k = WM_H / 177;
const WM_W = 769 * k;
const WM = {left: 960 - WM_W / 2, top: 400};
const UNIT = ((151 - 55) / (38 - 10)) * k; // screen px per QCMark unit inside the lockup
const END_SIZE = UNIT * 48;
const END = {
  left: WM.left + 55 * k - (10 + 4.5) * UNIT,
  top: WM.top + 76 * k - 24 * UNIT,
};
const START_SIZE = 140;
const START_C = {x: 960, y: WM.top + WM_H / 2};

const lerp = (a: number, b: number, t: number) => a + (b - a) * t;

/** C00: brand opener. The mark draws on, glides onto the wordmark's own mark, then the line. */
export const C00Open: React.FC<SceneProps> = () => {
  const f = useSceneFrame();
  const move = prog(f, 30, 52);
  const size = lerp(START_SIZE, END_SIZE, move);
  const cx = lerp(START_C.x, END.left + END_SIZE / 2, move);
  const cy = lerp(START_C.y, END.top + END_SIZE / 2, move);
  // the lockup fades in underneath once the drawn mark has landed on it, then the drawn copy leaves
  const lockup = prog(f, 46, 60);
  const drawn = 1 - prog(f, 60, 68);
  return (
    <Paper>
      <div style={{position: 'absolute', left: WM.left, top: WM.top, opacity: lockup}}>
        <Wordmark height={WM_H} />
      </div>
      <div style={{position: 'absolute', left: cx - size / 2, top: cy - size / 2, opacity: drawn}}>
        <QCMark size={size} frame={f} start={2} />
      </div>
      <KineticHeadline
        text="Quantcase on Claude. *Research, where you work.*"
        size={64}
        align="center"
        delay={48}
        style={{position: 'absolute', left: 0, right: 0, top: WM.top + WM_H + 48}}
      />
    </Paper>
  );
};
