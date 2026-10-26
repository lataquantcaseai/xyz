import React from 'react';
import {AbsoluteFill, Audio, Sequence, getStaticFiles, interpolate, staticFile, useVideoConfig} from 'remotion';
import {TransitionSeries, linearTiming} from '@remotion/transitions';
import {fade} from '@remotion/transitions/fade';
import {PLAN, SceneId, TRANSITION, sceneStart, scheduleLines} from './script';
import {Captions} from './components/Caption';
import {SceneProps} from './components/Scene';
import {K00Open} from './scenes/K00Open';
import {K01Open} from './scenes/K01Open';
import {K02Add} from './scenes/K02Add';
import {K03SignIn} from './scenes/K03SignIn';
import {K04Allow} from './scenes/K04Allow';
import {K05Check} from './scenes/K05Check';
import {K06Close} from './scenes/K06Close';
import {colors} from './theme';

const SCENES: Record<SceneId, React.FC<SceneProps>> = {
  k00: K00Open,
  k01: K01Open,
  k02: K02Add,
  k03: K03SignIn,
  k04: K04Allow,
  k05: K05Check,
  k06: K06Close,
};

const hasFile = (name: string) => getStaticFiles().some((f) => f.name === name);

export const Film: React.FC = () => {
  const {durationInFrames} = useVideoConfig();
  const lines = scheduleLines(PLAN);
  // scene-local start frame of each VO line, so visuals follow the narration
  const cuesFor = (i: number) => {
    const start = sceneStart(PLAN, i);
    return Object.fromEntries(lines.filter((l) => l.from >= start && l.from < start + PLAN[i].dur - TRANSITION).map((l) => [l.id, l.from - start]));
  };
  // music ducks smoothly under each VO line
  const duck = (f: number) =>
    Math.max(0, ...lines.map((l) => interpolate(f, [l.from - 12, l.from, l.from + l.dur, l.from + l.dur + 12], [0, 1, 1, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'})));

  return (
    <AbsoluteFill style={{background: colors.paper}}>
      <TransitionSeries>
        {PLAN.map((p, i) => {
          const Scene = SCENES[p.scene];
          return (
            <React.Fragment key={p.scene}>
              {i > 0 ? <TransitionSeries.Transition presentation={fade()} timing={linearTiming({durationInFrames: TRANSITION})} /> : null}
              <TransitionSeries.Sequence durationInFrames={p.dur}>
                <Scene dur={p.dur} cues={cuesFor(i)} />
              </TransitionSeries.Sequence>
            </React.Fragment>
          );
        })}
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
