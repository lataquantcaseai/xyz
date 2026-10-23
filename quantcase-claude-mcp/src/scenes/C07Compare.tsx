import React from 'react';
import {useVideoConfig} from 'remotion';
import {KineticHeadline} from '../components/KineticHeadline';
import {Paper, SceneProps, cueOf, useSceneFrame} from '../components/Scene';
import {Display} from '../components/Display';
import {CamKey, Rect, ScreenHighlight} from '../components/ProductScreen';
import {Tag} from '../components/Tag';
import {r, stills} from '../data';
import {colors, enter, fonts, prog} from '../theme';

const W = 880;
const Y = 250;

type Pair = {label: string; left: Rect; right: Rect; at: number; second?: boolean};

const camFor = (f: number, rect: Rect): CamKey => ({f, x: 962, y: rect.y + rect.h / 2, w: Math.max(820, rect.w * 1.2)});

/** C07: the two real answers side by side, four differences in pairs. */
export const C07Compare: React.FC<SceneProps> = ({cues}) => {
  const f = useSceneFrame();
  const {fps} = useVideoConfig();
  const cue = cueOf(cues);
  const b = cue('c07b', 108);
  const c = cue('c07c', 232);
  const pairs: Pair[] = [
    {label: 'Where it looked', left: r.woSearched, right: r.wUsed, at: b},
    {label: 'The call', left: r.woNoCall, right: r.wVerdict, at: c - 10},
    {label: 'Levels to act on', left: r.woStale, right: r.wLevels, at: c + 60},
    {label: 'Sources cited', left: r.woSources, right: r.wSources, at: c + 130, second: true},
  ];
  const cur = pairs.reduce((k, p, i) => (f >= p.at - 8 ? i : k), -1);
  const second = cur === 3;
  const keys = (side: 'left' | 'right') => [{f: 0, x: 962, y: 470, w: 1000}, ...pairs.flatMap((p) => [camFor(p.at - 8, p[side]), camFor(p.at + 50, p[side])])];

  const side = (which: 'left' | 'right', x: number) => {
    const [s0, s1] = which === 'left' ? [stills.wo0, stills.wo1] : [stills.w0, stills.w1];
    return (
      <Display
        frame={f}
        x={x}
        y={Y}
        w={W}
        enterAt={which === 'left' ? 0 : 6}
        cam={keys(which)}
        layers={[
          {src: s0, opacity: second ? 0 : 1},
          {src: s1, opacity: second ? 1 : 0},
        ]}
        overlay={(t, s) =>
          pairs.map((p, i) => (
            <ScreenHighlight
              key={i}
              rect={p[which]}
              toScreen={t}
              scale={s}
              dim={which === 'left' ? 0.42 : 0.3}
              p={Math.min(prog(f, p.at, p.at + 12), 1 - prog(f, (pairs[i + 1]?.at ?? 999) - 10, (pairs[i + 1]?.at ?? 999) - 2))}
            />
          ))
        }
      >
        <Tag label={which === 'left' ? 'Without Quantcase' : 'With Quantcase'} on={which === 'right'} style={{position: 'absolute', top: -40, left: 8}} />
      </Display>
    );
  };

  const late = f >= cue('c07d', 403);
  return (
    <Paper>
      <KineticHeadline
        key={late ? 'b' : 'a'}
        text={late ? 'The difference is *the research.*' : 'Same question. *Same model.*'}
        size={64}
        align="center"
        frame={late ? f - cue('c07d', 403) : f}
        style={{position: 'absolute', top: 70, left: 0, right: 0}}
      />
      {side('left', 60)}
      {side('right', 980)}
      {cur >= 0 ? (
        <div
          key={cur}
          style={{
            position: 'absolute',
            left: 0,
            right: 0,
            top: Y + (W * 9) / 16 + 40,
            textAlign: 'center',
            fontFamily: fonts.sans,
            fontSize: 26,
            fontWeight: 600,
            letterSpacing: '-0.01em',
            color: colors.ink,
            opacity: enter(f, fps, pairs[cur].at - 6),
          }}
        >
          <span style={{color: colors.gold}}>{cur + 1}</span>
          <span style={{color: colors.soft}}> / 4 · </span>
          {pairs[cur].label}
        </div>
      ) : null}
    </Paper>
  );
};
