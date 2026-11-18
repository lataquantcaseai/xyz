import React from 'react';
import {interpolate} from 'remotion';
import {KineticHeadline} from '../components/KineticHeadline';
import {PORTALS, PortalStack, PrepClock} from '../components/Props';
import {Paper, SceneProps, cueOf, useSceneFrame} from '../components/Scene';
import {STITCH} from '../data';
import {colors, fonts, prog} from '../theme';

// login window centres (PortalStack positions + half a window)
const SRC = [
  {x: 330, y: 455},
  {x: 620, y: 535},
  {x: 910, y: 445},
  {x: 1200, y: 545},
  {x: 1490, y: 455},
  {x: 1600, y: 685},
];
const CARD = {x: 700, y: 360, w: 520, rowH: 50};

/** A03: login after login; the RM stitches a client card together by hand, and it never completes. Then the 45-minute clock. */
export const A03Logins: React.FC<SceneProps> = ({cues}) => {
  const f = useSceneFrame();
  const cue = cueOf(cues);
  const a = cue('a03a', 12);
  const b = cue('a03b', 210);
  const c = cue('a03c', 410);
  const n = interpolate(f, [a + 40, a + 170], [0, 6], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  const back = prog(f, c - 6, c + 20);
  const clock = prog(f, c + 8, c + 30);
  const fill = prog(f, c + 20, c + 96);
  const note = prog(f, b + 30, b + 50) * (1 - back);
  // the half-built card: in on a03b, fed one fragment at a time
  const card = prog(f, b - 4, b + 16) * (1 - back);
  const fly = STITCH.map((_, i) => b + 20 + i * 18);
  const behind = 0.45 * card;
  return (
    <Paper>
      <div style={{position: 'absolute', left: 0, right: 0, top: 74}}>
        <KineticHeadline text="One client. *Multiple logins.*" size={72} align="center" delay={8} frame={f} />
      </div>
      <PortalStack n={n} f={f} t0={a + 40} step={130 / 6} style={{opacity: (1 - 0.7 * back) * (1 - behind), filter: back > 0 || behind > 0 ? `blur(${Math.max(back * 5, behind * 4)}px)` : undefined}} />

      {card > 0 ? (
        <div style={{position: 'absolute', left: CARD.x, top: CARD.y, width: CARD.w, borderRadius: 18, background: colors.cardLight, border: `1px solid ${colors.rule}`, boxShadow: '0 30px 80px rgba(20,37,57,0.18)', padding: '20px 26px', boxSizing: 'border-box', fontFamily: fonts.sans, opacity: card, transform: `translateY(${(1 - card) * 20}px)`}}>
          <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'baseline'}}>
            <div style={{fontSize: 26, fontWeight: 600, color: colors.ink, letterSpacing: '-0.02em'}}>Suraj Khanna</div>
            <div style={{fontSize: 14, color: colors.soft}}>assembled by hand</div>
          </div>
          <div style={{marginTop: 10}}>
            {STITCH.map((s, i) => {
              const landed = s.value !== '' && f >= fly[i] + 18;
              return (
                <div key={s.label} style={{height: CARD.rowH, display: 'flex', alignItems: 'center', justifyContent: 'space-between', borderTop: `1px solid ${colors.rule}`, fontSize: 19}}>
                  <span style={{color: colors.muted}}>{s.label}</span>
                  {landed ? (
                    <span style={{fontWeight: 600, color: colors.ink, opacity: prog(f, fly[i] + 14, fly[i] + 22)}}>{s.value}</span>
                  ) : (
                    <span style={{width: 150, height: 26, borderRadius: 7, border: `1.5px dashed ${colors.soft}`, opacity: 0.6, display: 'flex', alignItems: 'center', justifyContent: 'center', color: colors.soft, fontSize: 16}}>
                      {s.value === '' && f > fly[i] + 18 ? (Math.floor(f / 14) % 2 ? '…' : '') : ''}
                    </span>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      ) : null}

      {/* fragments fly from each login window into their slot */}
      {card > 0
        ? STITCH.map((s, i) => {
            if (!s.value) return null;
            const k = prog(f, fly[i], fly[i] + 18);
            if (k <= 0 || k >= 1) return null;
            const to = {x: CARD.x + CARD.w - 26 - 90, y: CARD.y + 62 + i * CARD.rowH + 25};
            const x = SRC[s.from].x + (to.x - SRC[s.from].x) * k;
            const y = SRC[s.from].y + (to.y - SRC[s.from].y) * k - Math.sin(k * Math.PI) * 60;
            return (
              <div key={s.label} style={{position: 'absolute', left: x - 70, top: y - 18, padding: '6px 14px', borderRadius: 10, background: '#F6ECDF', border: `1px solid ${colors.gold}`, fontFamily: fonts.sans, fontSize: 17, fontWeight: 600, color: '#9A6A36', whiteSpace: 'nowrap', boxShadow: '0 10px 24px rgba(20,37,57,0.12)'}}>
                {PORTALS[s.from]}: {s.value}
              </div>
            );
          })
        : null}

      <div style={{position: 'absolute', left: 0, right: 0, top: 860, textAlign: 'center', fontFamily: fonts.sans, fontSize: 34, fontWeight: 600, letterSpacing: '-0.02em', color: colors.ink, opacity: note, transform: `translateY(${(1 - note) * 14}px)`}}>
        The RM is the <span style={{color: colors.gold}}>integration layer.</span>
      </div>
      <PrepClock p={fill} size={300} opacity={clock} style={{left: 810, top: 360, transform: `translateY(${(1 - clock) * 24}px)`}} />
      <div style={{position: 'absolute', left: 0, right: 0, top: 690, textAlign: 'center', fontFamily: fonts.sans, fontSize: 28, fontWeight: 500, color: colors.muted, opacity: prog(f, c + 36, c + 56)}}>to prepare one good meeting</div>
    </Paper>
  );
};
