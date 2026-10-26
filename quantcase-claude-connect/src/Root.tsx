import React from 'react';
import {Composition} from 'remotion';
import {Film} from './Film';
import {FPS, PLAN, planTotal} from './script';

export const RemotionRoot: React.FC = () => (
  <Composition id="QuantcaseClaudeConnect" component={Film} durationInFrames={planTotal(PLAN)} fps={FPS} width={1920} height={1080} />
);
