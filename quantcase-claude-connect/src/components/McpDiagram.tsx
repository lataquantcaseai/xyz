import React from 'react';
import {useVideoConfig} from 'remotion';
import {colors, enter, fonts, prog} from '../theme';
import {QCMark} from './Brand';

const Y = 430;
const NODES = {claude: 520, mcp: 960, qc: 1400};

/**
 * Claude ⇄ MCP ⇄ Quantcase. Lines draw on, a gold dot carries the request out and the
 * data back, then the real tool names fan out under Quantcase.
 */
export const McpDiagram: React.FC<{frame: number; tools: string[]; toolsAt: number}> = ({frame, tools, toolsAt}) => {
  const {fps} = useVideoConfig();
  const nodeIn = (d: number) => enter(frame, fps, d);
  const line = prog(frame, 18, 46);
  // request: Claude → Quantcase, then data: Quantcase → Claude
  const out = prog(frame, 48, 82);
  const back = prog(frame, 84, 118);
  const dotX = back > 0 ? NODES.qc - (NODES.qc - NODES.claude) * back : NODES.claude + (NODES.qc - NODES.claude) * out;
  const dotO = (out > 0 && out < 1) || (back > 0 && back < 1) ? 1 : 0;

  const label = (text: string, x: number, d: number, extra?: React.ReactNode) => {
    const s = nodeIn(d);
    return (
      <div
        style={{
          position: 'absolute',
          left: x,
          top: Y,
          transform: `translate(-50%, -50%) translateY(${(1 - s) * 18}px)`,
          opacity: s,
          filter: s < 0.99 ? `blur(${(1 - s) * 8}px)` : undefined,
          display: 'flex',
          alignItems: 'center',
          gap: 14,
          fontFamily: fonts.sans,
          fontSize: 54,
          fontWeight: 600,
          letterSpacing: '-0.03em',
          color: colors.ink,
          background: colors.paper,
          padding: '0 22px',
        }}
      >
        {extra}
        {text}
      </div>
    );
  };

  return (
    <div style={{position: 'absolute', inset: 0}}>
      <svg width={1920} height={1080} style={{position: 'absolute', inset: 0}}>
        <line x1={NODES.claude} y1={Y} x2={NODES.claude + (NODES.qc - NODES.claude) * line} y2={Y} stroke={colors.ink} strokeWidth={1.5} opacity={0.35} />
        <circle cx={dotX} cy={Y} r={7} fill={colors.gold} opacity={dotO} />
      </svg>
      {label('Claude', NODES.claude, 4)}
      {(() => {
        const s = nodeIn(12);
        return (
          <div
            style={{
              position: 'absolute',
              left: NODES.mcp,
              top: Y,
              transform: `translate(-50%, -50%) scale(${0.9 + 0.1 * s})`,
              opacity: s,
              padding: '10px 22px',
              borderRadius: 40,
              border: `1.5px solid ${colors.ink}`,
              background: colors.paper,
              fontFamily: fonts.mono,
              fontSize: 26,
              fontWeight: 500,
              letterSpacing: '0.08em',
              color: colors.ink,
            }}
          >
            MCP
          </div>
        );
      })()}
      {label('Quantcase', NODES.qc, 20, <QCMark size={64} frame={frame} start={20} />)}
      <div style={{position: 'absolute', left: 0, right: 0, top: 560, display: 'grid', gridTemplateColumns: 'repeat(3, 470px)', justifyContent: 'center', rowGap: 18, columnGap: 24}}>
        {tools.map((t, i) => {
          const s = enter(frame, fps, toolsAt + i * 3);
          return (
            <div key={t} style={{fontFamily: fonts.mono, fontSize: 20, color: colors.muted, opacity: s, transform: `translateY(${(1 - s) * 12}px)`, whiteSpace: 'nowrap'}}>
              <span style={{color: colors.gold}}>›</span> {t}
            </div>
          );
        })}
      </div>
    </div>
  );
};
