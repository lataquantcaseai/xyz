import React from 'react';
import {Paper, SceneProps, cueOf, useSceneFrame} from '../components/Scene';
import {KineticHeadline} from '../components/KineticHeadline';
import {Display, ResearchNote, liftGeom} from '../components/Display';
import {FULL_VIEW, Lift, ScreenHighlight, focus} from '../components/ProductScreen';
import {PTCIL, screens} from '../data';
import {rect, union} from '../rects';
import {FRAME, colors, enter, fonts, prog} from '../theme';
import {interpolate, useVideoConfig} from 'remotion';

const chart = rect('t-ptcil-tech', 'chart');
const plot = {x: chart.x + 30, y: chart.y + 40, w: chart.w - 200, h: chart.h - 110}; // candles, left of the level labels
const levels = rect('t-ptcil-tech', 'levels');
const levelsCard = rect('t-ptcil-tech', 'levelsCard');
const read = rect('t-ptcil-setup', 'read');
// horizon tabs + the timeframe / entry / stop / target row
const planBlock = union(rect('t-ptcil-setup', 'swing'), union(rect('t-ptcil-setup', 'investor'), rect('t-ptcil-setup', 'plan')));
const block = {x: planBlock.x - 6, y: planBlock.y - 8, w: planBlock.w + 12, h: planBlock.h + 16};
const PLANS = [
  {key: 'swing', label: 'Swing', src: screens.setupSwing},
  {key: 'positional', label: 'Positional', src: screens.setupPositional},
  {key: 'investor', label: 'Investor', src: screens.setup},
] as const;

/** T04: technicals set the timing: the real chart, its levels, then a plan per horizon. */
export const T04Technicals: React.FC<SceneProps> = ({cues, dur}) => {
  const f = useSceneFrame();
  const {fps} = useVideoConfig();
  const cue = cueOf(cues);
  const b = cue('t04b', 102);
  const c = cue('t04c', 258);
  const step = 56;
  const toSetup = prog(f, c - 14, c);
  const which = Math.min(2, Math.max(0, Math.floor((f - c - 24) / step)));
  const lift = Math.min(prog(f, c + 20, c + 38), 1 - prog(f, dur - 10, dur));
  return (
    <Paper>
      <KineticHeadline text="Technicals. *When to act.*" size={64} align="center" delay={4} style={{position: 'absolute', left: 0, right: 0, top: 74}} />
      <Display
        frame={f}
        cam={[focus(0, chart, 1.04), focus(b - 10, chart, 1.04), FULL_VIEW(b + 14), FULL_VIEW(c - 14), focus(c + 6, union(read, block), 1.3)]}
        layers={[{src: screens.tech, opacity: 1 - toSetup}, {src: screens.setup, opacity: toSetup}]}
        overlay={(map, s, inner) => {
          // the chart draws in left to right
          const reveal = interpolate(f, [6, 92], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'}); // linear: an even draw
          const edge = map(plot.x + plot.w * reveal, plot.y);
          const plotEnd = map(plot.x + plot.w, plot.y + plot.h);
          const g = liftGeom(block, map, s, inner, inner.w * 0.78);
          return (
            <>
              {reveal < 1 && toSetup === 0 ? (
                <div style={{position: 'absolute', left: edge.x, top: edge.y, width: plotEnd.x - edge.x, height: plotEnd.y - edge.y, background: 'linear-gradient(90deg, rgba(255,255,255,0) 0, #fff 40px, #fff 100%)'}} />
              ) : null}
              <ScreenHighlight rect={levels} p={prog(f, b + 18, b + 32) * (1 - prog(f, c - 30, c - 18))} toScreen={map} scale={s} dim={0.2} />
              <ScreenHighlight rect={levelsCard} p={prog(f, b + 70, b + 84) * (1 - prog(f, c - 30, c - 18))} toScreen={map} scale={s} dim={0} />
              <Lift src={PLANS[which].src} rect={block} from={g.from} to={g.to} p={lift} />
            </>
          );
        }}
      />
      {/* which horizon is up, under the display */}
      <div style={{position: 'absolute', left: 0, right: 0, top: FRAME.y + 762, display: 'flex', justifyContent: 'center', gap: 34, opacity: lift}}>
        {PLANS.map((p, i) => {
          const pl = PTCIL.plans[p.key];
          const isOn = i === which;
          return (
            <div key={p.key} style={{fontFamily: fonts.sans, fontSize: 20, fontWeight: isOn ? 600 : 500, color: isOn ? colors.ink : colors.soft, opacity: enter(f, fps, c + 24 + i * step)}}>
              {p.label} <span style={{fontWeight: 500, color: colors.soft}}>· {pl.timeframe} · stop {pl.stop.toLocaleString('en-IN')}</span>
            </div>
          );
        })}
      </div>
      <ResearchNote opacity={lift} style={{right: FRAME.x + 10, top: FRAME.y - 30}} />
    </Paper>
  );
};
