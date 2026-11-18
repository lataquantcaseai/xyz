import React from 'react';
import {KineticHeadline} from '../components/KineticHeadline';
import {PortalStack} from '../components/Props';
import {Paper, SceneProps, cueOf, useSceneFrame} from '../components/Scene';
import {SIGNALS} from '../data';
import {voFrames} from '../script';
import {colors, fonts, prog} from '../theme';

/** A04: the signals arrive as notifications and drift past unread; the redemption lands in red. */
export const A04Slips: React.FC<SceneProps> = ({cues}) => {
  const f = useSceneFrame();
  const a = cueOf(cues)('a04a', 12);
  const d = voFrames('a04a');
  // each toast arrives as the VO names it, then greys out unread; the redemption lands last, with no line of its own
  const at = [0.36, 0.56, 0.76, 0.9].map((x) => a + Math.round(x * d));
  const red = prog(f, a + d - 6, a + d + 12);
  const land = a + d + 6;
  const shake = f > land && f < land + 16 ? Math.sin((f - land) * 1.4) * 7 * (1 - (f - land) / 16) : 0;
  const unread = at.filter((x) => f >= x + 6).length;
  const badge = prog(f, at[0], at[0] + 12);
  return (
    <Paper>
      <PortalStack n={6} style={{opacity: 0.22, filter: 'blur(6px)'}} />
      <div style={{position: 'absolute', left: 0, right: 0, top: 74}}>
        <KineticHeadline text="What gets missed. *Every week.*" size={72} align="center" delay={8} frame={f} />
      </div>
      {/* unread counter */}
      <div style={{position: 'absolute', left: 1640, top: 230, width: 64, height: 64, opacity: badge, transform: `scale(${0.8 + 0.2 * badge})`}}>
        <svg width={64} height={64} viewBox="0 0 24 24" fill="none">
          <path d="M6 16 V11 A6 6 0 0 1 18 11 V16 L19.5 17.5 H4.5 Z M10 20 A2 2 0 0 0 14 20" stroke={colors.muted} strokeWidth={1.5} strokeLinejoin="round" strokeLinecap="round" />
        </svg>
        <div key={unread} style={{position: 'absolute', right: -8, top: -6, minWidth: 30, height: 30, borderRadius: 15, background: colors.red, color: '#fff', fontFamily: fonts.sans, fontSize: 18, fontWeight: 700, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>{Math.max(1, unread)}</div>
        <div style={{position: 'absolute', left: -20, right: -20, top: 72, textAlign: 'center', fontFamily: fonts.sans, fontSize: 15, color: colors.soft}}>unread</div>
      </div>
      {SIGNALS.map((s, i) => {
        const inn = prog(f, at[i], at[i] + 18);
        const grey = prog(f, at[i] + 40, at[i] + 66);
        return (
          <div
            key={s}
            style={{
              position: 'absolute',
              left: 420 + i * 70 + (1 - inn) * 260 - Math.max(0, f - at[i]) * 0.4,
              top: 300 + i * 92,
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
      <div style={{position: 'absolute', left: 0, right: 0, top: 720, display: 'flex', justifyContent: 'center', opacity: red, transform: `translate(${shake}px, ${(1 - red) * 18}px)`}}>
        <div style={{padding: '18px 34px', borderRadius: 14, background: colors.cardLight, border: `2px solid ${colors.red}`, boxShadow: '0 18px 44px rgba(180,70,60,0.18)', fontFamily: fonts.mono, fontSize: 36, fontWeight: 700, color: colors.red}}>Redemption processed</div>
      </div>
    </Paper>
  );
};
