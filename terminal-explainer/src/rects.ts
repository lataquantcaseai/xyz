// Typed access to capture/rects.json (CSS px of the 1920×1080 viewport, recorded by the capture scripts).
import raw from '../capture/rects.json';
import type {Rect} from './components/ProductScreen';

type Screen = keyof typeof raw;
const all = raw as unknown as Record<Screen, Record<string, unknown>>;

/** A recorded rect; throws at render time if the capture didn't record it. */
export const rect = (screen: Screen, key: string): Rect => {
  const v = all[screen][key] as Rect | null | undefined;
  if (!v) throw new Error(`rects.json: ${screen}.${key} missing`);
  return v;
};

/** One holding's block in the Your book bar (d-diary-top). */
export const block = (ticker: string): Rect => {
  const v = (all['d-diary-top'].blocks as Record<string, Rect>)[ticker];
  if (!v) throw new Error(`rects.json: no block for ${ticker}`);
  return v;
};

/** Name and book totals to blur on this screen (§1c): see capture/privacy.mjs. */
export const priv = (screen: Screen): Rect[] => (all[screen].privacy as Rect[] | undefined) ?? [];

/** Union of two rects. */
export const union = (a: Rect, b: Rect): Rect => {
  const x = Math.min(a.x, b.x);
  const y = Math.min(a.y, b.y);
  return {x, y, w: Math.max(a.x + a.w, b.x + b.w) - x, h: Math.max(a.y + a.h, b.y + b.h) - y};
};
