import React from 'react';
import {useCurrentFrame, useVideoConfig} from 'remotion';
import {colors, enter, fonts} from '../theme';

/** Parses "Primary text *secondary tone*" into segments. */
export const parseAccent = (s: string) =>
  s.split(/(\*[^*]+\*)/).filter(Boolean).map((p) => ({accent: p.startsWith('*'), text: p.replace(/\*/g, '')}));

/**
 * Apple-style headline: tight sans, two tones (ink + soft grey), words resolve
 * from a light blur while rising 24px, 4 frames apart.
 */
export const KineticHeadline: React.FC<{
  text: string;
  size?: number;
  delay?: number;
  stagger?: number;
  color?: string;
  accentColor?: string;
  align?: 'left' | 'center';
  frame?: number;
  weight?: number;
  style?: React.CSSProperties;
  /** Reel layout: put each tone (ink, then grey) on its own line instead of letting them wrap mid-phrase. */
  stack?: boolean;
}> = ({text, size = 88, delay = 0, stagger = 4, color = colors.ink, accentColor = colors.soft, align = 'left', frame: frameProp, weight = 600, style, stack}) => {
  const cur = useCurrentFrame();
  const frame = frameProp ?? cur;
  const {fps} = useVideoConfig();
  let i = 0;
  return (
    <div
      style={{
        fontFamily: fonts.sans,
        fontSize: size,
        fontWeight: weight,
        lineHeight: 1.06,
        letterSpacing: '-0.035em',
        color,
        textAlign: align,
        ...style,
      }}
    >
      {parseAccent(text).map((seg, si) => {
        const words = (stack ? seg.text.trim() : seg.text).split(/(\s+)/).map((w, wi) => {
          if (w === '') return null;
          if (/^\s+$/.test(w)) return <span key={`${si}-${wi}`}> </span>;
          const s = enter(frame, fps, delay + i++ * stagger);
          return (
            <span
              key={`${si}-${wi}`}
              style={{
                display: 'inline-block',
                opacity: s,
                filter: s < 0.99 ? `blur(${(1 - s) * 10}px)` : undefined,
                transform: `translateY(${(1 - s) * 24}px)`,
                color: seg.accent ? accentColor : undefined,
              }}
            >
              {w}
            </span>
          );
        });
        return stack ? <div key={si}>{words}</div> : <React.Fragment key={si}>{words}</React.Fragment>;
      })}
    </div>
  );
};
