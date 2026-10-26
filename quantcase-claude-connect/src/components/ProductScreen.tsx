import React from 'react';
import {Img, OffthreadVideo, Sequence, interpolate, staticFile} from 'remotion';
import {EASE} from '../theme';

/** Page coordinates are CSS px of the captured 1920×1080 viewport. */
export type Rect = {x: number; y: number; w: number; h: number};
export type CamKey = {f: number; x: number; y: number; w: number}; // focus centre + visible page width
export type Cam = {cx: number; cy: number; zoom: number};
export type ToScreen = (x: number, y: number) => {x: number; y: number};

const PAGE_W = 1920;
/** Bezel thickness for a display of a given width. */
export const bezelOf = (width: number) => Math.round(Math.max(6, width * 0.008));

/** Eased camera between keyframes. A key's (x, y) is the focus centre, w the visible page width. */
export const camAt = (f: number, keys: CamKey[]): Cam => {
  const k = [...keys].sort((a, b) => a.f - b.f);
  if (f <= k[0].f) return {cx: k[0].x, cy: k[0].y, zoom: PAGE_W / k[0].w};
  for (let i = 0; i < k.length - 1; i++) {
    const a = k[i];
    const b = k[i + 1];
    if (f <= b.f) {
      const t = interpolate(f, [a.f, b.f], [0, 1], {easing: EASE, extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
      return {cx: a.x + (b.x - a.x) * t, cy: a.y + (b.y - a.y) * t, zoom: PAGE_W / (a.w + (b.w - a.w) * t)};
    }
  }
  const l = k[k.length - 1];
  return {cx: l.x, cy: l.y, zoom: PAGE_W / l.w};
};

/** A camera key that frames a rect with some breathing room. */
export const focus = (f: number, r: Rect, pad = 1.25): CamKey => ({f, x: r.x + r.w / 2, y: r.y + r.h / 2, w: Math.min(PAGE_W, Math.max(r.w * pad, (r.h * pad * 16) / 9))});
export const FULL_VIEW = (f: number): CamKey => ({f, x: 960, y: 540, w: PAGE_W});
export const STILL = camAt(0, [FULL_VIEW(0)]);

/** A still, or a video segment: `video` plays `from`…`to` seconds of the recording, starting at scene frame `at`. */
export type Layer = {
  src: string;
  opacity?: number;
  pageH?: number;
  dx?: number;
  dy?: number;
  clip?: Rect;
  video?: {from: number; to: number; at: number; rate?: number};
};

/** Frames a video layer occupies on screen. */
export const clipFrames = (v: NonNullable<Layer['video']>) => Math.round(((v.to - v.from) * 30) / (v.rate ?? 1));

const transformFor = (width: number, cam: Cam, pageH: number) => {
  const height = (width * 9) / 16;
  const s = (width / PAGE_W) * cam.zoom;
  const tx = Math.min(0, Math.max(width - PAGE_W * s, width / 2 - cam.cx * s));
  const ty = Math.min(0, Math.max(height - pageH * s, height / 2 - cam.cy * s));
  return {height, s, tx, ty};
};

/**
 * A real product capture on a minimal display (thin dark bezel, soft shadow), with an eased camera.
 * `overlay` receives a page→screen mapper (screen = inner display px) so highlights stay crisp.
 */
export const ProductScreen: React.FC<{
  layers: Layer[];
  cam: Cam;
  width: number;
  overlay?: (toScreen: ToScreen, scale: number) => React.ReactNode;
  style?: React.CSSProperties;
  shadow?: boolean;
}> = ({layers, cam, width, overlay, style, shadow = true}) => {
  const pageH = Math.max(...layers.map((l) => l.pageH ?? 1080));
  const {height, s, tx, ty} = transformFor(width, cam, pageH);
  const toScreen: ToScreen = (x, y) => ({x: tx + x * s, y: ty + y * s});
  const b = bezelOf(width);

  return (
    <div
      style={{
        width: width + b * 2,
        padding: b,
        borderRadius: 18 + b,
        background: 'linear-gradient(180deg, #1B2533 0%, #0B121D 100%)',
        boxShadow: shadow ? '0 50px 100px -20px rgba(13,21,34,0.35), 0 30px 60px -30px rgba(13,21,34,0.4), inset 0 0 0 1px rgba(255,255,255,0.06)' : undefined,
        ...style,
      }}
    >
      <div style={{position: 'relative', width, height, overflow: 'hidden', borderRadius: 14, background: '#EFEDE8'}}>
        <div style={{position: 'absolute', left: 0, top: 0, width: PAGE_W, height: pageH, transformOrigin: '0 0', transform: `translate(${tx}px, ${ty}px) scale(${s})`}}>
          {layers.map((l, i) => {
            if ((l.opacity ?? 1) <= 0) return null;
            const style: React.CSSProperties = {
              position: 'absolute',
              left: l.dx ?? 0,
              top: l.dy ?? 0,
              width: PAGE_W,
              height: l.pageH ?? 1080,
              opacity: l.opacity ?? 1,
              clipPath: l.clip ? `inset(${l.clip.y}px ${PAGE_W - l.clip.x - l.clip.w}px ${(l.pageH ?? 1080) - l.clip.y - l.clip.h}px ${l.clip.x}px)` : undefined,
            };
            if (l.video) {
              const v = l.video;
              return (
                <Sequence key={l.src + i} from={v.at} durationInFrames={clipFrames(v)} layout="none">
                  <OffthreadVideo src={staticFile(l.src)} muted startFrom={Math.round(v.from * 30)} playbackRate={v.rate ?? 1} style={style} />
                </Sequence>
              );
            }
            return <Img key={l.src + i} src={staticFile(l.src)} style={style} />;
          })}
        </div>
        {overlay ? <div style={{position: 'absolute', inset: 0}}>{overlay(toScreen, s)}</div> : null}
        {/* faint glass reflection */}
        <div style={{position: 'absolute', inset: 0, background: 'linear-gradient(115deg, rgba(255,255,255,0.07) 0%, rgba(255,255,255,0) 38%)', pointerEvents: 'none'}} />
      </div>
    </div>
  );
};

/** Page→canvas mapping for a ProductScreen whose outer box sits at (left, top). */
export const pageToCanvas = (left: number, top: number, width: number, cam: Cam, pageH = 1080): ToScreen => {
  const {s, tx, ty} = transformFor(width, cam, pageH);
  const b = bezelOf(width);
  return (x, y) => ({x: left + b + tx + x * s, y: top + b + ty + y * s});
};

/** Quiet focus ring: a soft veil over the rest of the screen and a white halo around the rect. */
export const ScreenHighlight: React.FC<{rect: Rect; p: number; toScreen: ToScreen; scale: number; dim?: number; radius?: number}> = ({
  rect,
  p,
  toScreen,
  scale,
  dim = 0.28,
  radius = 12,
}) => {
  if (p <= 0) return null;
  const a = toScreen(rect.x, rect.y);
  const pad = 6;
  return (
    <div
      style={{
        position: 'absolute',
        left: a.x - pad,
        top: a.y - pad,
        width: rect.w * scale + pad * 2,
        height: rect.h * scale + pad * 2,
        borderRadius: radius,
        boxShadow: `0 0 0 4000px rgba(20,28,40,${dim * p}), 0 0 0 ${2 * p}px rgba(255,255,255,${0.9 * p}), 0 12px 40px rgba(0,0,0,${0.18 * p})`,
      }}
    />
  );
};

const lerp = (a: number, b: number, t: number) => a + (b - a) * t;

/**
 * Apple-style "lift": the real UI region rises off the screen, enlarges crisply
 * (the captures are 2×) and the rest of the screen softens behind it.
 * Coordinates are in the space the overlay is drawn in.
 */
export const Lift: React.FC<{
  src: string;
  rect: Rect; // page region to lift
  from: {x: number; y: number; w: number}; // where the region currently sits (screen px)
  to: {x: number; y: number; w: number}; // where it settles (screen px)
  p: number; // 0..1 lift progress
  veil?: boolean;
  veilSize?: {w: number; h: number};
  radius?: number;
}> = ({src, rect, from, to, p, veil = true, veilSize, radius = 14}) => {
  if (p <= 0) return null;
  const w = lerp(from.w, to.w, p);
  const k = w / rect.w;
  const h = rect.h * k;
  return (
    <>
      {veil ? (
        <div
          style={{
            position: 'absolute',
            left: 0,
            top: 0,
            width: veilSize?.w ?? '100%',
            height: veilSize?.h ?? '100%',
            backdropFilter: `blur(${10 * p}px)`,
            background: `rgba(238,235,229,${0.45 * p})`,
          }}
        />
      ) : null}
      <div
        style={{
          position: 'absolute',
          left: lerp(from.x, to.x, p),
          top: lerp(from.y, to.y, p),
          width: w,
          height: h,
          overflow: 'hidden',
          borderRadius: radius * p,
          boxShadow: `0 ${40 * p}px ${90 * p}px rgba(13,21,34,${0.32 * p}), 0 0 0 1px rgba(255,255,255,${0.5 * p})`,
        }}
      >
        <Img src={staticFile(src)} style={{position: 'absolute', left: -rect.x * k, top: -rect.y * k, width: PAGE_W * k, height: 1080 * k, maxWidth: 'none'}} />
      </div>
    </>
  );
};

/** macOS-style pointer with a soft click ring. Position in the overlay's px. */
export const Cursor: React.FC<{x: number; y: number; click?: number; opacity?: number; size?: number}> = ({x, y, click = 0, opacity = 1, size = 1}) => (
  <div style={{position: 'absolute', left: x, top: y, opacity, pointerEvents: 'none', transform: `scale(${size})`, transformOrigin: '0 0'}}>
    {click > 0 && click < 1 ? (
      <div
        style={{
          position: 'absolute',
          left: -22 * (0.4 + click),
          top: -22 * (0.4 + click),
          width: 44 * (0.4 + click),
          height: 44 * (0.4 + click),
          borderRadius: 99,
          background: `rgba(20,37,57,${0.18 * (1 - click)})`,
        }}
      />
    ) : null}
    <svg width={26} height={30} viewBox="0 0 26 30" style={{transform: `scale(${click > 0 && click < 0.4 ? 0.88 : 1})`, transformOrigin: '2px 2px', filter: 'drop-shadow(0 3px 6px rgba(0,0,0,0.25))'}}>
      <path d="M2 2 L2 23 L7.5 18 L11.5 27 L15.5 25.3 L11.6 16.6 L19 16.6 Z" fill="#111" stroke="#fff" strokeWidth={1.8} strokeLinejoin="round" />
    </svg>
  </div>
);

/** Cursor path between page points: [{f, x, y}], eased. */
export const cursorAt = (f: number, path: {f: number; x: number; y: number}[]) => {
  if (f <= path[0].f) return path[0];
  for (let i = 0; i < path.length - 1; i++) {
    const a = path[i];
    const b = path[i + 1];
    if (f <= b.f) {
      const t = interpolate(f, [a.f, b.f], [0, 1], {easing: EASE});
      return {f, x: a.x + (b.x - a.x) * t, y: a.y + (b.y - a.y) * t};
    }
  }
  return path[path.length - 1];
};

/** A floating crop of a real capture, positioned in canvas px (used for the shared piece in system switches). */
export const Crop: React.FC<{src: string; rect: Rect; x: number; y: number; w: number; opacity?: number; radius?: number; shadow?: number}> = ({
  src,
  rect,
  x,
  y,
  w,
  opacity = 1,
  radius = 16,
  shadow = 1,
}) => {
  if (opacity <= 0) return null;
  const k = w / rect.w;
  return (
    <div
      style={{
        position: 'absolute',
        left: x,
        top: y,
        width: w,
        height: rect.h * k,
        overflow: 'hidden',
        borderRadius: radius,
        opacity,
        boxShadow: `0 ${50 * shadow}px ${110 * shadow}px rgba(13,21,34,${0.38 * shadow}), 0 0 0 1px rgba(255,255,255,0.35)`,
      }}
    >
      <Img src={staticFile(src)} style={{position: 'absolute', left: -rect.x * k, top: -rect.y * k, width: PAGE_W * k, height: 1080 * k, maxWidth: 'none'}} />
    </div>
  );
};
