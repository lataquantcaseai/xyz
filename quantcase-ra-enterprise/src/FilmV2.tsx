import React from 'react';
import {AbsoluteFill, Audio, Sequence, getStaticFiles, interpolate, staticFile, useVideoConfig} from 'remotion';
import {TransitionSeries, linearTiming} from '@remotion/transitions';
import {fade} from '@remotion/transitions/fade';
import {PLAN, SCENES as LEN, SceneId, TRANSITION, scheduleLines} from './script-v2';
import {Captions} from './components/Caption';
import {SceneProps} from './components/Scene';
import {R1SystemsV2} from './scenes/v2/R1SystemsV2';
import {T1Terminal} from './scenes/v2/T1Terminal';
import {T2Depth} from './scenes/v2/T2Depth';
import {S2Layer} from './scenes/S2Layer';
import {ChatScene} from './scenes/ChatScene';
import {S6Firm} from './scenes/S6Firm';
import {DiagramScene} from './scenes/DiagramScene';
import {S8Close} from './scenes/S8Close';
import {colors} from './theme';

// v2 (PROMPT-v2.md): v1's scenes, with the second problem in r1 and the research terminal (t1, t2) after r2.
// The chat (r3–r5) is one continuous shot with no cuts inside.
const GROUPS: Array<{scenes: SceneId[]; C: React.FC<SceneProps>}> = [
  {scenes: ['r1'], C: R1SystemsV2},
  {scenes: ['r2'], C: S2Layer},
  {scenes: ['t1'], C: T1Terminal},
  {scenes: ['t2'], C: T2Depth},
  {scenes: ['r3', 'r4', 'r5'], C: ChatScene},
  {scenes: ['r6'], C: S6Firm},
  {scenes: ['r7'], C: DiagramScene},
  {scenes: ['r8'], C: S8Close},
];

const hasFile = (name: string) => getStaticFiles().some((f) => f.name === name);

export const FilmV2: React.FC = () => {
  const {durationInFrames} = useVideoConfig();
  const lines = scheduleLines(PLAN);
  const order = Object.keys(LEN) as SceneId[];
  const startOf = (s: SceneId) => order.slice(0, order.indexOf(s)).reduce((a, k) => a + LEN[k], 0);
  const groups = GROUPS.map((g, i) => {
    const start = startOf(g.scenes[0]);
    const last = i === GROUPS.length - 1;
    const dur = g.scenes.reduce((a, s) => a + LEN[s], 0) + (last ? 0 : TRANSITION);
    // group-local start frame of each VO line, plus '@scene' = where each sub-scene starts
    const cues: Record<string, number> = {};
    for (const s of g.scenes) cues[`@${s}`] = startOf(s) - start;
    for (const l of lines) if (l.from >= start && l.from < start + dur - (last ? 0 : TRANSITION)) cues[l.id] = l.from - start;
    return {...g, dur, cues};
  });
  // music ducks smoothly under each VO line
  const duck = (f: number) =>
    Math.max(0, ...lines.map((l) => interpolate(f, [l.from - 12, l.from, l.from + l.dur, l.from + l.dur + 12], [0, 1, 1, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'})));
  return (
    <AbsoluteFill style={{background: colors.paper}}>
      <TransitionSeries>
        {groups.map((g, i) => (
          <React.Fragment key={g.scenes[0]}>
            {i > 0 ? <TransitionSeries.Transition presentation={fade()} timing={linearTiming({durationInFrames: TRANSITION})} /> : null}
            <TransitionSeries.Sequence durationInFrames={g.dur}>
              <g.C dur={g.dur} cues={g.cues} />
            </TransitionSeries.Sequence>
          </React.Fragment>
        ))}
      </TransitionSeries>
      <Captions lines={lines.filter((l) => !l.hideCaption)} />
      {lines
        .filter((l) => hasFile(`vo/${l.id}.mp3`))
        .map((l) => (
          <Sequence key={l.id} from={l.from} durationInFrames={l.dur + 10} layout="none">
            <Audio src={staticFile(`vo/${l.id}.mp3`)} />
          </Sequence>
        ))}
      {hasFile('music.mp3') ? (
        <Audio
          src={staticFile('music.mp3')}
          loop
          volume={(f) =>
            (0.12 - 0.05 * duck(f)) *
            interpolate(f, [0, 30, durationInFrames - 60, durationInFrames], [0, 1, 1, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'})
          }
        />
      ) : null}
    </AbsoluteFill>
  );
};
