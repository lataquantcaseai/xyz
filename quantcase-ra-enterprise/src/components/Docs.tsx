import React from 'react';
import {DOCS} from '../data-v2';
import {colors, fonts} from '../theme';

type Kind = (typeof DOCS)[number]['kind'];

const line = (w: string, dark = false, mt = 9): React.CSSProperties => ({height: 6, borderRadius: 3, width: w, background: dark ? '#DCD7CE' : '#ECE8E0', marginTop: mt});

/** A generic research document (no company named): annual report, transcript, deck or filings. Drawn at 200 px wide. */
export const DocCard: React.FC<{kind: Kind; style?: React.CSSProperties}> = ({kind, style}) => {
  const page: React.CSSProperties = {position: 'absolute', background: '#FDFCFA', border: `1px solid ${colors.rule}`, borderRadius: 8, boxShadow: '0 18px 40px rgba(20,37,57,0.14)', boxSizing: 'border-box', fontFamily: fonts.sans};
  return (
    <div style={{position: 'relative', width: 200, height: 260, ...style}}>
      {kind === 'report' ? (
        <>
          {[2, 1].map((k) => (
            <div key={k} style={{...page, left: k * 7, top: -k * 7, width: 200, height: 260, opacity: 0.7}} />
          ))}
          <div style={{...page, left: 0, top: 0, width: 200, height: 260, padding: '22px 20px'}}>
            <div style={{fontSize: 11, fontWeight: 600, letterSpacing: '0.14em', color: colors.soft}}>ANNUAL REPORT</div>
            <div style={{fontSize: 22, fontWeight: 600, color: colors.ink, marginTop: 6, letterSpacing: '-0.02em'}}>FY2026</div>
            <div style={{height: 70, borderRadius: 6, background: '#EFEBE3', marginTop: 14}} />
            {['90%', '76%', '84%', '60%'].map((w, i) => (
              <div key={i} style={line(w, i === 0)} />
            ))}
          </div>
        </>
      ) : kind === 'transcript' ? (
        <div style={{...page, left: 0, top: 0, width: 200, height: 260, padding: '20px 18px'}}>
          <div style={{fontSize: 11, fontWeight: 600, letterSpacing: '0.14em', color: colors.soft}}>EARNINGS CALL</div>
          {['Q', 'A', 'Q', 'A'].map((s, i) => (
            <div key={i} style={{display: 'flex', gap: 8, marginTop: i ? 12 : 14}}>
              <div style={{fontFamily: fonts.mono, fontSize: 12, fontWeight: 700, color: s === 'Q' ? colors.gold : colors.ink, width: 12}}>{s}</div>
              <div style={{flex: 1}}>
                <div style={line(s === 'Q' ? '80%' : '96%', s === 'A', 3)} />
                <div style={line(s === 'Q' ? '50%' : '88%', false, 6)} />
                {s === 'A' ? <div style={line('64%', false, 6)} /> : null}
              </div>
            </div>
          ))}
        </div>
      ) : kind === 'deck' ? (
        <>
          <div style={{...page, left: 14, top: 42, width: 230, height: 132, opacity: 0.6}} />
          <div style={{...page, left: -10, top: 60, width: 230, height: 132, padding: '14px 16px'}}>
            <div style={{fontSize: 11, fontWeight: 600, letterSpacing: '0.14em', color: colors.soft}}>INVESTOR PRESENTATION</div>
            <div style={{display: 'flex', alignItems: 'flex-end', gap: 8, height: 64, marginTop: 14}}>
              {[30, 42, 38, 52, 60].map((h, i) => (
                <div key={i} style={{flex: 1, height: h, borderRadius: 3, background: i === 4 ? colors.gold : '#D9D3C8'}} />
              ))}
            </div>
          </div>
        </>
      ) : (
        <>
          {[0, 1, 2].map((k) => (
            <div key={k} style={{...page, left: 16 + k * 22, top: 40 + k * 26, width: 140, height: 170, padding: '14px 14px', transform: `rotate(${(k - 1) * 4}deg)`}}>
              <div style={{fontSize: 10, fontWeight: 600, letterSpacing: '0.12em', color: colors.soft}}>EXCHANGE FILING</div>
              <div style={line('86%', true, 12)} />
              <div style={line('70%')} />
              <div style={line('80%')} />
            </div>
          ))}
        </>
      )}
    </div>
  );
};
