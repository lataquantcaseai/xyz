import React from 'react';
import {useVideoConfig} from 'remotion';
import {KineticHeadline} from '../components/KineticHeadline';
import {Paper, SceneProps, cueOf, useSceneFrame} from '../components/Scene';
import {colors, enter, fonts, prog} from '../theme';

/**
 * R00: the scroll-stopper. A big question on paper, on screen from frame 0 (no logo), then a
 * short teaser that promises the answer. The demo in R01 backs the question up with a real capture.
 */
export const R00Question: React.FC<SceneProps> = ({cues}) => {
  const f = useSceneFrame();
  const {fps} = useVideoConfig();
  const cue = cueOf(cues);
  // "There's a fix." lands with the second phrase of the VO (starts 2.9 s into r00a)
  const fixAt = cue('r00a', 4) + 85;
  const fix = enter(f, fps, fixAt);
  // a slow push-in keeps the still frame alive
  const push = 1 + 0.03 * prog(f, 0, 140);
  return (
    <Paper>
      <div style={{position: 'absolute', left: 60, right: 60, top: 620, transform: `scale(${push})`, transformOrigin: '50% 30%'}}>
        {/* frame + 18: the first words are already legible on frame 0 (autoplay and cover) */}
        <KineticHeadline text="Fed up with vague stock answers *from Claude?*" size={104} align="center" stack stagger={3} frame={f + 18} />
        <div
          style={{
            marginTop: 64,
            textAlign: 'center',
            fontFamily: fonts.sans,
            fontSize: 52,
            fontWeight: 600,
            letterSpacing: '-0.025em',
            color: colors.ink,
            opacity: fix,
            filter: fix < 0.99 ? `blur(${(1 - fix) * 8}px)` : undefined,
            transform: `translateY(${(1 - fix) * 20}px)`,
          }}
        >
          There’s a fix<span style={{color: colors.gold}}>.</span>
        </div>
      </div>
    </Paper>
  );
};
