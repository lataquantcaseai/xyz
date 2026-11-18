import React from 'react';
import {DocCard} from '../../components/Docs';
import {KineticHeadline} from '../../components/KineticHeadline';
import {Paper, SceneProps, cueOf, useSceneFrame} from '../../components/Scene';
import {DOCS} from '../../data-v2';
import {voFrames} from '../../script-v2';
import {colors, fonts, prog} from '../../theme';
import {S1Systems} from '../S1Systems';

/** Where each document sits in R1 (canvas px, top-left of the 200×260 card); T1 flies them from here. */
export const DOC_POS = [
  {x: 330, y: 340, r: -3},
  {x: 680, y: 360, r: 2},
  {x: 1050, y: 340, r: -1.5},
  {x: 1400, y: 350, r: 3},
];

/**
 * R1 in v2: v1's scene (Ishaan, the six systems) runs unchanged, then the second problem: the research itself is
 * scattered across annual reports, transcripts, decks and filings. The v1 scene blurs back and the documents pile up.
 */
export const R1SystemsV2: React.FC<SceneProps> = (props) => {
  const f = useSceneFrame();
  const c = cueOf(props.cues)('r1c', 434);
  const d = voFrames('r1c');
  const back = prog(f, c - 6, c + 16);
  // one document per beat: "annual reports", "earnings-call transcripts", "investor decks", "filings"
  const at = [0.27, 0.42, 0.62, 0.77].map((x) => c + Math.round(x * d));
  const pages = DOCS.reduce((s, doc, i) => s + doc.pages * prog(f, at[i], at[i] + 20), 0);
  const counter = prog(f, at[0], at[0] + 14);
  return (
    <Paper>
      <div style={{position: 'absolute', inset: 0, opacity: 1 - 0.82 * back, filter: back > 0 ? `blur(${6 * back}px)` : undefined}}>
        <S1Systems {...props} />
      </div>
      {back > 0 ? (
        <>
          <div style={{position: 'absolute', left: 0, right: 0, top: 50, height: 140, background: colors.paper, opacity: back}} />
          <div style={{position: 'absolute', left: 0, right: 0, top: 74}}>
            <KineticHeadline text="One stock. *Hundreds of pages.*" size={72} align="center" delay={c + 2} frame={f} />
          </div>
        </>
      ) : null}
      {DOCS.map((doc, i) => {
        const k = prog(f, at[i], at[i] + 18);
        if (k <= 0) return null;
        const p = DOC_POS[i];
        return (
          <div key={doc.kind} style={{position: 'absolute', left: p.x, top: p.y, opacity: k, transform: `translateY(${(1 - k) * 40}px) rotate(${p.r * k}deg)`}}>
            <DocCard kind={doc.kind} />
            <div style={{position: 'absolute', left: -20, right: -20, top: 286, textAlign: 'center', fontFamily: fonts.sans}}>
              <div style={{fontSize: 22, fontWeight: 600, color: colors.ink}}>{doc.title}</div>
              <div style={{fontSize: 17, color: colors.soft, marginTop: 4}}>{doc.meta}</div>
            </div>
          </div>
        );
      })}
      <div style={{position: 'absolute', left: 0, right: 0, top: 790, textAlign: 'center', fontFamily: fonts.sans, opacity: counter, transform: `translateY(${(1 - counter) * 12}px)`}}>
        <span style={{fontSize: 40, fontWeight: 600, letterSpacing: '-0.03em', color: colors.ink, fontVariantNumeric: 'tabular-nums'}}>{Math.round(pages)} pages</span>
        <span style={{fontSize: 26, color: colors.soft, marginLeft: 14}}>· one stock · one quarter</span>
      </div>
    </Paper>
  );
};
