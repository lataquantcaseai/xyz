import React from 'react';
import {KineticHeadline} from '../components/KineticHeadline';
import {TypingDots, TypingSfx} from '../components/Motion';
import {Paper, SceneProps, cueOf, useSceneFrame} from '../components/Scene';
import {voFrames} from '../script';
import {colors, fonts, prog} from '../theme';

const ASK = 'What should I discuss with my client Suraj Khanna?';
const REPLY = 'Consider reviewing risk tolerance, diversification, and current market conditions. It may also help to revisit long-term goals and overall asset allocation…';
const WORDS = REPLY.split(' ');
const MISSING = [
  {slot: 'Portfolio', chip: 'No portfolio'},
  {slot: 'Research', chip: 'No research'},
  {slot: 'Product shelf', chip: 'No product shelf'},
];
const SLOT = {w: 340, h: 76, gap: 24};

/** A05: a general AI assistant, with no context. Fast, and generic. */
export const A05Generic: React.FC<SceneProps> = ({cues}) => {
  const f = useSceneFrame();
  const cue = cueOf(cues);
  const a = cue('a05a', 12);
  const b = cue('a05b', 190);
  const typedRange = [a + 14, a + 70];
  const typed = ASK.slice(0, Math.round(ASK.length * prog(f, typedRange[0], typedRange[1])));
  const sent = prog(f, a + 76, a + 88);
  const r0 = a + 106;
  const words = Math.round(WORDS.length * Math.min(1, Math.max(0, (f - r0) / 66)));
  const dots = f >= a + 88 && f < r0;
  const card = prog(f, 4, 24);
  const d = voFrames('a05b');
  const at = [b + d * 0.2, b + d * 0.36, b + d * 0.5];
  const fade = prog(f, b + 6, b + 40);
  const total = 3 * SLOT.w + 2 * SLOT.gap;
  return (
    <Paper>
      <div style={{position: 'absolute', left: 0, right: 0, top: 74}}>
        <KineticHeadline text="Generic in. *Generic out.*" size={72} align="center" delay={8} frame={f} />
      </div>
      <div style={{position: 'absolute', left: 460, top: 250, width: 1000, height: 440, borderRadius: 20, background: colors.cardLight, border: `1px solid ${colors.rule}`, boxShadow: '0 30px 80px rgba(20,37,57,0.14)', opacity: card, transform: `translateY(${(1 - card) * 30}px)`, fontFamily: fonts.sans, overflow: 'hidden'}}>
        <div style={{height: 58, borderBottom: `1px solid ${colors.rule}`, display: 'flex', alignItems: 'center', padding: '0 28px', fontSize: 22, fontWeight: 600, color: colors.muted}}>AI assistant</div>
        <div style={{position: 'absolute', right: 28, top: 86, maxWidth: 640, background: colors.paper, borderRadius: 20, padding: '14px 22px', fontSize: 25, color: colors.ink, opacity: sent, transform: `translateY(${(1 - sent) * 10}px)`}}>{ASK}</div>
        {dots ? <TypingDots f={f} size={11} style={{position: 'absolute', left: 30, top: 192}} /> : null}
        <div style={{position: 'absolute', left: 28, right: 60, top: 178, fontSize: 25, lineHeight: 1.5, color: colors.soft, opacity: 1 - 0.35 * fade}}>{WORDS.slice(0, words).join(' ')}</div>
        <div style={{position: 'absolute', left: 28, right: 28, bottom: 22, height: 56, borderRadius: 28, border: `1px solid ${colors.rule}`, display: 'flex', alignItems: 'center', padding: '0 24px', fontSize: 22, color: sent < 0.5 && typed ? colors.ink : colors.soft}}>
          {sent < 0.5 && typed ? typed : 'Ask anything…'}
        </div>
      </div>
      <TypingSfx range={typedRange} />
      {/* three empty slots draw on; the crossed chips then land in them */}
      <svg width={1920} height={140} style={{position: 'absolute', left: 0, top: 716}}>
        {MISSING.map((m, i) => {
          const x = (1920 - total) / 2 + i * (SLOT.w + SLOT.gap);
          const k = prog(f, b + 4 + i * 8, b + 34 + i * 8);
          return <rect key={m.slot} x={x} y={24} width={SLOT.w} height={SLOT.h} rx={14} fill="none" stroke={colors.soft} strokeWidth={1.6} strokeDasharray="8 7" opacity={0.75 * k} style={{strokeDashoffset: -f * 0.5}} />;
        })}
      </svg>
      {MISSING.map((m, i) => {
        const x = (1920 - total) / 2 + i * (SLOT.w + SLOT.gap);
        const k = prog(f, at[i], at[i] + 16);
        return (
          <React.Fragment key={m.slot}>
            <div style={{position: 'absolute', left: x + 4, top: 712, fontFamily: fonts.sans, fontSize: 17, fontWeight: 600, letterSpacing: '0.1em', textTransform: 'uppercase', color: colors.soft, opacity: prog(f, b + 10 + i * 8, b + 30 + i * 8)}}>{m.slot}</div>
            <div style={{position: 'absolute', left: x, top: 740, width: SLOT.w, height: SLOT.h, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
              <div style={{display: 'flex', alignItems: 'center', gap: 12, padding: '12px 22px', borderRadius: 14, background: colors.cardLight, border: `1.5px solid ${colors.red}`, fontFamily: fonts.sans, fontSize: 26, fontWeight: 600, color: colors.red, opacity: k, transform: `translateY(${(1 - k) * 14}px)`}}>
                <svg width={18} height={18} viewBox="0 0 20 20">
                  <path d="M4 4 L16 16 M16 4 L4 16" stroke={colors.red} strokeWidth={2.6} strokeLinecap="round" />
                </svg>
                {m.chip}
              </div>
            </div>
          </React.Fragment>
        );
      })}
    </Paper>
  );
};
