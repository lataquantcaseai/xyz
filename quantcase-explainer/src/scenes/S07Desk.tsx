import React from 'react';
import {R, demoTag, screens} from '../data';
import {FRAME, colors, fonts, prog} from '../theme';
import {Paper, SceneProps, useSceneFrame} from '../components/Scene';
import {KineticHeadline} from '../components/KineticHeadline';
import {FULL_VIEW, Lift, ProductScreen, ScreenHighlight, camAt, focus, type CamKey, type Rect} from '../components/ProductScreen';

const SCREEN_H = (FRAME.w * 9) / 16;

type Beat = {
  headline: string;
  screen: keyof typeof screens;
  cam: CamKey[];
  highlight?: {rect: Rect; from: number; to?: number};
  lift?: {rect: Rect; from: number; width: number};
};

/** One real Desk screen, one idea. */
const DeskBeat: React.FC<{beat: Beat}> = ({beat}) => {
  const f = useSceneFrame();
  const sc = screens[beat.screen];
  return (
    <Paper>
      <div style={{position: 'absolute', left: 0, right: 0, top: 74}}>
        <KineticHeadline text={beat.headline} size={68} frame={f} delay={4} align="center" />
      </div>
      <div style={{position: 'absolute', left: FRAME.x, top: FRAME.y}}>
        <ProductScreen
          width={FRAME.w}
          cam={camAt(f, beat.cam)}
          layers={[{src: sc.src}]}
          overlay={(map, s) => {
            const l = beat.lift;
            const from = l ? map(l.rect.x, l.rect.y) : {x: 0, y: 0};
            return (
              <>
                {beat.highlight ? (
                  <ScreenHighlight rect={beat.highlight.rect} p={prog(f, beat.highlight.from, beat.highlight.from + 14) * (beat.highlight.to ? 1 - prog(f, beat.highlight.to, beat.highlight.to + 10) : 1)} toScreen={map} scale={s} />
                ) : null}
                {l ? (
                  <Lift
                    src={sc.src}
                    rect={l.rect}
                    p={prog(f, l.from, l.from + 30)}
                    from={{x: from.x, y: from.y, w: l.rect.w * s}}
                    to={{x: (FRAME.w - l.width) / 2, y: (SCREEN_H - l.width * (l.rect.h / l.rect.w)) / 2, w: l.width}}
                  />
                ) : null}
              </>
            );
          }}
        />
      </div>
      <div style={{position: 'absolute', right: FRAME.x, top: FRAME.y + SCREEN_H + 34, fontFamily: fonts.sans, fontSize: 13, letterSpacing: '0.04em', color: colors.soft}}>
        Desk · {demoTag}
      </div>
    </Paper>
  );
};

/** S07a · Daily brief: who needs a conversation, and why. */
export const S07aBrief: React.FC<SceneProps> = () => (
  <DeskBeat
    beat={{
      headline: 'Every morning. *Who needs you.*',
      screen: 'desk',
      cam: [FULL_VIEW(0)],
      highlight: {rect: R.deskHeadline, from: 16, to: 60},
      lift: {rect: {x: 96, y: 10, w: 960, h: 160}, from: 70, width: 1180},
    }}
  />
);

/** S07b · RM Heartbeat: the whole book, drift flagged. */
export const S07bHeartbeat: React.FC<SceneProps> = () => (
  <DeskBeat
    beat={{
      headline: 'The whole book. *At a glance.*',
      screen: 'desk',
      cam: [FULL_VIEW(0), FULL_VIEW(8), focus(44, R.heartbeat, 1.04)],
      highlight: {rect: R.heartbeatHead, from: 70},
    }}
  />
);

/** S07c · Opportunities: what clients asked for. */
export const S07cOpportunities: React.FC<SceneProps> = () => (
  <DeskBeat
    beat={{
      headline: 'What clients ask. *Surfaced.*',
      screen: 'opps',
      cam: [FULL_VIEW(0)],
      highlight: {rect: R.oppsHeader, from: 14, to: 70},
      lift: {rect: {x: 96, y: 520, w: 1000, h: 140}, from: 90, width: 1180},
    }}
  />
);
