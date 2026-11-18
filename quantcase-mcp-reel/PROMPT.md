# PROMPT — What is Quantcase MCP: the Instagram reel (Remotion)

Build a vertical, premium, Apple-style **Instagram Reel** that explains **what Quantcase MCP is** in under a minute: Claude on its own gives a web summary; with Quantcase MCP it answers from Quantcase's research, with a rating and the scores behind it. Same look, voice and motion as the other Quantcase films (`quantcase-explainer/`, `quantcase-claude-mcp/`, `quantcase-claude-connect/`).

Use **real captures of the real Claude app and real Claude outputs only**. Never mock up the UI or invent an answer. R01 / R03 use captures of 16 Nov 2026 (normal chats, memory paused, `capture/chat.mjs`); R04 reuses the 23 Oct follow-ups of `quantcase-claude-mcp/`. See `public/README.md`.

This is a standalone project in `quantcase-mcp-reel/`. It shares nothing at runtime with the other folders; its components were copied from `quantcase-claude-connect/` and adapted to portrait. Don't import across folders, and don't modify the other projects.

Deliver:
- `QuantcaseMcpReel`: **1080×1920 (9:16)**, 30 fps, about **45–58 s** (currently 1685 frames, 56.2 s, from measured VO). The measured voiceover sets the final length; keep it under 60 s.
- Built with `npm run build`: H.264 `--crf=16`, then `scripts/master.mjs` to −16 LUFS / −1.5 dBTP. Also deliver review stills.

Work end to end: VO → re-time → review stills → render → verify with ffprobe.

---

## 0. Inputs

- **Captures** (`public/clips/`, `public/stills/`): copied from `../quantcase-claude-mcp/public/`. See `public/README.md` for the file → scene map.
- **`.env`** in `quantcase-mcp-reel/` (git-ignored): copy `../quantcase-claude-connect/.env`. Voice **Zara – Soft and Serene** (`ADd2WEtjmwokqUr0Y5Ad`) on `eleven_v4`, plus the pronunciation dictionary (Quantcase → "Quant case"). The project `.env` wins over any key already exported in the shell.
- **Brand assets**: `public/brand/wordmark.png` (from the frontend's `logos/logo-text-dark.png`); the `[•]` mark is drawn by `QCMark` (from `logos/logo-white.svg`).
- **Music**: `public/music.mp3` (same bed as the other films).
- **How users add it today**: Claude → **Settings → Connectors → Search "Quantcase" → Connect** (Connectors Directory, captured 28 Oct 2026 for the setup film). The reel **never** shows or says the MCP URL or "custom connector".
- **Claude branding**: write "Claude" as plain Inter text. Its logo appears only inside real captures.

---

## 1. Honesty rules (unchanged from the MCP film)

- Both chats: same model, same question (*"can you tell me about HDFC Bank stock"*), new chat each, same day. The only difference is the connector. Each display carries a Tag: "Without Quantcase · Claude Sonnet 5.5 · web search on" / "With Quantcase · Claude Sonnet 5.5".
- **Never edit, rewrite or reorder Claude's output.** Crop, zoom, highlight and trim to a contiguous excerpt only. Every tight crop in `data.ts` must end on a sentence boundary — check it against the still.
- Sped-up typing, server waits and thinking carry the **"Sped up · waits trimmed"** note while they play.
- Every number on screen and in VO comes from a capture and is recorded in `src/data.ts` (`V`): HDFC Bank · HOLD · why: "A strong deposit franchise and pristine asset quality." / "But CASA erosion could delay margin recovery." (from Claude's answer: Bull case + CASA risk), QuantCase data Q1 FY27, captured 16 Nov 2026.
- "Research view · Not investment advice" sits under every rating or score.
- **Same prompt, verbatim, in both chats.** Never cut words out of a prompt (e.g. "use quantcase") to make two chats look alike.
- **No trading levels anywhere** (RA registration pending): no entry / stop / target / trigger / support / resistance in VO, captions, lifts or visible frames. Blur them in captures (`r.wLevels`, labelled "Trading levels hidden").
- **Structured views** (`Scorecard`) are our own graphics, built only from the captured answer (`V`), and labelled "From Claude's answer · QuantCase data". Show the rating and a two-line why, never MOD / pillar scores (the reel doesn't explain MOD).
- **Privacy**: blur "Ajay QC" in the home greeting (`r.greetingName`). Keep the "You've used 76% of your weekly limit" banner on `f3-0.png` (`r.f3Limit`) out of frame. No email, avatar or chat history anywhere.

---

## 2. Design language: Apple-inspired, minimal, premium — adapted to 9:16

- **Palette** (matches the real product): paper `#F5F3EF`, ink/navy `#142539`, soft grey `#86868B`, gold `#C38B53`, green `#1F7A4D`, rule `#E3DED5`.
- **Instagram safe zones** (`SAFE` in `theme.ts`): nothing important above y 200 (Reels header), below y 1540 (handle, caption, audio row) or right of x 960 (like / comment / share), except the display edge.
- **Headlines**: Inter 600, tracking −0.035em, **70 px** (76 for R02), two tones, **stacked** (`stack`): the ink phrase on line one, the grey phrase on line two, top at y 206. Example: "Same question. / *Quantcase on.*". Words resolve from blur(10px), rise 24 px, staggered 4 frames.
- **Display** (`FRAME`): the real capture on a minimal **portrait** screen, inner 940 × 980 at x 62, y 420; thin dark bezel (~0.8% of width), radius 18, long soft shadow, faint glass reflection, no browser chrome. The Tag sits 44 px above it.
- **Camera**: eased keyframes (centre + visible page width) over the 16:9 capture. Over the chat column use `x 962, w 760`, so whole lines stay in frame (the column is CSS 588–1335). Never crop a line of Claude's text at the side.
- **Focus tools** (one idea at a time):
  - *ScreenHighlight*: soft dark veil plus a thin white halo. No gold boxes.
  - *Lift* (`CanvasLift`): the real region rises **off the display onto the canvas**, enlarges to 980–1000 px wide on a white card, and the display blurs behind it (`LiftVeil`: backdrop blur 10 px plus a paper tint). In portrait, lifts are the main way to make Claude's text readable on a phone, so every key claim gets one. Lift narrow regions (≤ 760 CSS px wide).
- **Diagram** (`McpStack`): the MCP film's diagram stacked vertically, Claude ↕ `MCP` ↕ `[•]` Quantcase, joined by a thin ink line. A gold dot travels down (request) and back up (data). Then the 12 real tool names fan out in two mono columns.
- **Motion**: `spring({damping: 200})` and `Easing.bezier(0.16, 1, 0.3, 1)` only. No bounce, spin or glitch. Quiet 15-frame fades between scenes; 12-frame crossfades between follow-up answers.
- **Captions**: reels are mostly watched muted. Inter **600, 44 px**, ink with a soft paper halo, no pill, bottom edge at y 1540, chunks of **≤ 42 characters**, split at sentence or clause boundaries.
- **Determinism**: no `Math.random`; use `random(seed)`.

---

## 3. Voiceover

- **Engine**: ElevenLabs `eleven_v4`, voice Zara – Soft and Serene (`ADd2WEtjmwokqUr0Y5Ad`), stability 0.55, similarity 1.0, style 0.15, speaker boost on, speed 1.12 (`scripts/voiceover.mjs`).
- **Reuse** the MCP film's MP3s whose text is unchanged: `c03b`, `c06a`, `c06b`, `c06c` (already in `public/vo/`, durations in `vo-durations.json`). Generate only the new `r*` lines: `node scripts/voiceover.mjs`.
- **Pronunciation**: acronyms are spelled out in the TTS text only (MCP → "M C P"). Captions keep the normal spelling.
- **Timing**: after generating, re-time `SCENES` and each line's `at` in `src/script.ts` from the measured durations. Leave ≥ 12 frames of air between lines, and end the last line ≥ 45 frames before the end.
- **Music**: `public/music.mp3` at 0.12, ducked to 0.07 under VO, fading in over 20 frames and out over 45.

---

## 4. Story (frames per scene; each absorbs the 15-frame overlap). The full script with VO is in `SCRIPT.md`.

| Scene | Frames | Visual | VO (id @ frame in scene) |
|---|---|---|---|
| R00 Question | 140 | Scroll-stopper on paper, legible on frame 0: "Fed up with vague stock answers / *from Claude?*" (104 px, stacked, centred) → "There's a fix." lands on the second VO phrase (2.9 s in). | `r00a` @4 (no caption: it's on screen) |
| R01 Hook | 300 | "Ask Claude about / *an Indian stock.*" Real `wo4`: typing 1.6× → "Searching the web" 10× ("Sped up") → the answer streams 2× → still. Headline → "Without Quantcase. / *Just a web summary.*" Highlight "Searched the web" only (don't point at the web answer's weak spots). | `r01a` @10 · `r01c` @150 |
| R02 What is MCP | 285 | "Quantcase MCP. / *Research, inside Claude.*" McpStack: nodes, the dot down and up, then the 12 tool names | `r02a` @12 · `c03b` @150 |
| R03 With | 545 | "Same question. / *Quantcase on.*" Real `w4`: typing 1.4× → tool calls 8× → streaming 2× → stitched still page. Headline → "With Quantcase. / *A rating, with reasons.*" Highlight "Used Quantcase" → Lift the HOLD lede → camera scrolls to the real scores table (highlight) → the verdict card (`Scorecard`: rating + two-line why). Technicals levels blurred. Research note. | `c06a` @10 · `r03b` @92 · `r03d` @280 |
| R04 Beyond | 200 | "One stock. / *Or the whole market.*" Two real follow-ups, crossfaded: Rank industries (camera on top 10) → Screen companies (Lift of the MOD > 70 table, 4 rows). No swing trades (levels). | `r04b` @10 |
| R05 Close | 215 | The `[•]` mark draws on and hands over to the real wordmark → "Quantcase on Claude. / *Research, where you work.*" → a white search card "🔍 Quantcase" → "In Claude: Settings → Connectors → Search", held to the end | `r05a` @15 (no caption: it's on screen) |

Total: 140+300+285+545+200+215 = **1685 (56.2 s)**. The payoff (R03's scorecard) lands by about 0:39.

**Pacing**
- The first 2 s must hook with no logo: R00's question is already half-resolved on frame 0 (it starts 18 frames into its entrance), so autoplay and the cover frame read it. Keep it under 5 s; the real demo starts in R01.
- R03 is the peak: the slowest camera, and the longest holds on the lifts.
- If the measured VO runs long, cut R04 to two follow-ups first (drop Screen companies). Don't shorten R03's lifts.

---

## 5. Project structure

```
PROMPT.md, SCRIPT.md
package.json, tsconfig.json, remotion.config.ts, .env (git-ignored)
src/
  index.ts, Root.tsx (1080×1920), Film.tsx (TransitionSeries + captions + per-line audio + ducked music)
  theme.ts   (palette, fonts, CANVAS, SAFE, FRAME, HEAD, EASE, prog/enter)
  data.ts    (clip/still paths, segments, rects in CSS px, verified values + capture date)
  script.ts  (VO lines, scene lengths, cue scheduling)
  vo-durations.json
  components/ ProductScreen (portrait-capable display + camera + ScreenHighlight + Lift + LiftVeil),
              Display (Display, CanvasLift, AnswerMask, Privacy, ResearchNote), KineticHeadline (stack),
              Caption (reel sizing), Brand (QCMark, Wordmark), Scene, Tag (Tag, Note), McpStack
  scenes/    R01Hook, R02Mcp, R03With, R04Beyond, R05Close
public/  clips/, stills/, vo/, brand/, music.mp3, README.md
scripts/ voiceover.mjs (--force, --voice=<id>), stills.mjs, master.mjs
out/     renders + stills (git-ignored)
```

## 6. Quality bar and verification

1. `npx tsc`, then the VO overlap check (no line starts before the previous one ends + 12 frames).
2. Review stills at the start, middle and end of every scene, densely through each Lift: `node scripts/stills.mjs QuantcaseMcpReel 0.5 <frames…>`. Check at phone size: every lifted claim must be readable at 50% scale. Fix headline orphans, caption overflow, a lift that doesn't enlarge, a highlight on the wrong words, and **any leaked private data** (name, usage banner).
3. Check that no frame, caption or VO line mentions the MCP URL or "custom connector".
4. `npm run build`. Check the exit code and that the MP4's timestamp changed.
5. ffprobe: **1080×1920**, h264 + aac, frames = composition length, −16 LUFS, no black frames.
6. Report the path and length. Watch it once on a phone, with sound and muted, before sharing.
