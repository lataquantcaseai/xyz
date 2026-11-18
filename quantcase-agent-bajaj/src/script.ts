// Single source for VO lines, captions, scene timings and storyboard notes.
import voDurations from './vo-durations.json';

export const FPS = 30;
export const TRANSITION = 15;

export type SceneId = 'a02' | 'a03' | 'a04' | 'a05' | 'a06' | 'a07' | 'a09' | 'a10' | 'a11' | 'a12' | 'a13' | 'a14' | 'a15' | 'a16' | 'a17' | 'a24' | 'a18';

// Scene lengths (frames), timed to the measured VO (12 Nov 2026): ≥14 frames between lines, extra holds in the
// chat scenes so each reply can be read, last line ends ≥90 frames before the end.
// Sum = film length; each scene but the last absorbs the 15-frame overlap.
export const SCENES: Record<SceneId, number> = {
  a02: 280, // Meet Ananya
  a03: 510, // Multiple logins
  a04: 270, // What slips
  a05: 465, // Generic AI
  a06: 210, // The missing layer
  a07: 260, // Quantcase Enterprise
  a09: 970, // The daily brief
  a10: 985, // One client, in full
  a11: 1305, // Deep research
  a12: 480, // What to say
  a13: 665, // Product fit
  a14: 335, // Recap
  a15: 895, // How it connects
  a16: 460, // Control
  a17: 370, // The whole firm
  a24: 430, // The distinction
  a18: 400, // Close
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
  {id: 'a02a', scene: 'a02', at: 12, text: 'Meet Ananya, a senior RM.', tts: 'Meet Ananya, a senior R M.'},
  {id: 'a02b', scene: 'a02', at: 104, text: 'It\'s 9 in the morning, and she has one question: who do I call first?', tts: 'It\'s nine in the morning, and she has one question: who do I call first?'},

  {id: 'a03a', scene: 'a03', at: 12, text: 'Her answers are spread across multiple systems, each with its own login.'},
  {id: 'a03b', scene: 'a03', at: 182, text: 'So Ananya becomes the integration layer, stitching one client together by hand.'},
  {id: 'a03c', scene: 'a03', at: 378, text: 'One good meeting takes forty-five minutes to prepare.'},

  {id: 'a04a', scene: 'a04', at: 12, text: 'Meanwhile, signals slip by: a maturing deposit, a stopped SIP, a missed follow-up.', tts: 'Meanwhile, signals slip by: a maturing deposit, a stopped ess eye pee, a missed follow-up.'},

  {id: 'a05a', scene: 'a05', at: 12, text: 'So she tries a general AI assistant. It\'s fast, and generic.', tts: 'So she tries a general A I assistant. It\'s fast, and generic.'},
  {id: 'a05b', scene: 'a05', at: 179, text: 'It has never seen her client\'s portfolio, your research, or your product shelf. Without context, AI can only guess.', tts: 'It has never seen her client\'s portfolio, your research, or your product shelf. Without context, A I can only guess.'},

  {id: 'a06a', scene: 'a06', at: 12, text: 'Your firm already has the data. What\'s missing is the layer that connects it.'},

  {id: 'a07a', scene: 'a07', at: 12, text: 'Quantcase Enterprise is that layer.'},
  {id: 'a07b', scene: 'a07', at: 117, text: 'Same RM. Same morning. Let\'s run it again.', tts: 'Same R M. Same morning. Let\'s run it again.'},

  {id: 'a09a', scene: 'a09', at: 30, text: 'At nine, her daily brief is already waiting in Claude: five clients to call, ranked, each with the reason.'},
  {id: 'a09b', scene: 'a09', at: 297, text: 'A maturing deposit. A stopped SIP. A promised follow-up. A policy renewal. Idle cash.', tts: 'A maturing deposit. A stopped ess eye pee. A promised follow-up. A policy renewal. Idle cash.'},
  {id: 'a09c', scene: 'a09', at: 564, text: 'And one market event: an RBI policy decision this week, with fourteen of her clients holding rate-sensitive debt.', tts: 'And one market event: an are bee eye policy decision this week, with fourteen of her clients holding rate-sensitive debt.'},
  {id: 'a09d', scene: 'a09', at: 850, text: 'Her day has a plan before it starts.'},

  {id: 'a10a', scene: 'a10', at: 12, text: 'In the same chat, the RM asks about the first name: Suraj.', tts: 'In the same chat, the R M asks about the first name: Suraj.'},
  {id: 'a10b', scene: 'a10', at: 181, text: 'His whole relationship, in one view: funds, insurance and deposits, with his family linked as one household.'},
  {id: 'a10c', scene: 'a10', at: 462, text: 'It includes what is held away, through the account aggregator in your existing CRM: a deposit at another bank, maturing in six days.', tts: 'It includes what is held away, through the account aggregator in your existing C R M: a deposit at another bank, maturing in six days.'},
  {id: 'a10d', scene: 'a10', at: 765, text: 'And it ends with a link: his client brief as a PDF, ready to download.', tts: 'And it ends with a link: his client brief as a P D F, ready to download.'},

  {id: 'a11a', scene: 'a11', at: 12, text: 'Then the RM asks: I am meeting him on Thursday. What should we talk about?', tts: 'Then the R M asks: I am meeting him on Thursday. What should we talk about?'},
  {id: 'a11b', scene: 'a11', at: 191, text: 'First, what has changed. His equity has drifted to sixty-two percent, against a target of fifty-five, and nothing is set aside yet for his 2031 goal.'},
  {id: 'a11c', scene: 'a11', at: 549, text: 'For every stock he holds, Quantcase gives a scored view: the management, the opportunity, and the price.'},
  {id: 'a11d', scene: 'a11', at: 809, text: 'For his mutual funds, it starts with your existing research tool, the one your team already trusts.'},
  {id: 'a11e', scene: 'a11', at: 1016, text: 'Then Quantcase looks inside each fund: what it holds, how those holdings score, and where two funds overlap.'},

  {id: 'a12a', scene: 'a12', at: 12, text: 'Then it brings it together as talking points: where the maturing deposit could go, what to review, and what to leave alone.'},
  {id: 'a12b', scene: 'a12', at: 259, text: 'Every point shows its source. Forty-five minutes of preparation is now one answer.'},

  {id: 'a13a', scene: 'a13', at: 12, text: 'Last, opportunity. She asks which of your products fit him.'},
  {id: 'a13b', scene: 'a13', at: 180, text: 'Quantcase Enterprise matches his needs to your product shelf. Each idea shows why it fits, the research behind it, and his risk profile.'},
  {id: 'a13c', scene: 'a13', at: 485, text: 'She walks in with a plan, and a nineteen lakh rupee conversation.'},

  {id: 'a14a', scene: 'a14', at: 12, text: 'A plan for the day, the full client, what changed, what to say, and what to offer. One conversation, in the tool she already uses.'},

  {id: 'a15a', scene: 'a15', at: 12, text: 'Underneath, nothing is replaced. Your existing CRM and your existing research tool stay exactly where they are.', tts: 'Underneath, nothing is replaced. Your existing C R M and your existing research tool stay exactly where they are.'},
  {id: 'a15b', scene: 'a15', at: 255, text: 'Quantcase Enterprise sits in between as an MCP layer. Each system becomes a tool the assistant can call.', tts: 'Quantcase Enterprise sits in between as an M C P layer. Each system becomes a tool the assistant can call.'},
  {id: 'a15c', scene: 'a15', at: 506, text: 'Quantcase adds its own ground-up research on equities, mutual funds and SIFs.', tts: 'Quantcase adds its own ground-up research on equities, mutual funds and S I Fs.'},
  {id: 'a15d', scene: 'a15', at: 696, text: 'And it works with Claude, ChatGPT, or the model you choose next.', tts: 'And it works with Claude, Chat G P T, or the model you choose next.'},

  {id: 'a16a', scene: 'a16', at: 12, text: 'Each RM sees only their own clients. Access is scoped, and every request is logged.', tts: 'Each R M sees only their own clients. Access is scoped, and every request is logged.'},
  {id: 'a16b', scene: 'a16', at: 229, text: 'That happens in the Quantcase layer, which can also mask sensitive data before it reaches the assistant.'},

  {id: 'a17a', scene: 'a17', at: 12, text: 'And Ananya is one RM. The same layer powers your whole firm: client intelligence, portfolio monitoring, product discovery, research, and growth.', tts: 'And Ananya is one R M. The same layer powers your whole firm: client intelligence, portfolio monitoring, product discovery, research, and growth.'},

  {id: 'a24a', scene: 'a24', at: 12, text: 'An integration layer makes information accessible.'},
  {id: 'a24b', scene: 'a24', at: 135, text: 'An intelligence layer understands it.'},
  {id: 'a24c', scene: 'a24', at: 237, text: 'A decision-intelligence platform turns that understanding into action.'},

  {id: 'a18a', scene: 'a18', at: 12, text: 'Not another tool. Not another dashboard. An intelligence layer, built into the way your firm already works.'},
  {id: 'a18b', scene: 'a18', at: 271, text: 'Quantcase Enterprise.', hideCaption: true},
];

// Storyboard notes per scene. The animatic (scenes/Board.tsx) shows these until the real scene is built.
export const BOARDS: Record<SceneId, {title: string; headline: string; visual: string}> = {
  a02: {title: 'Meet Ananya', headline: '9:00 am. *Who do I call first?*', visual: 'Type only. A small tag "Ananya · Senior RM", then "9:00 am." and the question under it.'},
  a03: {title: 'Multiple logins', headline: 'One client. *Multiple logins.*', visual: 'Generic portal windows stack up one at a time (Mutual funds, Insurance, Fixed deposits, CRM, Research, Excel), each with a login field. No counter. On the second line a quiet caption appears under the stack: "The RM is the integration layer." Then the stack blurs back and the clock runs 0 → 45 min.'},
  a04: {title: 'What slips', headline: 'What gets missed. *Every week.*', visual: 'The portal stack stays blurred behind. Signal rows drift past unseen and grey out: "FD matures in 6 days", "SIP stopped 34 days ago", "Follow-up promised last Tuesday", "Policy renewal due". Last row lands in red: "Redemption processed".'},
  a05: {title: 'Generic AI', headline: 'Generic in. *Generic out.*', visual: 'A plain chat card labelled "AI assistant" (no brand). She types "What should I discuss with my client Suraj Khanna?" The reply streams in grey: "Consider reviewing risk tolerance, diversification, and current market conditions…" On the second line three crossed chips appear under the card: "No portfolio", "No research", "No product shelf".'},
  a06: {title: 'The missing layer', headline: 'Not a data problem. *A missing layer.*', visual: 'Clear to paper. The ten tiles return. Headline "Not a *data problem.*", then "A missing layer." as the tiles dim and an empty dashed bar draws on underneath them, where the layer should be.'},
  a07: {title: 'Quantcase Enterprise', headline: 'Quantcase Enterprise. *One place to ask.*', visual: 'The tiles slide down and tuck behind a single chat composer. The [•] mark draws on beside "Quantcase Enterprise". Chips under the composer: Claude · ChatGPT · Others (plain text).'},
  a09: {title: 'The daily brief', headline: '9:00 am. *The brief is waiting.*', visual: 'The Claude chat mock-up ("Illustrative data") opens on the scheduled task\'s output, with no setup shown: divider "Tue 17 Nov · 9:00 am", the label "Scheduled task · Daily brief". Tool calls tick, then five client rows rise, each lit as the VO names its reason (same wording as the signal rows in A04). On the third line the list scrolls to a sixth row under "Across your book": "RBI policy decision this week · 14 of your clients hold rate-sensitive debt" with a "Market event" chip.'},
  a10: {title: 'One client, in full', headline: 'One client. *The full picture.*', visual: 'She types: "Tell me more about Suraj." Three cards build and come forward in turn: With your firm (funds, deposit, insurance, household strip), Held away (via CRM · Account Aggregator; the maturing deposit row lit), Last conversation. Then the PDF file chip, and the client-brief cover opens beside it.'},
  a11: {title: 'Deep research', headline: 'Every holding. *Researched.*', visual: 'She types: "I am meeting him on Thursday. What should we talk about?" First a "What changed this quarter" card: equity at 62% against a 55% target (a bar with a target marker), the deposit maturing, the 2031 goal not yet funded. Then the stocks table with live Quantcase signal, MOD and Management / Opportunity / Deal bars. Then the funds table: research tool column first, then the Quantcase look-through column, the Flexi Cap top-holdings card, and the overlap bar.'},
  a12: {title: 'What to say', headline: 'What to say. *And why.*', visual: '"For Thursday": four numbered talking points appear one at a time, each with its source tag (CRM · Account Aggregator / research tool · Quantcase / Quantcase / CRM). On the last line the source tags glow and the 45-minute clock returns beside the display and collapses.'},
  a13: {title: 'Product fit', headline: 'From servicing. *To growing.*', visual: 'She types: "Which of our products fit him?" A banner: "₹19.0 L across three conversations". Three cards side by side, each tied to a need: redeploy the ₹12.0 L deposit → Target Maturity Debt Fund (2031); bring equity back to target → Balanced Advantage Fund, ₹5.0 L switch; put idle savings to work → Short Duration Debt Fund, ₹2.0 L. Each card shows Why it fits, Research basis, and "Risk profile: Moderate" (no tick). Footer: "Ideas for discussion. Suitability to be confirmed by the RM."'},
  a14: {title: 'Recap', headline: 'One conversation. *Fully prepared.*', visual: 'Two cards. Left, "Before", greyed: the 45-minute clock, "Multiple logins", "Signals missed". Right, "With Quantcase Enterprise": five green ticks appear as the VO names them: A plan for the day · The full client · What changed · What to say · What to offer.'},
  a15: {title: 'How it connects', headline: 'Your systems. *Untouched.*', visual: 'Architecture diagram, built left to right. Left, "your firm": CRM (Unified CRM · Account Aggregator), research tool (Mutual fund research), Product shelf and databases (Funds · Insurance · Deposits · House view). Centre: "[•] Quantcase Enterprise · MCP layer", with "Quantcase research · Equities · Mutual funds · SIFs, from the ground up" joining from below. Right: Claude, ChatGPT, "Your next model". A gold dot carries the question out and the answer back; tool names appear on each system. Headline then morphs to "No migration. *No new dashboard.*".'},
  a16: {title: 'Control', headline: 'Your data. *Your rules.*', visual: 'The diagram stays. A dashed boundary, "Inside your control", draws around the your firm side and the layer. Three tags appear on the layer: "Scoped to each RM", "Every request logged", "Sensitive fields masked". A sample record crosses the layer and arrives masked: "PAN ••••••234F · +91 ••••• ••345".'},
  a17: {title: 'The whole firm', headline: 'One layer. *The whole firm.*', visual: 'Pull back: one chat tile becomes a floor of small chat tiles, a whole firm of RMs. The navy Quantcase Enterprise layer bar sits under all of them. Five labels light on the bar as the VO names them: Client intelligence · Portfolio monitoring · Product discovery · Research · Growth.'},
  a24: {title: 'The distinction', headline: 'Accessible. Understood. *Acted on.*', visual: 'A three-step staircase rising left to right, each step landing as the VO names it, joined by gold lines. Step 1 "Integration layer · Makes information accessible." (grey). Step 2 "Intelligence layer · Understands information." (white). Step 3, navy and largest: "Decision-intelligence platform · Turns understanding into action." with the [•] mark and "Quantcase Enterprise". The first two step back once the third lands.'},
  a18: {title: 'Close', headline: 'Not another tool. *Not another dashboard.*', visual: 'Type only: "Not another tool. *Not another dashboard.*" It clears. The [•] mark draws on, then "Quantcase Enterprise" and the line "The intelligence layer for wealth management.", with the real wordmark and quantcase.ai, held to the end.'},
};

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
