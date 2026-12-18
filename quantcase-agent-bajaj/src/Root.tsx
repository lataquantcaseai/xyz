import React from 'react';
import {Composition} from 'remotion';
import {Film} from './Film';
import {FilmV2} from './FilmV2';
import {FilmShort} from './FilmShort';
import {FPS, PLAN, planTotal} from './script';
import {PLAN as PLAN_V2, planTotal as planTotalV2} from './script-v2';
import {PLAN as PLAN_SHORT, planTotal as planTotalShort} from './script-short';

export const RemotionRoot: React.FC = () => (
  <>
    <Composition id="QuantcaseEnterprise" component={Film} durationInFrames={planTotal(PLAN)} fps={FPS} width={1920} height={1080} />
    <Composition id="QuantcaseEnterpriseV2" component={FilmV2} durationInFrames={planTotalV2(PLAN_V2)} fps={FPS} width={1920} height={1080} />
    <Composition id="QuantcaseEnterpriseShort" component={FilmShort} durationInFrames={planTotalShort(PLAN_SHORT)} fps={FPS} width={1920} height={1080} />
  </>
);
