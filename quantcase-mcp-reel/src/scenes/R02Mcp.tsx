import React from 'react';
import {KineticHeadline} from '../components/KineticHeadline';
import {McpStack} from '../components/McpStack';
import {Paper, SceneProps, cueOf, useSceneFrame} from '../components/Scene';
import {TOOLS} from '../data';
import {HEAD} from '../theme';

/** R02: what Quantcase MCP is. Claude ↕ MCP ↕ Quantcase, then the twelve real tools Claude gets. */
export const R02Mcp: React.FC<SceneProps> = ({cues}) => {
  const f = useSceneFrame();
  const cue = cueOf(cues);
  return (
    <Paper>
      <KineticHeadline text="Quantcase MCP. *Research, inside Claude.*" size={HEAD.size + 6} align="center" stack style={{position: 'absolute', top: HEAD.top, left: 60, right: 60}} />
      <McpStack frame={f} tools={TOOLS} toolsAt={cue('c03b', 144) + 4} />
    </Paper>
  );
};
