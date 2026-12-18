import React from 'react';
import {Chip} from '../data';
import {colors, fonts} from '../theme';
import {Spinner} from './Motion';

// Small pieces of the mock chat. All sizes are in the chat's logical pixels (the window is drawn at 1040 wide, shown at 1.25×).

export const chatInk = '#1F2430';
const tones: Record<Chip, {bg: string; fg: string}> = {
  gold: {bg: '#F6ECDF', fg: '#9A6A36'},
  red: {bg: '#F6E4E1', fg: colors.red},
  ink: {bg: '#E8EBEF', fg: colors.ink},
  green: {bg: '#E2F0E8', fg: colors.green},
};

/** Source tag: where a line or card came from. */
export const Src: React.FC<{text: string; glow?: number; style?: React.CSSProperties}> = ({text, glow = 0, style}) => (
  <span
    style={{
      fontFamily: fonts.mono,
      fontSize: 11.5,
      color: glow > 0.5 ? '#9A6A36' : colors.muted,
      background: glow > 0.5 ? '#F6ECDF' : colors.paper,
      boxShadow: glow > 0 ? `0 0 0 ${1.5 * glow}px ${colors.gold}` : undefined,
      borderRadius: 6,
      padding: '3px 8px',
      whiteSpace: 'nowrap',
      ...style,
    }}
  >
    {text}
  </span>
);

export const ReasonChip: React.FC<{text: string; tone: Chip}> = ({text, tone}) => (
  <span style={{fontFamily: fonts.sans, fontSize: 12.5, fontWeight: 600, color: tones[tone].fg, background: tones[tone].bg, borderRadius: 12, padding: '4px 11px', whiteSpace: 'nowrap'}}>{text}</span>
);

export const SignalChip: React.FC<{signal: string}> = ({signal}) => {
  const t = signal === 'BUY' ? tones.green : signal === 'ACCUMULATE' ? {bg: '#EDF5F0', fg: colors.green} : signal === 'HOLD' ? tones.ink : tones.red;
  return <span style={{fontFamily: fonts.sans, fontSize: 11.5, fontWeight: 700, letterSpacing: '0.06em', color: t.fg, background: t.bg, borderRadius: 6, padding: '4px 9px'}}>{signal}</span>;
};

/** Section label inside a reply or card. */
export const Label: React.FC<{children: React.ReactNode; style?: React.CSSProperties}> = ({children, style}) => (
  <div style={{fontFamily: fonts.sans, fontSize: 12, fontWeight: 600, letterSpacing: '0.12em', textTransform: 'uppercase', color: colors.soft, ...style}}>{children}</div>
);

export const Card: React.FC<{children: React.ReactNode; style?: React.CSSProperties}> = ({children, style}) => (
  <div style={{position: 'absolute', inset: 0, background: '#fff', border: `1px solid ${colors.rule}`, borderRadius: 14, padding: '16px 20px', boxSizing: 'border-box', ...style}}>{children}</div>
);

/** Tool calls: each row appears `step` frames apart from `at` (default 6), spins for `spin` frames (default 10), then resolves to a green check. */
export const TOOL_SPIN = 10;
export const ToolRows: React.FC<{tools: string[]; f: number; at: number; step?: number; spin?: number}> = ({tools, f, at, step = 6, spin = TOOL_SPIN}) => (
  <div style={{display: 'grid', gridTemplateColumns: '1fr 1fr', rowGap: 4, columnGap: 20}}>
    {tools.map((t, i) => {
      const o = Math.min(1, Math.max(0, (f - at - i * step) / Math.min(6, step * 2)));
      const done = Math.min(1, Math.max(0, (f - at - i * step - spin) / 5));
      return (
        <div key={t + i} style={{display: 'flex', alignItems: 'center', gap: 8, height: 20, opacity: o * (0.6 + 0.4 * done), fontFamily: fonts.mono, fontSize: 12.5, color: colors.muted, whiteSpace: 'nowrap'}}>
          {done < 1 ? (
            <Spinner f={f} size={13} opacity={1 - done} />
          ) : (
            <svg width={13} height={13} viewBox="0 0 13 13">
              <circle cx={6.5} cy={6.5} r={6.5} fill="#E2F0E8" />
              <path d="M3.6 6.8 L5.7 8.8 L9.5 4.6" stroke={colors.green} strokeWidth={1.5} fill="none" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          )}
          <span style={{color: colors.soft}}>Quantcase Enterprise ·</span> {t}
        </div>
      );
    })}
  </div>
);

/** A small score bar with its number. p: fill progress 0→1. */
export const ScoreBar: React.FC<{score: number; p: number; lit?: number}> = ({score, p, lit = 0}) => (
  <div style={{display: 'flex', alignItems: 'center', gap: 7, opacity: Math.min(1, p * 3)}}>
    <div style={{width: 46, height: 6, borderRadius: 3, background: '#ECE8E0', overflow: 'hidden'}}>
      <div style={{width: `${score * p}%`, height: '100%', borderRadius: 3, background: score >= 65 ? colors.green : score >= 46 ? colors.gold : colors.red}} />
    </div>
    <span style={{fontFamily: fonts.sans, fontSize: 14, fontWeight: lit > 0.5 ? 700 : 500, color: chatInk, width: 20}}>{Math.round(score * p)}</span>
  </div>
);

/** Table row helper: fixed-width cells. */
export const Row: React.FC<{cells: {w: number; node: React.ReactNode; align?: 'left' | 'right'}[]; h: number; style?: React.CSSProperties}> = ({cells, h, style}) => (
  <div style={{display: 'flex', alignItems: 'center', height: h, borderTop: `1px solid #F0EDE7`, ...style}}>
    {cells.map((c, i) => (
      <div key={i} style={{width: c.w, flex: 'none', textAlign: c.align ?? 'left', paddingRight: 10, boxSizing: 'border-box'}}>
        {c.node}
      </div>
    ))}
  </div>
);
