import React from 'react';
import {interpolate, useCurrentFrame} from 'remotion';
import {colors, fonts} from '../theme';

export type ScheduledLine = {id: string; text: string; from: number; dur: number};

const MAX = 70;

/** Breaks an over-long sentence at the clause boundary closest to its middle. */
const splitClause = (s: string): string[] => {
  if (s.length <= MAX) return [s];
  const breaks = [...s.matchAll(/(, | \(|: |\) )/g)].map((m) => m.index! + (m[0] === ' (' ? 0 : m[0].length - 1));
  if (!breaks.length) return [s];
  const mid = s.length / 2;
  const at = breaks.reduce((b, x) => (Math.abs(x - mid) < Math.abs(b - mid) ? x : b));
  return [...splitClause(s.slice(0, at + 1).trim()), ...splitClause(s.slice(at + 1).trim())];
};

/** Splits long VO lines into sentence chunks, timed by character count. */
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

/** Burned-in captions: Inter 28px, ink with a soft paper halo, bottom-centre. */
export const Captions: React.FC<{lines: ScheduledLine[]}> = ({lines}) => {
  const frame = useCurrentFrame();
  const all = lines.flatMap(chunks);
  const idx = all.findIndex((c) => frame >= c.from && frame < c.to + 8);
  if (idx < 0) return null;
  const cur = all[idx];
  const next = all[idx + 1];
  // hand straight over to the next chunk when it starts immediately
  const end = next && next.from - cur.to < 2 ? cur.to : cur.to + 8;
  if (frame >= end) return null;
  const o = interpolate(frame, [cur.from, cur.from + 5, end - 4, end], [0, 1, 1, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  return (
    <div style={{position: 'absolute', left: 0, right: 0, bottom: 30, display: 'flex', justifyContent: 'center', pointerEvents: 'none'}}>
      <div
        style={{
          maxWidth: 1400,
          padding: '6px 18px',
          fontFamily: fonts.sans,
          fontSize: 28,
          lineHeight: 1.3,
          fontWeight: 500,
          letterSpacing: '-0.01em',
          color: colors.ink,
          textAlign: 'center',
          textShadow: '0 0 18px rgba(245,243,239,0.95), 0 0 4px rgba(245,243,239,0.9)',
          opacity: o,
        }}
      >
        {cur.text}
      </div>
    </div>
  );
};
