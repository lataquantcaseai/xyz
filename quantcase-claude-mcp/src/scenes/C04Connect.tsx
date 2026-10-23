import React from 'react';
import {KineticHeadline} from '../components/KineticHeadline';
import {Paper, SceneProps, cueOf, useSceneFrame} from '../components/Scene';
import {Clicks, Display, Privacy, env, liftGeom} from '../components/Display';
import {Layer, Lift, ScreenHighlight, clipFrames} from '../components/ProductScreen';
import {StepRail} from '../components/StepRail';
import {Note} from '../components/Tag';
import {clips, r, seg, stills, MCP_URL} from '../data';
import {colors, fonts, prog} from '../theme';

const W = 1240;
const TYPE = {...seg.connectType, at: 0, rate: 2.5}; // the dialog opens, name + URL typed

/** C04: setup in two steps: add the custom connector with the URL, then Connect. */
export const C04Connect: React.FC<SceneProps> = ({cues}) => {
  const f = useSceneFrame();
  const cue = cueOf(cues);
  const filled = clipFrames(TYPE); // hold on the filled form, URL lifted
  const step2 = cue('c04b', 186); // "Then click Connect, and sign in once."
  const on = step2 + 52; // connected: Quantcase on in the chat's + → Connectors menu
  const layers: Layer[] = [
    {src: clips.connect, video: TYPE},
    {src: stills.connectFilled, opacity: f >= filled && f < step2 ? 1 : 0},
    {src: stills.connectNotYet, opacity: f >= step2 && f < on ? 1 : 0},
    {src: stills.toggle, opacity: f >= on ? 1 : 0},
  ];
  const cam = [
    {f: 0, x: 960, y: 540, w: 1000},
    {f: step2 - 1, x: 960, y: 540, w: 1000},
    {f: step2, x: 1067, y: 590, w: 1000},
    {f: on - 1, x: 1067, y: 590, w: 1000},
    {f: on, x: 900, y: 600, w: 1000},
  ];
  const urlLift = env(f, filled + 2, step2 - 2);

  return (
    <Paper>
      <KineticHeadline text="Setup. *Two steps.*" size={64} style={{position: 'absolute', top: 70, left: 110}} />
      <StepRail
        steps={['Add custom connector', 'Connect']}
        subs={['+ → Connectors → Manage connectors → Add', 'Sign in to Quantcase once']}
        at={[0, step2]}
        doneAt={on}
        frame={f}
        style={{position: 'absolute', left: 110, top: 330}}
      />
      <Display
        frame={f}
        x={560}
        y={200}
        w={W}
        cam={cam}
        layers={layers}
        overlay={(t, s, inner) => {
          const u = liftGeom(r.urlField, t, s, inner, inner.w * 0.82);
          return (
            <>
              <Privacy rects={f < step2 ? [r.githubRow] : f >= on ? [r.greetingName, ...r.recentArtifactsBesideMenu] : []} toScreen={t} scale={s} tint={f >= on ? 0.35 : 0.1} />
              <ScreenHighlight rect={r.notYet} toScreen={t} scale={s} p={Math.min(prog(f, step2 + 4, step2 + 14), 1 - prog(f, on - 8, on))} dim={0.18} />
              <ScreenHighlight rect={r.quantcaseRow} toScreen={t} scale={s} p={prog(f, on + 6, on + 18)} radius={10} />
              <Clicks frame={f} clicks={[{at: step2 + 26, rect: r.connectBtn}]} start={{x: 1180, y: 760}} toScreen={t} show={[step2 + 2, on - 4]} />
              <Lift src={stills.connectFilled} rect={r.urlField} from={u.from} to={u.to} p={urlLift} />
              <Note text="Sped up" opacity={f < filled ? 1 : 0} style={{right: 18, top: 18}} />
              <Note text="Quantcase sign-in · off camera" opacity={Math.min(prog(f, step2 + 34, step2 + 40), 1 - prog(f, on - 6, on))} style={{right: 18, bottom: 18}} />
              <Note text="Connected · on in every chat" opacity={prog(f, on + 8, on + 16)} style={{right: 18, bottom: 18, background: colors.green}} />
            </>
          );
        }}
      />
      {/* the URL, large, while it is typed and lifted */}
      <div
        style={{
          position: 'absolute',
          left: 110,
          top: 640,
          fontFamily: fonts.mono,
          fontSize: 21,
          color: colors.ink,
          opacity: prog(f, 80, 92) * (1 - prog(f, step2, step2 + 12)),
        }}
      >
        {MCP_URL}
      </div>
    </Paper>
  );
};
