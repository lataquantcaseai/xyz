import React from 'react';
import {useVideoConfig} from 'remotion';
import {KineticHeadline} from '../components/KineticHeadline';
import {Paper, SceneProps, cueOf, useSceneFrame} from '../components/Scene';
import {ResearchNote} from '../components/Display';
import {FULL_VIEW, ProductScreen, ScreenHighlight, camAt, focus} from '../components/ProductScreen';
import {PTCIL, screens} from '../data';
import {rect, union} from '../rects';
import {colors, count, enter, fonts, prog} from '../theme';

const FR = {x: 690, y: 236, w: 1110};
const tabs = rect('t-ptcil-m', 'tabs');
const radar = union(rect('t-ptcil-m', 'radar'), rect('t-ptcil-m', 'lensRow'));
const lensRow = rect('t-ptcil-m', 'lensRow');
const cases = union(rect('t-ptcil-d-cases', 'cagr'), rect('t-ptcil-d-cases', 'pe'));
const verdict = rect('t-ptcil-overview', 'verdict');

const PILLARS = [
  {key: 'M', name: 'Management', score: PTCIL.pillars.M, q: 'Can you trust the people running it?', weight: 40},
  {key: 'O', name: 'Opportunity', score: PTCIL.pillars.O, q: 'Is the business in a strong position?', weight: 40},
  {key: 'D', name: 'Deal', score: PTCIL.pillars.D, q: 'Is the stock worth its price?', weight: 20},
];
const SOURCES = ['Annual reports', 'Earnings calls', 'Investor decks'];

/** T03: MOD, one pillar at a time on its real Terminal page, then how they combine into the signal. */
export const T03Mod: React.FC<SceneProps> = ({cues}) => {
  const f = useSceneFrame();
  const {fps} = useVideoConfig();
  const cue = cueOf(cues);
  const starts = [cue('t03b', 198), cue('t03c', 320), cue('t03d', 464)];
  const end = cue('t03e', 584);
  const on = (i: number) => prog(f, starts[i], starts[i] + 14);
  const toCases = prog(f, starts[2] + 66, starts[2] + 80);
  const unified = prog(f, end, end + 18);
  const active = starts.reduce((a, s, i) => (f >= s ? i : a), -1);

  const cam = camAt(f, [
    focus(0, tabs, 1.2),
    focus(starts[0], tabs, 1.2),
    focus(starts[0] + 26, radar, 1.08),
    focus(starts[2] + 50, radar, 1.08),
    FULL_VIEW(starts[2] + 64),
    FULL_VIEW(starts[2] + 82),
    focus(starts[2] + 104, cases, 1.12),
    focus(end, cases, 1.12),
    FULL_VIEW(end + 30),
  ]);
  const layers = [
    {src: screens.overview, opacity: Math.max(1 - on(0), unified)},
    {src: screens.m, opacity: on(0) * (1 - on(1)) * (1 - unified)},
    {src: screens.o, opacity: on(1) * (1 - on(2)) * (1 - unified)},
    {src: screens.d, opacity: on(2) * (1 - toCases) * (1 - unified)},
    {src: screens.cases, opacity: toCases * (1 - unified)},
  ];

  return (
    <Paper>
      <div style={{position: 'absolute', left: 120, top: 120}}>
        <div style={{fontFamily: fonts.sans, fontSize: 16, fontWeight: 600, letterSpacing: '0.16em', color: colors.gold, marginBottom: 18, opacity: enter(f, fps, 0)}}>MOD</div>
        <KineticHeadline text="Three pillars." size={72} delay={4} />
        <KineticHeadline text="*One view.*" size={72} delay={12} />
      </div>

      <div style={{position: 'absolute', left: 120, top: 390, width: 500}}>
        {PILLARS.map((m, i) => {
          const isOn = active === i || unified > 0;
          const seen = f >= starts[i];
          const tone = isOn ? colors.ink : seen ? colors.soft : '#C9C6C0';
          return (
            <div key={m.key} style={{padding: '18px 0', borderTop: `1px solid ${colors.rule}`, opacity: enter(f, fps, 8 + i * 5)}}>
              <div style={{display: 'flex', alignItems: 'baseline', gap: 16}}>
                <span style={{fontFamily: fonts.sans, fontWeight: 700, fontSize: 50, letterSpacing: '-0.04em', lineHeight: 0.9, width: 54, color: tone}}>{m.key}</span>
                <span style={{fontFamily: fonts.sans, fontSize: 28, fontWeight: 600, letterSpacing: '-0.02em', flex: 1, color: tone}}>{m.name}</span>
                <span style={{fontFamily: fonts.sans, fontSize: 18, fontWeight: 500, color: colors.soft, opacity: unified, marginRight: 14}}>{m.weight}%</span>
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
                  marginLeft: 70,
                  marginTop: 8,
                  maxHeight: active === i && unified === 0 ? 70 : 0,
                  overflow: 'hidden',
                  opacity: active === i ? enter(f, fps, starts[i]) : 0,
                }}
              >
                {m.q}
              </div>
            </div>
          );
        })}
        <div style={{borderTop: `1px solid ${colors.rule}`, paddingTop: 22, display: 'flex', alignItems: 'center', gap: 14, opacity: unified, transform: `translateY(${(1 - unified) * 16}px)`}}>
          <span style={{fontFamily: fonts.sans, fontSize: 24, fontWeight: 600, color: colors.ink}}>MOD {count(f, end + 6, end + 36, PTCIL.mod)}</span>
          <span style={{fontSize: 22, color: colors.soft}}>→</span>
          <span style={{fontFamily: fonts.sans, fontSize: 22, fontWeight: 600, color: '#fff', background: colors.green, padding: '6px 20px', borderRadius: 99}}>{PTCIL.signal}</span>
          <span style={{fontFamily: fonts.sans, fontSize: 18, color: colors.soft}}>PTC Industries</span>
        </div>
        <div style={{marginTop: 26, display: 'flex', gap: 10, flexWrap: 'wrap'}}>
          {SOURCES.map((t, i) => {
            const e = enter(f, fps, end + 60 + i * 6);
            return (
              <span key={t} style={{fontFamily: fonts.sans, fontSize: 17, fontWeight: 500, color: colors.muted, border: `1px solid ${colors.rule}`, borderRadius: 99, padding: '6px 14px', background: '#fff', opacity: e, transform: `translateY(${(1 - e) * 10}px)`}}>
                {t}
              </span>
            );
          })}
        </div>
      </div>

      <div style={{position: 'absolute', left: FR.x, top: FR.y, opacity: enter(f, fps, 0)}}>
        <ProductScreen
          width={FR.w}
          cam={cam}
          layers={layers}
          overlay={(map, s) => (
            <>
              <ScreenHighlight rect={tabs} p={prog(f, 20, 36) * (1 - on(0))} toScreen={map} scale={s} dim={0.2} />
              {starts.map((st, i) => (
                <ScreenHighlight key={i} rect={lensRow} p={prog(f, st + 40, st + 54) * (1 - prog(f, (i < 2 ? starts[i + 1] : starts[2] + 50) - 8, i < 2 ? starts[i + 1] : starts[2] + 50))} toScreen={map} scale={s} dim={0.16} />
              ))}
              <ScreenHighlight rect={cases} p={prog(f, starts[2] + 106, starts[2] + 120) * (1 - unified)} toScreen={map} scale={s} dim={0.16} />
              <ScreenHighlight rect={verdict} p={prog(f, end + 34, end + 48)} toScreen={map} scale={s} dim={0.18} radius={16} />
            </>
          )}
        />
      </div>
      <ResearchNote opacity={unified} style={{left: FR.x, width: FR.w + 18, top: FR.y + 650, textAlign: 'center'}} />
    </Paper>
  );
};
