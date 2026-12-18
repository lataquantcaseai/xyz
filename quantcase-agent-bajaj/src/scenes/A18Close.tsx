import React from 'react';
import {useVideoConfig} from 'remotion';
import {QCMark, Wordmark} from '../components/Brand';
import {KineticHeadline} from '../components/KineticHeadline';
import {Paper, SceneProps, cueOf, useSceneFrame} from '../components/Scene';
import {colors, enter, fonts, prog} from '../theme';
import {LightSweep} from '../components/Motion';

// measured from stills: centre of the mark's dot, and the two headline lines' extents
const MARK_DOT = {x: 468, y: 376};
const STRIKE = [{x: 1104, w: 150, y: 448}, {x: 973, w: 414, y: 553}];
const REST = {x: 960, y: 700};

/** A18: what it is not, then the mark, the name and the line, held to the end. */
export const A18Close: React.FC<SceneProps> = ({cues, variant}) => {
  const f = useSceneFrame();
  const {fps} = useVideoConfig();
  const cue = cueOf(cues);
  // the short cut holds 62 frames after the last line: footer and light sweep come in sooner
  const short = variant === 'short';
  // v2 speaks a different line under its own ids (v18a/v18b); v1 uses a18a/a18b
  const a = cues.v18a ?? cue('a18a', 15);
  const b = cues.v18b ?? cue('a18b', 280);
  const out = 1 - prog(f, b - 22, b - 6);
  const foot = enter(f, fps, b + (short ? 46 : 70));
  // the gold dot waits under the line, then becomes the mark's dot
  const dotIn = prog(f, 28, 42);
  const travel = prog(f, b - 10, b + 16);
  const dotX = REST.x + (MARK_DOT.x - REST.x) * travel;
  const dotY = REST.y + (MARK_DOT.y - REST.y) * travel - Math.sin(travel * Math.PI) * 60;
  const strike = prog(f, b - 52, b - 30);
  return (
    <Paper>
      <div style={{position: 'absolute', left: dotX - 11.7, top: dotY - 11.7, width: 23.4, height: 23.4, borderRadius: 12, background: colors.gold, opacity: dotIn, transform: `scale(${dotIn * (travel > 0 ? 1 : 0.7 + 0.08 * Math.sin(f / 12))})`, zIndex: 3}} />
      {STRIKE.map((s, i) => (
        <div key={i} style={{position: 'absolute', left: s.x, top: s.y, width: s.w, height: 5, borderRadius: 3, background: colors.ink, transform: `scaleX(${prog(f, b - 52 + i * 8, b - 34 + i * 8)})`, transformOrigin: 'left', opacity: out * (strike > 0 ? 1 : 0)}} />
      ))}
      <div style={{position: 'absolute', left: 0, right: 0, top: 400, opacity: out, display: 'flex', flexDirection: 'column', gap: 14}}>
        <KineticHeadline text="Not another tool." size={84} align="center" delay={a} frame={f} />
        <KineticHeadline text="*Not another dashboard.*" size={84} align="center" delay={a + 44} frame={f} />
      </div>
      <div style={{position: 'absolute', left: 0, right: 0, top: 320, display: 'flex', justifyContent: 'center', alignItems: 'center', gap: 26}}>
        <QCMark size={112} frame={f} start={b - 4} dot={false} />
        <KineticHeadline text="Quantcase Enterprise" size={100} delay={b} frame={f} />
      </div>
      <div style={{position: 'absolute', left: 0, right: 0, top: 492}}>
        <KineticHeadline text="*The infrastructure powering*" size={52} align="center" delay={b + 30} frame={f} />
      </div>
      <div style={{position: 'absolute', left: 0, right: 0, top: 544}}>
        <KineticHeadline text="the next decade of wealth management." size={52} align="center" delay={b + 60} frame={f} />
      </div>
      <div style={{position: 'absolute', left: 0, right: 0, top: 700, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 16, opacity: foot}}>
        <div style={{position: 'relative'}}>
          <Wordmark height={44} />
          <LightSweep f={f} a={b + (short ? 72 : 110)} b={b + (short ? 108 : 150)} strength={0.7} />
        </div>
        <div style={{fontFamily: fonts.sans, fontSize: 22, color: colors.soft}}>quantcase.ai</div>
      </div>
    </Paper>
  );
};
