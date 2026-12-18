import React from 'react';
import {AbsoluteFill, Audio, Sequence, getStaticFiles, interpolate, staticFile, useVideoConfig} from 'remotion';
import {TransitionSeries, linearTiming} from '@remotion/transitions';
import {fade} from '@remotion/transitions/fade';
import {PLAN, SCENES as LEN, SceneId, TRANSITION, scheduleLines} from './script-short';
import {Captions} from './components/Caption';
import {SceneProps} from './components/Scene';
import {ChatScene} from './scenes/ChatScene';
import {DiagramScene} from './scenes/DiagramScene';
import {A18Close} from './scenes/A18Close';
import {S01Ananya} from './scenes/short/S01Ananya';
import {S02Morning} from './scenes/short/S02Morning';
import {S03Generic} from './scenes/short/S03Generic';
import {S04Layer} from './scenes/short/S04Layer';
import {S12Firm} from './scenes/short/S12Firm';
import {S13Stairs} from './scenes/short/S13Stairs';
import {colors} from './theme';

// Short cut (PROMPT-short.md). Scenes that share one continuous shot are grouped: the chat (S05–S09) and the diagram
// (S10–S11) have no cuts inside. The chat, diagram and close reuse the v1 components with variant="short".
const GROUPS: Array<{scenes: SceneId[]; C: React.FC<SceneProps>}> = [
  {scenes: ['s01'], C: S01Ananya},
  {scenes: ['s02'], C: S02Morning},
  {scenes: ['s03'], C: S03Generic},
  {scenes: ['s04'], C: S04Layer},
  {scenes: ['s05', 's06', 's07', 's08', 's09'], C: ChatScene},
  {scenes: ['s10', 's11'], C: DiagramScene},
  {scenes: ['s12'], C: S12Firm},
  {scenes: ['s13'], C: S13Stairs},
  {scenes: ['s14'], C: A18Close},
];

const hasFile = (name: string) => getStaticFiles().some((f) => f.name === name);

export const FilmShort: React.FC = () => {
  const {durationInFrames} = useVideoConfig();
  const lines = scheduleLines(PLAN);
  const order = Object.keys(LEN) as SceneId[];
  const startOf = (s: SceneId) => order.slice(0, order.indexOf(s)).reduce((a, k) => a + LEN[k], 0);
  const groups = GROUPS.map((g, i) => {
    const start = startOf(g.scenes[0]);
    const dur = g.scenes.reduce((a, s) => a + LEN[s], 0) + (i < GROUPS.length - 1 ? TRANSITION : 0);
    // group-local start frame of each VO line, plus '@scene' = where each sub-scene starts
    const cues: Record<string, number> = {};
    for (const s of g.scenes) cues[`@${s}`] = startOf(s) - start;
    for (const l of lines) if (l.from >= start && l.from < start + dur - (i < GROUPS.length - 1 ? TRANSITION : 0)) cues[l.id] = l.from - start;
    return {...g, dur, cues};
  });
  // music ducks smoothly under each VO line (0.12 → 0.07)
  const duck = (f: number) =>
    Math.max(0, ...lines.map((l) => interpolate(f, [l.from - 12, l.from, l.from + l.dur, l.from + l.dur + 12], [0, 1, 1, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'})));
  return (
    <AbsoluteFill style={{background: colors.paper}}>
      <TransitionSeries>
        {groups.map((g, i) => (
          <React.Fragment key={g.scenes[0]}>
            {i > 0 ? <TransitionSeries.Transition presentation={fade()} timing={linearTiming({durationInFrames: TRANSITION})} /> : null}
            <TransitionSeries.Sequence durationInFrames={g.dur}>
              <g.C dur={g.dur} cues={g.cues} variant="short" />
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
