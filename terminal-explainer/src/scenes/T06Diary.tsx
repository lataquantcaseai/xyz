import React from 'react';
import {Paper, SceneProps, cueOf, useSceneFrame} from '../components/Scene';
import {KineticHeadline} from '../components/KineticHeadline';
import {Display, Privacy} from '../components/Display';
import {FULL_VIEW, ScreenHighlight} from '../components/ProductScreen';
import {screens} from '../data';
import {priv, rect} from '../rects';
import {prog} from '../theme';

const broker = rect('d-diary-top', 'broker');
const holdings = rect('d-holdings', 'holdings');
const MASTHEAD = {x: 96, y: 24, w: 760, h: 160};

/** T06: the investor's diary and their real, broker-connected book (already connected, so no connect flow). */
export const T06Diary: React.FC<SceneProps> = ({cues}) => {
  const f = useSceneFrame();
  const b = cueOf(cues)('t06b', 92);
  const toHoldings = prog(f, b + 64, b + 80);
  return (
    <Paper>
      <KineticHeadline text="Investor Diary. *Your real book.*" size={64} align="center" delay={4} style={{position: 'absolute', left: 0, right: 0, top: 74}} />
      <Display
        frame={f}
        cam={[
          {f: 0, x: MASTHEAD.x + MASTHEAD.w / 2 + 120, y: MASTHEAD.y + MASTHEAD.h / 2 + 60, w: 1180},
          {f: b - 30, x: MASTHEAD.x + MASTHEAD.w / 2 + 120, y: MASTHEAD.y + MASTHEAD.h / 2 + 60, w: 1180},
          {f: b - 4, x: 1500, y: 300, w: 1100},
          {f: b + 56, x: 1500, y: 300, w: 1100},
          FULL_VIEW(b + 80),
        ]}
        layers={[{src: screens.diary, opacity: 1 - toHoldings}, {src: screens.holdings, opacity: toHoldings}]}
        overlay={(map, s) => (
          <>
            <Privacy rects={toHoldings < 1 ? priv('d-diary-top') : []} toScreen={map} scale={s} />
            <Privacy rects={toHoldings > 0 ? priv('d-holdings') : []} toScreen={map} scale={s} />
            <ScreenHighlight rect={broker} p={prog(f, b + 6, b + 18) * (1 - prog(f, b + 52, b + 62))} toScreen={map} scale={s} dim={0.2} radius={14} />
            <ScreenHighlight rect={holdings} p={prog(f, b + 96, b + 110)} toScreen={map} scale={s} dim={0.16} radius={14} />
          </>
        )}
      />
    </Paper>
  );
};
