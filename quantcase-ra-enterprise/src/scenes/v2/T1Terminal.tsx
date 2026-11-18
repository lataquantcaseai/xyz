import React from 'react';
import {interpolate} from 'remotion';
import {DocCard} from '../../components/Docs';
import {KineticHeadline} from '../../components/KineticHeadline';
import {Cursor, FULL_VIEW, ProductScreen, ScreenHighlight, camAt, cursorAt} from '../../components/ProductScreen';
import {TopNote} from '../../components/Props';
import {Paper, SceneProps, cueOf, useSceneFrame} from '../../components/Scene';
import {CAPTURED, DOCS, R, STOCK, screens} from '../../data-v2';
import {voFrames} from '../../script-v2';
import {colors, fonts, prog} from '../../theme';
import {DOC_POS} from './R1SystemsV2';

// The display sits exactly where the chat display does (inner 1440 × 810 at 240, 168), so R2's composer grows into it.
const W = 1440;
const B = 12; // bezelOf(1440)
const BOX = {x: 240 - B, y: 168 - B};
const LETTER = 9; // width of one typed letter in the capture (css px)
const FIELD = 'rgb(31,44,59)'; // search field fill, sampled from the capture

/**
 * T1 · Quantcase Terminal, on real captures: search a stock, land on its verdict; the R1 documents fly in and dissolve;
 * then one scored view (MOD), Management, Opportunity, Deal, the technicals, and the evidence behind each finding.
 */
export const T1Terminal: React.FC<SceneProps> = ({cues}) => {
  const f = useSceneFrame();
  const cue = cueOf(cues);
  const a = cue('t1a', 12);
  const b = cue('t1b', 307);
  const d = voFrames('t1a');
  const e = voFrames('t1b');
  const at = (x: number) => b + Math.round(x * e);

  // search → pick → Management tab → Verdict tab (exactly how the product behaves)
  const CLICK_SEARCH = a + 10;
  const TYPE_START = a + 16;
  const DROPDOWN = a + 40;
  const CLICK_OPTION = a + 66;
  const LANDED = a + 72;
  const CLICK_VERDICT = a + 104;
  const VERDICT = a + 110;
  const typed = Math.floor(interpolate(f, [TYPE_START, TYPE_START + 18], [0, STOCK.typed.length], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'}));
  const landed = prog(f, LANDED, LANDED + 12);
  const verdict = prog(f, VERDICT, VERDICT + 10);

  // t1b beats: "one scored view" · "management" · "opportunity" · "deal" · "technicals" · "evidence"
  const T = {mod: at(0.14), m: at(0.3), o: at(0.41), dl: at(0.52), tech: at(0.62), ev: at(0.79)};
  const xf = (t: number) => prog(f, t - 4, t + 8);
  const mP = xf(T.m) * (1 - xf(T.o));
  const oP = xf(T.o) * (1 - xf(T.dl));
  const dP = xf(T.dl) * (1 - xf(T.tech));
  const techP = xf(T.tech) * (1 - xf(T.ev));
  const evP = xf(T.ev);
  const hl = (from: number, to: number) => Math.min(prog(f, from + 4, from + 16), 1 - prog(f, to - 8, to));

  const cur = cursorAt(f, [
    {f: a, x: 1350, y: 760},
    {f: CLICK_SEARCH - 2, x: 900, y: 344},
    {f: TYPE_START + 24, x: 940, y: 360},
    {f: CLICK_OPTION - 4, x: 860, y: 462},
    {f: LANDED + 14, x: 760, y: 200},
    {f: CLICK_VERDICT - 2, x: R.verdictTab.x + 38, y: R.verdictTab.y + 20},
  ]);
  const clickP = (t: number) => (f >= t && f < t + 14 ? (f - t) / 14 : 0);

  // the R1 documents fly into the Terminal on "It reads every annual report, transcript, deck and filing"
  const flyAt = [0.56, 0.64, 0.72, 0.8].map((x) => a + Math.round(x * d));

  return (
    <Paper>
      <div style={{position: 'absolute', left: 0, right: 0, top: 48}}>
        <KineticHeadline text="Quantcase Terminal. *Research, already read.*" size={58} align="center" delay={4} frame={f} />
      </div>
      <div style={{position: 'absolute', left: 244, top: 124, display: 'flex', alignItems: 'center', gap: 10, fontFamily: fonts.sans, opacity: prog(f, 6, 20)}}>
        <span style={{fontSize: 14, fontWeight: 600, letterSpacing: '0.16em', color: colors.ink}}>QUANTCASE TERMINAL</span>
        <span style={{fontSize: 13, letterSpacing: '0.1em', color: colors.soft}}>· REAL PRODUCT · CAPTURED {CAPTURED.toUpperCase()}</span>
      </div>
      <TopNote text="Research view · Not investment advice" x={1920 - 240 - W + 4} y={125} align="right" opacity={verdict} />

      <div style={{position: 'absolute', left: BOX.x, top: BOX.y}}>
        <ProductScreen
          width={W}
          cam={camAt(f, [FULL_VIEW(0)])}
          layers={[
            {src: screens.home, opacity: 1 - landed},
            {src: screens.typing, opacity: f >= CLICK_SEARCH ? 1 - landed : 0, clip: R.homeSearch},
            {src: screens.typing, opacity: prog(f, DROPDOWN, DROPDOWN + 8) * (1 - landed)},
            {src: screens.landed, opacity: landed * (1 - verdict)},
            {src: screens.verdict, opacity: verdict * (1 - xf(T.m))},
            {src: screens.m, opacity: Math.max(mP, evP)},
            {src: screens.o, opacity: oP},
            {src: screens.d, opacity: dP},
            {src: screens.tech, opacity: techP},
          ]}
          overlay={(map, s) => {
            const t = R.homeTyped;
            const cover = map(t.x + typed * LETTER, t.y - 2);
            const caret = map(t.x + typed * LETTER + 1, t.y);
            const opt = prog(f, CLICK_OPTION - 12, CLICK_OPTION - 4) * (1 - landed);
            const c = map(cur.x, cur.y);
            const o = map(R.homeOption.x, R.homeOption.y);
            return (
              <>
                {f >= CLICK_SEARCH && landed === 0 ? (
                  <>
                    <div style={{position: 'absolute', left: cover.x, top: cover.y, width: (t.w + 12 - typed * LETTER) * s, height: (t.h + 4) * s, background: FIELD}} />
                    {f < DROPDOWN + 16 ? <div style={{position: 'absolute', left: caret.x, top: caret.y, width: 1.5, height: t.h * s, background: '#fff', opacity: Math.floor(f / 8) % 2 ? 0 : 1}} /> : null}
                  </>
                ) : null}
                {opt > 0 ? <div style={{position: 'absolute', left: o.x, top: o.y, width: R.homeOption.w * s, height: R.homeOption.h * s, background: `rgba(20,37,57,${0.06 * opt})`}} /> : null}
                <Cursor x={c.x} y={c.y} click={clickP(CLICK_SEARCH) || clickP(CLICK_OPTION) || clickP(CLICK_VERDICT)} opacity={prog(f, a - 4, a + 4) * (1 - prog(f, VERDICT + 6, VERDICT + 14))} />
                {/* one scored view: the two engines, MOD first */}
                <ScreenHighlight rect={R.engines} p={hl(T.mod, T.m)} toScreen={map} scale={s} />
                {/* the pillar score on each lens page */}
                <ScreenHighlight rect={R.lensRadar} p={Math.min(hl(T.m, T.tech), 1 - techP)} toScreen={map} scale={s} dim={0.2} />
                <ScreenHighlight rect={R.chart} p={hl(T.tech, T.ev)} toScreen={map} scale={s} dim={0.2} />
                <ScreenHighlight rect={R.lensAssessment} p={hl(T.ev, T.ev + 400)} toScreen={map} scale={s} dim={0.24} />
              </>
            );
          }}
        />
      </div>

      {/* the documents from R1 fly in and dissolve into the Terminal */}
      {DOCS.map((doc, i) => {
        const k = prog(f, flyAt[i], flyAt[i] + 36);
        if (k <= 0 || k >= 1) return null;
        const p = DOC_POS[i];
        const tx = 960 - 100;
        const ty = 560 - 130;
        return (
          <div key={doc.kind} style={{position: 'absolute', left: p.x + (tx - p.x) * k, top: p.y + 120 * (1 - k) + (ty - p.y) * k, opacity: Math.min(1, 3 * (1 - k)), transform: `scale(${1 - 0.7 * k}) rotate(${p.r * (1 - k)}deg)`, zIndex: 5}}>
            <DocCard kind={doc.kind} />
          </div>
        );
      })}
    </Paper>
  );
};
