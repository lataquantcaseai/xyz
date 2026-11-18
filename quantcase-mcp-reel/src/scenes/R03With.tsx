import React from 'react';
import {KineticHeadline} from '../components/KineticHeadline';
import {Paper, SceneProps, cueOf, useSceneFrame} from '../components/Scene';
import {CanvasLift, Display, Privacy, ResearchNote, env} from '../components/Display';
import {CamKey, LiftVeil, ScreenHighlight, ToScreen, clipFrames} from '../components/ProductScreen';
import {Scorecard} from '../components/Scorecard';
import {Note, Tag} from '../components/Tag';
import {MODEL, W_PAGE_H, clips, r, seg, stills} from '../data';
import {HEAD, colors, fonts, prog} from '../theme';

// the real recording, in order: typing → (5 s server wait trimmed) → Quantcase tool calls → the answer streaming in
const TYPE = {...seg.wTyping, at: 0, rate: 1.4};
const TOOLS = {...seg.wTools, at: TYPE.at + clipFrames(TYPE), rate: 8};
const STREAM = {...seg.wStreaming, at: TOOLS.at + clipFrames(TOOLS), rate: 2};
const ANSWER = STREAM.at + clipFrames(STREAM); // finished answer (stitched still page)
const COL = {x: 962, w: 760}; // whole chat-column lines stay in frame

/** Blur over the trading levels in "Technicals" (RA registration pending), with an honest label. */
const LevelsHidden: React.FC<{toScreen: ToScreen; scale: number}> = ({toScreen, scale}) => {
  const a = toScreen(r.wLevels.x, r.wLevels.y);
  return (
    <>
      <Privacy rects={[r.wLevels, r.wLevels2]} toScreen={toScreen} scale={scale} />
      <div style={{position: 'absolute', left: a.x, top: a.y, width: r.wLevels.w * scale, height: r.wLevels.h * scale, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
        <span style={{fontFamily: fonts.mono, fontSize: 15, letterSpacing: '0.1em', textTransform: 'uppercase', color: colors.muted, background: 'rgba(255,255,255,0.8)', padding: '4px 10px', borderRadius: 6}}>
          Trading levels hidden
        </span>
      </div>
    </>
  );
};

/** R03: the same prompt with Quantcase on. Claude calls the tools by itself; its answer carries a rating and a scores table. */
export const R03With: React.FC<SceneProps> = ({cues, dur}) => {
  const f = useSceneFrame();
  const cue = cueOf(cues);
  const ratingAt = Math.max(cue('r03d', 280), ANSWER + 8) + 26; // "Quantcase's rating"
  const scrollAt = ratingAt + 66; // down to the scores table
  const tableAt = scrollAt + 32; // "…and the scores behind it"
  const cardAt = tableAt + 40; // the structured view
  const cam: CamKey[] =
    f < TOOLS.at
      ? [{f: 0, x: 960, y: 530, w: 820}]
      : f < ANSWER
        ? [{f: TOOLS.at, ...COL, y: 440}]
        : [
            {f: ANSWER, ...COL, y: 440},
            {f: ANSWER + 24, ...COL, y: 470},
            {f: scrollAt, ...COL, y: 470},
            {f: scrollAt + 30, ...COL, y: r.wTable.y + r.wTable.h / 2},
          ];
  const after = f >= ANSWER;
  const pr = env(f, ratingAt, scrollAt);
  const pt = Math.min(prog(f, tableAt, tableAt + 12), 1 - prog(f, cardAt, cardAt + 10));
  const veil = prog(f, cardAt, cardAt + 16);
  return (
    <Paper>
      <KineticHeadline
        key={after ? 'b' : 'a'}
        text={after ? 'With Quantcase. *A rating, with reasons.*' : 'Same question. *Quantcase on.*'}
        size={HEAD.size}
        align="center"
        stack
        frame={after ? f - ANSWER : f}
        style={{position: 'absolute', top: HEAD.top, left: 60, right: 60}}
      />
      <Display
        frame={f}
        cam={cam}
        layers={[
          {src: clips.w, video: TYPE},
          {src: clips.w, video: TOOLS},
          {src: clips.w, video: STREAM},
          {src: stills.wPage, pageH: W_PAGE_H, opacity: prog(f, ANSWER - 6, ANSWER + 2)},
        ]}
        overlay={(t, s) => (
          <>
            {f < TOOLS.at ? <Privacy rects={[r.greetingName]} toScreen={t} scale={s} /> : null}
            {after ? <LevelsHidden toScreen={t} scale={s} /> : null}
            <ScreenHighlight rect={r.wUsed} toScreen={t} scale={s} p={Math.min(prog(f, ANSWER + 6, ANSWER + 18), 1 - prog(f, ratingAt - 10, ratingAt))} />
            <ScreenHighlight rect={r.wTable} toScreen={t} scale={s} p={pt} />
            <LiftVeil p={Math.max(pr, veil)} />
            <Note text="Sped up · waits trimmed" opacity={after ? 0 : 1} style={{right: 18, top: 18}} />
          </>
        )}
      >
        <Tag label="With Quantcase" on note={MODEL} style={{position: 'absolute', top: -44, left: 8}} />
      </Display>
      <CanvasLift frame={f} cam={cam} src={stills.wPage} pageH={W_PAGE_H} rect={r.wRating} p={pr} targetW={1000} />
      <Scorecard frame={f} at={cardAt} out={dur + 20} />
      <ResearchNote opacity={prog(f, ANSWER, ANSWER + 15)} />
    </Paper>
  );
};
