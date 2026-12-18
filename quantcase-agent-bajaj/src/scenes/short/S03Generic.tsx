import React from 'react';
import {KineticHeadline} from '../../components/KineticHeadline';
import {TypingDots, TypingSfx} from '../../components/Motion';
import {Paper, SceneProps, cueOf, useSceneFrame} from '../../components/Scene';
import {voFrames} from '../../script-short';
import {colors, fonts, prog} from '../../theme';

const ASK = 'What should I discuss with my client Suraj Khanna?';
const REPLY = 'Consider reviewing risk tolerance, diversification, and current market conditions. It may also help to revisit long-term goals and overall asset allocation…';
const WORDS = REPLY.split(' ');
const CHIPS = ['No portfolio', 'No research', 'No product shelf'];
const SLOT = {w: 340, h: 76, gap: 24};

/** S03 (short cut of A05): the question types in ~20 frames, the grey reply streams in ~50; the crossed chips land as the VO names them. */
export const S03Generic: React.FC<SceneProps> = ({cues}) => {
  const f = useSceneFrame();
  const a = cueOf(cues)('s03a', 8);
  const d = voFrames('s03a');
  const typedRange = [a + 2, a + 22];
  const typed = ASK.slice(0, Math.round(ASK.length * prog(f, typedRange[0], typedRange[1])));
  const sent = prog(f, a + 26, a + 36);
  const r0 = a + 44;
  const words = Math.round(WORDS.length * Math.min(1, Math.max(0, (f - r0) / 50)));
  const dots = f >= a + 36 && f < r0;
  const card = prog(f, 0, 16);
  // "her client", "your research", "your products"
  const at = [0.42, 0.53, 0.7].map((x) => a + Math.round(x * d));
  const fade = prog(f, at[0], at[0] + 30);
  const total = 3 * SLOT.w + 2 * SLOT.gap;
  return (
    <Paper>
      <div style={{position: 'absolute', left: 0, right: 0, top: 74}}>
        <KineticHeadline text="Generic in. *Generic out.*" size={72} align="center" delay={4} frame={f} />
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
      {CHIPS.map((chip, i) => {
        const x = (1920 - total) / 2 + i * (SLOT.w + SLOT.gap);
        const k = prog(f, at[i], at[i] + 14);
        return (
          <div key={chip} style={{position: 'absolute', left: x, top: 740, width: SLOT.w, height: SLOT.h, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
            <div style={{display: 'flex', alignItems: 'center', gap: 12, padding: '12px 22px', borderRadius: 14, background: colors.cardLight, border: `1.5px solid ${colors.red}`, fontFamily: fonts.sans, fontSize: 26, fontWeight: 600, color: colors.red, opacity: k, transform: `translateY(${(1 - k) * 14}px)`}}>
              <svg width={18} height={18} viewBox="0 0 20 20">
                <path d="M4 4 L16 16 M16 4 L4 16" stroke={colors.red} strokeWidth={2.6} strokeLinecap="round" />
              </svg>
              {chip}
            </div>
          </div>
        );
      })}
    </Paper>
  );
};
