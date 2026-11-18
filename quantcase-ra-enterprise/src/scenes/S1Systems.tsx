import React from 'react';
import {interpolate} from 'remotion';
import {KineticHeadline} from '../components/KineticHeadline';
import {PortalStack} from '../components/Props';
import {Paper, SceneProps, cueOf, useSceneFrame} from '../components/Scene';
import {Tag} from '../components/Tag';
import {voFrames} from '../script';
import {colors, fonts, prog} from '../theme';

const TOASTS = [
  {text: 'Stop-loss breached · Apollo Tyres', tone: colors.red},
  {text: '37 client questions · CEAT', tone: colors.gold},
];

/** r1: meet Ishaan (18 stocks, 340 clients), then his six systems stack up while signals drift past unread. */
export const S1Systems: React.FC<SceneProps> = ({cues}) => {
  const f = useSceneFrame();
  const cue = cueOf(cues);
  const a = cue('r1a', 12);
  const b = cue('r1b', 196);
  const bd = voFrames('r1b');
  const introOut = 1 - prog(f, b - 14, b + 6);
  const n = interpolate(f, [b + 10, b + bd * 0.85], [0, 6], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  const stats = prog(f, a + 60, a + 110);
  return (
    <Paper>
      {/* intro: type only */}
      <div style={{position: 'absolute', inset: 0, opacity: introOut}}>
        <div style={{position: 'absolute', left: 0, right: 0, top: 300, display: 'flex', justifyContent: 'center', opacity: prog(f, a - 4, a + 12)}}>
          <Tag label="Ishaan" note="Research Analyst · Auto & auto ancillaries" on />
        </div>
        <div style={{position: 'absolute', left: 0, right: 0, top: 380}}>
          <KineticHeadline text="Meet Ishaan." size={120} align="center" delay={a + 4} frame={f} />
        </div>
        <div style={{position: 'absolute', left: 0, right: 0, top: 560, display: 'flex', justifyContent: 'center', gap: 90, fontFamily: fonts.sans, opacity: stats, transform: `translateY(${(1 - stats) * 20}px)`}}>
          {[
            [18, 'stocks covered'],
            [340, 'clients on his calls'],
          ].map(([v, l]) => (
            <div key={l} style={{textAlign: 'center'}}>
              <div style={{fontSize: 96, fontWeight: 600, letterSpacing: '-0.04em', color: colors.ink, lineHeight: 1}}>{Math.round((v as number) * prog(f, a + 60, a + 120))}</div>
              <div style={{fontSize: 26, color: colors.soft, marginTop: 8}}>{l}</div>
            </div>
          ))}
        </div>
      </div>

      {f >= b - 10 ? (
        <>
          <div style={{position: 'absolute', left: 0, right: 0, top: 74}}>
            <KineticHeadline text="One call. *Six systems.*" size={72} align="center" delay={b - 6} frame={f} />
          </div>
          <div style={{position: 'absolute', left: 0, right: 0, top: 176, display: 'flex', justifyContent: 'center', opacity: prog(f, b, b + 14)}}>
            <Tag label="Ishaan" note="Research Analyst" />
          </div>
          <PortalStack n={n} f={f} t0={b + 10} step={(bd * 0.85 - 10) / 6} />
          {/* signals drift past, unread */}
          {TOASTS.map((t, i) => {
            const t0 = b + bd * 0.55 + i * 34;
            const k = prog(f, t0, t0 + 120);
            const o = Math.min(prog(f, t0, t0 + 14), 1 - 0.65 * prog(f, t0 + 60, t0 + 110));
            if (f < t0) return null;
            return (
              <div key={t.text} style={{position: 'absolute', top: 850 + i * 66, left: 1920 - 600 * k, display: 'flex', alignItems: 'center', gap: 12, padding: '12px 20px', borderRadius: 14, background: colors.cardLight, border: `1px solid ${colors.rule}`, boxShadow: '0 14px 34px rgba(20,37,57,0.12)', fontFamily: fonts.sans, fontSize: 22, color: colors.ink, opacity: o, whiteSpace: 'nowrap'}}>
                <span style={{width: 10, height: 10, borderRadius: 5, background: t.tone}} />
                {t.text}
                <span style={{fontSize: 15, color: colors.soft}}>· unread</span>
              </div>
            );
          })}
        </>
      ) : null}
    </Paper>
  );
};
