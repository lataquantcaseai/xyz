import React from 'react';
import {Film} from './Film';
import {CUT_PLAN} from './script';

/** 60-second cut (1800 frames @ 30fps), reusing the same scenes. */
export const QuantcaseCut60: React.FC = () => <Film plan={CUT_PLAN} />;
