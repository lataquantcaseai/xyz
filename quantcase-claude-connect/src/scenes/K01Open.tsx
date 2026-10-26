import React from 'react';
import {Paper, SceneProps, useSceneFrame} from '../components/Scene';
import {Clicks, Display, Privacy} from '../components/Display';
import {FULL_VIEW, Layer, ScreenHighlight, clipFrames} from '../components/ProductScreen';
import {clips, r, seg, stills} from '../data';
import {prog} from '../theme';
import {SETUP, SetupChrome} from './Setup';

// Real recording at near real speed: home → name (bottom-left) → Settings → Connectors.
const NAV = {...seg.nav, at: 0, rate: 1.4};
const END = clipFrames(NAV); // then hold on the Connectors page
const at = (t: number) => Math.round(((t - NAV.from) * 30) / NAV.rate);
// the Settings dialog first appears at 7.0 s of the recording
// the account menu is on screen from 3.55 s of the recording
const MENU_IN = at(3.55);
const T = {account: at(3.4), settings: at(6.1), dialog: at(7.0), connectors: at(10.4)};

/** K01: step 1a, from the Claude home page to Settings → Connectors. */
export const K01Open: React.FC<SceneProps> = () => {
  const f = useSceneFrame();
  const menuOpen = f >= MENU_IN && f < T.settings + 6;
  const settingsOpen = f >= T.dialog;
  const menuGone = f >= T.settings + 6 && f < T.dialog;
  const layers: Layer[] = [
    {src: clips.path, video: NAV},
    {src: stills.list, opacity: f >= END ? 1 : 0},
  ];
  const cam = [
    FULL_VIEW(0),
    FULL_VIEW(T.account - 30),
    {f: T.account - 6, x: 560, y: 760, w: 1120}, // the account button and its menu, bottom-left
    {f: T.dialog - 2, x: 560, y: 760, w: 1120},
    {f: T.dialog + 20, x: 1000, y: 563, w: 1500}, // the whole Settings dialog
  ];
  const privacy = settingsOpen
    ? [r.sidebar]
    : menuGone
      ? [r.recents, r.accountName, r.homeGreetingName, r.homeArtifacts]
      : menuOpen
        ? [r.recentsAboveMenu, r.menuEmail, r.accountName, r.homeGreetingName, r.homeArtifacts]
        : [r.recents, r.accountName, r.homeGreetingName, r.homeArtifacts];
  return (
    <Paper>
      <SetupChrome frame={f} step={0} title="Step 1. *Open Connectors.*" />
      <Display
        frame={f}
        x={SETUP.x}
        y={SETUP.y}
        w={SETUP.w}
        cam={cam}
        layers={layers}
        overlay={(t, s) => (
          <>
            <Privacy rects={privacy} toScreen={t} scale={s} tint={0.1} />
            <ScreenHighlight rect={r.accountBtn} toScreen={t} scale={s} p={Math.min(prog(f, T.account - 26, T.account - 16), 1 - prog(f, T.account, T.account + 6))} radius={10} dim={0.15} />
            <ScreenHighlight rect={r.settingsItem} toScreen={t} scale={s} p={Math.min(prog(f, T.settings - 26, T.settings - 16), 1 - prog(f, T.settings, T.settings + 6))} radius={8} dim={0.15} />
            <ScreenHighlight rect={r.connectorsItem} toScreen={t} scale={s} p={Math.min(prog(f, T.connectors - 30, T.connectors - 20), 1 - prog(f, T.connectors, T.connectors + 6))} radius={8} dim={0.15} />
            <Clicks
              frame={f}
              clicks={[
                {at: T.account, rect: r.accountBtn},
                {at: T.settings, rect: r.settingsItem},
                {at: T.connectors, rect: r.connectorsItem},
              ]}
              start={{x: 700, y: 700}}
              toScreen={t}
              show={[10, T.connectors + 30]}
            />
          </>
        )}
      />
    </Paper>
  );
};
