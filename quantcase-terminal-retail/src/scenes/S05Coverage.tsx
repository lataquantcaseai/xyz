import React from 'react';
import {useVideoConfig} from 'remotion';
import {coverage, screens} from '../data';
import {colors, enter, fonts} from '../theme';
import {Paper, SceneProps, useSceneFrame} from '../components/Scene';
import {KineticHeadline} from '../components/KineticHeadline';
import {ProductScreen, STILL} from '../components/ProductScreen';

const W = 500;
const GAP = 44;

/** S05 · Coverage: only what the live product covers today. */
export const S05Coverage: React.FC<SceneProps> = () => {
  const f = useSceneFrame();
  const {fps} = useVideoConfig();
  return (
    <Paper>
      <div style={{position: 'absolute', left: 0, right: 0, top: 130}}>
        <KineticHeadline text="Coverage. *In one place.*" size={80} delay={2} align="center" />
      </div>
      <div style={{position: 'absolute', left: (1920 - (3 * (W + 8) + 2 * GAP)) / 2, top: 330, display: 'flex', gap: GAP}}>
        {coverage.map((c, i) => {
          const e = enter(f, fps, 12 + i * 8);
          return (
            <div key={c.name} style={{opacity: e, transform: `translateY(${(1 - e) * 30}px)`, textAlign: 'center'}}>
              <ProductScreen width={W} layers={[{src: screens[c.screen].src}]} cam={STILL} />
              <div style={{fontFamily: fonts.sans, fontSize: 40, fontWeight: 600, letterSpacing: '-0.03em', marginTop: 34}}>{c.name}</div>
              <div style={{fontFamily: fonts.sans, fontSize: 20, color: colors.soft, marginTop: 6}}>{c.meta}</div>
            </div>
          );
        })}
      </div>
    </Paper>
  );
};
