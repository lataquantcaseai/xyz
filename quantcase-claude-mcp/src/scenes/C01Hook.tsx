import React from 'react';
import {KineticHeadline} from '../components/KineticHeadline';
import {Paper, SceneProps, useSceneFrame} from '../components/Scene';
import {Display, Privacy} from '../components/Display';
import {clipFrames} from '../components/ProductScreen';
import {Note, Tag} from '../components/Tag';
import {clips, r, seg, MODEL} from '../data';

// the real recording: typing → (18 s server wait trimmed) → thinking, searching the web, answer starts
const TYPE = {...seg.woTyping, at: 0, rate: 1};
const SEARCH = {...seg.woSearching, at: clipFrames(TYPE), rate: 3};

/** C01: the question is typed into a fresh Claude chat, and Claude goes to the web. */
export const C01Hook: React.FC<SceneProps> = () => {
  const f = useSceneFrame();
  const home = f < SEARCH.at;
  const cam = home
    ? [{f: 0, x: r.composer.x + r.composer.w / 2, y: r.composer.y + r.composer.h / 2 - 30, w: 1100}]
    : [{f: SEARCH.at, x: 960, y: 300, w: 1150}];
  return (
    <Paper>
      <KineticHeadline text="Ask Claude. *About any stock.*" size={72} align="center" style={{position: 'absolute', top: 74, left: 0, right: 0}} />
      <Display
        frame={f}
        enterAt={14}
        cam={cam}
        layers={[
          {src: clips.wo, video: TYPE},
          {src: clips.wo, video: SEARCH},
        ]}
        overlay={(t, s) => (
          <>
            {home ? <Privacy rects={[r.greetingName]} toScreen={t} scale={s} /> : null}
            <Note text="Sped up · waits trimmed" opacity={home ? 0 : 1} style={{right: 18, top: 18}} />
          </>
        )}
      >
        <Tag label="New chat" note={`${MODEL} · Quantcase off`} style={{position: 'absolute', top: -40, left: 8}} />
      </Display>
    </Paper>
  );
};
