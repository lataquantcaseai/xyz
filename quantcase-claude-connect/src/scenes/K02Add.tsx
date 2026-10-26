import React from 'react';
import {Paper, SceneProps, useSceneFrame} from '../components/Scene';
import {Clicks, Display, Privacy, env, liftGeom} from '../components/Display';
import {Layer, Lift, ScreenHighlight, clipFrames} from '../components/ProductScreen';
import {Note} from '../components/Tag';
import {clips, r, seg, stills, MCP_URL} from '../data';
import {colors, fonts, prog} from '../theme';
import {SETUP, SetupChrome} from './Setup';

// Real recording, close to real speed: Add → Add custom connector → name + URL → Continue → step 2 → Add.
const FORM = {...seg.form, at: 0, rate: 1.5};
const DETECT = {...seg.detected, at: clipFrames(FORM), rate: 1};
const inF = (t: number) => Math.round(((t - FORM.from) * 30) / FORM.rate);
const inD = (t: number) => DETECT.at + Math.round((t - DETECT.from) * 30);
const T = {
  add: inF(16.3),
  custom: inF(18.9),
  name: inF(21.5),
  url: inF(25.4),
  urlTyped: inF(29.3),
  cont: inF(32.4),
  step2: DETECT.at,
  addFinal: inD(42.6),
};

/** K02: step 1b, add the custom connector with the URL; Claude detects the sign-in. */
export const K02Add: React.FC<SceneProps> = () => {
  const f = useSceneFrame();
  const layers: Layer[] = [
    {src: clips.path, video: FORM},
    {src: clips.path, video: DETECT},
  ];
  // Every dialog stays fully in frame, including the button to press.
  const cam = [
    {f: 0, x: 1000, y: 563, w: 1500}, // Connectors page: the Add button top-right
    {f: T.custom + 6, x: 1000, y: 563, w: 1500},
    {f: T.custom + 24, x: 960, y: 545, w: 1150}, // the "Add custom connector" form with Cancel / Continue
    {f: T.cont - 34, x: 960, y: 545, w: 1150},
    {f: T.cont - 8, x: 1000, y: 563, w: 1500}, // widen before Continue: the dialog grows during the server checks
    {f: T.step2 - 4, x: 980, y: 540, w: 1800}, // step 2 is tall: show all of it, down to Add
  ];
  return (
    <Paper>
      <SetupChrome frame={f} step={0} title="Step 1. *Add the connector.*" />
      <Display
        frame={f}
        x={SETUP.x}
        y={SETUP.y}
        w={SETUP.w}
        cam={cam}
        layers={layers}
        overlay={(t, s, inner) => {
          const u = liftGeom(r.urlField, t, s, inner, inner.w * 0.82);
          return (
            <>
              <Privacy rects={[r.sidebar, ...(f < T.custom + 8 ? [r.githubRow] : [])]} toScreen={t} scale={s} tint={0.15} />
              <ScreenHighlight rect={r.addBtn} toScreen={t} scale={s} p={Math.min(prog(f, T.add - 26, T.add - 16), 1 - prog(f, T.add, T.add + 6))} radius={8} dim={0.15} />
              <ScreenHighlight rect={r.continueBtn} toScreen={t} scale={s} p={Math.min(prog(f, T.cont - 28, T.cont - 18), 1 - prog(f, T.cont, T.cont + 6))} radius={8} dim={0.15} />
              <ScreenHighlight rect={r.signInNow} toScreen={t} scale={s} p={Math.min(prog(f, T.step2 + 30, T.step2 + 40), 1 - prog(f, T.step2 + 80, T.step2 + 86))} dim={0.22} />
              <ScreenHighlight rect={r.registerAuto} toScreen={t} scale={s} p={Math.min(prog(f, T.step2 + 86, T.step2 + 96), 1 - prog(f, T.step2 + 140, T.step2 + 146))} dim={0.22} />
              <ScreenHighlight rect={r.addFinal} toScreen={t} scale={s} p={Math.min(prog(f, T.addFinal - 34, T.addFinal - 24), 1 - prog(f, T.addFinal, T.addFinal + 8))} radius={8} dim={0.15} />
              <Clicks
                frame={f}
                clicks={[
                  {at: T.add, rect: r.addBtn},
                  {at: T.custom, rect: r.addCustom},
                  {at: T.name, rect: r.nameField},
                  {at: T.url, rect: r.urlField},
                  {at: T.cont, rect: r.continueBtn},
                  {at: T.addFinal, rect: r.addFinal},
                ]}
                start={{x: 1200, y: 600}}
                toScreen={t}
                show={[4, T.addFinal + 20]}
              />
              <Lift src={stills.filled} rect={r.urlField} from={u.from} to={u.to} p={env(f, T.urlTyped + 2, T.cont - 30)} />
              <Note text="Sped up slightly" opacity={f < T.step2 ? 1 : 0} style={{right: 18, top: 18}} />
            </>
          );
        }}
      />
      {/* the URL, large, once it is typed */}
      <div style={{position: 'absolute', left: 110, top: 640, fontFamily: fonts.mono, fontSize: 21, color: colors.ink, opacity: prog(f, T.url, T.url + 10) * (1 - prog(f, T.step2, T.step2 + 12))}}>{MCP_URL}</div>
    </Paper>
  );
};
