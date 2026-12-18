// Short cut (PROMPT-short.md): the v1 story in about two minutes delivered. v1 (script.ts) and v2 (script-v2.ts) must not change.
import voDurations from './vo-durations.json';

export const FPS = 30;
export const TRANSITION = 15;

export type SceneId = 's01' | 's02' | 's03' | 's04' | 's05' | 's06' | 's07' | 's08' | 's09' | 's10' | 's11' | 's12' | 's13' | 's14';

// Scene lengths (frames, normal speed), timed to the measured VO: lead 8 (S05: 20), ≥8 frames between lines,
// tails 15–35, last line ends ≥60 frames before the end. Sum = film length; each scene but the last absorbs the 15-frame overlap.
export const SCENES: Record<SceneId, number> = {
  s01: 240, // Meet Ananya
  s02: 250, // The scattered morning (A03 + A04)
  s03: 265, // Generic AI
  s04: 295, // The missing layer (A06 + A07)
  s05: 331, // The daily brief
  s06: 470, // One client
  s07: 696, // Deep research
  s08: 240, // What to say
  s09: 285, // Product fit
  s10: 590, // How it connects
  s11: 275, // Control
  s12: 110, // The whole firm
  s13: 165, // The distinction
  s14: 231, // Close
};

export type VoLine = {
  id: string;
  scene: SceneId;
  at: number; // frame offset inside the scene
  text: string; // caption text
  tts?: string; // spoken text when it differs from the caption
  hideCaption?: boolean;
};

// One object per line, on one line: scripts/voiceover.mjs and scripts/check-vo.mjs parse this block with a regex.
// "Quant case" in tts stands in for the pronunciation-dictionary alias (Quantcase → "Quant case").
export const LINES: VoLine[] = [
  {id: 's01a', scene: 's01', at: 8, text: 'Meet Ananya, a senior RM. Every morning, one question: who do I call first?', tts: 'Meet Ananya, a senior R M. Every morning, one question: who do I call first?'},
  {id: 's02a', scene: 's02', at: 8, text: 'The answers sit across multiple logins. Prep takes forty-five minutes, and signals slip by.'},
  {id: 's03a', scene: 's03', at: 8, text: 'A general AI is fast, but it has never seen her client, your research or your products. So it guesses.', tts: 'A general A I is fast, but it has never seen her client, your research or your products. So it guesses.'},
  {id: 's04a', scene: 's04', at: 8, text: 'Your firm already has the data. What\'s missing is the layer that connects it: Quantcase Enterprise.', tts: 'Your firm already has the data. What\'s missing is the layer that connects it: Quant case Enterprise.'},
  {id: 's05a', scene: 's05', at: 20, text: 'At nine, her daily brief is already waiting in Claude: five clients, ranked, each with a reason, plus this week\'s RBI decision.', tts: 'At nine, her daily brief is already waiting in Claude: five clients, ranked, each with a reason, plus this week\'s are bee eye decision.'},
  {id: 's06a', scene: 's06', at: 8, text: 'She asks about Suraj: his whole household in one view, and what\'s held away, through your CRM\'s account aggregator.', tts: 'She asks about Suraj: his whole household in one view, and what\'s held away, through your C R M\'s account aggregator.'},
  {id: 's06b', scene: 's06', at: 264, text: 'Like a deposit maturing in six days. And his client brief, as a PDF.', tts: 'Like a deposit maturing in six days. And his client brief, as a P D F.'},
  {id: 's07a', scene: 's07', at: 8, text: 'Before Thursday, what changed? His equity has drifted to sixty-two percent, against a target of fifty-five.'},
  {id: 's07b', scene: 's07', at: 278, text: 'Each stock is scored on management, opportunity, and price.'},
  {id: 's07c', scene: 's07', at: 418, text: 'For his funds, your research tool comes first. Quantcase adds what\'s inside, and where two funds overlap.', tts: 'For his funds, your research tool comes first. Quant case adds what\'s inside, and where two funds overlap.'},
  {id: 's08a', scene: 's08', at: 8, text: 'Then talking points, each with its source. Forty-five minutes of prep, now one answer.'},
  {id: 's09a', scene: 's09', at: 8, text: 'And which of your products fit him, with why, the research, and his risk profile. A nineteen lakh rupee conversation.'},
  {id: 's10a', scene: 's10', at: 8, text: 'Underneath, nothing is replaced. Quantcase Enterprise sits between your systems and the assistant, as an MCP layer.', tts: 'Underneath, nothing is replaced. Quant case Enterprise sits between your systems and the assistant, as an M C P layer.'},
  {id: 's10b', scene: 's10', at: 295, text: 'Each system becomes a tool the assistant can call, alongside Quantcase\'s own research. With Claude, ChatGPT, or the next model.', tts: 'Each system becomes a tool the assistant can call, alongside Quant case\'s own research. With Claude, Chat G P T, or the next model.'},
  {id: 's11a', scene: 's11', at: 8, text: 'Each RM sees only their own clients. Every request is logged, and sensitive data is masked.', tts: 'Each R M sees only their own clients. Every request is logged, and sensitive data is masked.'},
  {id: 's12a', scene: 's12', at: 8, text: 'One layer, for your whole firm.'},
  {id: 's13a', scene: 's13', at: 8, text: 'Information made accessible, understood, and acted on.'},
  {id: 's14a', scene: 's14', at: 8, text: 'Not another tool. Not another dashboard.'},
  {id: 'a18b', scene: 's14', at: 117, text: 'Quantcase Enterprise.', hideCaption: true},
];

const spoken = (id: string) => {
  const l = LINES.find((x) => x.id === id);
  return l ? (l.tts ?? l.text) : '';
};

// Audio length of each VO line in frames: measured by scripts/voiceover.mjs, estimated from text length until then.
export const voFrames = (id: string): number => (voDurations as Record<string, number>)[id] ?? Math.ceil(spoken(id).length * 2.31);

export type Plan = {scene: SceneId; dur: number};

export const PLAN: Plan[] = (Object.keys(SCENES) as SceneId[]).map((s, i, a) => ({
  scene: s,
  dur: SCENES[s] + (i < a.length - 1 ? TRANSITION : 0),
}));

export const planTotal = (p: Plan[]) => p.reduce((s, x) => s + x.dur, 0) - TRANSITION * (p.length - 1);

/** Absolute start frame of each scene. */
export const sceneStart = (plan: Plan[], i: number) => plan.slice(0, i).reduce((a, p) => a + p.dur - TRANSITION, 0);

// Absolute timing of every VO line.
export const scheduleLines = (plan: Plan[]) =>
  plan.flatMap((p, i) =>
    LINES.filter((l) => l.scene === p.scene).map((l) => ({
      id: l.id,
      text: l.text,
      from: sceneStart(plan, i) + l.at,
      dur: voFrames(l.id),
      hideCaption: l.hideCaption,
    })),
  );
