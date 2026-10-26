import React from 'react';
import {KineticHeadline} from '../components/KineticHeadline';
import {Paper, SceneProps, cueOf, useSceneFrame} from '../components/Scene';
import {AnswerMask, Display, Privacy, env, liftGeom} from '../components/Display';
import {Layer, Lift, ScreenHighlight, clipFrames} from '../components/ProductScreen';
import {Note, Tag} from '../components/Tag';
import {clips, r, seg, stills, MODEL} from '../data';
import {prog} from '../theme';

const TYPE = {...seg.testType, at: 0, rate: 1.5};
const WAIT = {...seg.testWait, at: clipFrames(TYPE), rate: 24};
const ANSWER = WAIT.at + clipFrames(WAIT);

/** K05: check it works. Claude loads Quantcase and lists the twelve tools. */
export const K05Check: React.FC<SceneProps> = ({cues, dur}) => {
  const f = useSceneFrame();
  const cue = cueOf(cues);
  const toolsAt = Math.max(ANSWER + 40, cue('k04b', 140) + 30);
  const layers: Layer[] = [
    {src: clips.test, video: TYPE},
    {src: clips.test, video: WAIT},
    {src: stills.test, opacity: f >= ANSWER ? 1 : 0},
  ];
  const cam =
    f < WAIT.at
      ? [{f: 0, x: r.composer.x + r.composer.w / 2, y: r.composer.y + r.composer.h / 2 - 30, w: 1100}]
      : [{f: WAIT.at, x: 960, y: 300, w: 1150}];
  return (
    <Paper>
      <KineticHeadline text="Check it *works.*" size={72} align="center" style={{position: 'absolute', top: 74, left: 0, right: 0}} />
      <Display
        frame={f}
        cam={cam}
        layers={layers}
        overlay={(t, s, inner) => {
          const l = liftGeom(r.testTools, t, s, inner, inner.w * 0.86);
          return (
            <>
              {f < WAIT.at ? <Privacy rects={[r.greetingName]} toScreen={t} scale={s} /> : null}
              {f >= ANSWER ? <AnswerMask rect={{x: 560, y: 150, w: 800, h: 880}} p={prog(f, ANSWER, ANSWER + 30)} toScreen={t} scale={s} /> : null}
              <ScreenHighlight rect={r.testLoaded} toScreen={t} scale={s} p={Math.min(prog(f, ANSWER + 14, ANSWER + 24), 1 - prog(f, toolsAt - 8, toolsAt))} />
              <Lift src={stills.test} rect={r.testTools} from={l.from} to={l.to} p={env(f, toolsAt, dur + 20)} />
              <Note text="Sped up · wait trimmed" opacity={f >= WAIT.at && f < ANSWER ? 1 : 0} style={{right: 18, top: 18}} />
            </>
          );
        }}
      >
        <Tag label="New chat" note={`${MODEL} · Quantcase on`} on style={{position: 'absolute', top: -40, left: 8}} />
      </Display>
    </Paper>
  );
};
