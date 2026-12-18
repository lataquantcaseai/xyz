import React from 'react';
import {useVideoConfig} from 'remotion';
import {Paper, SceneProps, cueOf, useSceneFrame} from '../components/Scene';
import {Tag} from '../components/Tag';
import {voFrames} from '../script';
import {colors, enter, fonts, prog} from '../theme';

/** One clock digit that rolls from `from` to `to` (old one rises out, new one rises in). */
export const Roll: React.FC<{from: string; to: string; k: number; size: number}> = ({from, to, k, size}) =>
  from === to ? (
    <span>{to}</span>
  ) : (
    <span style={{display: 'inline-block', position: 'relative', height: size * 1.06, overflow: 'hidden', verticalAlign: 'top'}}>
      <span style={{display: 'block', visibility: 'hidden'}}>{to}</span>
      <span style={{position: 'absolute', left: 0, top: -k * size * 1.06, opacity: 1 - k}}>{from}</span>
      <span style={{position: 'absolute', left: 0, top: (1 - k) * size * 1.06, opacity: k}}>{to}</span>
    </span>
  );

const Q_GREY = 'Who do I ';
const Q_INK = 'call first?';

/** A02: meet Ananya. The clock rolls to nine, then her question types itself out. */
export const A02Ananya: React.FC<SceneProps> = ({cues}) => {
  const f = useSceneFrame();
  const {fps} = useVideoConfig();
  const cue = cueOf(cues);
  const a = cue('a02a', 12);
  const b = cue('a02b', 100);
  const d = voFrames('a02b');
  const time = enter(f, fps, b);
  const roll = prog(f, b + 14, b + 34);
  const q0 = b + Math.round(d * 0.62);
  const n = Math.round((Q_GREY.length + Q_INK.length) * prog(f, q0, q0 + 28));
  const caret = f >= q0 && f < q0 + 60 && Math.floor(f / 12) % 2 === 0;
  const size = 150;
  return (
    <Paper>
      <div style={{position: 'absolute', left: 0, right: 0, top: 262, display: 'flex', justifyContent: 'center', opacity: prog(f, a + 6, a + 24)}}>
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
        {/* the untyped remainder keeps the line centred while it types */}
        <span style={{visibility: 'hidden'}}>{(Q_GREY + Q_INK).slice(Math.max(n, 0))}</span>
      </div>
    </Paper>
  );
};
