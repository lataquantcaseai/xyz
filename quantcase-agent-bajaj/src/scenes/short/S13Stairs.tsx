import React from 'react';
import {QCMark} from '../../components/Brand';
import {KineticHeadline} from '../../components/KineticHeadline';
import {Paper, SceneProps, cueOf, useSceneFrame} from '../../components/Scene';
import {STEPS} from '../../data-v2';
import {voFrames} from '../../script-short';
import {colors, fonts, prog} from '../../theme';

const CW = 470;
const X = [225, 725, 1225];
const Y = [640, 540, 440];
const CH = [170, 170, 236];

/** S13 (short cut of A24): one line; each step lands on its word ("accessible", "understood", "acted on"). */
export const S13Stairs: React.FC<SceneProps> = ({cues}) => {
  const f = useSceneFrame();
  const a = cueOf(cues)('s13a', 8);
  const d = voFrames('s13a');
  const at = [0.3, 0.52, 0.76].map((x) => a + Math.round(x * d));
  const top = prog(f, at[2] + 16, at[2] + 36); // the first two step back once the third lands
  return (
    <Paper>
      <div style={{position: 'absolute', left: 0, right: 0, top: 74}}>
        <KineticHeadline text="Accessible. Understood. *Acted on.*" size={72} align="center" delay={4} frame={f} />
      </div>
      <svg width={1920} height={1080} style={{position: 'absolute', inset: 0}}>
        {[0, 1].map((i) => {
          const k = prog(f, at[i + 1] - 4, at[i + 1] + 14);
          const x1 = X[i] + CW;
          const y1 = Y[i] + 50;
          const x2 = X[i + 1];
          const y2 = Y[i + 1] + 110;
          return <path key={i} d={`M${x1} ${y1} H${(x1 + x2) / 2} V${y2} H${x2}`} stroke={colors.gold} strokeWidth={2} fill="none" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - k} opacity={0.8} />;
        })}
      </svg>
      {STEPS.map((s, i) => {
        const k = prog(f, at[i], at[i] + 16);
        const navy = i === 2;
        return (
          <div key={s.title} style={{position: 'absolute', left: X[i], top: Y[i], width: CW, height: CH[i], borderRadius: 20, boxSizing: 'border-box', padding: '28px 32px', fontFamily: fonts.sans, background: navy ? colors.ink : i === 1 ? colors.cardLight : '#EFECE6', border: `1px solid ${navy ? colors.ink : colors.rule}`, boxShadow: navy ? '0 34px 80px rgba(20,37,57,0.30)' : '0 14px 34px rgba(20,37,57,0.08)', opacity: k * (navy ? 1 : 1 - 0.3 * top), transform: `translateY(${(1 - k) * 24}px)`}}>
            <div style={{fontSize: 15, fontWeight: 600, letterSpacing: '0.14em', color: navy ? colors.gold : colors.soft}}>STEP {i + 1}</div>
            <div style={{fontSize: navy ? 28 : 34, fontWeight: 600, letterSpacing: '-0.02em', color: navy ? '#fff' : colors.ink, marginTop: 8, whiteSpace: 'nowrap'}}>{s.title}</div>
            <div style={{fontSize: 24, color: navy ? 'rgba(255,255,255,0.78)' : colors.muted, marginTop: 6}}>{s.line}</div>
            {navy ? (
              <div style={{display: 'flex', alignItems: 'center', gap: 10, marginTop: 22, fontSize: 24, fontWeight: 600, color: colors.gold, opacity: prog(f, at[2] + 18, at[2] + 34)}}>
                <QCMark size={36} frame={f} start={at[2] + 14} color={colors.gold} />
                Quantcase Enterprise
              </div>
            ) : null}
          </div>
        );
      })}
    </Paper>
  );
};
