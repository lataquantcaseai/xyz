import React from 'react';
import {interpolate} from 'remotion';
import {R, screens} from '../data';
import {FRAME, prog} from '../theme';
import {Paper, SceneProps, cueOf, useSceneFrame} from '../components/Scene';
import {KineticHeadline} from '../components/KineticHeadline';
import {Cursor, FULL_VIEW, Lift, ProductScreen, camAt, cursorAt} from '../components/ProductScreen';

const TYPED = 'PTC';
const LETTER = 9; // width of one typed letter in the capture (css px)
const FIELD = 'rgb(31,44,59)'; // search field fill, sampled from the capture
const SCREEN_H = (FRAME.w * 9) / 16;

/**
 * S02 · Terminal, exactly as it behaves: search on the investor dashboard, pick
 * PTC Industries (it opens on the Management tab), switch to Verdict, then the two engines.
 */
export const S02Terminal: React.FC<SceneProps> = ({cues}) => {
  const f = useSceneFrame();
  const cue = cueOf(cues);
  const C = cue('s02c', 280);

  const CLICK_SEARCH = 40;
  const TYPE_START = 48;
  const DROPDOWN = 80;
  const CLICK_OPTION = 118;
  const LANDED = 126; // Management tab opens
  const CLICK_VERDICT = 176;
  const VERDICT = 184;

  const typed = Math.floor(interpolate(f, [TYPE_START, TYPE_START + 27], [0, TYPED.length], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'}));
  const landed = prog(f, LANDED, LANDED + 14);
  const verdict = prog(f, VERDICT, VERDICT + 12);
  const liftVerdict = prog(f, VERDICT + 28, VERDICT + 58) * (1 - prog(f, C - 6, C + 16));
  const liftEngines = prog(f, C + 20, C + 50);

  const cur = cursorAt(f, [
    {f: 6, x: 1350, y: 760},
    {f: 36, x: 900, y: 344},
    {f: TYPE_START + 34, x: 940, y: 360},
    {f: CLICK_OPTION - 6, x: 860, y: 462},
    {f: LANDED + 18, x: 760, y: 200},
    {f: CLICK_VERDICT - 4, x: R.verdictTab.x + 38, y: R.verdictTab.y + 20},
  ]);
  const clickP = (at: number) => (f >= at && f < at + 14 ? (f - at) / 14 : 0);

  return (
    <Paper>
      <div style={{position: 'absolute', left: 0, right: 0, top: 74}}>
        <KineticHeadline text="Terminal. *Every company, one verdict.*" size={68} frame={f} delay={4} align="center" />
      </div>
      <div style={{position: 'absolute', left: FRAME.x, top: FRAME.y}}>
        <ProductScreen
          width={FRAME.w}
          cam={camAt(f, [FULL_VIEW(0)])}
          layers={[
            {src: screens.home.src, opacity: 1 - landed},
            // focused field with the query; letters not yet typed are covered below
            {src: screens.home.typing, opacity: f >= CLICK_SEARCH ? 1 - landed : 0, clip: R.homeSearch},
            {src: screens.home.typing, opacity: prog(f, DROPDOWN, DROPDOWN + 8) * (1 - landed)},
            {src: screens.landed.src, opacity: landed * (1 - verdict), dy: (1 - landed) * 24},
            {src: screens.landedVerdict.src, opacity: verdict},
          ]}
          overlay={(map, s) => {
            const t = R.homeTyped;
            const cover = map(t.x + typed * LETTER, t.y - 2);
            const caret = map(t.x + typed * LETTER + 1, t.y);
            const opt = prog(f, CLICK_OPTION - 14, CLICK_OPTION - 4) * (1 - landed);
            const c = map(cur.x, cur.y);
            const vFrom = map(R.verdictCard.x, R.verdictCard.y);
            const eFrom = map(R.engines.x, R.engines.y);
            return (
              <>
                {f >= CLICK_SEARCH && landed === 0 ? (
                  <>
                    <div style={{position: 'absolute', left: cover.x, top: cover.y, width: (t.w + 12 - typed * LETTER) * s, height: (t.h + 4) * s, background: FIELD}} />
                    {f < DROPDOWN + 20 ? <div style={{position: 'absolute', left: caret.x, top: caret.y, width: 1.5, height: t.h * s, background: '#fff', opacity: Math.floor(f / 8) % 2 ? 0 : 1}} /> : null}
                  </>
                ) : null}
                {opt > 0 ? (
                  <div
                    style={{
                      position: 'absolute',
                      left: map(R.homeOptionPTCIL.x, 0).x,
                      top: map(0, R.homeOptionPTCIL.y).y,
                      width: R.homeOptionPTCIL.w * s,
                      height: R.homeOptionPTCIL.h * s,
                      background: `rgba(20,37,57,${0.06 * opt})`,
                    }}
                  />
                ) : null}
                <Lift src={screens.landedVerdict.src} rect={R.verdictCard} p={liftVerdict} from={{x: vFrom.x, y: vFrom.y, w: R.verdictCard.w * s}} to={{x: (FRAME.w - 1040) / 2, y: (SCREEN_H - 1040 * (420 / 928)) / 2, w: 1040}} />
                <Lift src={screens.landedVerdict.src} rect={R.engines} p={liftEngines} from={{x: eFrom.x, y: eFrom.y, w: R.engines.w * s}} to={{x: (FRAME.w - 980) / 2, y: (SCREEN_H - 980 * (420 / 842)) / 2, w: 980}} />
                <Cursor x={c.x} y={c.y} click={clickP(CLICK_SEARCH) || clickP(CLICK_OPTION) || clickP(CLICK_VERDICT)} opacity={prog(f, 4, 12) * (1 - prog(f, VERDICT + 6, VERDICT + 14))} />
              </>
            );
          }}
        />
      </div>
    </Paper>
  );
};
