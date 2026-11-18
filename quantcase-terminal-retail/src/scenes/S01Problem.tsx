import React from 'react';
import {interpolate, useVideoConfig} from 'remotion';
import {opening, screens} from '../data';
import {FRAME, colors, enter, fonts, prog} from '../theme';
import {Paper, SceneProps, cueOf, useSceneFrame} from '../components/Scene';
import {KineticHeadline} from '../components/KineticHeadline';
import {ProductScreen, STILL} from '../components/ProductScreen';

/** S01 · The problem, in type alone; then the real Terminal rises in. */
export const S01Problem: React.FC<SceneProps> = ({cues}) => {
  const f = useSceneFrame();
  const {fps} = useVideoConfig();
  const cue = cueOf(cues);
  // visuals follow the narration: B = sources line, C = "one clear decision" line
  const B = cue('s01b', 116);
  const C = cue('s01c', 220);
  const STEP = 34; // one source per spoken item

  const beat1Out = prog(f, B - 24, B - 6);
  const beat2Out = prog(f, C - 28, C - 12);
  const rise = enter(f, fps, C + 12, 50);
  // "One clear decision." settles from centre into the headline slot above the display
  const settle = prog(f, C + 12, C + 50);

  return (
    <Paper>
      <div style={{position: 'absolute', left: 0, right: 0, top: 380, opacity: 1 - beat1Out, filter: `blur(${beat1Out * 12}px)`}}>
        <KineticHeadline text="Every quarter." size={132} frame={f} delay={8} align="center" />
        <KineticHeadline text="*Thousands of pages.*" size={132} frame={f} delay={30} align="center" />
      </div>

      <div style={{position: 'absolute', left: 0, right: 0, top: 360, display: 'flex', flexDirection: 'column', alignItems: 'center', opacity: 1 - beat2Out, filter: `blur(${beat2Out * 12}px)`}}>
        {opening.sources.map((s, i) => {
          const e = enter(f, fps, B - 10 + i * STEP);
          const later = f > B - 10 + (i + 1) * STEP + 8 ? 1 : 0;
          return (
            <div
              key={s}
              style={{
                fontFamily: fonts.sans,
                fontWeight: 600,
                fontSize: 104,
                letterSpacing: '-0.035em',
                lineHeight: 1.1,
                color: later ? colors.soft : colors.ink,
                opacity: e,
                filter: e < 0.99 ? `blur(${(1 - e) * 10}px)` : undefined,
                transform: `translateY(${(1 - e) * 24}px)`,
              }}
            >
              {s}
            </div>
          );
        })}
      </div>

      <div
        style={{
          position: 'absolute',
          left: 0,
          right: 0,
          top: interpolate(settle, [0, 1], [440, 74]),
          transform: `scale(${interpolate(settle, [0, 1], [1, 0.55])})`,
          transformOrigin: 'center top',
          opacity: prog(f, C - 20, C - 8),
        }}
      >
        <KineticHeadline text="One clear *decision.*" size={124} frame={f} delay={C - 18} align="center" />
      </div>

      <div style={{position: 'absolute', left: FRAME.x, top: FRAME.y, opacity: rise, transform: `translateY(${(1 - rise) * 320}px) scale(${0.92 + 0.08 * rise})`, transformOrigin: 'center top'}}>
        <ProductScreen width={FRAME.w} layers={[{src: screens.home.src}]} cam={STILL} />
      </div>
    </Paper>
  );
};
