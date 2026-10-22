import React from 'react';
import {interpolate} from 'remotion';
import {R, deskPanel, deskStocks, relianceTerminal, screens} from '../data';
import {EASE, FRAME, colors, fonts, prog} from '../theme';
import {Paper, SceneProps, useSceneFrame} from '../components/Scene';
import {KineticHeadline} from '../components/KineticHeadline';
import {Crop, Cursor, ProductScreen, STILL, ScreenHighlight, bezelOf, cursorAt, pageToCanvas} from '../components/ProductScreen';

const W = FRAME.w;
const B = bezelOf(W);
const OUTER_W = W + 2 * B;
const OUTER_H = (W * 9) / 16 + 2 * B;
const S = W / 1920; // page → screen scale at full view
const PANEL_W = 1920 - deskPanel.left;

// Timeline (scene frames)
const FLIP1 = [104, 162] as const; // Terminal → Desk
const FLIP2 = [522, 582] as const; // Desk → Terminal
const GO_TERMINAL = 512; // click on "Go to Terminal ↗"
// per stock in deskStocks order: card selected, verdict panel opens, panel closes
const STEPS = [
  {select: 0, open: 272, close: 330},
  {select: 362, open: 384, close: 426},
  {select: 454, open: 472, close: 99999},
];

const ease = (f: number, a: number, b: number) => interpolate(f, [a, b], [0, 1], {easing: EASE, extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
const move = (p0: {x: number; y: number; w: number}, p1: {x: number; y: number; w: number}, t: number) => ({x: lerp(p0.x, p1.x, t), y: lerp(p0.y, p1.y, t), w: lerp(p0.w, p1.w, t)});

/**
 * S06 · Terminal ⇄ Desk. The display flips between the two systems while the shared
 * piece (the stock's real verdict) stays in front: two systems, one integration.
 * Inside Desk, every stock in the book opens its own Terminal verdict.
 */
export const S06Bridge: React.FC<SceneProps> = ({variant}) => {
  const f = useSceneFrame(variant === 'short' ? 228 : 0);

  // flips
  const t1 = ease(f, ...FLIP1);
  const t2 = ease(f, ...FLIP2);
  const flipping = (t1 > 0 && t1 < 1) || (t2 > 0 && t2 < 1);
  const dip = 1 - 0.12 * Math.sin(Math.PI * (t1 < 1 ? t1 : t2));

  // Desk state
  const panels = STEPS.map((s) => ease(f, s.open, s.open + 20) * (1 - ease(f, s.close, s.close + 14)));
  const selected = STEPS.map((s, i) => (i === 0 ? 1 : prog(f, s.select, s.select + 6)));
  const deskLayers = [
    ...deskStocks.map((d, i) => ({src: d.sel, opacity: selected[i]})),
    ...deskStocks.flatMap((d, i) => [
      {src: d.panel, opacity: panels[i], clip: {x: 0, y: 0, w: deskPanel.left, h: 1080}},
      {src: d.panel, opacity: panels[i] > 0 ? 1 : 0, clip: {x: deskPanel.left, y: 0, w: PANEL_W, h: 1080}, dx: (1 - panels[i]) * (PANEL_W + 40)},
    ]),
  ];

  const btn = (i: number) => ({x: deskStocks[i].btn.x + deskStocks[i].btn.w / 2, y: deskStocks[i].btn.y + 12});
  const card = (i: number) => ({x: deskStocks[i].card.x + 100, y: deskStocks[i].card.y + 120});
  const cur = cursorAt(f, [
    {f: 236, x: 1450, y: 660},
    {f: STEPS[0].open - 6, ...btn(0)},
    {f: STEPS[0].close + 6, ...btn(0)},
    {f: STEPS[1].select - 4, ...card(1)},
    {f: STEPS[1].open - 6, ...btn(1)},
    {f: STEPS[1].close + 6, ...btn(1)},
    {f: STEPS[2].select - 4, ...card(2)},
    {f: STEPS[2].open - 6, ...btn(2)},
    {f: 496, x: 1500, y: 300},
    {f: GO_TERMINAL - 4, x: deskPanel.goToTerminal.x + 60, y: deskPanel.goToTerminal.y + 15},
  ]);
  const clicks = [STEPS[0].open - 2, STEPS[1].select, STEPS[1].open - 2, STEPS[2].select, STEPS[2].open - 2, GO_TERMINAL];
  const click = clicks.map((c) => (f >= c && f < c + 14 ? (f - c) / 14 : 0)).find((v) => v > 0) ?? 0;

  // the shared piece, in canvas px
  const map = pageToCanvas(FRAME.x, FRAME.y, W, STILL);
  const vc = map(R.verdictCard.x, R.verdictCard.y);
  const pv = map(deskPanel.verdictCard.x, deskPanel.verdictCard.y);
  const ic = map(deskStocks[0].card.x, deskStocks[0].card.y);
  const frontOf = (r: {w: number; h: number}) => ({x: (1920 - 820) / 2, y: FRAME.y + (OUTER_H - 820 * (r.h / r.w)) / 2, w: 820});

  // flip 1: INFY's Terminal verdict lifts to the front, then lands on INFY in Desk
  const up1 = ease(f, 34, 70);
  const down1 = ease(f, FLIP1[1] + 4, FLIP1[1] + 40);
  const chip1 =
    down1 > 0
      ? move(frontOf(R.verdictCard), {x: ic.x, y: ic.y, w: deskStocks[0].card.w * S}, down1)
      : move({x: vc.x, y: vc.y, w: R.verdictCard.w * S}, frontOf(R.verdictCard), up1);
  // flip 2: RELIANCE's verdict (Desk panel) lifts, then lands on Terminal's verdict card
  const up2 = ease(f, GO_TERMINAL + 2, FLIP2[0] + 10);
  const down2 = ease(f, FLIP2[1] + 2, FLIP2[1] + 34);
  const chip2 =
    down2 > 0
      ? move(frontOf(deskPanel.verdictCard), {x: vc.x, y: vc.y, w: R.verdictCard.w * S}, down2)
      : move({x: pv.x, y: pv.y, w: deskPanel.verdictCard.w * S}, frontOf(deskPanel.verdictCard), up2);

  const veil = Math.max(up1 * (1 - down1), up2 * (1 - down2));
  const terminalSrc = f < FLIP2[0] ? screens.infy.src : relianceTerminal.src;
  const heads = [
    {text: 'Terminal. *What you believe.*', from: 0, to: FLIP1[0] + 20},
    {text: 'Desk. *Where you act on it.*', from: FLIP1[0] + 20, to: FLIP2[0] + 20},
    {text: 'Terminal. *The full research.*', from: FLIP2[0] + 20, to: 99999},
  ];
  const opened = deskStocks.map((d, i) => ({...d, at: STEPS[i].open + 10})).filter((d) => f >= d.at);

  return (
    <Paper>
      {heads.map((h) =>
        f >= h.from - 2 && f < h.to + 12 ? (
          <div key={h.text} style={{position: 'absolute', left: 0, right: 0, top: 74, opacity: 1 - prog(f, h.to, h.to + 10), filter: `blur(${prog(f, h.to, h.to + 10) * 10}px)`}}>
            <KineticHeadline text={h.text} size={68} frame={f} delay={h.from + 2} align="center" />
          </div>
        ) : null,
      )}

      {/* soft floor shadow that breathes with the flip */}
      <div
        style={{
          position: 'absolute',
          left: FRAME.x + 80,
          width: OUTER_W - 160,
          top: FRAME.y + OUTER_H + 6,
          height: 30,
          borderRadius: '50%',
          background: 'radial-gradient(closest-side, rgba(13,21,34,0.22), rgba(13,21,34,0))',
          transform: `scaleX(${dip})`,
        }}
      />

      <div style={{position: 'absolute', left: FRAME.x, top: FRAME.y, width: OUTER_W, height: OUTER_H, perspective: 2800}}>
        <div style={{position: 'relative', width: OUTER_W, height: OUTER_H, transformStyle: 'preserve-3d', transform: `rotateY(${180 * t1 + 180 * t2}deg) scale(${dip})`}}>
          <div style={{position: 'absolute', inset: 0, backfaceVisibility: 'hidden', WebkitBackfaceVisibility: 'hidden'}}>
            <ProductScreen width={W} cam={STILL} layers={[{src: terminalSrc}]} shadow={!flipping} />
          </div>
          <div style={{position: 'absolute', inset: 0, backfaceVisibility: 'hidden', WebkitBackfaceVisibility: 'hidden', transform: 'rotateY(180deg)'}}>
            <ProductScreen
              width={W}
              cam={STILL}
              layers={deskLayers}
              shadow={!flipping}
              overlay={(m, s) => {
                const c = m(cur.x, cur.y);
                return (
                  <>
                    <ScreenHighlight rect={R.equityIntel} p={prog(f, 196, 210) * (1 - prog(f, 252, 262))} toScreen={m} scale={s} dim={0.22} />
                    {/* verdicts opened so far, stacked on the softened backdrop */}
                    {panels.some((p) => p > 0.5) ? (
                      <div style={{position: 'absolute', left: 14, top: 250, width: 232, display: 'flex', flexDirection: 'column', gap: 10}}>
                        {opened.map((d) => (
                          <div
                            key={d.t}
                            style={{
                              background: 'rgba(255,255,255,0.94)',
                              borderRadius: 12,
                              padding: '9px 13px',
                              boxShadow: '0 10px 30px rgba(13,21,34,0.25)',
                              fontFamily: fonts.sans,
                              opacity: prog(f, d.at, d.at + 10),
                            }}
                          >
                            <div style={{fontSize: 12, fontWeight: 600, letterSpacing: '0.08em', color: colors.soft}}>{d.t}</div>
                            <div style={{fontSize: 16, fontWeight: 600, letterSpacing: '-0.02em', color: d.call === 'Accumulate' ? '#B9852A' : colors.ink}}>
                              {d.call} <span style={{fontWeight: 500, color: colors.soft}}>{d.level}</span>
                            </div>
                          </div>
                        ))}
                      </div>
                    ) : null}
                    <Cursor x={c.x} y={c.y} click={click} opacity={prog(f, 236, 244) * (1 - prog(f, GO_TERMINAL + 6, GO_TERMINAL + 12))} />
                  </>
                );
              }}
            />
          </div>
        </div>
      </div>

      {/* veil over the display while the shared piece is in front */}
      {veil > 0 ? (
        <div
          style={{
            position: 'absolute',
            left: FRAME.x + B,
            top: FRAME.y + B,
            width: W,
            height: OUTER_H - 2 * B,
            borderRadius: 14,
            backdropFilter: `blur(${10 * veil}px)`,
            background: `rgba(238,235,229,${0.4 * veil})`,
            transform: `scale(${dip})`,
          }}
        />
      ) : null}

      <Crop src={screens.infy.src} rect={R.verdictCard} x={chip1.x} y={chip1.y} w={chip1.w} opacity={up1 * (1 - prog(f, FLIP1[1] + 30, FLIP1[1] + 42))} shadow={up1 * (1 - down1)} />
      <Crop src={deskStocks[2].panel} rect={deskPanel.verdictCard} x={chip2.x} y={chip2.y} w={chip2.w} opacity={up2 * (1 - prog(f, FLIP2[1] + 26, FLIP2[1] + 36))} shadow={up2 * (1 - down2)} />
    </Paper>
  );
};
