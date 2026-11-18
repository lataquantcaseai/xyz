import React from 'react';
import {Paper, SceneProps, cueOf, useSceneFrame} from '../components/Scene';
import {KineticHeadline} from '../components/KineticHeadline';
import {Display, Privacy} from '../components/Display';
import {Lift, Rect, ScreenHighlight, focus} from '../components/ProductScreen';
import {Tag} from '../components/Tag';
import {screens} from '../data';
import {priv, rect} from '../rects';
import {prog} from '../theme';

const composer = rect('d-composer-filled', 'composer');
const modBug = rect('d-composer-filled', 'modBug'); // "· MOD n" is really the entry count (frontend bug): covered
// composer parts, measured on d-composer-filled (CSS px)
const dims: Rect = {x: 1386, y: 492, w: 268, h: 32};
const subs: Rect = {x: 1386, y: 636, w: 350, h: 90};
const thesis = rect('d-composer-filled', 'thesis');
const conviction = rect('d-composer-filled', 'conviction');
const read: Rect = {x: 1389, y: 536, w: 478, h: 88};

/** T08: write why you own it, then see Quantcase's read beside it. */
export const T08Thesis: React.FC<SceneProps> = ({cues, dur}) => {
  const f = useSceneFrame();
  const cue = cueOf(cues);
  const b = cue('t08b', 211);
  const fill = (at: number) => prog(f, at, at + 10);
  const compare = Math.min(prog(f, b + 6, b + 26), 1 - prog(f, dur - 12, dur));
  const hi = (at: number, end: number) => prog(f, at, at + 10) * (1 - prog(f, end - 8, end));
  return (
    <Paper>
      <KineticHeadline text="Your reasoning. *Next to ours.*" size={64} align="center" delay={4} style={{position: 'absolute', left: 0, right: 0, top: 74}} />
      <Display
        frame={f}
        cam={[focus(0, composer, 1.08)]}
        layers={[
          {src: screens.composer},
          {src: screens.composerFilled, opacity: fill(60), clip: subs},
          {src: screens.composerFilled, opacity: fill(100), clip: thesis},
          {src: screens.composerFilled, opacity: fill(150), clip: conviction},
        ]}
        overlay={(map, s, inner) => {
          const bug = map(modBug.x, modBug.y);
          const lw = inner.w * 0.42;
          const lift = (r: Rect, x: number) => {
            const a = map(r.x, r.y);
            return {from: {x: a.x, y: a.y, w: r.w * s}, to: {x, y: inner.h / 2 - ((r.h / r.w) * lw) / 2, w: lw}};
          };
          const you = lift(thesis, inner.w * 0.06);
          const qc = lift(read, inner.w * 0.52);
          return (
            <>
              <Privacy rects={priv('d-composer')} toScreen={map} scale={s} />
              <div style={{position: 'absolute', left: bug.x, top: bug.y, width: modBug.w * s, height: modBug.h * s, background: '#fff'}} />
              <ScreenHighlight rect={dims} p={hi(14, 58)} toScreen={map} scale={s} dim={0.16} radius={10} />
              <ScreenHighlight rect={subs} p={hi(58, 98)} toScreen={map} scale={s} dim={0.16} radius={10} />
              <ScreenHighlight rect={thesis} p={hi(98, 148)} toScreen={map} scale={s} dim={0.16} radius={10} />
              <ScreenHighlight rect={conviction} p={hi(148, b)} toScreen={map} scale={s} dim={0.16} radius={10} />
              <Lift src={screens.composerFilled} rect={thesis} from={you.from} to={you.to} p={compare} />
              <Lift src={screens.composerFilled} rect={read} from={qc.from} to={qc.to} p={compare} veil={false} />
              <Tag label="You" on style={{position: 'absolute', left: you.to.x, top: you.to.y - 40, opacity: compare}} />
              <Tag label="Quantcase" on style={{position: 'absolute', left: qc.to.x, top: qc.to.y - 40, opacity: compare}} />
            </>
          );
        }}
      />
    </Paper>
  );
};
