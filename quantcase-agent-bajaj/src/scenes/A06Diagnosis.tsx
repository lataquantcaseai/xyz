import React from 'react';
import {KineticHeadline} from '../components/KineticHeadline';
import {DashTile, TILE, tilePos} from '../components/Props';
import {Paper, SceneProps, cueOf, useSceneFrame} from '../components/Scene';
import {voFrames} from '../script';
import {colors, fonts, prog} from '../theme';

export const BAR = {x: 960 - 573, y: 716, w: 1146, h: 72};
/** Where the gold dot rests in the empty bar (A07 picks it up from here). */
export const DOT_REST = {x: BAR.x + 44, y: BAR.y + BAR.h / 2};

/** A06: the data is all there, busy inside each tile. The layer that connects it is not. */
export const A06Diagnosis: React.FC<SceneProps> = ({cues}) => {
  const f = useSceneFrame();
  const a = cueOf(cues)('a06a', 12);
  const turn = a + Math.round(0.42 * voFrames('a06a')); // "What's missing…"
  const dim = prog(f, turn + 10, turn + 40);
  const line = prog(f, turn + 20, turn + 60);
  const dot = prog(f, turn + 56, turn + 72);
  return (
    <Paper>
      <div style={{position: 'absolute', left: 0, right: 0, top: 96, opacity: 1 - prog(f, turn - 12, turn)}}>
        <KineticHeadline text="Not a *data problem.*" size={80} align="center" delay={a + 4} frame={f} />
      </div>
      <div style={{position: 'absolute', left: 0, right: 0, top: 96}}>
        <KineticHeadline text="A missing layer." size={80} align="center" delay={turn + 4} frame={f} />
      </div>
      {Array.from({length: 10}, (_, i) => {
        const p = tilePos(i);
        const s = prog(f, 14 + i * 4, 34 + i * 4);
        // a data pulse runs inside the tile and stops at its edge: nothing crosses between tiles
        const period = 46;
        const ph = ((f + i * 13) % period) / period;
        const pulseO = s * (1 - dim) * Math.sin(ph * Math.PI);
        return (
          <React.Fragment key={i}>
            <DashTile i={i} style={{left: p.x, top: p.y + (1 - s) * 20, opacity: s * (1 - 0.5 * dim)}} />
            <div style={{position: 'absolute', left: p.x + 12 + ph * (TILE.w - 30), top: p.y + TILE.h - 14, width: 6, height: 6, borderRadius: 3, background: colors.gold, opacity: 0.8 * pulseO}} />
          </React.Fragment>
        );
      })}
      <svg width={1920} height={1080} style={{position: 'absolute', inset: 0}}>
        <rect x={960 - 573 * line} y={BAR.y} width={1146 * line} height={BAR.h} rx={16} fill="none" stroke={colors.soft} strokeWidth={2} strokeDasharray="9 8" style={{strokeDashoffset: -f * 0.6}} opacity={line * 0.8} />
      </svg>
      <div style={{position: 'absolute', left: BAR.x, top: BAR.y, width: BAR.w, height: BAR.h, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: fonts.mono, fontSize: 20, color: colors.soft, opacity: prog(f, turn + 54, turn + 66)}}>nothing connects them</div>
      {/* the gold dot, waiting in the empty layer */}
      <div style={{position: 'absolute', left: DOT_REST.x - 9, top: DOT_REST.y - 9, width: 18, height: 18, borderRadius: 9, background: colors.gold, opacity: dot, transform: `scale(${dot})`}} />
    </Paper>
  );
};
