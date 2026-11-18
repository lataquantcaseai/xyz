// v2 film (PROMPT-v2.md): v1's story with the research terminal added (second problem in r1, T1 Terminal, T2 quick or deep).
// v1 lives in script.ts and must not change. Lines shared with v1 keep their id, text and timing, so their takes are reused.
import voDurations from './vo-durations.json';

export const FPS = 30;
export const TRANSITION = 15;

export type SceneId = 'r1' | 'r2' | 't1' | 't2' | 'r3' | 'r4' | 'r5' | 'r6' | 'r7' | 'r8';

// Scene lengths (frames, normal speed); delivered at 1.25× by scripts/master.mjs.
export const SCENES: Record<SceneId, number> = {
  r1: 760, // Ishaan: six systems, then scattered research
  r2: 240, // Quantcase Enterprise: one place to ask
  t1: 620, // Quantcase Terminal (real captures)
  t2: 540, // Claude and the Terminal, quick or deep (chat + real capture)
  r3: 660, // Morning brief (chat)
  r4: 780, // One stock, in full (chat)
  r5: 960, // His clients and the update (chat)
  r6: 450, // The whole firm
  r7: 660, // How it connects + control
  r8: 300, // Close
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
export const LINES: VoLine[] = [
  {id: 'r1a', scene: 'r1', at: 12, text: 'Meet Ishaan, a research analyst. Eighteen stocks, three hundred and forty clients.'},
  {id: 'r1b', scene: 'r1', at: 196, text: 'His answers sit in separate systems: the call log, the client database, the terminal, a model in Excel.'},
  {id: 'r1c', scene: 'r1', at: 434, text: 'And the research itself is scattered: annual reports, earnings-call transcripts, investor decks and filings, for every stock he covers.'},

  {id: 'r2a', scene: 'r2', at: 12, text: 'Quantcase Enterprise connects them all, inside the assistant he already uses.'},

  {id: 't1a', scene: 't1', at: 12, text: 'Underneath it sits Quantcase\'s own research tool, the Terminal. It reads every annual report, transcript, deck and filing.'},
  {id: 't1b', scene: 't1', at: 307, text: 'And turns them into one scored view: management, opportunity and deal, with the technicals and the evidence behind every finding.'},

  {id: 't2a', scene: 't2', at: 12, text: 'From Claude, he can ask for a quick read on any stock.'},
  {id: 't2b', scene: 't2', at: 150, text: 'Or go deeper: what moved this quarter, and the filing behind it. The same analysis lives in the Terminal.'},
  {id: 't2c', scene: 't2', at: 400, text: 'Same research, at whatever depth the call needs.'},

  {id: 'r3a', scene: 'r3', at: 30, text: 'Before the market opens, his brief is waiting in Claude: every open call that needs a decision today.'},
  {id: 'r3b', scene: 'r3', at: 330, text: 'A stop-loss breached, a target reached, a score that has dropped, and questions waiting.'},
  {id: 'r4a', scene: 'r4', at: 12, text: 'He asks where CEAT stands. His own call comes first.', tts: 'He asks where See-at stands. His own call comes first.'},
  {id: 'r4b', scene: 'r4', at: 330, text: 'Then the Quantcase view from the terminal: the scores, what moved this quarter, and the filing it came from.'},
  {id: 'r5a', scene: 'r5', at: 40, text: 'Two hundred and twelve clients received this call.'},
  {id: 'r5b', scene: 'r5', at: 260, text: 'One request drafts the update: every line sourced, disclosures attached.'},
  {id: 'r5c', scene: 'r5', at: 560, text: 'Nothing goes out until he approves it. And thirty-seven client questions become three consistent answers.'},
  {id: 'r6a', scene: 'r6', at: 12, text: 'The same layer runs under every analyst, up to the head of research: stale calls, falling scores, and analysts who disagree.'},
  {id: 'r7a', scene: 'r7', at: 12, text: 'Nothing is replaced. Quantcase Enterprise sits in between as an MCP layer, and adds the terminal\'s research.', tts: 'Nothing is replaced. Quantcase Enterprise sits in between as an M C P layer, and adds the terminal\'s research.'},
  {id: 'r7b', scene: 'r7', at: 330, text: 'Each analyst sees only their own clients. Every request is logged, and nothing reaches a client without approval.'},
  {id: 'r8a', scene: 'r8', at: 12, text: 'Research, connected to every call and every client.'},
  {id: 'r8b', scene: 'r8', at: 150, text: 'Quantcase Enterprise.', hideCaption: true},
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

export const sceneStart = (plan: Plan[], i: number) => plan.slice(0, i).reduce((a, p) => a + p.dur - TRANSITION, 0);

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
