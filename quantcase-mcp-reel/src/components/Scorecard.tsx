import React from 'react';
import {useVideoConfig} from 'remotion';
import {V, CAPTURED} from '../data';
import {colors, enter, fonts, prog} from '../theme';
import {QCMark} from './Brand';

// signal → pill colour (BUY/ACCUMULATE green, HOLD gold, REDUCE/SELL red)
const TONE: Record<string, string> = {BUY: colors.green, ACCUMULATE: colors.green, HOLD: colors.gold, REDUCE: colors.red, SELL: colors.red};

/**
 * The structured view of the Quantcase answer: our own graphic (not Claude's UI). A rating and a two-line
 * verdict ("why"), both from Claude's captured answer (V in data.ts). No scores (MOD isn't explained in
 * the reel) and no trading levels (RA registration pending).
 * `at` is the scene frame it starts rising; it holds until `out`.
 */
export const Scorecard: React.FC<{frame: number; at: number; out: number; top?: number}> = ({frame, at, out, top = 560}) => {
  const {fps} = useVideoConfig();
  const s = Math.min(enter(frame, fps, at), 1 - prog(frame, out - 14, out));
  if (s <= 0) return null;
  const item = (i: number) => enter(frame, fps, at + 10 + i * 8);
  const tone = TONE[V.rating] ?? colors.ink;
  const label: React.CSSProperties = {fontFamily: fonts.mono, fontSize: 22, letterSpacing: '0.12em', textTransform: 'uppercase', color: colors.soft};
  return (
    <div
      style={{
        position: 'absolute',
        left: 70,
        width: 940,
        top,
        padding: '46px 54px 40px',
        boxSizing: 'border-box',
        background: '#FFFFFF',
        borderRadius: 30,
        boxShadow: '0 50px 110px -20px rgba(13,21,34,0.34), 0 0 0 1px rgba(20,37,57,0.06)',
        opacity: s,
        transform: `translateY(${(1 - s) * 70}px) scale(${0.96 + 0.04 * s})`,
        transformOrigin: '50% 30%',
        fontFamily: fonts.sans,
        color: colors.ink,
      }}
    >
      <div style={{display: 'flex', alignItems: 'center', gap: 14}}>
        <QCMark size={30} frame={999} start={0} />
        <span style={label}>QuantCase research brief</span>
      </div>

      <div style={{display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 24, marginTop: 34, opacity: item(0), transform: `translateY(${(1 - item(0)) * 16}px)`}}>
        <span style={{fontSize: 44, fontWeight: 700, letterSpacing: '-0.02em'}}>{V.company}</span>
        <span style={{padding: '10px 26px', borderRadius: 14, background: `${tone}1A`, color: tone, fontSize: 48, fontWeight: 700, letterSpacing: '0.02em'}}>{V.rating}</span>
      </div>

      <div style={{height: 1, background: colors.rule, margin: '32px 0 30px'}} />

      <div style={label}>Why {V.rating.toLowerCase()}</div>
      {V.why.map((line, i) => (
        <div key={i} style={{display: 'flex', gap: 20, marginTop: i ? 22 : 18, opacity: item(i + 1), transform: `translateY(${(1 - item(i + 1)) * 14}px)`}}>
          <span style={{flex: 'none', width: 10, height: 10, borderRadius: 5, marginTop: 20, background: i ? colors.soft : tone}} />
          <span style={{fontSize: 40, fontWeight: 500, lineHeight: 1.3, letterSpacing: '-0.01em'}}>{line}</span>
        </div>
      ))}

      <div style={{marginTop: 34, fontSize: 21, lineHeight: 1.4, color: colors.soft}}>
        From Claude's answer · QuantCase data, {V.period} · captured {CAPTURED}
      </div>
    </div>
  );
};
