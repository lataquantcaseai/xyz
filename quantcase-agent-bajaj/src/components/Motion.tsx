import React from 'react';
import {Audio, Sequence, interpolate, staticFile} from 'remotion';
import {colors, prog} from '../theme';

/** Counts the first number in a string up from zero: countStr('₹38.4 L', 0.5) → '₹19.2 L'. Keeps decimals and grouping. */
export const countStr = (s: string, p: number) =>
  s.replace(/\d[\d,]*(\.\d+)?/, (m) => {
    const dec = m.includes('.') ? m.split('.')[1].length : 0;
    const v = parseFloat(m.replace(/,/g, '')) * Math.min(1, Math.max(0, p));
    const fixed = v.toFixed(dec);
    if (!m.includes(',')) return fixed;
    const [int, frac] = fixed.split('.');
    return Number(int).toLocaleString('en-IN') + (frac ? '.' + frac : '');
  });

/** Small stroke icons (24×24), drawn on with p. */
const ICONS: Record<string, string> = {
  calendar: 'M4 6 H20 V20 H4 Z M4 10 H20 M8 3 V7 M16 3 V7',
  pause: 'M12 3 A9 9 0 1 1 12 21 A9 9 0 1 1 12 3 M10 9 V15 M14 9 V15',
  bubble: 'M4 5 H20 V16 H11 L7 20 V16 H4 Z',
  shield: 'M12 3 L20 6 V12 C20 17 16.5 20 12 21 C7.5 20 4 17 4 12 V6 Z',
  coin: 'M12 3 A9 9 0 1 1 12 21 A9 9 0 1 1 12 3 M15 9 H10.5 A1.75 1.75 0 0 0 10.5 12.5 H13.5 A1.75 1.75 0 0 1 13.5 16 H9 M12 7 V9 M12 16 V18',
  person: 'M12 4 A4 4 0 1 1 12 12 A4 4 0 1 1 12 4 M4 20 C5 16 8 14 12 14 C16 14 19 16 20 20',
  trend: 'M3 17 L9 11 L13 15 L21 7 M15 7 H21 V13',
  gift: 'M4 10 H20 V20 H4 Z M3 7 H21 V10 H3 Z M12 7 V20 M12 7 C10 3 6 4 7.5 7 M12 7 C14 3 18 4 16.5 7',
  lock: 'M6 11 H18 V20 H6 Z M9 11 V8 A3 3 0 0 1 15 8 V11',
};
export type IconName = keyof typeof ICONS;
export const Icon: React.FC<{name: IconName; size: number; p?: number; color?: string; width?: number; style?: React.CSSProperties}> = ({name, size, p = 1, color = colors.ink, width = 1.7, style}) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" style={{flex: 'none', ...style}}>
    <path d={ICONS[name]} pathLength={1} stroke={color} strokeWidth={width} strokeLinecap="round" strokeLinejoin="round" strokeDasharray={1} strokeDashoffset={1 - p} />
  </svg>
);

/** A small spinner arc (rotates with the frame). */
export const Spinner: React.FC<{f: number; size: number; color?: string; opacity?: number}> = ({f, size, color = colors.soft, opacity = 1}) => (
  <svg width={size} height={size} viewBox="0 0 16 16" style={{transform: `rotate(${f * 20}deg)`, opacity, flex: 'none'}}>
    <circle cx={8} cy={8} r={6} fill="none" stroke="#E6E2DA" strokeWidth={2} />
    <path d="M8 2 A6 6 0 0 1 14 8" fill="none" stroke={color} strokeWidth={2} strokeLinecap="round" />
  </svg>
);

/** One-shot sound effect, placed in scene frames. */
export const Sfx: React.FC<{at: number; src: string; dur?: number; volume?: number; loop?: boolean}> = ({at, src, dur = 30, volume = 0.3, loop}) =>
  at < 0 ? null : (
    <Sequence from={Math.round(at)} durationInFrames={Math.max(1, Math.round(dur))} layout="none">
      <Audio src={staticFile(`sfx/${src}`)} volume={volume} loop={loop} />
    </Sequence>
  );

/** Keystrokes for a typing range [a, b]. */
export const TypingSfx: React.FC<{range: number[]; volume?: number}> = ({range, volume = 0.16}) => <Sfx at={range[0]} dur={range[1] - range[0]} src="type.mp3" volume={volume} loop />;

export type PointerSeg = {from: number; to: number; start: {x: number; y: number}; target: () => {x: number; y: number}; click: number};

/**
 * A mouse pointer that appears, glides to a target, clicks (ripple), and fades.
 * Coordinates are in whatever space the parent uses; targets are functions so they can follow scrolling content.
 */
export const Pointer: React.FC<{f: number; segs: PointerSeg[]; scale?: number}> = ({f, segs, scale = 1}) => {
  const seg = segs.find((s) => f >= s.from - 12 && f <= s.click + 26);
  if (!seg) return null;
  const tgt = seg.target();
  const k = prog(f, seg.from, seg.to);
  const x = seg.start.x + (tgt.x - seg.start.x) * k;
  const y = seg.start.y + (tgt.y - seg.start.y) * k;
  const o = Math.min(prog(f, seg.from - 12, seg.from), 1 - prog(f, seg.click + 12, seg.click + 26));
  const press = interpolate(f, [seg.click - 2, seg.click, seg.click + 4], [1, 0.82, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  const rip = prog(f, seg.click, seg.click + 14);
  const ripO = f >= seg.click ? 1 - rip : 0;
  return (
    <div style={{position: 'absolute', left: x, top: y, zIndex: 20, pointerEvents: 'none', opacity: o}}>
      {ripO > 0 ? <div style={{position: 'absolute', left: -14 * rip * scale, top: -14 * rip * scale, width: 28 * rip * scale, height: 28 * rip * scale, borderRadius: '50%', border: `${1.5 * scale}px solid ${colors.gold}`, opacity: ripO}} /> : null}
      <svg width={15 * scale} height={22 * scale} viewBox="0 0 15 22" style={{transform: `scale(${press})`, transformOrigin: '0 0', filter: 'drop-shadow(0 2px 3px rgba(0,0,0,0.25))'}}>
        <path d="M1 1 L1 17 L5 13.4 L8.2 20.4 L10.9 19.2 L7.8 12.4 L13 12.4 Z" fill="#17181C" stroke="#fff" strokeWidth={1.2} strokeLinejoin="round" />
      </svg>
    </div>
  );
};

/** A soft diagonal light band that crosses its parent once, between frames a and b. */
export const LightSweep: React.FC<{f: number; a: number; b: number; strength?: number; radius?: number}> = ({f, a, b, strength = 0.35, radius = 0}) => {
  if (f < a - 1 || f > b + 1) return null;
  const k = prog(f, a, b);
  return (
    <div style={{position: 'absolute', inset: 0, borderRadius: radius, overflow: 'hidden', pointerEvents: 'none', zIndex: 30}}>
      <div style={{position: 'absolute', top: '-20%', bottom: '-20%', width: '35%', left: `${-40 + 150 * k}%`, transform: 'skewX(-18deg)', background: `linear-gradient(90deg, rgba(255,255,255,0) 0%, rgba(255,255,255,${strength}) 50%, rgba(255,255,255,0) 100%)`}} />
    </div>
  );
};

/** Three blinking typing dots. */
export const TypingDots: React.FC<{f: number; size?: number; color?: string; style?: React.CSSProperties}> = ({f, size = 8, color = colors.soft, style}) => (
  <div style={{display: 'flex', gap: size * 0.7, ...style}}>
    {[0, 1, 2].map((i) => (
      <div key={i} style={{width: size, height: size, borderRadius: size, background: color, opacity: 0.3 + 0.7 * Math.max(0, Math.sin((f - i * 4) / 4))}} />
    ))}
  </div>
);
