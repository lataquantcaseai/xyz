# PROMPT — Quantcase × Claude: the MCP film (Remotion)

Build a premium, Apple-style product film that shows **how to connect the Quantcase MCP server to Claude**, and **how Claude's answer changes with and without that connection**. Use **real captures of the real Claude app and real Claude outputs only**. Never mock up the UI or invent an answer.

This is a standalone project in its own folder, `quantcase-claude-mcp/`. It shares nothing at runtime with `quantcase-explainer/`. You may copy that project's `theme.ts` and components as a starting point, but don't import across folders.

Deliver:
- `QuantcaseClaudeMCP`: 1920×1080, 30 fps, about **2910 frames (1:37)**. Let the measured voiceover set the final length, and keep it between 1:30 and 1:45. Every second has to earn its place. The Without | With payoff must start by about 1:05.
- Rendered as H.264 MP4 (`--crf=16`), plus review stills.

Work end to end: capture → build → review stills → render → verify with ffprobe.

---

## 0. Inputs

- **Quantcase MCP server URL**: `https://mcp.quantcase.ai/mcp`. Sign-in is through Quantcase OAuth with `<INVESTOR_EMAIL>` / `<INVESTOR_PASSWORD>`.
- **Claude account**: `ajay@quantcase.ai`. Use only the accounts I provide, and never bypass auth.
  - **The Quantcase connector is already connected on this account.** Before recording C04, take a 2× still of the existing connector's tool list as a backup. Then **disconnect and remove** the connector, so Settings → Connectors shows no Quantcase entry. Then record the full add flow from scratch. Afterwards, make sure it is connected again and the tools work.
  - For the "without" chat, start a new chat and **turn the Quantcase connector off** in the composer's tools menu. Check that no Quantcase tool call appears in the answer.
- **`.env`** in `quantcase-claude-mcp/`: `ELEVENLABS_API_KEY`, `ELEVENLABS_VOICE_ID`. The project `.env` must win over any key already exported in the shell.
- **Brand assets**: take them from `../quantcase-frontend-dev-master/public/logos/`.
  - `logo-text-dark.png` is the wordmark.
  - `logo-white.svg` is the `[•]` mark.
- **Music**: copy `../quantcase-explainer/public/music.mp3` if no new track is provided.
- **Claude branding**: write "Claude" as plain Inter text. Don't recreate or animate Anthropic's logo. It may appear only where it is part of a real capture.

**Before capturing, check the current custom-connector flow in Claude's official help docs** (support.claude.com, "custom connectors / remote MCP"). Menu names change. Show the flow exactly as it exists on the capture date. The step wording in this prompt is a starting point, not the truth.

**The real Quantcase tool list** (Claude should show these once the connector is connected; verify them on screen):
`search_companies`, `get_company_brief`, `get_pillar_analysis`, `get_lens_detail`, `get_technicals`, `get_fundamentals`, `get_score_history`, `search_signals`, `screen_companies`, `list_industries`, `rank_industries`, `get_industry_outlook`.

---

## 1. Capture

### 1a. Screen recordings first, stills second

Answers that stream in look alive, while stills look dead.
- Record claude.ai in a clean Chrome profile: 1920×1080 window, light theme, 110% zoom, no bookmarks or extensions bar. Record at 60 fps with OBS (lossless, or CRF ≤ 12).
- Also capture a **2× still** of every frame you will zoom into or Lift. Use Playwright with `deviceScaleFactor 2` and a saved storageState, or record a 3840-wide second pass.
- Cut the recordings with ffmpeg into short clips (`public/clips/`), using a cut list in `capture/cuts.txt`. Play them with `<OffthreadVideo>`.
- Record element rects (CSS px) for every element you point at: the Settings and Connectors items, Add custom connector, the name and URL fields, Add, the connected Quantcase entry, the tool list, the tools menu toggle, the tool-call blocks, and each answer paragraph you highlight.
- On Windows Git Bash, run Playwright with `MSYS_NO_PATHCONV=1`.
- **Privacy**: crop or blur the account name, email, avatar, the chat-history sidebar (collapse it if you can), the org name and other connectors. Check every still before using it.

### 1b. Capture list (`public/clips/` + `public/stills/`; keep a README mapping each file to its scene)

| File | What |
|---|---|
| `c-wo-ask.mp4` | New chat, **Quantcase connector OFF**. Type the test question and send |
| `c-wo-answer.mp4` + `c-wo-answer-2x.png` | The full answer streaming in, then a 2× still of the finished answer |
| `c-settings.mp4` | Open Settings → Connectors (the page with existing connectors blurred) |
| `c-add.mp4` | Add custom connector → type "Quantcase" → paste the URL → Add |
| `c-connected.mp4` | Back in Settings → Connectors with Quantcase listed as connected. Do the Quantcase sign-in **off camera**: pause the recording during the OAuth page, then resume once you're back in Claude |
| `c-tools-2x.png` | 2× still of the connector's tool list (all 12 tools) |
| `c-toggle.mp4` | In a new chat, open the tools / connectors menu in the composer → switch Quantcase on |
| `c-w-ask.mp4` | Same question, connector ON |
| `c-w-tools.mp4` + `c-w-tools-2x.png` | The tool calls appearing (e.g. `search_companies` → `get_company_brief` → …), expanded once to show the call |
| `c-w-answer.mp4` + `c-w-answer-2x.png` | The answer streaming in, with the QuantCase link and attribution footer |
| `c-f1.mp4`, `c-f2.mp4` (+ 2× stills) | Two follow-ups in the same chat (see C08) |
| `t-ptcil-verdict-2x.png` | The Quantcase Terminal PTCIL verdict page on the same day, used only to cross-check numbers |

**The test question** (identical both times):
*"What's the current view on PTC Industries? Give me the levels to act on."*

**Follow-ups for C08** (send in the connected chat; keep them if they produce good, real answers, otherwise rephrase and re-record):
1. *"Which industries rank highest this quarter?"*, which should call `rank_industries`
2. *"Screen for capital goods companies with a MOD score above 70."*, which should call `screen_companies`

### 1c. Honesty rules

- Both chats use the same model, the same question, a new chat each, on the same day. **The only difference is the connector.** Show a small grey tag on each display: "Without Quantcase" / "With Quantcase", plus the model name exactly as Claude shows it.
- Keep Claude's default settings on both sides. If web search or any other setting differs, say so in the tag.
- **Never edit, rewrite or reorder Claude's output.** You may crop, zoom, highlight, and trim to a contiguous excerpt. You may speed up long streaming, but say so with a small "2×" tag in the corner while it plays.
- Every number on screen must come from a capture. Cross-check the "with" answer against the Terminal page captured that day. If the live PTCIL verdict differs from the main film's (Buy around ₹24,000, MOD 80, M 76 / O 86 / D 76, Entry 23,000 / Stop 21,744 / Target 30,081), **use the live values**, record them with the capture date in `src/data.ts`, and write captions from them.
- If the "without" answer turns out to be decent, don't fake a worse one. Highlight what is really missing (Quantcase scores, levels, an as-of date, a source).
- Put "Research view · Not investment advice" near every verdict, score or level.
- Skip anything marked confidential.

---

## 2. Design language: Apple-inspired, minimal, premium

- **Palette** (matches the real product): paper `#F5F3EF`, ink/navy `#142539`, soft grey `#86868B`, gold `#C38B53`, green `#1F7A4D`, rule `#E3DED5`.
- **Headlines**:
  - Inter 600, tracking −0.035em, 60–132 px, two tones (ink + soft grey).
  - Example: "Claude. *Now with your research.*", where `*…*` is grey.
  - Words resolve from blur(10px), rise 24 px, staggered 4 frames.
- **Display**:
  - The real capture on a minimal screen: thin dark bezel (~0.8% of width), radius 18, long soft shadow, faint glass reflection.
  - No browser chrome. Standard placement: x 310, y 210, width 1300, with the headline centred at y 74 above it.
- **Focus tools** (one idea at a time):
  - *Camera*: eased keyframes (centre + visible width) over the 2× capture or clip.
  - *ScreenHighlight*: soft dark veil plus a thin white halo around a rect. No gold boxes.
  - *Lift*: the real UI region rises off the screen, enlarges crisply, and the rest blurs (backdrop blur 10 px plus a paper tint). Lift narrow regions only.
  - *Cursor*: macOS pointer with a soft click ring, eased paths in page coordinates. Use it only when the recording's own cursor is hidden; otherwise keep the real cursor.
- **Motion**:
  - `spring({damping: 200})` and `Easing.bezier(0.16, 1, 0.3, 1)` only. No bounce, spin or glitch.
  - Quiet 15-frame fades between scenes.
- **Captions**: Inter 28 px, ink with a soft paper halo, no pill, bottom-centre. Split at sentence or clause boundaries, at most about 70 characters.
- **Determinism**: no `Math.random`; use `random(seed)`.

### New components

- **StepRail**: a slim vertical rail on the left during C04, listing "1 Settings · 2 Connectors · 3 Add custom connector · 4 Paste URL". The active step goes ink and the others stay grey; a green check appears as each step completes. It stays in sync with the clip.
- **McpDiagram**: three text nodes, "Claude" ⇄ "MCP" ⇄ "`[•]` Quantcase", joined by thin ink lines. A gold dot travels the line once in each direction (request out, data back). Then the 12 real tool names fan out under Quantcase as quiet grey mono labels. The fan uses the names exactly as captured in `c-tools-2x.png`.
- **ToolTrace**: Lift the real tool-call blocks from `c-w-tools-2x.png` one by one, each with a thin white halo, and a small step number beside it. Don't draw new chips.
- **SplitCompare**: two displays side by side (each ~880 wide, gap 40), "Without" on the left and "With" on the right, with rows that lift in pairs.

---

## 3. Signature moments

### 3a. The rewind (end of C05 → C06)

The "without" answer from C02 **rewinds**: it plays backwards fast out of the display. The composer empties, and the same question is retyped letter by letter. Then the "With Quantcase" tag replaces "Without". The viewer should feel it is the same question, asked again, with one thing changed. The rewind runs over 20–25 frames, with a soft motion blur on the text only.

### 3b. Without | With (C07)

The "with" display slides right, and the "without" display slides in on the left at the same scale. Four differences lift **as pairs**, one at a time: the left row under a grey veil, the right row with a white halo. The labels must match what the captures show, for example:

1. **Data**: "I don't have real-time…" (or the dated figures it quotes) ↔ the Quantcase brief with its as-of date
2. **Verdict**: a general summary or pros and cons ↔ "Buy around ₹24,000 · MOD 80"
3. **Levels**: none ↔ Entry / Stop / Target
4. **Source**: none ↔ the QuantCase link and attribution footer

The headline morphs with the pairs: "Without. *A summary.*" → "With Quantcase. *A verdict.*"

---

## 4. Voiceover

- **Engine**: ElevenLabs `eleven_multilingual_v2`.
- **Voice**: **Zara – Made for Numbers & Finance** (`pPd9oF6dS3IEotr2Fmhq`).
- **Settings**: stability 0.55, similarity 0.8, style 0.15, speaker boost on, speed 1.12.
- **Generation**: one MP3 per line (pass previous_text and next_text). Measure each with ffprobe, store frame durations in `src/vo-durations.json`, then place every line at its cue.
- **Timing**:
  - The cues below are estimates. Re-time scenes from the measured durations so no line overlaps the next.
  - Leave at least 12 frames of air between lines, and end the last line at least 90 frames before the end of the film.
  - Captions and visual beats run off the same cues.
- **Pronunciation**: spell acronyms out in the TTS text only (MCP → "M C P", MOD → "M O D", URL → "U R L"). Captions keep the normal spelling.
- **Music**: `public/music.mp3` at volume 0.12, ducked to 0.07 under VO lines, fading in over 30 frames and out over 60.

---

## 5. Story (frames per scene; each absorbs the 15-frame overlap)

| Scene | Frames | Visual | VO (start frame in scene) |
|---|---|---|---|
| C01 Hook | 180 | Type only: "But can it see *your research?*" The display rises with a new Claude chat, and the test question types into the composer (`c-wo-ask.mp4`) | 15 "Ask Claude about an Indian stock, and it's working from memory." |
| C02 Without | 300 | Tag "Without Quantcase". The answer streams in (`c-wo-answer.mp4`). Camera eases down with it. Over the finished 2× still, ScreenHighlight hits the real weak spots in three quick beats (no live data / no levels / no source). Headline: "Without. *A summary.*" | 15 "Here's the answer, with no connection." · 100 "No live data, no scores, no levels, and no source you can check." |
| C03 What is MCP | 210 | Clear to paper. "MCP. *One connection.*" McpDiagram: Claude ⇄ MCP ⇄ `[•]` Quantcase, with the dot traveling out and back, then the 12 tool names fanning out | 10 "M C P lets Claude use tools outside the chat." · 115 "Connect Quantcase, and it gets twelve research tools." |
| C04 Connect | 600 | "Connect. *About a minute.*" StepRail on the left, display on the right. Show only adding the connector inside Claude: `c-settings` (Claude → Settings → Connectors) → `c-add` (Add custom connector → type "Quantcase" → paste `https://mcp.quantcase.ai/mcp` → Add; Lift the URL field and hold the full URL legible for ≥ 60 frames) → Quantcase appears in the Connectors list → Lift the tool list from `c-tools-2x.png`. **Don't show the Quantcase sign-in / OAuth page**; cut straight from Add to the connected list with a quiet 8-frame fade. Cut spinners with 6–8 frame jump cuts, but never skip a step inside Claude | 15 "In Claude, open Settings, then Connectors." · 110 "Choose Add custom connector. Name it Quantcase, and paste the server U R L." · 290 "Click Add, and Quantcase joins your connectors." · 440 "That's it. The tools are listed, ready to use." |
| C05 Switch on | 150 | `c-toggle.mp4`: new chat, open the tools menu, Lift the Quantcase toggle as it switches on. Ends on the **rewind** (3a) | 15 "In any chat, switch Quantcase on from the tools menu." |
| C06 With | 480 | Tag "With Quantcase". The question is retyped → ToolTrace lifts each real tool call in order → the answer streams in (`c-w-answer.mp4`) → Lift the verdict line, then the levels, then the link + as-of date. "Research view · Not investment advice" | 15 "Now ask the same question." · 90 "Claude finds the company, pulls the Quantcase brief, and reads the scores." · 245 "Then it answers with the verdict, entry, stop and target, and a dated source link." |
| C07 Compare | 390 | SplitCompare (3b): four pairs lift in turn, and the headline morphs | 15 "Same question. Same model." · 80 "Without the connection, a general summary." · 165 "With it, a scored verdict, levels to act on, and a source." · 305 "The difference is the data." |
| C08 Go deeper | 360 | "One stock. *Or the whole market.*" Two follow-ups, about 170 frames each: the question types in, Lift the real tool call, Camera onto the key part of the answer (industry ranking, then the screen results table) | 15 "And it goes beyond one stock." · 100 "Rank industries for the quarter, or screen for companies that clear your bar." |
| C09 Close | 240 | The "with" answer shrinks to a small display, then clears → the `[•]` mark draws on → the real wordmark → "Quantcase on Claude. *Research, where you work.*" + `<QUANTCASE_MCP_LANDING_URL>`, held to the end | 15 "Quantcase on Claude. Research that powers better advice, right where you work." |

Total: 180+300+210+600+150+480+390+360+240 = **2910 (1:37)**. The Without | With comparison (C07) starts at frame 1920 (1:04).

If the measured VO runs long, cut from C08 first (drop to one follow-up, 240 frames → 1:33). Don't take time away from C04.

**Pacing**
- C04 is the "how to" core. A viewer must be able to follow it once and repeat it, so every step stays visible long enough to read.
- C06 and C07 are the emotional peak: the slowest camera and the most breathing room.
- If a recording runs long, trim it or speed it up honestly (with the "2×" tag), rather than squeezing the voiceover.

---

## 6. Project structure (all inside `quantcase-claude-mcp/`)

```
PROMPT.md                 (this file)
package.json, tsconfig.json, remotion.config.ts, .env
src/
  index.ts, Root.tsx, Film.tsx (TransitionSeries + captions + per-line audio)
  QuantcaseClaudeMCP.tsx
  theme.ts   (palette, fonts, FRAME, EASE, prog/enter/count)
  data.ts    (clip/still paths, rects in capture px, verified values + capture date)
  script.ts  (VO lines, scene lengths, cue scheduling)
  vo-durations.json
  components/ ProductScreen (display + camera + ScreenHighlight + Lift + Cursor + clip playback),
              KineticHeadline, Caption, Brand (QCMark, Wordmark), Scene, Tag,
              StepRail, McpDiagram, ToolTrace, SplitCompare
  scenes/    C01Hook … C09Close
public/
  clips/, stills/ (+ README.md), vo/, music.mp3, brand/
scripts/ voiceover.mjs (--force, --voice=<id>), stills.mjs (bundle once, many stills), cut.mjs (ffmpeg cut list → clips)
capture/ Playwright scripts (login, stills, rects), cuts.txt, raw/ (OBS recordings, git-ignored)
out/     renders (git-ignored)
```

Git-ignore `capture/raw/`, `out/`, `node_modules/`, `.env` and any storageState files.

## 7. Quality bar and verification

- Review contact sheets of stills at the start, middle and end of every scene, densely through the rewind and SplitCompare. Fix text overflow, highlights on the wrong words, lifts that don't enlarge, and **any leaked private data**.
- Check that the connector URL is fully legible in C04, and that no Claude output is altered anywhere.
- Every on-screen number must match `data.ts`, which must match the captures from the same day.
- Typecheck with `npx tsc` before every render. Run the VO overlap check.
- Render:

  ```
  npx remotion render QuantcaseClaudeMCP out/quantcase-claude-mcp.mp4 --codec=h264 --crf=16
  ```

- Verify with ffprobe: 1920×1080, h264 + aac, and a duration equal to the composition's frame count / 30. Report the actual path and length.
- Don't claim success until the file exists and passes these checks. Watch it at normal speed with sound before sharing.
