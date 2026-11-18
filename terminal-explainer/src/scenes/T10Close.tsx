import React from 'react';
import {useVideoConfig} from 'remotion';
import {Wordmark} from '../components/Brand';
import {KineticHeadline} from '../components/KineticHeadline';
import {Paper, SceneProps, cueOf, useSceneFrame} from '../components/Scene';
import {colors, enter, fonts, prog} from '../theme';

/** T10: the two promises, then the wordmark and the line, held to the end. */
export const T10Close: React.FC<SceneProps> = ({cues}) => {
  const f = useSceneFrame();
  const {fps} = useVideoConfig();
  const cue = cueOf(cues);
  const b = cue('t10b', 180);
  const out = 1 - prog(f, b - 24, b - 6);
  const mark = enter(f, fps, b);
  const url = enter(f, fps, b + 40);
  return (
    <Paper>
      <div style={{position: 'absolute', left: 0, right: 0, top: 380, opacity: out, display: 'flex', flexDirection: 'column', gap: 18}}>
        <KineticHeadline text="Terminal tells you *what to believe.*" size={76} align="center" delay={cue('t10a', 15)} />
        <KineticHeadline text="Your diary keeps you *honest about why.*" size={76} align="center" delay={cue('t10a', 15) + 60} />
      </div>
      <div style={{position: 'absolute', left: 0, right: 0, top: 400, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 34}}>
        <div style={{opacity: mark, transform: `translateY(${(1 - mark) * 18}px)`}}>
          <Wordmark height={78} />
        </div>
        <KineticHeadline text="Research that powers *better decisions.*" size={56} align="center" delay={b + 14} />
        <div style={{opacity: url, fontFamily: fonts.sans, fontSize: 26, fontWeight: 500, letterSpacing: '-0.01em', color: colors.soft}}>quantcase.ai</div>
      </div>
    </Paper>
  );
};
