import React from 'react';
import {R, disclaimer, screens} from '../data';
import {FRAME, colors, fonts, prog} from '../theme';
import {Paper, SceneProps, cueOf, useSceneFrame} from '../components/Scene';
import {KineticHeadline} from '../components/KineticHeadline';
import {FULL_VIEW, Lift, ProductScreen, ScreenHighlight, camAt, focus} from '../components/ProductScreen';

const SCREEN_H = (FRAME.w * 9) / 16;

/** S04 · Technicals: the real chart, its levels, and the setup for your style. */
export const S04Technicals: React.FC<SceneProps> = ({cues}) => {
  const f = useSceneFrame();
  const cue = cueOf(cues);
  const B = cue('s04b', 80);
  const C = cue('s04c', 205);

  const reveal = prog(f, 8, 64); // chart draws left → right
  const setup = prog(f, C - 10, C + 6);
  const lift = prog(f, C + 16, C + 46);
  const cam = camAt(f, [
    FULL_VIEW(0),
    FULL_VIEW(B - 4),
    focus(B + 24, {x: 560, y: 184, w: 1000, h: 179}, 1.1),
    focus(B + 64, {x: 560, y: 184, w: 1000, h: 179}, 1.1),
    focus(B + 92, {x: 1200, y: 440, w: 700, h: 260}, 1.1),
    focus(C - 10, {x: 1200, y: 440, w: 700, h: 260}, 1.1),
    FULL_VIEW(C),
  ]);

  return (
    <Paper>
      <div style={{position: 'absolute', left: 0, right: 0, top: 74}}>
        <KineticHeadline text="Technicals. *When to act.*" size={68} frame={f} delay={4} align="center" />
      </div>
      <div style={{position: 'absolute', left: FRAME.x, top: FRAME.y}}>
        <ProductScreen
          width={FRAME.w}
          cam={cam}
          layers={[
            {src: screens.tech.src, opacity: 1 - setup},
            {src: screens.setup.src, opacity: setup},
          ]}
          overlay={(map, s) => {
            const a = map(R.chart.x + R.chart.w * reveal, R.chart.y + 30);
            const b = map(R.chart.x + R.chart.w, R.chart.y + R.chart.h - 50);
            const from = map(R.setupLevels.x, R.setupLevels.y);
            return (
              <>
                {reveal < 1 && setup === 0 ? (
                  <div style={{position: 'absolute', left: a.x, top: a.y, width: Math.max(0, b.x - a.x), height: b.y - a.y, background: 'linear-gradient(90deg, rgba(255,255,255,0.6) 0px, #fff 40px)'}} />
                ) : null}
                <ScreenHighlight rect={R.supportResistance} p={prog(f, B + 28, B + 42) * (1 - prog(f, B + 64, B + 74))} toScreen={map} scale={s} />
                <ScreenHighlight rect={R.chartLevels} p={prog(f, B + 96, B + 110) * (1 - setup)} toScreen={map} scale={s} />
                <Lift
                  src={screens.setup.src}
                  rect={R.setupLevels}
                  p={lift}
                  from={{x: from.x, y: from.y, w: R.setupLevels.w * s}}
                  to={{x: (FRAME.w - 1000 * (538 / 300) * 0.5) / 2, y: (SCREEN_H - 500) / 2, w: 1000 * (538 / 300) * 0.5}}
                />
              </>
            );
          }}
        />
      </div>
      <div style={{position: 'absolute', right: FRAME.x, top: FRAME.y + SCREEN_H + 34, fontFamily: fonts.sans, fontSize: 13, color: colors.soft}}>{disclaimer}</div>
    </Paper>
  );
};
