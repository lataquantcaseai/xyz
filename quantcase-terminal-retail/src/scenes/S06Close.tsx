import React from 'react';
import {useVideoConfig} from 'remotion';
import {brand, close, screens} from '../data';
import {colors, enter, fonts, prog} from '../theme';
import {Paper, SceneProps, cueOf, useSceneFrame} from '../components/Scene';
import {KineticHeadline} from '../components/KineticHeadline';
import {ProductScreen, STILL} from '../components/ProductScreen';
import {QCMark, Wordmark} from '../components/Brand';

const W = 1040;
const TOP = 110;

/** S06 · Close: Terminal on its own, the retail promise, then the real brand. */
export const S06Close: React.FC<SceneProps> = ({cues}) => {
  const f = useSceneFrame();
  const {fps} = useVideoConfig();
  const cue = cueOf(cues);
  const A = cue('s06a', 15);
  const Bq = cue('s06b', 155);

  const rise = enter(f, fps, 0, 40);
  const clear = prog(f, Bq - 22, Bq - 4);
  const lockup = prog(f, Bq + 34, Bq + 50);

  return (
    <Paper>
      <div style={{opacity: 1 - clear, filter: `blur(${clear * 12}px)`, transform: `scale(${1 - 0.03 * clear})`}}>
        <div style={{position: 'absolute', left: (1920 - W) / 2, top: TOP + (1 - rise) * 120, opacity: rise}}>
          <div style={{fontFamily: fonts.sans, fontSize: 16, fontWeight: 600, letterSpacing: '0.16em', textTransform: 'uppercase', color: colors.ink, marginBottom: 18, textAlign: 'center'}}>
            Terminal
          </div>
          <ProductScreen width={W} cam={STILL} layers={[{src: screens.ptcil.src}]} />
        </div>
        <div style={{position: 'absolute', left: 0, right: 0, top: TOP + 34 + (W * 9) / 16 + 56, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 6}}>
          <KineticHeadline text={close.line1} size={58} frame={f} delay={A} align="center" />
          <KineticHeadline text={close.line2} size={58} frame={f} delay={A + 40} align="center" />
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
          {/* closing tagline, spoken right after "Quantcase." */}
          <div style={{marginTop: 44, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 4}}>
            <KineticHeadline text={close.tagline1} size={56} frame={f} delay={Bq + 30} align="center" />
            <KineticHeadline text={close.tagline2} size={56} frame={f} delay={Bq + 46} align="center" />
          </div>
          <div style={{fontFamily: fonts.sans, fontSize: 22, letterSpacing: '0.02em', color: colors.soft, marginTop: 36, opacity: enter(f, fps, Bq + 110)}}>{brand.url}</div>
        </div>
      ) : null}
    </Paper>
  );
};
