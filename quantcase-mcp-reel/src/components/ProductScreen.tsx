import React from 'react';
import {Img, OffthreadVideo, Sequence, interpolate, staticFile} from 'remotion';
import {EASE} from '../theme';

/**
 * Same display system as the landscape films, generalised to any aspect, so the 16:9 claude.ai
 * captures can sit in a tall 9:16 reel display with the camera tracking the chat column.
 * Page coordinates are CSS px of the captured 1920×1080 viewport.
 */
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

/** A camera key that frames a rect with breathing room, for a display of aspect w/h. */
export const focus = (f: number, r: Rect, pad = 1.15, aspect = 16 / 9): CamKey => ({
  f,
  x: r.x + r.w / 2,
  y: r.y + r.h / 2,
  w: Math.min(PAGE_W, Math.max(r.w * pad, r.h * pad * aspect)),
});

/** A still, or a video segment: `video` plays `from`…`to` seconds of the recording, starting at scene frame `at`. */
export type Layer = {
  src: string;
  opacity?: number;
  pageH?: number;
  video?: {from: number; to: number; at: number; rate?: number};
};

/** Frames a video layer occupies on screen. */
export const clipFrames = (v: NonNullable<Layer['video']>) => Math.round(((v.to - v.from) * 30) / (v.rate ?? 1));

const transformFor = (width: number, height: number, cam: Cam, pageH: number) => {
  const s = (width / PAGE_W) * cam.zoom;
  const tx = Math.min(0, Math.max(width - PAGE_W * s, width / 2 - cam.cx * s));
  const ty = Math.min(0, Math.max(height - pageH * s, height / 2 - cam.cy * s));
  return {s, tx, ty};
};

/**
 * A real product capture on a minimal display (thin dark bezel, soft shadow, faint glass), with an eased camera.
 * `overlay` receives a page→screen mapper (screen = inner display px) so highlights stay crisp.
 */
export const ProductScreen: React.FC<{
  layers: Layer[];
  cam: Cam;
  width: number;
  height: number;
  overlay?: (toScreen: ToScreen, scale: number) => React.ReactNode;
}> = ({layers, cam, width, height, overlay}) => {
  const pageH = Math.max(...layers.map((l) => l.pageH ?? 1080));
  const {s, tx, ty} = transformFor(width, height, cam, pageH);
  const toScreen: ToScreen = (x, y) => ({x: tx + x * s, y: ty + y * s});
  const b = bezelOf(width);

  return (
    <div
      style={{
        width: width + b * 2,
        padding: b,
        borderRadius: 18 + b,
        background: 'linear-gradient(180deg, #1B2533 0%, #0B121D 100%)',
        boxShadow: '0 50px 100px -20px rgba(13,21,34,0.35), 0 30px 60px -30px rgba(13,21,34,0.4), inset 0 0 0 1px rgba(255,255,255,0.06)',
      }}
    >
      <div style={{position: 'relative', width, height, overflow: 'hidden', borderRadius: 14, background: '#FFFFFF'}}>
        <div style={{position: 'absolute', left: 0, top: 0, width: PAGE_W, height: pageH, transformOrigin: '0 0', transform: `translate(${tx}px, ${ty}px) scale(${s})`}}>
          {layers.map((l, i) => {
            if ((l.opacity ?? 1) <= 0) return null;
            const style: React.CSSProperties = {position: 'absolute', left: 0, top: 0, width: PAGE_W, height: l.pageH ?? 1080, opacity: l.opacity ?? 1};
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
        <div style={{position: 'absolute', inset: 0, background: 'linear-gradient(115deg, rgba(255,255,255,0.07) 0%, rgba(255,255,255,0) 38%)', pointerEvents: 'none'}} />
      </div>
    </div>
  );
};

/** Page→canvas mapping for a ProductScreen whose outer box sits at (left, top). */
export const pageToCanvas = (left: number, top: number, width: number, height: number, cam: Cam, pageH = 1080): ToScreen => {
  const {s, tx, ty} = transformFor(width, height, cam, pageH);
  const b = bezelOf(width);
  return (x, y) => ({x: left + b + tx + x * s, y: top + b + ty + y * s});
};

/** Quiet focus ring: a soft veil over the rest of the screen and a white halo around the rect. No gold boxes. */
export const ScreenHighlight: React.FC<{rect: Rect; p: number; toScreen: ToScreen; scale: number; dim?: number; radius?: number}> = ({
  rect,
  p,
  toScreen,
  scale,
  dim = 0.28,
  radius = 10,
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
 * Apple-style "lift": the real UI region rises off the screen and enlarges crisply (the stills are 1.25×).
 * In the reel it is drawn on the canvas, not inside the display, so it can grow past the display edge.
 */
export const Lift: React.FC<{
  src: string;
  rect: Rect;
  from: {x: number; y: number; w: number};
  to: {x: number; y: number; w: number};
  p: number;
  radius?: number;
  pageH?: number; // height of a stitched (scrolled) page; 1080 for a single screen
}> = ({src, rect, from, to, p, radius = 16, pageH = 1080}) => {
  if (p <= 0) return null;
  const w = lerp(from.w, to.w, p);
  const k = w / rect.w;
  const pad = 14 * p; // white margin so a tight crop reads as a card, not a sliver
  return (
    <div
      style={{
        position: 'absolute',
        left: lerp(from.x, to.x, p) - pad,
        top: lerp(from.y, to.y, p) - pad,
        padding: pad,
        background: '#FFFFFF',
        borderRadius: radius * p,
        boxShadow: `0 ${40 * p}px ${90 * p}px rgba(13,21,34,${0.32 * p}), 0 0 0 1px rgba(255,255,255,${0.5 * p})`,
      }}
    >
      <div style={{position: 'relative', width: w, height: rect.h * k, overflow: 'hidden'}}>
        <Img src={staticFile(src)} style={{position: 'absolute', left: -rect.x * k, top: -rect.y * k, width: PAGE_W * k, height: pageH * k, maxWidth: 'none'}} />
      </div>
    </div>
  );
};

/** Soft veil drawn inside the display while a Lift is up (backdrop blur 10 px + paper tint). */
export const LiftVeil: React.FC<{p: number}> = ({p}) =>
  p <= 0 ? null : <div style={{position: 'absolute', inset: 0, backdropFilter: `blur(${10 * p}px)`, background: `rgba(238,235,229,${0.5 * p})`}} />;
