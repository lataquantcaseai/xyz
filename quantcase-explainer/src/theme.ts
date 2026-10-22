import {Easing, interpolate, spring} from 'remotion';
import {loadFont as loadNewsreader} from '@remotion/google-fonts/Newsreader';
import {loadFont as loadInter} from '@remotion/google-fonts/Inter';
import {loadFont as loadMono} from '@remotion/google-fonts/JetBrainsMono';

const subsets: ('latin' | 'latin-ext')[] = ['latin', 'latin-ext'];
const serif = loadNewsreader('normal', {weights: ['400', '500'], subsets}).fontFamily;
loadNewsreader('italic', {weights: ['400', '500'], subsets});
const sans = loadInter('normal', {weights: ['400', '500', '600', '700'], subsets}).fontFamily;
const mono = loadMono('normal', {weights: ['400', '500', '700'], subsets}).fontFamily;

// Palette taken from the live product and brand assets (logo navy #142539, dot #c38b53).
export const colors = {
  paper: '#F5F3EF', // warm off-white, close to the app canvas
  soft: '#86868B', // secondary headline tone
  canvas: '#ECE8E0', // deeper backdrop behind product frames
  ink: '#142539', // brand navy
  navyDeep: '#0E1A2B',
  muted: '#6B6870',
  rule: '#E3DED5',
  gold: '#C38B53',
  cardLight: '#FFFFFF',
  green: '#1F7A4D',
  red: '#B4463C',
};

export const fonts = {
  serif: `${serif}, Georgia, serif`,
  sans: `${sans}, 'Segoe UI', sans-serif`,
  mono: `${mono}, Consolas, monospace`,
};

export const layout = {
  width: 1920,
  height: 1080,
  padX: 120,
  padY: 90,
};

/** Standard display: 1300px screen, centred under a headline. */
export const FRAME = {x: 310, y: 210, w: 1300};

export const shadow = '0 30px 80px rgba(20,37,57,0.14), 0 2px 8px rgba(20,37,57,0.06)';
export const radius = 16;

export const EASE = Easing.bezier(0.16, 1, 0.3, 1);

export const navyGradient = `radial-gradient(120% 90% at 20% 0%, #1D3352 0%, ${colors.navyDeep} 65%)`;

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

/** Count-up with clamp. */
export const count = (frame: number, from: number, to: number, target: number, decimals = 0) =>
  Number(
    interpolate(frame, [from, to], [0, target], {
      easing: EASE,
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
    }).toFixed(decimals),
  );

export const fmtNum = (n: number) => n.toLocaleString('en-US');
