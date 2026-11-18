import React from 'react';
import {Img, staticFile} from 'remotion';
import {colors, prog} from '../theme';

/**
 * The real Quantcase mark (from the frontend's logos/logo-white.svg), drawn on:
 * signal lines → brackets → gold dot.
 */
export const QCMark: React.FC<{size: number; frame: number; start?: number; color?: string; dot?: boolean}> = ({size, frame, start = 0, color = colors.ink, dot: showDot = true}) => {
  const lines = prog(frame, start, start + 14);
  const br = prog(frame, start + 6, start + 26);
  const dot = prog(frame, start + 20, start + 34);
  const bracketLen = 7 + 30 + 7;
  return (
    <svg width={size} height={size} viewBox="-4.5 0 48 48" fill="none">
      {[
        ['M1 14 L8 20', 1, 14],
        ['M1 24 L8 24', 1, 24],
        ['M1 34 L8 28', 1, 34],
      ].map(([d, cx, cy]) => (
        <g key={d as string} opacity={0.65 * lines}>
          <path d={d as string} stroke={color} strokeWidth={1.4} strokeLinecap="round" />
          <circle cx={cx as number} cy={cy as number} r={1.4} fill={color} />
        </g>
      ))}
      {['M17 9 H10 V39 H17', 'M31 9 H38 V39 H31'].map((d) => (
        <path
          key={d}
          d={d}
          stroke={color}
          strokeWidth={2.6}
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeDasharray={bracketLen}
          strokeDashoffset={bracketLen * (1 - br)}
        />
      ))}
      {showDot ? <circle cx={24} cy={24} r={5 * dot} fill={colors.gold} /> : null}
    </svg>
  );
};

/** The real wordmark lockup (logos/logo-text-dark.png, 769×177). */
export const Wordmark: React.FC<{height: number; style?: React.CSSProperties}> = ({height, style}) => (
  <Img src={staticFile('brand/wordmark.png')} style={{height, width: (height * 769) / 177, ...style}} />
);
