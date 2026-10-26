import React from 'react';
import {KineticHeadline} from '../components/KineticHeadline';
import {StepRail} from '../components/StepRail';

/** The three setup steps, shared by K01–K03 so the rail carries across scenes. */
export const STEPS = ['Add the connector', 'Sign in once', 'Allow the tools'];
export const SUBS = ['Settings → Connectors → Add custom connector', 'Connect · Quantcase sign-in', 'Read-only tools · Always allow'];

/** Display placement next to the rail. */
export const SETUP = {x: 560, y: 200, w: 1240};

/** Headline + rail for setup step `step` (0-based). `doneAt` ticks the active step off. */
export const SetupChrome: React.FC<{frame: number; step: number; title: string; doneAt?: number}> = ({frame, step, title, doneAt}) => (
  <>
    <KineticHeadline text={title} size={64} style={{position: 'absolute', top: 70, left: 110}} />
    <StepRail
      steps={STEPS}
      subs={SUBS}
      at={STEPS.map((_, i) => (i < step ? -100 + i : i === step ? 0 : 100000))}
      doneAt={step === STEPS.length - 1 ? doneAt : undefined}
      frame={frame}
      style={{position: 'absolute', left: 110, top: 330, width: 430}}
    />
  </>
);
