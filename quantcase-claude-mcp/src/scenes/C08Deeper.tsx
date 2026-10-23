import React from 'react';
import {KineticHeadline} from '../components/KineticHeadline';
import {Paper, SceneProps, cueOf, useSceneFrame} from '../components/Scene';
import {Display, ResearchNote, env, liftGeom} from '../components/Display';
import {Lift, ScreenHighlight} from '../components/ProductScreen';
import {Tag} from '../components/Tag';
import {r, stills} from '../data';
import {prog} from '../theme';

/** C08: two real follow-ups in the same chat: industry ranking, then a MOD screen. */
export const C08Deeper: React.FC<SceneProps> = ({cues, dur}) => {
  const f = useSceneFrame();
  const cue = cueOf(cues);
  const one = cue('c08b', 105);
  const two = cue('c08c', 234) - 10;
  const three = cue('c08d', 337) - 10;
  const onTwo = f >= two && f < three;
  const onThree = f >= three;
  const cam = onThree
    ? [{f: three, x: 962, y: 330, w: 1000}, {f: three + 40, x: 962, y: 330, w: 1000}, {f: three + 62, x: 962, y: 500, w: 1000}]
    : onTwo
      ? [{f: two, x: 962, y: 330, w: 1000}]
      : [{f: 0, x: 962, y: 480, w: 1300}, {f: one, x: 962, y: 330, w: 1000}];
  return (
    <Paper>
      <KineticHeadline text="One stock. *Or the whole market.*" size={72} align="center" style={{position: 'absolute', top: 74, left: 0, right: 0}} />
      <Display
        frame={f}
        cam={cam}
        layers={[
          {src: stills.f1, opacity: onTwo ? 0 : 1},
          {src: stills.f2, opacity: onTwo ? 1 : 0},
          {src: stills.f3, opacity: onThree ? 1 : 0},
        ]}
        overlay={(t, s, inner) => {
          const a = liftGeom(r.f1Top, t, s, inner, inner.w * 0.88);
          const b = liftGeom(r.f2Table, t, s, inner, inner.w * 0.88);
          const c = liftGeom(r.f3Table, t, s, inner, inner.w * 0.86);
          return (
            <>
              <ScreenHighlight rect={r.f1Used} toScreen={t} scale={s} p={Math.min(prog(f, one - 30, one - 18), 1 - prog(f, one + 2, one + 10))} />
              <Lift src={stills.f1} rect={r.f1Top} from={a.from} to={a.to} p={env(f, one + 10, two)} />
              <ScreenHighlight rect={r.f2Used} toScreen={t} scale={s} p={Math.min(prog(f, two + 4, two + 14), 1 - prog(f, two + 34, two + 42))} />
              <Lift src={stills.f2} rect={r.f2Table} from={b.from} to={b.to} p={env(f, two + 44, three)} />
              <ScreenHighlight rect={r.f3Question} toScreen={t} scale={s} p={Math.min(prog(f, three + 4, three + 14), 1 - prog(f, three + 24, three + 30))} radius={16} />
              <ScreenHighlight rect={r.f3Used} toScreen={t} scale={s} p={Math.min(prog(f, three + 28, three + 36), 1 - prog(f, three + 50, three + 58))} />
              <Lift src={stills.f3} rect={r.f3Table} from={c.from} to={c.to} p={env(f, three + 64, dur + 20)} />
            </>
          );
        }}
      >
        <Tag label={onThree ? 'Follow-up · Swing trades' : onTwo ? 'Follow-up · Screen companies' : 'Follow-up · Rank industries'} on style={{position: 'absolute', top: -40, left: 8}} />
      </Display>
      <ResearchNote opacity={1} style={{left: 0, right: 0, textAlign: 'center', top: 970}} />
    </Paper>
  );
};
