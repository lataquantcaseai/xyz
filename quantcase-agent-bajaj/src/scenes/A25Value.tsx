import React from 'react';
import {KineticHeadline} from '../components/KineticHeadline';
import {env} from '../components/Props';
import {Paper, SceneProps, cueOf, useSceneFrame} from '../components/Scene';
import {VALUE} from '../data-v2';
import {voFrames} from '../script';
import {colors, fonts, prog} from '../theme';

const CW = 500;
const CH = 200;
const GX = 40;
const GY = 36;
const X0 = (1920 - 3 * CW - 2 * GX) / 2;
const Y0 = 236;

/** A25: six value areas, how each is measured, and where the film showed it. No figures. */
export const A25Value: React.FC<SceneProps> = ({cues, dur}) => {
  const f = useSceneFrame();
  const cue = cueOf(cues);
  const a = cue('a25a', 12);
  const b = cue('a25b', 390);
  const c = cue('a25c', 660);
  const at = [a + 0.24 * voFrames('a25a'), a + 0.62 * voFrames('a25a'), b, b + 0.48 * voFrames('a25b'), c, c + 0.44 * voFrames('a25c')];
  const end = [at[1], b - 6, at[3], c - 6, at[5], dur];
  return (
    <Paper>
      <div style={{position: 'absolute', left: 0, right: 0, top: 74}}>
        <KineticHeadline text="What it's worth. *How you measure it.*" size={72} align="center" delay={8} frame={f} />
      </div>
      {VALUE.map((v, i) => {
        const show = prog(f, 16 + i * 5, 36 + i * 5);
        const named = prog(f, at[i], at[i] + 16);
        const lit = i === 5 ? named : env(f, at[i], end[i] + 8);
        return (
          <div key={v.area} style={{position: 'absolute', left: X0 + (i % 3) * (CW + GX), top: Y0 + Math.floor(i / 3) * (CH + GY), width: CW, height: CH, borderRadius: 18, boxSizing: 'border-box', padding: '24px 28px', background: colors.cardLight, border: `1.5px solid ${lit > 0.5 ? colors.ink : colors.rule}`, boxShadow: `0 ${10 + 18 * lit}px ${26 + 34 * lit}px rgba(20,37,57,${0.06 + 0.1 * lit})`, fontFamily: fonts.sans, opacity: show * (0.35 + 0.65 * named), transform: `translateY(${(1 - show) * 18 - 6 * lit}px)`}}>
            <div style={{fontFamily: fonts.mono, fontSize: 16, fontWeight: 500, color: colors.gold}}>0{i + 1}</div>
            <div style={{fontSize: 32, fontWeight: 600, letterSpacing: '-0.02em', color: colors.ink, marginTop: 4}}>{v.area}</div>
            <div style={{fontSize: 20, lineHeight: 1.25, color: colors.muted, marginTop: 4}}>{v.measure}</div>
            <div style={{position: 'absolute', left: 28, bottom: 20, fontFamily: fonts.mono, fontSize: 13.5, color: colors.soft, whiteSpace: 'nowrap'}}>In the film: {v.film}</div>
          </div>
        );
      })}
      <div style={{position: 'absolute', left: 0, right: 0, top: Y0 + 2 * CH + GY + 34, textAlign: 'center', fontFamily: fonts.sans, fontSize: 21, color: colors.soft, opacity: prog(f, 40, 60)}}>Measured against your own baseline.</div>
    </Paper>
  );
};
