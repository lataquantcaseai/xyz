import React from 'react';
import {Paper, SceneProps, useSceneFrame} from '../components/Scene';
import {Clicks, Display, Privacy, env, liftGeom} from '../components/Display';
import {FULL_VIEW, Layer, Lift, ScreenHighlight, clipFrames} from '../components/ProductScreen';
import {Note} from '../components/Tag';
import {clips, r, seg, stills} from '../data';
import {prog} from '../theme';
import {SETUP, SetupChrome} from './Setup';

// The real flow, in order. Waits are sped up; the password only ever shows as dots.
const CONNECT = {...seg.connect, at: 0, rate: 1};
const WELCOME = {...seg.welcome, at: clipFrames(CONNECT), rate: 1};
const EMAIL = {...seg.email, at: WELCOME.at + clipFrames(WELCOME), rate: 11};
const SIGNIN = {...seg.signIn, at: EMAIL.at + clipFrames(EMAIL), rate: 1};
const SIGNING = {...seg.signingIn, at: SIGNIN.at + clipFrames(SIGNIN), rate: 4};
const CONSENT = SIGNING.at + clipFrames(SIGNING); // still: "Connect Claude to QuantCase"
const RETURN = {...seg.returning, at: CONSENT + 72, rate: 1};
const BACK = RETURN.at + clipFrames(RETURN); // still: connected, "Connected to Quantcase." toast

/** K03: step 2, Connect and sign in to Quantcase once (read-only consent), then back in Claude. */
export const K03SignIn: React.FC<SceneProps> = () => {
  const f = useSceneFrame();
  const onQc = f >= WELCOME.at && f < BACK;
  const layers: Layer[] = [
    {src: stills.notYet, opacity: f < 2 ? 1 : 0},
    {src: clips.connect, video: CONNECT},
    {src: clips.signin, video: WELCOME},
    {src: clips.signin, video: EMAIL},
    {src: clips.signin, video: SIGNIN},
    {src: clips.signin, video: SIGNING},
    {src: stills.consent, opacity: f >= CONSENT && f < RETURN.at ? 1 : 0},
    {src: clips.signin, video: RETURN},
    {src: stills.connected, opacity: f >= BACK ? 1 : 0},
  ];
  const cam =
    f < WELCOME.at
      ? [{f: 0, x: 1067, y: 590, w: 1000}]
      : f < EMAIL.at
        ? [FULL_VIEW(WELCOME.at)]
        : f < CONSENT
          ? [FULL_VIEW(EMAIL.at - 1), {f: EMAIL.at + 14, x: 1300, y: 540, w: 1300}]
          : f < BACK
            ? [{f: CONSENT, x: 960, y: 540, w: 1100}]
            : [{f: BACK, x: 1200, y: 660, w: 1500}];
  return (
    <Paper>
      <SetupChrome frame={f} step={1} title="Step 2. *Sign in once.*" />
      <Display
        frame={f}
        x={SETUP.x}
        y={SETUP.y}
        w={SETUP.w}
        cam={cam}
        layers={layers}
        overlay={(t, s, inner) => {
          const c = liftGeom(r.consentCard, t, s, inner, inner.w * 0.42);
          return (
            <>
              {!onQc ? <Privacy rects={[r.sidebar]} toScreen={t} scale={s} tint={0.15} /> : null}
              {f < WELCOME.at ? <ScreenHighlight rect={r.notYet} toScreen={t} scale={s} p={prog(f, 2, 12)} dim={0.18} /> : null}
              <Clicks frame={f} clicks={[{at: Math.round((3.26 - CONNECT.from) * 30), rect: r.connectBtn}]} start={{x: 1200, y: 760}} toScreen={t} show={[0, WELCOME.at - 2]} />
              <Clicks frame={f} clicks={[{at: SIGNIN.at + 20, rect: r.qcSignIn}]} start={{x: 1560, y: 760}} toScreen={t} show={[SIGNIN.at - 6, SIGNING.at + 6]} />
              <Lift src={stills.consent} rect={r.consentCard} from={c.from} to={c.to} p={env(f, CONSENT + 4, RETURN.at - 2)} veil={false} />
              {f >= BACK ? <ScreenHighlight rect={r.toast} toScreen={t} scale={s} p={prog(f, BACK + 22, BACK + 34)} radius={14} dim={0.2} /> : null}
              <Note text="Sped up" opacity={f >= EMAIL.at && f < CONSENT ? 1 : 0} style={{right: 18, top: 18}} />
            </>
          );
        }}
      />
    </Paper>
  );
};
