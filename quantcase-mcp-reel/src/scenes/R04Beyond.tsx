import React from 'react';
import {KineticHeadline} from '../components/KineticHeadline';
import {Paper, SceneProps, cueOf, useSceneFrame} from '../components/Scene';
import {ASPECT, CanvasLift, Display, ResearchNote, env} from '../components/Display';
import {CamKey, LiftVeil, focus} from '../components/ProductScreen';
import {Tag} from '../components/Tag';
import {r, stills} from '../data';
import {HEAD, prog} from '../theme';

// Two real follow-ups (23 Oct), matched to r04b's two clauses. The swing-trade follow-up is not used:
// it shows entry / stop / target levels, which can't be published (RA registration pending).
const B2 = 52; // "or screen the whole market…" (r04b is 141 f; clause timed by character share)

/** R04: beyond one stock. Industry ranking → a MOD screen (lifted), each a real answer. */
export const R04Beyond: React.FC<SceneProps> = ({cues, dur}) => {
  const f = useSceneFrame();
  const b2 = cueOf(cues)('r04b', 10) - 10 + B2;
  const x = prog(f, b2 - 6, b2 + 6); // 12-frame crossfade between answers
  const cam: CamKey[] = [
    {f: 0, x: 962, y: 420, w: 900},
    focus(18, r.f1Top, 1.1, ASPECT),
    focus(b2 - 6, r.f1Top, 1.1, ASPECT),
    focus(b2 + 6, r.f2Table, 1.1, ASPECT),
  ];
  const pl = env(f, b2 + 34, dur + 20);
  return (
    <Paper>
      <KineticHeadline text="One stock. *Or the whole market.*" size={HEAD.size} align="center" stack style={{position: 'absolute', top: HEAD.top, left: 60, right: 60}} />
      <Display
        frame={f}
        cam={cam}
        layers={[
          {src: stills.f1, opacity: 1 - x},
          {src: stills.f2, opacity: x},
        ]}
        overlay={() => <LiftVeil p={pl} />}
      >
        <Tag label={f < b2 ? 'Follow-up · Rank industries' : 'Follow-up · Screen companies'} on style={{position: 'absolute', top: -44, left: 8}} />
      </Display>
      <CanvasLift frame={f} cam={cam} src={stills.f2} rect={r.f2Lift} p={pl} targetW={1000} />
      <ResearchNote opacity={1} />
    </Paper>
  );
};
