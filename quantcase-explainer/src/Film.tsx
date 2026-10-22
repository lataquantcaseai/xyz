import React from 'react';
import {AbsoluteFill, Audio, Sequence, getStaticFiles, interpolate, staticFile, useVideoConfig} from 'remotion';
import {TransitionSeries, linearTiming} from '@remotion/transitions';
import {fade} from '@remotion/transitions/fade';
import {slide} from '@remotion/transitions/slide';
import {Plan, SceneId, TRANSITION, scheduleLines} from './script';
import {Captions} from './components/Caption';
import {SceneProps} from './components/Scene';
import {S00Intro} from './scenes/S00Intro';
import {S01Problem} from './scenes/S01Problem';
import {S02Terminal} from './scenes/S02Terminal';
import {S03Mod} from './scenes/S03Mod';
import {S04Technicals} from './scenes/S04Technicals';
import {S05Coverage} from './scenes/S05Coverage';
import {S06Bridge} from './scenes/S06Bridge';
import {S07aBrief, S07bHeartbeat, S07cOpportunities} from './scenes/S07Desk';
import {S08Close} from './scenes/S08Close';
import {colors} from './theme';

const SCENES: Record<SceneId, React.FC<SceneProps>> = {
  s00: S00Intro,
  s01: S01Problem,
  s02: S02Terminal,
  s03: S03Mod,
  s04: S04Technicals,
  s05: S05Coverage,
  s06: S06Bridge,
  s07a: S07aBrief,
  s07b: S07bHeartbeat,
  s07c: S07cOpportunities,
  s08: S08Close,
};

// Quiet fades throughout; the Terminal ⇄ Desk switch is its own in-scene flip (S06).
const transitionInto = (s: SceneId) => (s === 's03' ? slide({direction: 'from-right'}) : fade());

const hasFile = (name: string) => getStaticFiles().some((f) => f.name === name);

export const Film: React.FC<{plan: Plan[]}> = ({plan}) => {
  const {durationInFrames} = useVideoConfig();
  const lines = scheduleLines(plan);
  // scene-local start frame of each VO line, so visuals follow the narration in every cut
  const cuesFor = (i: number) => {
    const start = plan.slice(0, i).reduce((a, p) => a + p.dur - TRANSITION, 0);
    return Object.fromEntries(lines.filter((l) => l.from >= start && l.from < start + plan[i].dur - TRANSITION).map((l) => [l.id, l.from - start]));
  };
  const fullVo = hasFile('voiceover.mp3');
  const music = hasFile('music.mp3');

  return (
    <AbsoluteFill style={{background: colors.paper}}>
      <TransitionSeries>
        {plan.map((p, i) => {
          const Scene = SCENES[p.scene];
          return (
            <React.Fragment key={`${p.scene}-${i}`}>
              {i > 0 ? (
                <TransitionSeries.Transition presentation={transitionInto(p.scene)} timing={linearTiming({durationInFrames: TRANSITION})} />
              ) : null}
              <TransitionSeries.Sequence durationInFrames={p.dur}>
                <Scene dur={p.dur} variant={p.variant} cues={cuesFor(i)} />
              </TransitionSeries.Sequence>
            </React.Fragment>
          );
        })}
      </TransitionSeries>

      <Captions lines={lines.filter((l) => !l.hideCaption)} />

      {/* voiceover: one full track if provided, otherwise per-line clips */}
      {fullVo ? (
        <Audio src={staticFile('voiceover.mp3')} />
      ) : (
        lines
          .filter((l) => hasFile(`vo/${l.id}.mp3`))
          .map((l) => (
            <Sequence key={`${l.id}-${l.from}`} from={l.from} durationInFrames={l.dur + 10} layout="none">
              <Audio src={staticFile(`vo/${l.id}.mp3`)} />
            </Sequence>
          ))
      )}
      {music ? (
        <Audio
          src={staticFile('music.mp3')}
          loop
          volume={(f) =>
            0.12 *
            interpolate(f, [0, 30, durationInFrames - 45, durationInFrames], [0, 1, 1, 0], {
              extrapolateLeft: 'clamp',
              extrapolateRight: 'clamp',
            })
          }
        />
      ) : null}
    </AbsoluteFill>
  );
};
