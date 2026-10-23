import React from 'react';
import {KineticHeadline} from '../components/KineticHeadline';
import {Paper, SceneProps, cueOf, useSceneFrame} from '../components/Scene';
import {AnswerMask, Display, Privacy, ResearchNote, env, liftGeom} from '../components/Display';
import {Layer, Lift, clipFrames} from '../components/ProductScreen';
import {Note, Tag} from '../components/Tag';
import {clips, r, seg, stills, MODEL} from '../data';
import {prog} from '../theme';

const REWIND = 20;
// the real recording, in order: typing → (12 s server wait trimmed) → tools → the answer streaming in
const TYPE = {...seg.wTyping, at: REWIND, rate: 1};
const PULL = {...seg.wPulling, at: TYPE.at + clipFrames(TYPE), rate: 2.25};
const ASSESS = {...seg.wAssessing, at: PULL.at + clipFrames(PULL), rate: 3};
const STREAM = {...seg.wStreaming, at: ASSESS.at + clipFrames(ASSESS), rate: 2};
const ANSWER = STREAM.at + clipFrames(STREAM); // finished answer (still)

/** C06: the same question with Quantcase on: Claude uses it by itself and answers with a call and levels. */
export const C06With: React.FC<SceneProps> = ({cues, dur}) => {
  const f = useSceneFrame();
  const cue = cueOf(cues);
  const verdictAt = Math.max(cue('c06c', 290), ANSWER) + 8;
  const toSources = cue('c06d', 505);
  const layers: Layer[] = [
    {src: stills.wo0, opacity: f < REWIND ? 1 : 0},
    {src: clips.w, video: TYPE},
    {src: clips.w, video: PULL},
    {src: clips.w, video: ASSESS},
    {src: clips.w, video: STREAM},
    {src: stills.w0, opacity: f >= ANSWER && f < toSources ? 1 : 0},
    {src: stills.w1, opacity: f >= toSources ? 1 : 0},
  ];
  const cam =
    f < PULL.at
      ? [{f: 0, x: 960, y: 470, w: 1050}, {f: REWIND, x: 960, y: 500, w: 1300}]
      : f < ANSWER
        ? [{f: PULL.at, x: 960, y: 300, w: 1150}]
        : [{f: ANSWER, x: 960, y: 300, w: 1150}, {f: ANSWER + 20, x: 962, y: 470, w: 1050}, {f: toSources, x: 962, y: 600, w: 1050}];
  const tools = f >= PULL.at && f < ANSWER;
  return (
    <Paper>
      <KineticHeadline
        key={f < ANSWER ? 'a' : 'b'}
        text={f < ANSWER ? 'Same question. *Quantcase on.*' : 'With Quantcase. *A call, with levels.*'}
        size={72}
        align="center"
        frame={f < ANSWER ? f : f - ANSWER}
        style={{position: 'absolute', top: 74, left: 0, right: 0}}
      />
      <Display
        frame={f}
        cam={cam}
        layers={layers}
        overlay={(t, s, inner) => {
          const v = liftGeom(r.wVerdict, t, s, inner, inner.w * 0.9);
          const l = liftGeom(r.wLevels, t, s, inner, inner.w * 0.9);
          const src = liftGeom(r.wSources, t, s, inner, inner.w * 0.9);
          return (
            <>
              {/* rewind: the old answer folds back up */}
              {f < REWIND ? <AnswerMask rect={r.answer} p={1 - prog(f, 0, REWIND - 4)} toScreen={t} scale={s} /> : null}
              {f >= REWIND && f < PULL.at ? <Privacy rects={[r.greetingName]} toScreen={t} scale={s} /> : null}
              <Lift src={stills.w0} rect={r.wVerdict} from={v.from} to={v.to} p={env(f, verdictAt, verdictAt + 80)} />
              <Lift src={stills.w0} rect={r.wLevels} from={l.from} to={l.to} p={env(f, verdictAt + 80, toSources - 2)} />
              <Lift src={stills.w1} rect={r.wSources} from={src.from} to={src.to} p={env(f, toSources + 10, dur + 20)} />
              <Note text="Sped up · waits trimmed" opacity={tools ? 1 : 0} style={{right: 18, top: 18}} />
            </>
          );
        }}
      >
        <Tag label={f < REWIND ? 'Without Quantcase' : 'With Quantcase'} on={f >= REWIND} note={f < REWIND ? MODEL : `${MODEL} · Quantcase tools on Always allow`} style={{position: 'absolute', top: -40, left: 8}} />
      </Display>
      <ResearchNote opacity={prog(f, ANSWER, ANSWER + 15)} style={{left: 0, right: 0, textAlign: 'center', top: 970}} />
    </Paper>
  );
};
