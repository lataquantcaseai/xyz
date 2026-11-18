import React from 'react';
import {Paper, SceneProps, cueOf, useSceneFrame} from '../components/Scene';
import {KineticHeadline} from '../components/KineticHeadline';
import {Display, ResearchNote, env, liftGeom} from '../components/Display';
import {FULL_VIEW, Lift} from '../components/ProductScreen';
import {screens} from '../data';
import {rect} from '../rects';
import {FRAME, prog} from '../theme';

const engines = rect('t-ptcil-overview', 'engines');
const verdict = rect('t-ptcil-overview', 'verdict');

/** T02: the two engines (MOD + technicals) behind one signal, then PTCIL's verdict. */
export const T02Verdict: React.FC<SceneProps> = ({cues, dur}) => {
  const f = useSceneFrame();
  const cue = cueOf(cues);
  const c = cue('t02c', 256);
  return (
    <Paper>
      <KineticHeadline text="Two engines. *One signal.*" size={64} align="center" delay={4} style={{position: 'absolute', left: 0, right: 0, top: 74}} />
      <Display
        frame={f}
        cam={[FULL_VIEW(0)]}
        layers={[{src: screens.overview}]}
        overlay={(map, s, inner) => {
          const e = liftGeom(engines, map, s, inner, inner.w * 0.66);
          const v = liftGeom(verdict, map, s, inner, inner.w * 0.7);
          return (
            <>
              <Lift src={screens.overview} rect={engines} from={e.from} to={e.to} p={env(f, cue('t02a', 10) + 8, c - 6)} />
              <Lift src={screens.overview} rect={verdict} from={v.from} to={v.to} p={env(f, c + 4, dur - 6)} />
            </>
          );
        }}
      />
      <ResearchNote opacity={prog(f, c + 20, c + 34)} style={{left: 0, right: 0, top: FRAME.y + 762, textAlign: 'center'}} />
    </Paper>
  );
};
