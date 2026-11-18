import React from 'react';
import {useVideoConfig} from 'remotion';
import {R, mod, screens, verdictPTCIL} from '../data';
import {colors, count, enter, fonts, prog} from '../theme';
import {Paper, SceneProps, cueOf, useSceneFrame} from '../components/Scene';
import {KineticHeadline} from '../components/KineticHeadline';
import {ProductScreen, ScreenHighlight, camAt, focus} from '../components/ProductScreen';

const FR = {x: 690, y: 236, w: 1110};

/** S03 · MOD: one lens at a time on its real Terminal page, then the unified verdict. */
export const S03Mod: React.FC<SceneProps> = ({cues, dur}) => {
  const f = useSceneFrame();
  const {fps} = useVideoConfig();
  const cue = cueOf(cues);
  const starts = [cue('s03b', 100), cue('s03c', 235), cue('s03d', 390)];
  const end = cue('s03e', dur + 999); // unified view (full cut only)

  const lensOn = (i: number) => prog(f, starts[i], starts[i] + 14);
  const unified = prog(f, end, end + 18);
  const active = starts.reduce((a, s, i) => (f >= s ? i : a), -1);

  const cam = camAt(f, [
    focus(0, R.modTabs, 1.6),
    focus(starts[0], R.modTabs, 1.6),
    focus(starts[0] + 26, R.lensRadar, 1.08),
    focus(starts[2] + 70, R.lensRadar, 1.08),
    focus(starts[2] + 96, R.dealCases, 1.12),
    focus(end, R.dealCases, 1.12),
    {f: end + 30, x: 960, y: 330, w: 1900},
  ]);

  const layers = [
    {src: screens.ptcil.src, opacity: Math.min(1, 1 - lensOn(0) + unified)},
    {src: screens.m.src, opacity: lensOn(0) * (1 - lensOn(1)) * (1 - unified)},
    {src: screens.o.src, opacity: lensOn(1) * (1 - lensOn(2)) * (1 - unified)},
    {src: screens.d.src, opacity: lensOn(2) * (1 - unified)},
  ];

  return (
    <Paper>
      <div style={{position: 'absolute', left: 120, top: 120}}>
        <div style={{fontFamily: fonts.sans, fontSize: 16, fontWeight: 600, letterSpacing: '0.16em', color: colors.gold, marginBottom: 18, opacity: enter(f, fps, 0)}}>MOD</div>
        <KineticHeadline text="Three lenses." size={76} delay={4} />
        <KineticHeadline text="*One view.*" size={76} delay={12} />
      </div>

      <div style={{position: 'absolute', left: 120, top: 400, width: 480}}>
        {mod.map((m, i) => {
          const isOn = active === i || unified > 0;
          const seen = f >= starts[i];
          const e = enter(f, fps, starts[i]);
          return (
            <div key={m.key} style={{padding: '20px 0', borderTop: `1px solid ${colors.rule}`, opacity: enter(f, fps, 8 + i * 5)}}>
              <div style={{display: 'flex', alignItems: 'baseline', gap: 16}}>
                <span style={{fontFamily: fonts.sans, fontWeight: 700, fontSize: 52, letterSpacing: '-0.04em', lineHeight: 0.9, width: 56, color: isOn ? colors.ink : seen ? colors.soft : '#C9C6C0'}}>{m.key}</span>
                <span style={{fontFamily: fonts.sans, fontSize: 28, fontWeight: 600, letterSpacing: '-0.02em', flex: 1, color: isOn ? colors.ink : seen ? colors.soft : '#C9C6C0'}}>{m.name}</span>
                <span style={{fontFamily: fonts.sans, fontSize: 34, fontWeight: 600, letterSpacing: '-0.03em', color: isOn ? colors.green : colors.soft, opacity: prog(f, starts[i] + 26, starts[i] + 34)}}>
                  {count(f, starts[i] + 30, starts[i] + 60, m.score)}
                </span>
              </div>
              <div
                style={{
                  fontFamily: fonts.sans,
                  fontSize: 22,
                  lineHeight: 1.35,
                  color: colors.soft,
                  marginLeft: 72,
                  marginTop: 8,
                  maxHeight: active === i && unified === 0 ? 70 : 0,
                  overflow: 'hidden',
                  opacity: active === i ? e : 0,
                }}
              >
                {m.q}
              </div>
            </div>
          );
        })}
        <div style={{borderTop: `1px solid ${colors.rule}`, paddingTop: 24, display: 'flex', alignItems: 'center', gap: 14, opacity: unified, transform: `translateY(${(1 - unified) * 16}px)`}}>
          <span style={{fontFamily: fonts.sans, fontSize: 22, fontWeight: 600, color: colors.soft}}>MOD {verdictPTCIL.mod}</span>
          <span style={{fontSize: 22, color: colors.soft}}>→</span>
          <span style={{fontFamily: fonts.sans, fontSize: 24, fontWeight: 600, color: '#fff', background: colors.green, padding: '6px 20px', borderRadius: 99}}>{verdictPTCIL.call}</span>
          <span style={{fontFamily: fonts.sans, fontSize: 18, color: colors.soft}}>{verdictPTCIL.company}</span>
        </div>
      </div>

      <div style={{position: 'absolute', left: FR.x, top: FR.y, opacity: enter(f, fps, 0)}}>
        <ProductScreen
          width={FR.w}
          cam={cam}
          layers={layers}
          overlay={(map, s) => (
            <>
              <ScreenHighlight rect={R.modTabs} p={prog(f, 14, 30) * (1 - lensOn(0))} toScreen={map} scale={s} dim={0.2} />
              {starts.map((st, i) => (
                <ScreenHighlight
                  key={i}
                  rect={R.lensScores}
                  p={prog(f, st + 34, st + 48) * (1 - prog(f, (starts[i + 1] ?? starts[2] + 70) - 6, starts[i + 1] ?? starts[2] + 70))}
                  toScreen={map}
                  scale={s}
                  dim={0.18}
                />
              ))}
              <ScreenHighlight rect={R.dealCases} p={prog(f, starts[2] + 100, starts[2] + 114) * (1 - unified)} toScreen={map} scale={s} dim={0.18} />
              <ScreenHighlight rect={R.modTabs} p={prog(f, end + 30, end + 44)} toScreen={map} scale={s} dim={0} />
              <ScreenHighlight rect={R.verdictCall} p={prog(f, end + 38, end + 52)} toScreen={map} scale={s} dim={0} />
            </>
          )}
        />
      </div>
    </Paper>
  );
};
