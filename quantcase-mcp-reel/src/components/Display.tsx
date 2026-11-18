import React from 'react';
import {useVideoConfig} from 'remotion';
import {FRAME, colors, enter, prog} from '../theme';
import {Cam, CamKey, Lift, ProductScreen, Rect, ToScreen, camAt, pageToCanvas} from './ProductScreen';
import type {Layer} from './ProductScreen';

/** Aspect (w/h) of the standard portrait display, for `focus()`. */
export const ASPECT = FRAME.w / FRAME.h;

export type Overlay = (toScreen: ToScreen, scale: number) => React.ReactNode;

/** A capture on the standard portrait display, rising in at `enterAt`. */
export const Display: React.FC<{
  frame: number;
  layers: Layer[];
  cam: CamKey[] | Cam;
  enterAt?: number;
  overlay?: Overlay;
  children?: React.ReactNode; // drawn above the display box, in its coordinates
}> = ({frame, layers, cam, enterAt, overlay, children}) => {
  const {fps} = useVideoConfig();
  const s = enterAt === undefined ? 1 : enter(frame, fps, enterAt);
  const c = Array.isArray(cam) ? camAt(frame, cam) : cam;
  return (
    <div style={{position: 'absolute', left: FRAME.x, top: FRAME.y, opacity: s, transform: `translateY(${(1 - s) * 60}px) scale(${0.97 + 0.03 * s})`, transformOrigin: '50% 100%'}}>
      <ProductScreen layers={layers} cam={c} width={FRAME.w} height={FRAME.h} overlay={overlay} />
      {children}
    </div>
  );
};

/**
 * A Lift on the canvas: from the rect's place inside the standard display to a centred card `targetW` wide.
 * `y` sets where the card settles (canvas px); defaults to the display's optical centre.
 */
export const CanvasLift: React.FC<{frame: number; cam: CamKey[]; src: string; rect: Rect; p: number; targetW?: number; y?: number; pageH?: number}> = ({
  frame,
  cam,
  src,
  rect,
  p,
  targetW = 980,
  y,
  pageH = 1080,
}) => {
  if (p <= 0) return null;
  const c = camAt(frame, cam);
  const t = pageToCanvas(FRAME.x, FRAME.y, FRAME.w, FRAME.h, c, pageH);
  const a = t(rect.x, rect.y);
  const s = t(1, 0).x - t(0, 0).x;
  const th = (rect.h / rect.w) * targetW;
  return (
    <Lift
      src={src}
      rect={rect}
      p={p}
      from={{x: a.x, y: a.y, w: rect.w * s}}
      to={{x: (1080 - targetW) / 2, y: y ?? FRAME.y + FRAME.h * 0.42 - th / 2, w: targetW}}
      pageH={pageH}
    />
  );
};

/** In and out envelope for a Lift: up over 18 frames from `a`, down over 14 before `b`. */
export const env = (f: number, a: number, b: number) => Math.min(prog(f, a, a + 18), 1 - prog(f, b - 14, b));

/** Covers the answer below a moving edge so a finished answer can be revealed top-down. p: 0 hidden → 1 shown. */
export const AnswerMask: React.FC<{rect: Rect; p: number; toScreen: ToScreen; scale: number}> = ({rect, p, toScreen, scale}) => {
  if (p >= 1) return null;
  const edge = rect.y + rect.h * p;
  const a = toScreen(rect.x, edge);
  const h = (rect.y + rect.h - edge) * scale;
  const fade = 60 * scale;
  return <div style={{position: 'absolute', left: a.x, top: a.y - fade, width: rect.w * scale, height: h + fade, background: `linear-gradient(180deg, #FFFFFF00 0, #FFFFFF ${fade}px, #FFFFFF 100%)`}} />;
};

/** Soft blur over private areas of a capture (page rects). */
export const Privacy: React.FC<{rects: Rect[]; toScreen: ToScreen; scale: number}> = ({rects, toScreen, scale}) => (
  <>
    {rects.map((r, i) => {
      const a = toScreen(r.x, r.y);
      return <div key={i} style={{position: 'absolute', left: a.x, top: a.y, width: r.w * scale, height: r.h * scale, backdropFilter: 'blur(10px)', background: 'rgba(255,255,255,0.35)', borderRadius: 8}} />;
    })}
  </>
);

export const ResearchNote: React.FC<{opacity: number; top?: number}> = ({opacity, top = FRAME.y + FRAME.h + 34}) => (
  <div style={{position: 'absolute', left: 0, right: 0, top, textAlign: 'center', fontSize: 20, letterSpacing: '0.06em', color: colors.soft, opacity}}>
    Research view · Not investment advice
  </div>
);
