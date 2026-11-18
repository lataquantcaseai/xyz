import React from 'react';
import {colors, fonts} from '../theme';

/** Quiet label above a display: "WITHOUT QUANTCASE · Claude Sonnet 5.5" (reel sizes). `on` turns the dot green. */
export const Tag: React.FC<{label: string; note?: string; on?: boolean; style?: React.CSSProperties}> = ({label, note, on, style}) => (
  <div style={{display: 'flex', alignItems: 'center', gap: 10, fontFamily: fonts.sans, ...style}}>
    <span style={{width: 11, height: 11, borderRadius: 11, background: on ? colors.green : colors.soft}} />
    <span style={{fontSize: 21, fontWeight: 600, letterSpacing: '0.12em', textTransform: 'uppercase', color: on ? colors.ink : colors.muted}}>{label}</span>
    {note ? <span style={{fontSize: 19, letterSpacing: '0.03em', color: colors.soft}}>· {note}</span> : null}
  </div>
);

/** Small corner note on a display, e.g. "Sped up 4×". */
export const Note: React.FC<{text: string; opacity?: number; style?: React.CSSProperties}> = ({text, opacity = 1, style}) => (
  <div
    style={{
      position: 'absolute',
      padding: '7px 13px',
      borderRadius: 8,
      background: 'rgba(20,37,57,0.78)',
      color: '#fff',
      fontFamily: fonts.sans,
      fontSize: 18,
      fontWeight: 500,
      letterSpacing: '0.02em',
      opacity,
      ...style,
    }}
  >
    {text}
  </div>
);
