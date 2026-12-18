import React from 'react';
import {useVideoConfig} from 'remotion';
import {Paper, SceneProps, cueOf, useSceneFrame} from '../../components/Scene';
import {Tag} from '../../components/Tag';
import {voFrames} from '../../script-short';
import {colors, enter, fonts, prog} from '../../theme';
import {Roll} from '../A02Ananya';

const Q_GREY = 'Who do I ';
const Q_INK = 'call first?';

/** S01 (short cut of A02): one line. The clock rolls 8:59 → 9:00 on "every morning", the question types on "who do I call first?". */
export const S01Ananya: React.FC<SceneProps> = ({cues}) => {
  const f = useSceneFrame();
  const {fps} = useVideoConfig();
  const a = cueOf(cues)('s01a', 8);
  const d = voFrames('s01a');
  const t0 = a + Math.round(d * 0.3); // "Every morning"
  const time = enter(f, fps, t0);
  const roll = prog(f, t0 + 12, t0 + 30);
  const q0 = a + Math.round(d * 0.7); // "who do I call first?"
  const n = Math.round((Q_GREY.length + Q_INK.length) * prog(f, q0, q0 + 20));
  const caret = f >= q0 && f < q0 + 56 && Math.floor(f / 12) % 2 === 0;
  const size = 150;
  return (
    <Paper>
      <div style={{position: 'absolute', left: 0, right: 0, top: 262, display: 'flex', justifyContent: 'center', opacity: prog(f, a + 4, a + 20)}}>
        <Tag label="Ananya" note="Senior RM" on />
      </div>
      <div style={{position: 'absolute', left: 0, right: 0, top: 330, textAlign: 'center', fontFamily: fonts.sans, fontSize: size, fontWeight: 600, letterSpacing: '-0.035em', lineHeight: 1.06, color: colors.ink, opacity: time, filter: time < 0.99 ? `blur(${(1 - time) * 10}px)` : undefined, transform: `translateY(${(1 - time) * 24}px)`, fontVariantNumeric: 'tabular-nums'}}>
        <Roll from="8" to="9" k={roll} size={size} />:<Roll from="5" to="0" k={roll} size={size} />
        <Roll from="9" to="0" k={roll} size={size} /> am.
      </div>
      <div style={{position: 'absolute', left: 0, right: 0, top: 540, textAlign: 'center', fontFamily: fonts.sans, fontSize: 84, fontWeight: 600, letterSpacing: '-0.035em', lineHeight: 1.06, whiteSpace: 'pre'}}>
        <span style={{color: colors.soft}}>{Q_GREY.slice(0, n)}</span>
        <span style={{color: colors.ink}}>{Q_INK.slice(0, Math.max(0, n - Q_GREY.length))}</span>
        <span style={{display: 'inline-block', width: 5, height: 78, marginLeft: 4, verticalAlign: -10, background: colors.gold, opacity: caret ? 1 : 0}} />
        <span style={{visibility: 'hidden'}}>{(Q_GREY + Q_INK).slice(Math.max(n, 0))}</span>
      </div>
    </Paper>
  );
};
