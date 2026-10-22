import React from 'react';
import {useVideoConfig} from 'remotion';
import {brand, close, screens} from '../data';
import {colors, enter, fonts, prog} from '../theme';
import {Paper, SceneProps, cueOf, useSceneFrame} from '../components/Scene';
import {KineticHeadline} from '../components/KineticHeadline';
import {ProductScreen, STILL} from '../components/ProductScreen';
import {QCMark, Wordmark} from '../components/Brand';

const W = 780;
const GAP = 56;
const TOP = 150;

/** S08 · Close: Terminal and Desk side by side, then the real brand. */
export const S08Close: React.FC<SceneProps> = ({cues}) => {
  const f = useSceneFrame();
  const {fps} = useVideoConfig();
  const cue = cueOf(cues);
  const A = cue('s08a', 15);
  const Bq = cue('s08b', 175);

  const inL = enter(f, fps, 0, 40);
  const inR = enter(f, fps, 6, 40);
  const clear = prog(f, Bq - 22, Bq - 4);
  const lockup = prog(f, Bq + 34, Bq + 50);
  const left = (1920 - (2 * (W + 14) + GAP)) / 2;

  return (
    <Paper>
      <div style={{opacity: 1 - clear, filter: `blur(${clear * 12}px)`, transform: `scale(${1 - 0.03 * clear})`}}>
        {[
          {x: left - (1 - inL) * 260, o: inL, name: 'Terminal', src: screens.ptcil.src},
          {x: left + W + 14 + GAP + (1 - inR) * 260, o: inR, name: 'Desk', src: screens.desk.src},
        ].map((d) => (
          <div key={d.name} style={{position: 'absolute', left: d.x, top: TOP, opacity: d.o}}>
            <div style={{fontFamily: fonts.sans, fontSize: 16, fontWeight: 600, letterSpacing: '0.16em', textTransform: 'uppercase', color: d.name === 'Desk' ? colors.gold : colors.ink, marginBottom: 18, textAlign: 'center'}}>
              {d.name}
            </div>
            <ProductScreen width={W} cam={STILL} layers={[{src: d.src}]} />
          </div>
        ))}
        <div style={{position: 'absolute', left: 0, right: 0, top: TOP + 34 + (W * 9) / 16 + 90, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 6}}>
          <KineticHeadline text={close.line1} size={62} frame={f} delay={A} align="center" />
          <KineticHeadline text={close.line2} size={62} frame={f} delay={A + 66} align="center" />
        </div>
      </div>

      {f > Bq - 8 ? (
        <div style={{position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center'}}>
          <div style={{position: 'relative', height: 150, width: 680, display: 'flex', justifyContent: 'center', alignItems: 'center', marginTop: -80}}>
            <div style={{position: 'absolute', opacity: 1 - lockup}}>
              <QCMark size={170} frame={f} start={Bq} />
            </div>
            <div style={{position: 'absolute', opacity: lockup, transform: `translateY(${(1 - lockup) * 10}px)`}}>
              <Wordmark height={120} />
            </div>
          </div>
          <div style={{fontFamily: fonts.sans, fontSize: 22, letterSpacing: '0.02em', color: colors.soft, marginTop: 40, opacity: enter(f, fps, Bq + 56)}}>{brand.url}</div>
        </div>
      ) : null}
    </Paper>
  );
};
