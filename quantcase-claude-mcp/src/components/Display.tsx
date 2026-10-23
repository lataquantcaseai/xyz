import React from 'react';
import {interpolate, useVideoConfig} from 'remotion';
import {FRAME, colors, enter, prog} from '../theme';
import {Cam, CamKey, Cursor, Layer, ProductScreen, Rect, ToScreen, bezelOf, camAt, cursorAt} from './ProductScreen';

export type Overlay = (toScreen: ToScreen, scale: number, inner: {w: number; h: number}) => React.ReactNode;

/** A capture on the standard display, rising in at `enterAt`. */
export const Display: React.FC<{
  frame: number;
  layers: Layer[];
  cam: CamKey[] | Cam;
  x?: number;
  y?: number;
  w?: number;
  enterAt?: number;
  overlay?: Overlay;
  children?: React.ReactNode; // drawn above the display box, in its coordinates
}> = ({frame, layers, cam, x = FRAME.x, y = FRAME.y, w = FRAME.w, enterAt, overlay, children}) => {
  const {fps} = useVideoConfig();
  const s = enterAt === undefined ? 1 : enter(frame, fps, enterAt);
  const c = Array.isArray(cam) ? camAt(frame, cam) : cam;
  const inner = {w, h: (w * 9) / 16};
  return (
    <div style={{position: 'absolute', left: x, top: y, opacity: s, transform: `translateY(${(1 - s) * 60}px) scale(${0.97 + 0.03 * s})`, transformOrigin: '50% 100%'}}>
      <ProductScreen layers={layers} cam={c} width={w} overlay={overlay ? (t, sc) => overlay(t, sc, inner) : undefined} />
      {children}
    </div>
  );
};

/** Lift geometry: from the rect's place on screen to a centred, enlarged spot. */
export const liftGeom = (rect: Rect, toScreen: ToScreen, scale: number, inner: {w: number; h: number}, targetW?: number) => {
  const a = toScreen(rect.x, rect.y);
  const tw = Math.min(inner.w * 0.9, targetW ?? rect.w * scale * 1.55);
  const th = (rect.h / rect.w) * tw;
  return {from: {x: a.x, y: a.y, w: rect.w * scale}, to: {x: (inner.w - tw) / 2, y: Math.max(16, (inner.h - th) / 2), w: tw}};
};

/** In and out envelope for a Lift: up over 18 frames from `a`, down over 14 before `b`. */
export const env = (f: number, a: number, b: number) => Math.min(prog(f, a, a + 18), 1 - prog(f, b - 14, b));

/**
 * Covers the answer below a moving edge, so a finished answer can be revealed top-down
 * (Claude rendered it in one go; this paces the reading). p: 0 hidden → 1 fully shown.
 */
export const AnswerMask: React.FC<{rect: Rect; p: number; toScreen: ToScreen; scale: number; bg?: string}> = ({rect, p, toScreen, scale, bg = '#FFFFFF'}) => {
  if (p >= 1) return null;
  const edge = rect.y + rect.h * p;
  const a = toScreen(rect.x, edge);
  const h = (rect.y + rect.h - edge) * scale;
  const fade = 60 * scale;
  return (
    <div
      style={{
        position: 'absolute',
        left: a.x,
        top: a.y - fade,
        width: rect.w * scale,
        height: h + fade,
        background: `linear-gradient(180deg, ${bg}00 0, ${bg} ${fade}px, ${bg} 100%)`,
      }}
    />
  );
};

/** Soft blur over private areas of a capture (page rects). */
export const Privacy: React.FC<{rects: Rect[]; toScreen: ToScreen; scale: number; tint?: number}> = ({rects, toScreen, scale, tint = 0.35}) => (
  <>
    {rects.map((r, i) => {
      const a = toScreen(r.x, r.y);
      return <div key={i} style={{position: 'absolute', left: a.x, top: a.y, width: r.w * scale, height: r.h * scale, backdropFilter: 'blur(10px)', background: `rgba(255,255,255,${tint})`, borderRadius: 8}} />;
    })}
  </>
);

/** A click: the pointer eases in from `from` and taps the rect's centre at frame `at`. */
export type Click = {at: number; rect: Rect};
export const centre = (r: Rect) => ({x: r.x + r.w / 2, y: r.y + r.h / 2});

/** `hover` moves the pointer onto each target without clicking it. */
export const Clicks: React.FC<{frame: number; clicks: Click[]; start: {x: number; y: number}; toScreen: ToScreen; show?: [number, number]; hover?: boolean}> = ({frame, clicks, start, toScreen, show, hover}) => {
  if (show && (frame < show[0] || frame > show[1])) return null;
  const path = [{f: (show?.[0] ?? 0), ...start}, ...clicks.flatMap((c) => [{f: c.at - 14, ...centre(c.rect)}, {f: c.at, ...centre(c.rect)}])];
  const p = cursorAt(frame, path);
  const s = toScreen(p.x, p.y);
  const c = clicks.find((k) => frame >= k.at && frame < k.at + 12);
  const click = c && !hover ? (frame - c.at) / 12 : 0;
  const o = show ? interpolate(frame, [show[0], show[0] + 8, show[1] - 8, show[1]], [0, 1, 1, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'}) : 1;
  return <Cursor x={s.x} y={s.y} click={click} opacity={o} />;
};

/** Display box size (outer) for layout maths. */
export const outerH = (w: number) => (w * 9) / 16 + bezelOf(w) * 2;

export const ResearchNote: React.FC<{opacity: number; style?: React.CSSProperties}> = ({opacity, style}) => (
  <div style={{position: 'absolute', fontSize: 15, letterSpacing: '0.06em', color: colors.soft, opacity, ...style}}>Research view · Not investment advice</div>
);
