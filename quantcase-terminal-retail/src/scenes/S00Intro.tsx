import React from 'react';
import {brand} from '../data';
import {colors, fonts} from '../theme';
import {Paper, SceneProps} from '../components/Scene';
import {KineticHeadline} from '../components/KineticHeadline';
import {Wordmark} from '../components/Brand';

/** S00 · Opening brand card: logo, tagline and website, held still, then fades into S01. */
export const S00Intro: React.FC<SceneProps> = () => (
  <Paper>
    <div style={{position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center'}}>
      <div style={{height: 150, width: 680, display: 'flex', justifyContent: 'center', alignItems: 'center', marginTop: -80}}>
        <Wordmark height={120} />
      </div>
      <div style={{marginTop: 50}}>
        {/* frame far past the stagger so every word is fully settled */}
        <KineticHeadline text={brand.tagline} size={60} frame={999} align="center" />
      </div>
      <div style={{fontFamily: fonts.sans, fontSize: 22, letterSpacing: '0.02em', color: colors.soft, marginTop: 28}}>{brand.url}</div>
    </div>
  </Paper>
);
