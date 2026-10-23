import React from 'react';
import {KineticHeadline} from '../components/KineticHeadline';
import {Paper, SceneProps, cueOf, useSceneFrame} from '../components/Scene';
import {AnswerMask, Display} from '../components/Display';
import {ScreenHighlight, focus} from '../components/ProductScreen';
import {Tag} from '../components/Tag';
import {r, stills, MODEL} from '../data';
import {prog} from '../theme';

/** C02: Claude's real answer without Quantcase: no call, old web prices, and "Which one did you mean?". */
export const C02Without: React.FC<SceneProps> = ({cues, dur}) => {
  const f = useSceneFrame();
  const cue = cueOf(cues);
  const b = cue('c02b', 112);
  const toEnd = b + 140; // the end of the answer: "Which one did you mean?"
  const beats = [
    {rect: r.woNoCall, at: b},
    {rect: r.woStale, at: b + 70},
    {rect: r.woWhich, at: toEnd},
  ];
  const cam =
    f < toEnd
      ? [{f: 0, x: 960, y: 560, w: 1500}, {f: 70, x: 960, y: 470, w: 1050}, focus(b, {x: 588, y: 220, w: 750, h: 230}, 1.1), focus(b + 70, {x: 588, y: 300, w: 750, h: 200}, 1.1)]
      : [focus(toEnd, {x: 588, y: 430, w: 750, h: 230}, 1.1)];
  return (
    <Paper>
      <KineticHeadline text="Without. *No call. No levels.*" size={72} align="center" style={{position: 'absolute', top: 74, left: 0, right: 0}} />
      <Display
        frame={f}
        cam={cam}
        layers={[
          {src: stills.wo0, opacity: f < toEnd ? 1 : 0},
          {src: stills.wo1, opacity: f < toEnd ? 0 : 1},
        ]}
        overlay={(t, s) => (
          <>
            {f < toEnd ? <AnswerMask rect={r.answer} p={prog(f, 4, 70)} toScreen={t} scale={s} /> : null}
            {beats.map((x, i) => (
              <ScreenHighlight key={i} rect={x.rect} toScreen={t} scale={s} p={Math.min(prog(f, x.at, x.at + 12), 1 - prog(f, (beats[i + 1]?.at ?? dur + 20) - 8, (beats[i + 1]?.at ?? dur + 20)))} />
            ))}
          </>
        )}
      >
        <Tag label="Without Quantcase" note={`${MODEL} · web search on (default)`} style={{position: 'absolute', top: -40, left: 8}} />
      </Display>
    </Paper>
  );
};
