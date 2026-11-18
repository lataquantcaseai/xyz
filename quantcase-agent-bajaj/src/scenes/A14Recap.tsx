import React from 'react';
import {KineticHeadline} from '../components/KineticHeadline';
import {Icon, IconName} from '../components/Motion';
import {PrepClock} from '../components/Props';
import {Paper, SceneProps, cueOf, useSceneFrame} from '../components/Scene';
import {voFrames} from '../script';
import {colors, fonts, prog} from '../theme';

const AFTER: [string, IconName][] = [
  ['A plan for the day', 'calendar'],
  ['The full client', 'person'],
  ['What changed', 'trend'],
  ['What to say', 'bubble'],
  ['What to offer', 'gift'],
];
const BEFORE = ['Multiple logins', 'Signals missed', 'Generic answers'];

/** A14: the old morning beside the new one. The chat has just shrunk into the "With" card. */
export const A14Recap: React.FC<SceneProps> = ({cues}) => {
  const f = useSceneFrame();
  const a = cueOf(cues)('a14a', 12);
  const d = voFrames('a14a');
  const at = [0.02, 0.17, 0.3, 0.41, 0.52].map((x) => a + x * d);
  const before = prog(f, 4, 26);
  const card: React.CSSProperties = {position: 'absolute', top: 250, width: 700, height: 520, borderRadius: 22, border: `1px solid ${colors.rule}`, boxSizing: 'border-box', padding: '36px 44px', fontFamily: fonts.sans};
  // the old way winds down as the new one ticks: the clock hand runs back, the lines strike through
  const wind = prog(f, at[0], at[4] + 20);
  return (
    <Paper>
      <div style={{position: 'absolute', left: 0, right: 0, top: 74}}>
        <KineticHeadline text="One conversation. *Fully prepared.*" size={72} align="center" delay={8} frame={f} />
      </div>
      <div style={{...card, left: 220, background: '#EFECE6', opacity: before, transform: `translateY(${(1 - before) * 24}px)`}}>
        <div style={{fontSize: 16, fontWeight: 600, letterSpacing: '0.14em', color: colors.soft}}>BEFORE</div>
        <PrepClock p={1 - 0.75 * wind} size={170} number={false} style={{left: 44, top: 90}} opacity={0.75} />
        <div style={{position: 'absolute', left: 250, top: 130, fontSize: 30, fontWeight: 500, color: colors.muted, lineHeight: 1.3}}>
          45 minutes
          <br />
          to prepare one meeting
        </div>
        <div style={{position: 'absolute', left: 44, top: 300, display: 'flex', flexDirection: 'column', gap: 18}}>
          {BEFORE.map((b, i) => {
            const k = prog(f, at[1 + i] + 6, at[1 + i] + 22);
            return (
              <div key={b} style={{position: 'relative', fontSize: 30, color: colors.soft, alignSelf: 'flex-start'}}>
                {b}
                <div style={{position: 'absolute', left: -4, right: -4, top: '54%', height: 2.5, background: colors.soft, transform: `scaleX(${k})`, transformOrigin: 'left'}} />
              </div>
            );
          })}
        </div>
      </div>
      <div style={{...card, left: 1000, background: colors.cardLight, boxShadow: '0 30px 80px rgba(20,37,57,0.14)'}}>
        <div style={{fontSize: 16, fontWeight: 600, letterSpacing: '0.14em', color: colors.green}}>WITH QUANTCASE ENTERPRISE</div>
        <div style={{marginTop: 30, display: 'flex', flexDirection: 'column', gap: 24}}>
          {AFTER.map(([t, icon], i) => {
            const k = prog(f, at[i], at[i] + 16);
            return (
              <div key={t} style={{display: 'flex', alignItems: 'center', gap: 18, fontSize: 34, fontWeight: 600, letterSpacing: '-0.02em', color: colors.ink, opacity: 0.25 + 0.75 * k}}>
                <div style={{width: 40, height: 40, borderRadius: 20, background: k > 0.5 ? '#E2F0E8' : '#EFECE6', display: 'flex', alignItems: 'center', justifyContent: 'center', flex: 'none'}}>
                  <Icon name={icon} size={22} p={k} color={colors.green} width={2} />
                </div>
                {t}
              </div>
            );
          })}
        </div>
      </div>
    </Paper>
  );
};
