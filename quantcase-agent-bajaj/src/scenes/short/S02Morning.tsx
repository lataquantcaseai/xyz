import React from 'react';
import {interpolate} from 'remotion';
import {KineticHeadline} from '../../components/KineticHeadline';
import {PortalStack, PrepClock} from '../../components/Props';
import {Paper, SceneProps, cueOf, useSceneFrame} from '../../components/Scene';
import {SIGNALS} from '../../data';
import {voFrames} from '../../script-short';
import {colors, fonts, prog} from '../../theme';

/**
 * S02 (A03 + A04 merged): the portal stack builds, "The RM is the integration layer." sits under it; on "forty-five minutes"
 * the stack blurs back and the clock runs; on "signals slip by" the toasts drift past and "Redemption processed" lands red.
 */
export const S02Morning: React.FC<SceneProps> = ({cues}) => {
  const f = useSceneFrame();
  const a = cueOf(cues)('s02a', 8);
  const d = voFrames('s02a');
  const c = a + Math.round(0.56 * d); // "forty-five minutes"
  const sig = a + Math.round(0.8 * d); // "signals slip by"
  // six windows, 8 frames apart
  const n = interpolate(f, [a + 2, a + 50], [0, 6], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  const note = prog(f, a + 40, a + 56);
  const back = prog(f, c - 8, c + 10);
  const clock = prog(f, c - 2, c + 12);
  const fill = prog(f, c, c + 30);
  const clockBack = prog(f, sig - 4, sig + 12);
  // toasts 8 frames apart; the redemption lands at the end of the line and holds
  const at = [0, 1, 2, 3].map((i) => sig + i * 8);
  const red = prog(f, a + d - 6, a + d + 10);
  const land = a + d + 4;
  const shake = f > land && f < land + 16 ? Math.sin((f - land) * 1.4) * 7 * (1 - (f - land) / 16) : 0;
  const unread = at.filter((x) => f >= x + 4).length;
  const badge = prog(f, at[0], at[0] + 10);
  return (
    <Paper>
      <div style={{position: 'absolute', left: 0, right: 0, top: 74}}>
        <KineticHeadline text="One client. *Multiple logins.*" size={72} align="center" delay={4} frame={f} />
      </div>
      <PortalStack n={n} f={f} t0={a + 2} step={8} style={{opacity: 1 - 0.75 * back, filter: back > 0 ? `blur(${back * 6}px)` : undefined}} />
      <div style={{position: 'absolute', left: 0, right: 0, top: 860, textAlign: 'center', fontFamily: fonts.sans, fontSize: 34, fontWeight: 600, letterSpacing: '-0.02em', color: colors.ink, opacity: note * (1 - back), transform: `translateY(${(1 - note) * 14}px)`}}>
        The RM is the <span style={{color: colors.gold}}>integration layer.</span>
      </div>

      <div style={{position: 'absolute', inset: 0, opacity: 1 - 0.8 * clockBack, filter: clockBack > 0 ? `blur(${clockBack * 4}px)` : undefined}}>
        <PrepClock p={fill} size={300} opacity={clock} style={{left: 810, top: 330, transform: `translateY(${(1 - clock) * 24}px)`}} />
        <div style={{position: 'absolute', left: 0, right: 0, top: 660, textAlign: 'center', fontFamily: fonts.sans, fontSize: 28, fontWeight: 500, color: colors.muted, opacity: prog(f, c + 14, c + 28)}}>to prepare one meeting</div>
      </div>

      {/* unread counter */}
      <div style={{position: 'absolute', left: 1640, top: 230, width: 64, height: 64, opacity: badge, transform: `scale(${0.8 + 0.2 * badge})`}}>
        <svg width={64} height={64} viewBox="0 0 24 24" fill="none">
          <path d="M6 16 V11 A6 6 0 0 1 18 11 V16 L19.5 17.5 H4.5 Z M10 20 A2 2 0 0 0 14 20" stroke={colors.muted} strokeWidth={1.5} strokeLinejoin="round" strokeLinecap="round" />
        </svg>
        <div style={{position: 'absolute', right: -8, top: -6, minWidth: 30, height: 30, borderRadius: 15, background: colors.red, color: '#fff', fontFamily: fonts.sans, fontSize: 18, fontWeight: 700, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>{Math.max(1, unread)}</div>
        <div style={{position: 'absolute', left: -20, right: -20, top: 72, textAlign: 'center', fontFamily: fonts.sans, fontSize: 15, color: colors.soft}}>unread</div>
      </div>
      {SIGNALS.map((s, i) => {
        const inn = prog(f, at[i], at[i] + 14);
        const grey = prog(f, at[i] + 26, at[i] + 46);
        return (
          <div
            key={s}
            style={{
              position: 'absolute',
              left: 420 + i * 70 + (1 - inn) * 260 - Math.max(0, f - at[i]) * 0.4,
              top: 270 + i * 92,
              opacity: inn * (1 - 0.72 * grey) * (1 - 0.5 * red),
              padding: '12px 22px 12px 14px',
              borderRadius: 14,
              background: colors.cardLight,
              border: `1px solid ${colors.rule}`,
              boxShadow: `0 12px 30px rgba(20,37,57,${0.1 * (1 - grey)})`,
              display: 'flex',
              alignItems: 'center',
              gap: 14,
              whiteSpace: 'nowrap',
            }}
          >
            <div style={{width: 34, height: 34, borderRadius: 9, background: grey > 0.5 ? '#EFECE6' : '#F6ECDF', display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
              <div style={{width: 10, height: 10, borderRadius: 5, background: grey > 0.5 ? colors.soft : colors.gold}} />
            </div>
            <div style={{fontFamily: fonts.mono, fontSize: 28, color: grey > 0.5 ? colors.soft : colors.ink}}>{s}</div>
            <div style={{fontFamily: fonts.sans, fontSize: 15, color: colors.soft, marginLeft: 8}}>now</div>
          </div>
        );
      })}
      <div style={{position: 'absolute', left: 0, right: 0, top: 690, display: 'flex', justifyContent: 'center', opacity: red, transform: `translate(${shake}px, ${(1 - red) * 18}px)`}}>
        <div style={{padding: '18px 34px', borderRadius: 14, background: colors.cardLight, border: `2px solid ${colors.red}`, boxShadow: '0 18px 44px rgba(180,70,60,0.18)', fontFamily: fonts.mono, fontSize: 36, fontWeight: 700, color: colors.red}}>Redemption processed</div>
      </div>
    </Paper>
  );
};
