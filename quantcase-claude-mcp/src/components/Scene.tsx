import React from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {colors, fonts} from '../theme';

export type SceneProps = {
  dur: number;
  variant?: string;
  /** Start frame (scene-local) of each VO line in this plan, keyed by line id. */
  cues: Record<string, number>;
};

export const Paper: React.FC<{children: React.ReactNode; style?: React.CSSProperties}> = ({children, style}) => (
  <AbsoluteFill style={{background: colors.paper, fontFamily: fonts.sans, color: colors.ink, overflow: 'hidden', ...style}}>{children}</AbsoluteFill>
);

/** Scene-local frame, optionally shifted so a short cut can start mid-scene. */
export const useSceneFrame = (offset = 0) => useCurrentFrame() + offset;

/** Cue lookup with a fallback when the line is not part of this plan. */
export const cueOf = (cues: Record<string, number>) => (id: string, fallback: number) => cues[id] ?? fallback;
