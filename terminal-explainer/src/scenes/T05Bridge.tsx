import React from 'react';
import {interpolate} from 'remotion';
import {KineticHeadline} from '../components/KineticHeadline';
import {Paper, SceneProps, useSceneFrame} from '../components/Scene';
import {Privacy} from '../components/Display';
import {Crop, ProductScreen, STILL, ScreenHighlight, bezelOf, pageToCanvas} from '../components/ProductScreen';
import {screens} from '../data';
import {block, priv, rect} from '../rects';
import {EASE, FRAME, prog} from '../theme';

const W = FRAME.w;
const B = bezelOf(W);
const OUTER_W = W + 2 * B;
const OUTER_H = (W * 9) / 16 + 2 * B;
const S = W / 1920;
const TICKER = 'HDFCBANK'; // the largest holding with a written, intact thesis
const card = rect('t-hdfcbank-overview', 'verdict');
const target = block(TICKER);

// timeline (scene frames)
const UP = [8, 40] as const;
const FLIP = [44, 100] as const;
const DOWN = [104, 140] as const;

const ease = (f: number, a: number, b: number) => interpolate(f, [a, b], [0, 1], {easing: EASE, extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
const move = (p: {x: number; y: number; w: number}, q: {x: number; y: number; w: number}, t: number) => ({x: lerp(p.x, q.x, t), y: lerp(p.y, q.y, t), w: lerp(p.w, q.w, t)});

/** T05: from what Terminal believes to why you own it. The display flips to the diary; the stock's verdict lands on its block. */
export const T05Bridge: React.FC<SceneProps> = () => {
  const f = useSceneFrame();
  const t = ease(f, ...FLIP);
  const flipping = t > 0 && t < 1;
  const dip = 1 - 0.12 * Math.sin(Math.PI * t);
  const map = pageToCanvas(FRAME.x, FRAME.y, W, STILL);
  const from = map(card.x, card.y);
  const at = map(target.x, target.y);
  const front = {x: (1920 - 820) / 2, y: FRAME.y + (OUTER_H - 820 * (card.h / card.w)) / 2, w: 820};
  const up = ease(f, ...UP);
  const down = ease(f, ...DOWN);
  const chip = down > 0 ? move(front, {x: at.x, y: at.y, w: target.w * S}, down) : move({x: from.x, y: from.y, w: card.w * S}, front, up);
  const veil = up * (1 - down);
  const heads = [
    {text: 'Terminal. *What to believe.*', from: 0, to: 70},
    {text: 'Your diary. *Why you own it.*', from: 70, to: 99999},
  ];
  return (
    <Paper>
      {heads.map((h) =>
        f >= h.from - 2 && f < h.to + 12 ? (
          <div key={h.text} style={{position: 'absolute', left: 0, right: 0, top: 74, opacity: 1 - prog(f, h.to, h.to + 10), filter: `blur(${prog(f, h.to, h.to + 10) * 10}px)`}}>
            <KineticHeadline text={h.text} size={64} frame={f} delay={h.from + 2} align="center" />
          </div>
        ) : null,
      )}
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
        <div style={{position: 'relative', width: OUTER_W, height: OUTER_H, transformStyle: 'preserve-3d', transform: `rotateY(${180 * t}deg) scale(${dip})`}}>
          <div style={{position: 'absolute', inset: 0, backfaceVisibility: 'hidden', WebkitBackfaceVisibility: 'hidden'}}>
            <ProductScreen width={W} cam={STILL} layers={[{src: screens.hdfcOverview}]} shadow={!flipping} />
          </div>
          <div style={{position: 'absolute', inset: 0, backfaceVisibility: 'hidden', WebkitBackfaceVisibility: 'hidden', transform: 'rotateY(180deg)'}}>
            <ProductScreen
              width={W}
              cam={STILL}
              layers={[{src: screens.diary}]}
              shadow={!flipping}
              overlay={(m, s) => (
                <>
                  <Privacy rects={priv('d-diary-top')} toScreen={m} scale={s} />
                  <ScreenHighlight rect={target} p={prog(f, DOWN[1] - 4, DOWN[1] + 10)} toScreen={m} scale={s} dim={0.22} radius={4} />
                </>
              )}
            />
          </div>
        </div>
      </div>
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
      <Crop src={screens.hdfcOverview} rect={card} x={chip.x} y={chip.y} w={chip.w} opacity={up * (1 - prog(f, DOWN[1] - 8, DOWN[1] + 4))} shadow={veil} />
    </Paper>
  );
};
