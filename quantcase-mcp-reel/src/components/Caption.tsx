import React from 'react';
import {interpolate, useCurrentFrame} from 'remotion';
import {colors, fonts, SAFE} from '../theme';

export type ScheduledLine = {id: string; text: string; from: number; dur: number};

// Reels are mostly watched muted: bigger, shorter caption chunks than the landscape films (70 chars at 28 px).
const MAX = 42;

/** Breaks an over-long sentence at the clause boundary closest to its middle. */
const splitClause = (s: string): string[] => {
  if (s.length <= MAX) return [s];
  const breaks = [...s.matchAll(/(, | \(|: |\) )/g)].map((m) => m.index! + (m[0] === ' (' ? 0 : m[0].length - 1));
  if (!breaks.length) {
    // no clause boundary: split at the space nearest the middle
    const mid = Math.floor(s.length / 2);
    const spaces = [...s.matchAll(/ /g)].map((m) => m.index!);
    if (!spaces.length) return [s];
    const sp = spaces.reduce((b, x) => (Math.abs(x - mid) < Math.abs(b - mid) ? x : b));
    return [...splitClause(s.slice(0, sp).trim()), ...splitClause(s.slice(sp).trim())];
  }
  const mid = s.length / 2;
  const at = breaks.reduce((b, x) => (Math.abs(x - mid) < Math.abs(b - mid) ? x : b));
  return [...splitClause(s.slice(0, at + 1).trim()), ...splitClause(s.slice(at + 1).trim())];
};

/** Splits VO lines into sentence chunks, timed by character count. */
const chunks = (l: ScheduledLine) => {
  const sentences = l.text.match(/[^.?!]+[.?!]+|[^.?!]+$/g)?.map((s) => s.trim()) ?? [l.text];
  const parts = sentences.flatMap(splitClause);
  const merged: string[] = [];
  for (const p of parts) {
    const last = merged[merged.length - 1];
    if (last && (last + ' ' + p).length <= MAX) merged[merged.length - 1] = last + ' ' + p;
    else merged.push(p);
  }
  const total = merged.reduce((s, p) => s + p.length, 0);
  let t = l.from;
  return merged.map((text) => {
    const d = (text.length / total) * l.dur;
    const c = {text, from: t, to: t + d};
    t += d;
    return c;
  });
};

/** Burned-in captions: Inter 44 px, ink with a soft paper halo, no pill, above Instagram's bottom UI. */
export const Captions: React.FC<{lines: ScheduledLine[]}> = ({lines}) => {
  const frame = useCurrentFrame();
  const all = lines.flatMap(chunks);
  const idx = all.findIndex((c) => frame >= c.from && frame < c.to + 8);
  if (idx < 0) return null;
  const cur = all[idx];
  const next = all[idx + 1];
  const end = next && next.from - cur.to < 2 ? cur.to : cur.to + 8;
  if (frame >= end) return null;
  const o = interpolate(frame, [cur.from, cur.from + 5, end - 4, end], [0, 1, 1, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  return (
    <div style={{position: 'absolute', left: 60, width: SAFE.right - 60, top: SAFE.bottom - 112, height: 112, display: 'flex', alignItems: 'flex-end', justifyContent: 'center', pointerEvents: 'none'}}>
      <div
        style={{
          fontFamily: fonts.sans,
          fontSize: 44,
          lineHeight: 1.22,
          fontWeight: 600,
          letterSpacing: '-0.015em',
          color: colors.ink,
          textAlign: 'center',
          textShadow: '0 0 22px rgba(245,243,239,1), 0 0 8px rgba(245,243,239,0.95), 0 0 3px rgba(245,243,239,0.9)',
          opacity: o,
        }}
      >
        {cur.text}
      </div>
    </div>
  );
};
