import React from 'react';
import {KineticHeadline} from '../components/KineticHeadline';
import {Paper, SceneProps, useSceneFrame} from '../components/Scene';
import {Display, Privacy} from '../components/Display';
import {CamKey, ScreenHighlight, clipFrames} from '../components/ProductScreen';
import {Note, Tag} from '../components/Tag';
import {MODEL, clips, r, seg, stills} from '../data';
import {HEAD, prog} from '../theme';

// the real recording, in order: typing → (5 s server wait trimmed) → web search → the answer streaming in
const TYPE = {...seg.woTyping, at: 0, rate: 1.6};
const SEARCH = {...seg.woSearching, at: TYPE.at + clipFrames(TYPE), rate: 10};
const STREAM = {...seg.woStreaming, at: SEARCH.at + clipFrames(SEARCH), rate: 2};
const ANSWER = STREAM.at + clipFrames(STREAM); // finished answer (still)

/** R01: the hook. Claude's real answer with no connection: a web summary. No highlights on its weak spots. */
export const R01Hook: React.FC<SceneProps> = ({dur}) => {
  const f = useSceneFrame();
  const cam: CamKey[] =
    f < SEARCH.at
      ? [{f: 0, x: 960, y: 530, w: 820}]
      : f < STREAM.at
        ? [{f: SEARCH.at, x: 962, y: 440, w: 760}]
        : [{f: STREAM.at, x: 962, y: 440, w: 760}, {f: ANSWER + 20, x: 962, y: 470, w: 760}];
  const after = f >= ANSWER;
  return (
    <Paper>
      <KineticHeadline
        key={after ? 'b' : 'a'}
        text={after ? 'Without Quantcase. *Just a web summary.*' : 'Ask Claude about *an Indian stock.*'}
        size={HEAD.size}
        align="center"
        stack
        frame={after ? f - ANSWER : f}
        style={{position: 'absolute', top: HEAD.top, left: 60, right: 60}}
      />
      <Display
        frame={f}
        enterAt={0}
        cam={cam}
        layers={[
          {src: clips.wo, video: TYPE},
          {src: clips.wo, video: SEARCH},
          {src: clips.wo, video: STREAM},
          {src: stills.wo0, opacity: prog(f, ANSWER - 6, ANSWER + 2)},
        ]}
        overlay={(t, s) => (
          <>
            {f < SEARCH.at ? <Privacy rects={[r.greetingName]} toScreen={t} scale={s} /> : null}
            <ScreenHighlight rect={r.woUsed} toScreen={t} scale={s} p={Math.min(prog(f, ANSWER + 10, ANSWER + 22), 1 - prog(f, dur - 30, dur - 18))} />
            <Note text="Sped up · waits trimmed" opacity={after ? 0 : 1} style={{right: 18, top: 18}} />
          </>
        )}
      >
        <Tag label="Without Quantcase" note={`${MODEL} · web search on`} style={{position: 'absolute', top: -44, left: 8}} />
      </Display>
    </Paper>
  );
};
