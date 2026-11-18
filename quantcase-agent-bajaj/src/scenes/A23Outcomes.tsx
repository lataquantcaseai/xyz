import React from 'react';
import {KineticHeadline} from '../components/KineticHeadline';
import {Paper, SceneProps, cueOf, useSceneFrame} from '../components/Scene';
import {OUTCOMES} from '../data-v2';
import {voFrames} from '../script';
import {colors, fonts, prog} from '../theme';

/** A23: the seven outcomes, in the brief's words, each ticked as the VO names it. */
export const A23Outcomes: React.FC<SceneProps> = ({cues}) => {
  const f = useSceneFrame();
  const cue = cueOf(cues);
  const a = cue('a23a', 12);
  const b = cue('a23b', 290);
  const da = voFrames('a23a');
  const db = voFrames('a23b');
  const at = [a + 0.16 * da, a + 0.42 * da, a + 0.68 * da, b, b + 0.27 * db, b + 0.5 * db, b + 0.74 * db];
  return (
    <Paper>
      <div style={{position: 'absolute', left: 0, right: 0, top: 74}}>
        <KineticHeadline text="One layer. *Every decision.*" size={72} align="center" delay={8} frame={f} />
      </div>
      <div style={{position: 'absolute', left: 300, top: 226, width: 1320, fontFamily: fonts.sans}}>
        {OUTCOMES.map(([text, tag], i) => {
          const show = prog(f, 14 + i * 5, 34 + i * 5);
          const k = prog(f, at[i], at[i] + 16);
          return (
            <div key={text} style={{height: 84, display: 'flex', alignItems: 'center', gap: 22, borderTop: i ? `1px solid ${colors.rule}` : undefined, opacity: show * (0.3 + 0.7 * k), transform: `translateY(${(1 - show) * 14}px)`}}>
              <svg width={44} height={44} viewBox="0 0 40 40" style={{flex: 'none'}}>
                <circle cx={20} cy={20} r={20} fill={k > 0.5 ? '#E2F0E8' : '#EFECE6'} />
                <path d="M11 21 L18 27 L29 14" stroke={colors.green} strokeWidth={3.4} fill="none" strokeLinecap="round" strokeLinejoin="round" strokeDasharray={32} strokeDashoffset={32 * (1 - k)} />
              </svg>
              <div style={{flex: 1, fontSize: 36, fontWeight: 600, letterSpacing: '-0.02em', color: colors.ink, whiteSpace: 'nowrap'}}>{text}</div>
              <div style={{fontFamily: fonts.mono, fontSize: 17, color: colors.soft, whiteSpace: 'nowrap', opacity: k}}>{tag}</div>
            </div>
          );
        })}
      </div>
    </Paper>
  );
};
