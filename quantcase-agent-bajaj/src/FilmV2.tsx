import React from 'react';
import {AbsoluteFill, Audio, Sequence, getStaticFiles, interpolate, staticFile, useVideoConfig} from 'remotion';
import {TransitionSeries, linearTiming} from '@remotion/transitions';
import {fade} from '@remotion/transitions/fade';
import {PLAN, SCENES as LEN, SceneId, TRANSITION, scheduleLines} from './script-v2';
import {Captions} from './components/Caption';
import {SceneProps} from './components/Scene';
import {A02Ananya} from './scenes/A02Ananya';
import {A03Logins} from './scenes/A03Logins';
import {A04Slips} from './scenes/A04Slips';
import {A05Generic} from './scenes/A05Generic';
import {A06Diagnosis} from './scenes/A06Diagnosis';
import {A07Enterprise} from './scenes/A07Enterprise';
import {ChatScene} from './scenes/ChatScene';
import {A14Recap} from './scenes/A14Recap';
import {DiagramScene} from './scenes/DiagramScene';
import {A17FirmV2} from './scenes/A17FirmV2';
import {LeaderChatScene} from './scenes/LeaderChatScene';
import {A23Outcomes} from './scenes/A23Outcomes';
import {A24Stairs} from './scenes/A24Stairs';
import {A25Value} from './scenes/A25Value';
import {A18Close} from './scenes/A18Close';
import {colors} from './theme';

// v2 film: v1's scenes A02–A16 unchanged, then leadership (A17, A19–A25) and the close.
// Scenes that share one continuous shot are grouped: the leadership chat (A19–A22), the chat (A09–A13) and the diagram (A15–A16) have no cuts inside.
const GROUPS: Array<{scenes: SceneId[]; C: React.FC<SceneProps>}> = [
  {scenes: ['a02'], C: A02Ananya},
  {scenes: ['a03'], C: A03Logins},
  {scenes: ['a04'], C: A04Slips},
  {scenes: ['a05'], C: A05Generic},
  {scenes: ['a06'], C: A06Diagnosis},
  {scenes: ['a07'], C: A07Enterprise},
  {scenes: ['a09', 'a10', 'a11', 'a12', 'a13'], C: ChatScene},
  {scenes: ['a14'], C: A14Recap},
  {scenes: ['a15', 'a16'], C: DiagramScene},
  {scenes: ['a17'], C: A17FirmV2},
  {scenes: ['a19', 'a20', 'a21', 'a22'], C: LeaderChatScene},
  {scenes: ['a23'], C: A23Outcomes},
  {scenes: ['a24'], C: A24Stairs},
  {scenes: ['a25'], C: A25Value},
  {scenes: ['a18'], C: A18Close},
];

const hasFile = (name: string) => getStaticFiles().some((f) => f.name === name);

export const FilmV2: React.FC = () => {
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
