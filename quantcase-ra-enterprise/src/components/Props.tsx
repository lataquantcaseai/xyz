import React from 'react';
import {colors, fonts} from '../theme';
import {Spinner} from './Motion';

/** Fade/dim envelope: up over 16 frames from `a`, down over 14 before `b`. */
export const env = (f: number, a: number, b: number) => {
  const up = Math.min(1, Math.max(0, (f - a) / 16));
  const down = Math.min(1, Math.max(0, (b - f) / 14));
  const e = Math.min(up, down);
  return e * e * (3 - 2 * e);
};

/** Quiet grey note beside a display, e.g. "Research view · Not investment advice". */
export const TopNote: React.FC<{text: string; x: number; y: number; opacity?: number; align?: 'left' | 'right'}> = ({text, x, y, opacity = 1, align = 'left'}) => (
  <div style={{position: 'absolute', top: y, ...(align === 'left' ? {left: x} : {right: x}), fontFamily: fonts.sans, fontSize: 15, letterSpacing: '0.06em', color: colors.soft, opacity}}>{text}</div>
);

/** Six generic login windows, stacked across the frame. `n` = how many are visible (fractional = entering). */
export const PORTALS = ['Call log', 'Client database', 'Terminal', 'Filings', 'Excel model', 'Compliance'];
const POS = [
  {x: 150, y: 330, r: -1.6},
  {x: 440, y: 410, r: 1.2},
  {x: 730, y: 320, r: -0.8},
  {x: 1020, y: 420, r: 1.6},
  {x: 1310, y: 330, r: -1.2},
  {x: 1420, y: 560, r: 0.9},
];
export const PortalStack: React.FC<{n: number; style?: React.CSSProperties; f?: number; t0?: number; step?: number}> = ({n, style, f, t0 = 0, step = 1}) => (
  <div style={{position: 'absolute', inset: 0, ...style}}>
    {PORTALS.map((title, i) => {
      const a = Math.min(1, Math.max(0, n - i));
      if (a <= 0) return null;
      const e = 1 - Math.pow(1 - a, 3);
      const p = POS[i];
      // each window, once in: the caret types eight dots, then "Sign in" spins
      const local = f === undefined ? 999 : f - (t0 + (i + 1) * step);
      const dots = Math.max(0, Math.min(8, Math.floor(local / 1.5)));
      const spin = local > 14 && local < 30;
      return (
        <div
          key={title}
          style={{
            position: 'absolute',
            left: p.x,
            top: p.y,
            width: 360,
            height: 250,
            borderRadius: 14,
            background: colors.cardLight,
            border: `1px solid ${colors.rule}`,
            boxShadow: '0 18px 44px rgba(20,37,57,0.10)',
            opacity: e,
            transform: `translateY(${(1 - e) * 30}px) rotate(${p.r}deg)`,
            padding: '22px 26px',
            fontFamily: fonts.sans,
            boxSizing: 'border-box',
          }}
        >
          <div style={{fontSize: 22, fontWeight: 600, color: colors.ink, letterSpacing: '-0.01em'}}>{title}</div>
          <div style={{fontSize: 13, color: colors.soft, marginTop: 4}}>Sign in to continue</div>
          {['Username', 'Password'].map((l) => (
            <div key={l} style={{marginTop: 14, height: 38, borderRadius: 8, border: `1px solid ${colors.rule}`, display: 'flex', alignItems: 'center', padding: '0 12px', fontSize: 14, color: colors.soft}}>
              {l === 'Password' ? '•'.repeat(dots) : l}
              {l === 'Password' && dots < 8 && local > 0 ? <span style={{width: 1.5, height: 18, background: colors.ink, marginLeft: 1}} /> : null}
            </div>
          ))}
          <div style={{marginTop: 14, height: 34, width: 96, borderRadius: 8, background: colors.ink, color: '#fff', fontSize: 13, fontWeight: 600, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
            {spin && f !== undefined ? <Spinner f={f} size={16} color="#fff" /> : 'Sign in'}
          </div>
        </div>
      );
    })}
  </div>
);

/** The 45-minute preparation clock. p: ring fill 0→1, collapse: 0→1 shrinks it away. */
export const PrepClock: React.FC<{p: number; size?: number; collapse?: number; opacity?: number; number?: boolean; style?: React.CSSProperties}> = ({p, size = 260, collapse = 0, opacity = 1, number = true, style}) => {
  const r = size / 2 - 10;
  const c = 2 * Math.PI * r;
  const fill = p * (1 - collapse) * 0.75; // 45 of 60 minutes
  return (
    <div style={{position: 'absolute', width: size, height: size, opacity, transform: `scale(${1 - 0.25 * collapse})`, ...style}}>
      <svg width={size} height={size}>
        <circle cx={size / 2} cy={size / 2} r={r} fill={colors.paper} stroke={colors.rule} strokeWidth={6} />
        <circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke={colors.ink} strokeWidth={6} strokeLinecap="round" strokeDasharray={c} strokeDashoffset={c * (1 - fill)} transform={`rotate(-90 ${size / 2} ${size / 2})`} />
        {/* five-minute ticks and a hand that sweeps with the ring */}
        {Array.from({length: 12}, (_, i) => {
          const ang = (i / 12) * 2 * Math.PI;
          const r1 = r - 16;
          const r2 = r - (i % 3 === 0 ? 28 : 22);
          return <line key={i} x1={size / 2 + r1 * Math.sin(ang)} y1={size / 2 - r1 * Math.cos(ang)} x2={size / 2 + r2 * Math.sin(ang)} y2={size / 2 - r2 * Math.cos(ang)} stroke={colors.rule} strokeWidth={i % 3 === 0 ? 3 : 2} strokeLinecap="round" />;
        })}
        {number && fill > 0.01 ? <circle cx={size / 2 + r * Math.sin(fill * 2 * Math.PI)} cy={size / 2 - r * Math.cos(fill * 2 * Math.PI)} r={8} fill={colors.gold} /> : null}
        {number ? null : (
          <>
            <line x1={size / 2} y1={size / 2} x2={size / 2 + (r - 34) * Math.sin(fill * 2 * Math.PI)} y2={size / 2 - (r - 34) * Math.cos(fill * 2 * Math.PI)} stroke={colors.ink} strokeWidth={4} strokeLinecap="round" />
            <circle cx={size / 2} cy={size / 2} r={6} fill={colors.ink} />
          </>
        )}
      </svg>
      <div style={{position: 'absolute', inset: 0, display: number ? 'flex' : 'none', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', fontFamily: fonts.sans, color: colors.ink}}>
        <div style={{fontSize: size * 0.3, fontWeight: 600, letterSpacing: '-0.04em', lineHeight: 1}}>{Math.round(45 * p * (1 - collapse))}</div>
        <div style={{fontSize: size * 0.085, color: colors.soft, marginTop: 4}}>minutes</div>
      </div>
    </div>
  );
};

/** Ten unlabelled dashboard tiles in a 5×2 grid. */
export const TILE = {w: 190, h: 124, gap: 26};
export const tilePos = (i: number) => {
  const total = 5 * TILE.w + 4 * TILE.gap;
  return {x: (1920 - total) / 2 + (i % 5) * (TILE.w + TILE.gap), y: 360 + Math.floor(i / 5) * (TILE.h + TILE.gap)};
};
export const DashTile: React.FC<{i: number; style?: React.CSSProperties}> = ({i, style}) => (
  <div style={{position: 'absolute', width: TILE.w, height: TILE.h, borderRadius: 12, background: colors.cardLight, border: `1px solid ${colors.rule}`, boxShadow: '0 10px 26px rgba(20,37,57,0.07)', padding: 14, boxSizing: 'border-box', ...style}}>
    <div style={{width: 60 + ((i * 17) % 40), height: 7, borderRadius: 4, background: '#D9D5CC'}} />
    {i % 2 === 0 ? (
      <div style={{display: 'flex', alignItems: 'flex-end', gap: 7, height: 62, marginTop: 16}}>
        {[0, 1, 2, 3, 4, 5, 6].map((b) => (
          <div key={b} style={{flex: 1, height: 14 + ((i * 13 + b * 29) % 46), borderRadius: 3, background: b === (i + 3) % 7 ? '#C9C4B9' : '#E6E2DA'}} />
        ))}
      </div>
    ) : (
      <div style={{marginTop: 16, display: 'flex', flexDirection: 'column', gap: 9}}>
        {[0, 1, 2, 3].map((b) => (
          <div key={b} style={{display: 'flex', gap: 8}}>
            <div style={{width: 44 + ((i * 7 + b * 19) % 30), height: 6, borderRadius: 3, background: '#E6E2DA'}} />
            <div style={{flex: 1, height: 6, borderRadius: 3, background: '#EFECE6'}} />
            <div style={{width: 26, height: 6, borderRadius: 3, background: '#D9D5CC'}} />
          </div>
        ))}
      </div>
    )}
  </div>
);
