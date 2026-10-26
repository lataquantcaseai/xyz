import React from 'react';
import {Paper, SceneProps, useSceneFrame} from '../components/Scene';
import {Clicks, Display, Privacy} from '../components/Display';
import {ScreenHighlight, clipFrames} from '../components/ProductScreen';
import {Note} from '../components/Tag';
import {clips, r, seg, stills} from '../data';
import {colors, prog} from '../theme';
import {SETUP, SetupChrome} from './Setup';

const ALLOW = {...seg.allow, at: 0, rate: 1.2};
const DONE = clipFrames(ALLOW);
const inA = (t: number) => Math.round(((t - ALLOW.from) * 30) / ALLOW.rate);

/** K04: step 3, set the twelve read-only tools to Always allow. */
export const K04Allow: React.FC<SceneProps> = () => {
  const f = useSceneFrame();
  return (
    <Paper>
      <SetupChrome frame={f} step={2} title="Step 3. *Allow the tools.*" doneAt={DONE - 30} />
      <Display
        frame={f}
        x={SETUP.x}
        y={SETUP.y}
        w={SETUP.w}
        cam={[{f: 0, x: 1000, y: 540, w: 1300}]}
        layers={[{src: clips.allow, video: ALLOW}, {src: stills.allowed, opacity: f >= DONE ? 1 : 0}]}
        overlay={(t, s) => (
          <>
            <Privacy rects={[r.sidebar]} toScreen={t} scale={s} tint={0.15} />
            <Clicks frame={f} clicks={[{at: inA(2.2), rect: r.toolsGroup}, {at: inA(4.6), rect: r.alwaysAllow}]} start={{x: 1100, y: 640}} toScreen={t} show={[0, inA(4.6) + 20]} />
            <ScreenHighlight rect={r.toolsHeader} toScreen={t} scale={s} p={prog(f, inA(5.6), inA(5.6) + 12)} dim={0.2} />
            <Note text="Connected · tools allowed" opacity={prog(f, inA(6.2), inA(6.2) + 8)} style={{right: 18, bottom: 18, background: colors.green}} />
          </>
        )}
      />
    </Paper>
  );
};
