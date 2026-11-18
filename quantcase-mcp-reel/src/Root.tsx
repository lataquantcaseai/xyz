import React from 'react';
import {Composition} from 'remotion';
import {Film} from './Film';
import {FPS, PLAN, planTotal} from './script';
import {CANVAS} from './theme';

export const RemotionRoot: React.FC = () => (
  <Composition id="QuantcaseMcpReel" component={Film} durationInFrames={planTotal(PLAN)} fps={FPS} width={CANVAS.w} height={CANVAS.h} />
);
