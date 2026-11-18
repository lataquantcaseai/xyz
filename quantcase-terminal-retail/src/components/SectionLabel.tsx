import React from 'react';
import {useCurrentFrame, useVideoConfig} from 'remotion';
import {colors, fonts, layout, rise} from '../theme';

export const SectionLabel: React.FC<{children: string; dark?: boolean; delay?: number; top?: number}> = ({children, dark, delay = 0, top = 56}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  return (
    <div
      style={{
        position: 'absolute',
        left: layout.padX,
        top,
        whiteSpace: 'nowrap',
        fontFamily: fonts.mono,
        fontSize: 18,
        letterSpacing: '0.12em',
        textTransform: 'uppercase',
        color: dark ? 'rgba(250,248,243,0.6)' : colors.muted,
        display: 'flex',
        alignItems: 'center',
        gap: 14,
        ...rise(frame, fps, delay, 12),
      }}
    >
      <span style={{width: 8, height: 8, borderRadius: 99, background: colors.gold}} />
      {children}
    </div>
  );
};

/** Market-data disclaimer, mono 14px muted. */
export const Footer: React.FC<{text: string; dark?: boolean; top?: number}> = ({text, dark, top = 59}) => (
  <div
    style={{
      position: 'absolute',
      right: layout.padX,
      top,
      fontFamily: fonts.mono,
      fontSize: 14,
      letterSpacing: '0.04em',
      color: dark ? 'rgba(250,248,243,0.45)' : colors.muted,
    }}
  >
    {text}
  </div>
);
