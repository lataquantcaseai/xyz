import React from 'react';
import {Paper, SceneProps, cueOf, useSceneFrame} from '../components/Scene';
import {KineticHeadline} from '../components/KineticHeadline';
import {Display, Privacy} from '../components/Display';
import {ScreenHighlight, focus} from '../components/ProductScreen';
import {screens} from '../data';
import {priv, rect} from '../rects';
import {prog} from '../theme';

const book = rect('d-diary-top', 'book');
const bar = rect('d-diary-top', 'bar');
const tabs = rect('d-diary-top', 'lensTabs');
const stats = rect('d-diary-top', 'stats');
const pillars = rect('d-diary-top', 'pillars');

/** T07: the whole book as one bar, cut by thesis, market cap and industry, then scored on M/O/D. */
export const T07Book: React.FC<SceneProps> = ({cues}) => {
  const f = useSceneFrame();
  const b = cueOf(cues)('t07b', 180);
  // lens switch: Thesis → Market cap → Industry → Thesis
  const L = {cap: 92, industry: 122, back: 152};
  const cap = prog(f, L.cap, L.cap + 6) * (1 - prog(f, L.industry, L.industry + 6));
  const industry = prog(f, L.industry, L.industry + 6) * (1 - prog(f, L.back, L.back + 6));
  return (
    <Paper>
      <KineticHeadline text="Your book. *At a glance.*" size={64} align="center" delay={4} style={{position: 'absolute', left: 0, right: 0, top: 74}} />
      <Display
        frame={f}
        cam={[focus(0, book, 1.04), focus(b + 4, book, 1.04), focus(b + 30, pillars, 1.08)]}
        layers={[{src: screens.diary}, {src: screens.bookCap, opacity: cap}, {src: screens.bookIndustry, opacity: industry}]}
        overlay={(map, s) => (
          <>
            <Privacy rects={priv('d-diary-top')} toScreen={map} scale={s} />
            <ScreenHighlight rect={bar} p={prog(f, 20, 34) * (1 - prog(f, L.cap - 12, L.cap - 4))} toScreen={map} scale={s} dim={0.18} radius={6} />
            <ScreenHighlight rect={tabs} p={prog(f, L.cap - 10, L.cap - 2) * (1 - prog(f, L.back + 8, L.back + 16))} toScreen={map} scale={s} dim={0} radius={8} />
            <ScreenHighlight rect={stats} p={prog(f, L.back + 10, L.back + 22) * (1 - prog(f, b, b + 10))} toScreen={map} scale={s} dim={0.16} radius={12} />
            <ScreenHighlight rect={pillars} p={prog(f, b + 36, b + 50)} toScreen={map} scale={s} dim={0.12} radius={12} />
          </>
        )}
      />
    </Paper>
  );
};
