import React from 'react';
import {Composition} from 'remotion';
import {Film} from './Film';
import {FPS, FULL_PLAN, planTotal} from './script';

const TerminalRetail: React.FC = () => <Film plan={FULL_PLAN} />;

export const RemotionRoot: React.FC = () => (
  <Composition id="TerminalRetail" component={TerminalRetail} durationInFrames={planTotal(FULL_PLAN)} fps={FPS} width={1920} height={1080} />
);
