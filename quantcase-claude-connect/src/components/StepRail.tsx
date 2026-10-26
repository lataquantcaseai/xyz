import React from 'react';
import {colors, fonts, prog} from '../theme';

/**
 * Vertical step list: the active step goes ink, finished steps get a green check.
 * `subs` adds a small line under a step; `doneAt` checks the last step too.
 */
export const StepRail: React.FC<{steps: string[]; at: number[]; frame: number; subs?: (string | undefined)[]; doneAt?: number; style?: React.CSSProperties}> = ({
  steps,
  at,
  frame,
  subs,
  doneAt,
  style,
}) => (
  <div style={{display: 'flex', flexDirection: 'column', gap: 30, fontFamily: fonts.sans, ...style}}>
    {steps.map((s, i) => {
      const next = i < steps.length - 1 ? at[i + 1] : doneAt;
      const done = next !== undefined && frame >= next;
      const active = frame >= at[i] && !done;
      const p = prog(frame, at[i] - 6, at[i] + 10);
      const d = next !== undefined ? prog(frame, next - 4, next + 10) : 0;
      return (
        <div key={s} style={{display: 'flex', alignItems: 'flex-start', gap: 18}}>
          <div
            style={{
              width: 40,
              height: 40,
              flex: 'none',
              borderRadius: 40,
              display: 'grid',
              placeItems: 'center',
              fontSize: 19,
              fontWeight: 600,
              color: done ? '#fff' : active ? colors.paper : colors.soft,
              background: done ? colors.green : active ? colors.ink : 'transparent',
              border: `1.5px solid ${done ? colors.green : active ? colors.ink : colors.rule}`,
              transform: `scale(${1 + 0.06 * p * (active ? 1 : 0)})`,
            }}
          >
            {done ? (
              <svg width={18} height={18} viewBox="0 0 16 16">
                <path d="M3 8.5 L6.5 12 L13 4.5" fill="none" stroke="#fff" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" strokeDasharray={16} strokeDashoffset={16 * (1 - d)} />
              </svg>
            ) : (
              i + 1
            )}
          </div>
          <div style={{paddingTop: 5}}>
            <div style={{fontSize: 27, fontWeight: active ? 600 : 500, letterSpacing: '-0.015em', color: active || done ? colors.ink : colors.soft, opacity: 0.5 + 0.5 * Math.max(p, done ? 1 : 0)}}>{s}</div>
            {subs?.[i] ? <div style={{marginTop: 8, fontSize: 17, color: colors.soft, opacity: Math.max(p, done ? 1 : 0)}}>{subs[i]}</div> : null}
          </div>
        </div>
      );
    })}
  </div>
);
