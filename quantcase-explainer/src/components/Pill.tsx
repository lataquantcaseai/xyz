import React from 'react';
import {colors, fonts} from '../theme';

export type Tone = 'green' | 'red' | 'muted' | 'gold' | 'ink';

export const toneColor = (t: Tone) => ({green: colors.green, red: colors.red, muted: colors.muted, gold: colors.gold, ink: colors.ink})[t];

/** Small mono tag, e.g. "Demo book" or "Terminal". */
export const Pill: React.FC<{children: React.ReactNode; tone?: Tone; solid?: boolean; size?: number; style?: React.CSSProperties}> = ({
  children,
  tone = 'muted',
  solid,
  size = 13,
  style,
}) => {
  const c = toneColor(tone);
  return (
    <span
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        gap: 8,
        fontFamily: fonts.mono,
        fontSize: size,
        fontWeight: 500,
        letterSpacing: '0.1em',
        textTransform: 'uppercase',
        whiteSpace: 'nowrap',
        padding: `${size * 0.35}px ${size * 0.85}px`,
        borderRadius: 999,
        color: solid ? '#fff' : c,
        background: solid ? c : `${c}12`,
        border: `1px solid ${solid ? c : `${c}30`}`,
        ...style,
      }}
    >
      {children}
    </span>
  );
};
