import {Easing, interpolate, spring} from 'remotion';
import {loadFont as loadInter} from '@remotion/google-fonts/Inter';
import {loadFont as loadMono} from '@remotion/google-fonts/JetBrainsMono';

const subsets: ('latin' | 'latin-ext')[] = ['latin', 'latin-ext'];
const sans = loadInter('normal', {weights: ['400', '500', '600', '700'], subsets}).fontFamily;
const mono = loadMono('normal', {weights: ['400', '500', '700'], subsets}).fontFamily;

// Palette taken from the live product and brand assets (logo navy #142539, dot #c38b53). Same as every Quantcase film.
export const colors = {
  paper: '#F5F3EF',
  soft: '#86868B',
  canvas: '#ECE8E0',
  ink: '#142539',
  navyDeep: '#0E1A2B',
  muted: '#6B6870',
  rule: '#E3DED5',
  gold: '#C38B53',
  cardLight: '#FFFFFF',
  green: '#1F7A4D',
  red: '#B4463C',
};

export const fonts = {
  sans: `${sans}, 'Segoe UI', sans-serif`,
  mono: `${mono}, Consolas, monospace`,
};

/** Vertical reel canvas (Instagram Reels, 9:16). */
export const CANVAS = {w: 1080, h: 1920};

/**
 * Instagram safe zones: the top ~200 px (Reels header) and the bottom ~380 px (handle, caption,
 * audio row) and the right ~120 px (like / comment / share) are covered by the app.
 * Headlines, the display and captions all sit inside these bounds.
 */
export const SAFE = {top: 200, bottom: 1540, right: 960};

/** Standard portrait display: inner 940 × 980 px, centred, under a two-line headline. */
export const FRAME = {x: 62, y: 420, w: 940, h: 980};

/** Headline block: top edge and size for the standard two-line headline. */
export const HEAD = {top: 206, size: 70};

export const EASE = Easing.bezier(0.16, 1, 0.3, 1);

/** 0→1 eased progress between two frames. */
export const prog = (frame: number, from: number, to: number) =>
  interpolate(frame, [from, to], [0, 1], {
    easing: EASE,
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

/** Entrance spring (damping 200: no bounce). */
export const enter = (frame: number, fps: number, delay = 0, durationInFrames?: number) =>
  spring({frame: frame - delay, fps, config: {damping: 200}, durationInFrames});

/** Standard entrance: rise 24px and fade in. */
export const rise = (frame: number, fps: number, delay = 0, dist = 24): React.CSSProperties => {
  const s = enter(frame, fps, delay);
  return {opacity: s, transform: `translateY(${(1 - s) * dist}px)`};
};
