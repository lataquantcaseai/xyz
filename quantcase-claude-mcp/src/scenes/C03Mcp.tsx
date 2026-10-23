import React from 'react';
import {KineticHeadline} from '../components/KineticHeadline';
import {McpDiagram} from '../components/McpDiagram';
import {Paper, SceneProps, cueOf, useSceneFrame} from '../components/Scene';
import {TOOLS} from '../data';

/** C03: what MCP is, and the twelve real Quantcase tools Claude gets. */
export const C03Mcp: React.FC<SceneProps> = ({cues}) => {
  const f = useSceneFrame();
  const cue = cueOf(cues);
  return (
    <Paper>
      <KineticHeadline text="MCP. *One connection.*" size={88} align="center" style={{position: 'absolute', top: 150, left: 0, right: 0}} />
      <McpDiagram frame={f} tools={TOOLS} toolsAt={cue('c03b', 115) + 4} />
    </Paper>
  );
};
