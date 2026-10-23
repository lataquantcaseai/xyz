import React from 'react';
import {useVideoConfig} from 'remotion';
import {Wordmark} from '../components/Brand';
import {KineticHeadline} from '../components/KineticHeadline';
import {Paper, SceneProps, useSceneFrame} from '../components/Scene';
import {MCP_URL} from '../data';
import {colors, enter, fonts} from '../theme';

/** The real path to the form in Claude (see C04). */
const PATH = ['+', 'Connectors', 'Manage connectors', 'Add custom connector'];

/** C09: the call to action. The one URL to add, where to add it, and the wordmark, held to the end. */
export const C09Close: React.FC<SceneProps> = () => {
  const f = useSceneFrame();
  const {fps} = useVideoConfig();
  const pill = enter(f, fps, 20);
  const path = enter(f, fps, 38);
  const mark = enter(f, fps, 56);
  return (
    <Paper style={{alignItems: 'center', justifyContent: 'center'}}>
      <div style={{display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 36, marginTop: -30}}>
        <KineticHeadline text="Add Quantcase to Claude. *In about a minute.*" size={68} align="center" />
        <div
          style={{
            opacity: pill,
            transform: `translateY(${(1 - pill) * 18}px) scale(${0.98 + 0.02 * pill})`,
            display: 'flex',
            alignItems: 'center',
            gap: 26,
            padding: '24px 34px 24px 42px',
            borderRadius: 20,
            background: '#FFFFFF',
            border: `1px solid ${colors.rule}`,
            boxShadow: '0 30px 70px -20px rgba(13,21,34,0.22), 0 2px 8px rgba(13,21,34,0.06)',
            fontFamily: fonts.mono,
            fontSize: 46,
            fontWeight: 500,
            letterSpacing: '-0.01em',
            color: colors.ink,
          }}
        >
          {MCP_URL}
          {/* copy glyph */}
          <svg width={34} height={34} viewBox="0 0 24 24" fill="none" stroke={colors.soft} strokeWidth={1.6} strokeLinejoin="round">
            <rect x={8} y={8} width={12} height={12} rx={2.5} />
            <path d="M16 8V6.5A2.5 2.5 0 0 0 13.5 4h-7A2.5 2.5 0 0 0 4 6.5v7A2.5 2.5 0 0 0 6.5 16H8" />
          </svg>
        </div>
        <div style={{opacity: path, transform: `translateY(${(1 - path) * 12}px)`, display: 'flex', alignItems: 'center', gap: 14, fontFamily: fonts.sans, fontSize: 24}}>
          <span style={{color: colors.soft, marginRight: 6}}>In Claude:</span>
          {PATH.map((p, i) => (
            <React.Fragment key={p}>
              {i ? <span style={{color: colors.gold}}>→</span> : null}
              <span style={{padding: '7px 16px', borderRadius: 10, background: 'rgba(20,37,57,0.06)', color: colors.ink, fontWeight: 500}}>{p}</span>
            </React.Fragment>
          ))}
        </div>
        <div style={{opacity: mark, transform: `translateY(${(1 - mark) * 10}px)`, marginTop: 34}}>
          <Wordmark height={48} />
        </div>
      </div>
    </Paper>
  );
};
