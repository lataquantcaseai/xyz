import React from 'react';
import {useVideoConfig} from 'remotion';
import {QCMark, Wordmark} from '../components/Brand';
import {KineticHeadline} from '../components/KineticHeadline';
import {Paper, SceneProps, useSceneFrame} from '../components/Scene';
import {PATH_IN_CLAUDE} from '../data';
import {colors, enter, fonts, prog} from '../theme';

/** R05: the `[•]` mark draws on → wordmark → promise → what to search for and where, held to the end. */
export const R05Close: React.FC<SceneProps> = () => {
  const f = useSceneFrame();
  const {fps} = useVideoConfig();
  // the mark draws on alone, then hands over to the real wordmark lockup (which carries the same mark)
  const wm = prog(f, 34, 48);
  const pill = enter(f, fps, 64);
  const path = enter(f, fps, 82);
  return (
    <Paper>
      <div style={{position: 'absolute', left: 0, right: 0, top: 520, display: 'flex', justifyContent: 'center', opacity: 1 - wm}}>
        <QCMark size={170} frame={f} start={2} />
      </div>
      <div style={{position: 'absolute', left: 0, right: 0, top: 570, display: 'flex', justifyContent: 'center', opacity: wm, transform: `scale(${0.96 + 0.04 * wm})`}}>
        <Wordmark height={82} />
      </div>
      <KineticHeadline text="Quantcase on Claude. *Research, where you work.*" size={68} align="center" delay={44} stack style={{position: 'absolute', top: 760, left: 60, right: 60}} />
      <div style={{position: 'absolute', left: 0, right: 0, top: 1000, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 34}}>
        <div
          style={{
            opacity: pill,
            transform: `translateY(${(1 - pill) * 18}px) scale(${0.98 + 0.02 * pill})`,
            display: 'flex',
            alignItems: 'center',
            gap: 22,
            padding: '24px 52px 24px 36px',
            borderRadius: 20,
            background: '#FFFFFF',
            border: `1px solid ${colors.rule}`,
            boxShadow: '0 30px 70px -20px rgba(13,21,34,0.22), 0 2px 8px rgba(13,21,34,0.06)',
            fontFamily: fonts.sans,
            fontSize: 50,
            fontWeight: 500,
            letterSpacing: '-0.02em',
            color: colors.ink,
          }}
        >
          <svg width={38} height={38} viewBox="0 0 24 24" fill="none" stroke={colors.soft} strokeWidth={1.8} strokeLinecap="round">
            <circle cx={10.5} cy={10.5} r={6.5} />
            <path d="M15.5 15.5L20 20" />
          </svg>
          Quantcase
        </div>
        <div style={{opacity: path, transform: `translateY(${(1 - path) * 12}px)`, display: 'flex', alignItems: 'center', gap: 14, fontFamily: fonts.sans, fontSize: 28}}>
          <span style={{color: colors.soft, marginRight: 6}}>In Claude:</span>
          {PATH_IN_CLAUDE.map((p, i) => (
            <React.Fragment key={p}>
              {i ? <span style={{color: colors.gold}}>→</span> : null}
              <span style={{padding: '8px 18px', borderRadius: 10, background: 'rgba(20,37,57,0.06)', color: colors.ink, fontWeight: 500}}>{p}</span>
            </React.Fragment>
          ))}
        </div>
      </div>
    </Paper>
  );
};
