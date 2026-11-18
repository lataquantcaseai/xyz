import React from 'react';
import {useVideoConfig} from 'remotion';
import {QCMark, Wordmark} from '../components/Brand';
import {KineticHeadline} from '../components/KineticHeadline';
import {LightSweep} from '../components/Motion';
import {Paper, SceneProps, cueOf, useSceneFrame} from '../components/Scene';
import {colors, enter, fonts, prog} from '../theme';

/** r8: the line, then the mark and the name, held to the end. */
export const S8Close: React.FC<SceneProps> = ({cues}) => {
  const f = useSceneFrame();
  const {fps} = useVideoConfig();
  const cue = cueOf(cues);
  const a = cue('r8a', 12);
  const b = cue('r8b', 150);
  const lift = prog(f, b - 16, b + 10);
  const foot = enter(f, fps, b + 40);
  return (
    <Paper>
      <div style={{position: 'absolute', left: 0, right: 0, top: 300, display: 'flex', justifyContent: 'center', alignItems: 'center', gap: 26, opacity: lift}}>
        <QCMark size={112} frame={f} start={b - 10} />
        <KineticHeadline text="Quantcase Enterprise" size={100} delay={b - 4} frame={f} />
      </div>
      <div style={{position: 'absolute', left: 0, right: 0, top: 440 + (1 - lift) * 30}}>
        <KineticHeadline text="*Research, connected to*" size={58} align="center" delay={a} frame={f} />
      </div>
      <div style={{position: 'absolute', left: 0, right: 0, top: 506 + (1 - lift) * 30}}>
        <KineticHeadline text="every call and every client." size={58} align="center" delay={a + 26} frame={f} />
      </div>
      <div style={{position: 'absolute', left: 0, right: 0, top: 690, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 16, opacity: foot}}>
        <div style={{position: 'relative'}}>
          <Wordmark height={44} />
          <LightSweep f={f} a={b + 70} b={b + 110} strength={0.7} />
        </div>
        <div style={{fontFamily: fonts.sans, fontSize: 22, color: colors.soft}}>quantcase.ai</div>
      </div>
    </Paper>
  );
};
