import React from 'react';
import {Composition} from 'remotion';
import {QuantcaseExplainer} from './QuantcaseExplainer';
import {QuantcaseCut60} from './QuantcaseCut60';
import {CUT_PLAN, FPS, FULL_PLAN, planTotal} from './script';

export const RemotionRoot: React.FC = () => (
  <>
    <Composition id="QuantcaseExplainer" component={QuantcaseExplainer} durationInFrames={planTotal(FULL_PLAN)} fps={FPS} width={1920} height={1080} />
    <Composition id="QuantcaseCut60" component={QuantcaseCut60} durationInFrames={planTotal(CUT_PLAN)} fps={FPS} width={1920} height={1080} />
  </>
);
