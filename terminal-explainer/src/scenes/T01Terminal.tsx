import React from 'react';
import {interpolate} from 'remotion';
import {KineticHeadline} from '../components/KineticHeadline';
import {Paper, SceneProps, cueOf, useSceneFrame} from '../components/Scene';
import {Display, Privacy} from '../components/Display';
import {Cursor, FULL_VIEW, ScreenHighlight, cursorAt} from '../components/ProductScreen';
import {screens} from '../data';
import {priv, rect} from '../rects';
import {prog} from '../theme';

const TYPED = 'PTC';
const TEXT = {x: 757, y: 354, w: 27, h: 20}; // where "PTC" sits in the search field (measured on t-inv-typing)
const LETTER = 8.4;
const FIELD = 'rgb(31,43,59)'; // search field fill, sampled from the capture
const search = rect('t-inv-home', 'search');
const option = rect('t-inv-typing', 'option');
const verdict = rect('t-ptcil-overview', 'verdict');

/** T01: Terminal as it behaves: the home search, "PTC", P T C Industries, and its verdict page. */
export const T01Terminal: React.FC<SceneProps> = ({cues}) => {
  const f = useSceneFrame();
  const b = cueOf(cues)('t01b', 168);
  const T = {click: b + 2, type: b + 10, dropdown: b + 40, option: b + 80, landed: b + 88};
  const typed = Math.floor(interpolate(f, [T.type, T.type + 27], [0, TYPED.length], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'}));
  const landed = prog(f, T.landed, T.landed + 14);
  const cur = cursorAt(f, [
    {f: b - 50, x: 1380, y: 760},
    {f: T.click - 2, x: 980, y: search.y + 26},
    {f: T.type + 30, x: 1010, y: 410},
    {f: T.option - 4, x: option.x + 140, y: option.y + 12},
    {f: T.landed + 30, x: 1150, y: 700},
  ]);
  const clickP = (at: number) => (f >= at && f < at + 14 ? (f - at) / 14 : 0);
  return (
    <Paper>
      <KineticHeadline text="Terminal. *Every company, one verdict.*" size={64} align="center" delay={4} style={{position: 'absolute', left: 0, right: 0, top: 74}} />
      <Display
        frame={f}
        enterAt={0}
        cam={[FULL_VIEW(0), FULL_VIEW(b - 20), {f: b + 6, x: 996, y: 420, w: 1300}, {f: T.option + 4, x: 996, y: 420, w: 1300}, FULL_VIEW(T.landed + 16)]}
        layers={[
          {src: screens.home, opacity: 1 - landed},
          // focused field with the query; letters not yet typed are covered below
          {src: screens.typing, opacity: f >= T.click ? 1 - landed : 0, clip: search},
          {src: screens.typing, opacity: prog(f, T.dropdown, T.dropdown + 8) * (1 - landed)},
          {src: screens.overview, opacity: landed, dy: (1 - landed) * 24},
        ]}
        overlay={(map, s) => {
          const cover = map(TEXT.x + typed * LETTER, TEXT.y - 2);
          const caret = map(TEXT.x + typed * LETTER + 1, TEXT.y);
          const c = map(cur.x, cur.y);
          return (
            <>
              {landed < 1 ? <Privacy rects={priv('t-inv-home')} toScreen={map} scale={s} /> : null}
              {f >= T.click && landed === 0 ? (
                <>
                  <div style={{position: 'absolute', left: cover.x, top: cover.y, width: (TEXT.w + 12 - typed * LETTER) * s, height: (TEXT.h + 4) * s, background: FIELD}} />
                  {f < T.dropdown + 20 ? <div style={{position: 'absolute', left: caret.x, top: caret.y, width: 1.5, height: TEXT.h * s, background: '#fff', opacity: Math.floor(f / 8) % 2 ? 0 : 1}} /> : null}
                </>
              ) : null}
              <ScreenHighlight rect={verdict} toScreen={map} scale={s} p={prog(f, T.landed + 30, T.landed + 44)} dim={0.18} radius={16} />
              <Cursor x={c.x} y={c.y} click={clickP(T.click) || clickP(T.option)} opacity={prog(f, b - 50, b - 40) * (1 - prog(f, T.landed + 24, T.landed + 32))} />
            </>
          );
        }}
      />
    </Paper>
  );
};
