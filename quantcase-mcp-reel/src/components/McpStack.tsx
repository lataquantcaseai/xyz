import React from 'react';
import {useVideoConfig} from 'remotion';
import {colors, enter, fonts, prog} from '../theme';
import {QCMark} from './Brand';

const X = 540;
const NODES = {claude: 520, mcp: 700, qc: 880};

/**
 * The reel's McpDiagram, stacked vertically: Claude ↕ MCP ↕ Quantcase. The line draws on, a gold dot
 * carries the request down and the data back up, then the real tool names fan out below in two columns.
 */
export const McpStack: React.FC<{frame: number; tools: string[]; toolsAt: number}> = ({frame, tools, toolsAt}) => {
  const {fps} = useVideoConfig();
  const line = prog(frame, 18, 46);
  const down = prog(frame, 48, 80);
  const up = prog(frame, 82, 114);
  const dotY = up > 0 ? NODES.qc - (NODES.qc - NODES.claude) * up : NODES.claude + (NODES.qc - NODES.claude) * down;
  const dotO = (down > 0 && down < 1) || (up > 0 && up < 1) ? 1 : 0;

  const node = (y: number, d: number, body: React.ReactNode, style?: React.CSSProperties) => {
    const s = enter(frame, fps, d);
    return (
      <div
        style={{
          position: 'absolute',
          left: X,
          top: y,
          transform: `translate(-50%, -50%) translateY(${(1 - s) * 18}px)`,
          opacity: s,
          filter: s < 0.99 ? `blur(${(1 - s) * 8}px)` : undefined,
          display: 'flex',
          alignItems: 'center',
          gap: 16,
          background: colors.paper,
          padding: '6px 24px',
          ...style,
        }}
      >
        {body}
      </div>
    );
  };
  const big: React.CSSProperties = {fontFamily: fonts.sans, fontSize: 64, fontWeight: 600, letterSpacing: '-0.03em', color: colors.ink};

  return (
    <div style={{position: 'absolute', inset: 0}}>
      <svg width={1080} height={1920} style={{position: 'absolute', inset: 0}}>
        <line x1={X} y1={NODES.claude} x2={X} y2={NODES.claude + (NODES.qc - NODES.claude) * line} stroke={colors.ink} strokeWidth={1.5} opacity={0.35} />
        <circle cx={X} cy={dotY} r={8} fill={colors.gold} opacity={dotO} />
      </svg>
      {node(NODES.claude, 4, <span style={big}>Claude</span>)}
      {node(
        NODES.mcp,
        12,
        <span style={{fontFamily: fonts.mono, fontSize: 30, fontWeight: 500, letterSpacing: '0.08em', color: colors.ink}}>MCP</span>,
        {border: `1.5px solid ${colors.ink}`, borderRadius: 40, padding: '10px 26px'},
      )}
      {node(
        NODES.qc,
        20,
        <>
          <QCMark size={74} frame={frame} start={20} />
          <span style={big}>Quantcase</span>
        </>,
      )}
      <div style={{position: 'absolute', left: 0, right: 0, top: 1010, display: 'grid', gridTemplateColumns: 'repeat(2, 430px)', justifyContent: 'center', rowGap: 20, columnGap: 36}}>
        {tools.map((t, i) => {
          const s = enter(frame, fps, toolsAt + i * 3);
          return (
            <div key={t} style={{fontFamily: fonts.mono, fontSize: 21, color: colors.muted, opacity: s, transform: `translateY(${(1 - s) * 12}px)`, whiteSpace: 'nowrap'}}>
              <span style={{color: colors.gold}}>›</span> {t}
            </div>
          );
        })}
      </div>
    </div>
  );
};
