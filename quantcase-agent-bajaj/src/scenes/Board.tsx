import React from 'react';
import {KineticHeadline} from '../components/KineticHeadline';
import {Paper, SceneProps, useSceneFrame} from '../components/Scene';
import {Tag} from '../components/Tag';
import {BOARDS, SceneId} from '../script';
import {colors, fonts, prog} from '../theme';

/** Animatic placeholder: the scene's headline and its storyboard note, until the real scene is built. */
export const Board: React.FC<SceneProps & {scene: SceneId}> = ({scene}) => {
  const f = useSceneFrame();
  const b = BOARDS[scene];
  const note = prog(f, 30, 55);
  return (
    <Paper>
      <Tag label={`${scene} · ${b.title}`} note="Animatic" style={{position: 'absolute', left: 120, top: 70}} />
      <div style={{position: 'absolute', left: 160, right: 160, top: 300}}>
        <KineticHeadline text={b.headline} size={96} align="center" delay={8} />
      </div>
      <div
        style={{
          position: 'absolute',
          left: 360,
          right: 360,
          top: 620,
          opacity: note,
          transform: `translateY(${(1 - note) * 16}px)`,
          padding: '26px 32px',
          borderRadius: 16,
          border: `1px solid ${colors.rule}`,
          background: colors.cardLight,
          fontFamily: fonts.sans,
          fontSize: 24,
          lineHeight: 1.45,
          color: colors.muted,
        }}
      >
        <span style={{fontWeight: 600, color: colors.ink}}>Visual. </span>
        {b.visual}
      </div>
    </Paper>
  );
};
