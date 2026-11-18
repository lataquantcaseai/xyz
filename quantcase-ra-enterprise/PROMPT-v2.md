# PROMPT v2: Quantcase Enterprise for research firms, with the research terminal (Remotion)

A revision of the RA film in this folder. The current film (`QuantcaseRAEnterprise`, `src/script.ts`, scenes r1–r8, 4,500 frames authored, 2:00 delivered at 1.25×) explains Quantcase Enterprise from a research-analyst firm's point of view. v2 keeps that film and adds **the research terminal** to it:

1. **A second problem** in the problem statement: stock research itself is fragmented. The analyst has to read across many document sources (annual reports, earnings-call transcripts, investor presentations, exchange filings) to form one view.
2. **After the Claude introduction**, the film introduces **Quantcase's research tool, the Terminal**, using **real captures** of the product, the way `../quantcase-terminal-retail/` does.
3. From the Terminal it **transitions to the full platform**, still on real captures, and shows **Claude and the platform working together at any depth**: a quick answer inside Claude, or an in-depth analysis that opens the same stock in the Terminal.
4. Then the existing story continues (the morning brief, one stock in full, clients and the update, the firm, the architecture, the close).

**Do not generate anything until this prompt is approved.** When it is, work end to end as in `PROMPT.md`: live data → captures → script → VO → re-time from measured VO → scenes → review stills → render → verify.

---

## 0. Ground rules

- **Build v2 as its own composition**, `QuantcaseRAEnterpriseV2`, with `src/script-v2.ts` and `src/FilmV2.tsx`, the same way `../quantcase-agent-bajaj/` added its v2. `QuantcaseRAEnterprise` (v1) must still render unchanged. Reuse the v1 scene components; where a v1 scene needs different timing or content in v2, add a `variant="v2"` branch and keep the v1 path byte-for-byte the same. Prove it: render a set of v1 stills before your changes and compare them pixel by pixel after.
- **`scripts/voiceover.mjs`** deletes any take whose id is not in a script it reads. Add `src/script-v2.ts` to its script list **before the first VO run**, and dry-run first so that only the new lines are generated. Reuse every v1 take whose line is unchanged; don't regenerate them.
- **This folder only.** Copy whatever you need from `../quantcase-terminal-retail/` into this folder: the captures, `components/ProductScreen.tsx`, and the patterns in `scenes/S01Problem.tsx`, `S02Terminal.tsx`, `S03Mod.tsx` and `S04Technicals.tsx`. Don't import across folders, and don't modify any other folder.
- Everything in `PROMPT.md` §0a (what is true about the terminal), §0b (the firm is never named), §1 (honesty rules), §2 (design language) and §5 (voice and pronunciation) still applies unless this prompt changes it.

### 0a. Real captures

- **Source**: `../quantcase-terminal-retail/public/screens/` holds real quantcase.ai captures (21 Oct 2026, 3840×2160) of **PTC Industries (PTCIL)**: search (`t-inv-home`, `t-inv-typing`), verdict (`t-inv-verdict`, `t-ptcil-verdict`), the three pillars (`t-ptcil-m`, `-o`, `-d`), and technicals (`t-ptcil-tech`, `t-ptcil-setup`). Its `README.md` maps each file to its page.
- **The hero stock in this film is CEAT.** The film must not show PTCIL numbers in a capture and CEAT numbers in the chat as if they were the same stock. **Preferred**: capture the CEAT pages on build day with `../capture/grab.mjs` (logged-in session, same pages, 1920×1080 at 2×): `/screener/overview?symbol=CEATLTD`, `/screener/management?symbol=CEATLTD`, `/screener/technicals?symbol=CEATLTD`, plus the search field with "CEAT" typed (see `investor.mjs` / `inv-verdict.mjs` for the typed-search capture). Check the symbol with `search_companies`. Save the captures into `public/screens/` here, add a `README.md` with page, date and file, and **don't copy the `state-*.json` session files anywhere**.
- **Fallback** if the CEAT capture isn't possible: use the PTCIL captures **only** for the general Terminal introduction (T1), where no CEAT number is on screen. Then T2 and R4 show no capture of a CEAT page; they stay in the chat. Say which path you took in the delivery notes.
- **Values must agree.** Every number the chat shows for a stock that also appears in a capture (signal, MOD, pillar scores, technical levels) must equal what the capture shows. Capture and MCP pull happen the **same day**; record both with the date in `src/data.ts`. If they disagree (for example, a refresh in between), recapture.
- **Captures are real; the chat is a mock-up.** Capture frames carry "Research view · Not investment advice" whenever a score, signal or level is legible, and **no** "Illustrative data" tag. The Claude chat keeps "Illustrative data" on every frame it is visible. When both are on screen at once (T2), tag each display separately.
- Present captures in the bezel display with `ProductScreen` (as in terminal-retail): Camera pushes, `ScreenHighlight` rings and `Lift` on real UI regions. **Never redraw, retouch or invent terminal UI**; only crop, scale, highlight and lift what was captured. Find highlight boxes from the capture (as `../capture/boxes.json` did), not by eye.

---

## 1. Story changes

Frames are at **normal speed** (30 fps). VO lengths are estimates (about 2.3 frames per character); re-time every scene from `src/vo-durations.json` once the takes exist. Pacing as in v1 (≥ 14 frames between lines, 15-frame fades between groups only, nothing named on screen at rest for less than 30 frames).

### R1 · Meet Ishaan, and two problems (v1 r1: 450 → about 640)

Keep v1's r1 as it is (Ishaan, 18 stocks, 340 clients; the six systems stack up; the two toasts). Then add the **second problem**, as a new line after `r1b`:

- **Visual**: the six-system stack blurs back. Over it, real document types arrive and pile up, one per beat of the line: an **annual report** (a tall PDF, "Annual report · 312 pages"), an **earnings-call transcript** ("Q2 earnings call · transcript · 48 pages"), an **investor presentation** ("Investor presentation · 36 slides"), and **exchange filings** ("Exchange filings · 14 this quarter"). Generic document shapes with those labels only: no company logos, no real report covers. A page counter in the corner ticks up to "**410 pages · one stock · one quarter**" (the sum of the cards above; keep it consistent if you change them). Use terminal-retail `S01Problem` ("thousands of pages") as the type treatment.
- **Headline**: "One stock. *Hundreds of pages.*"
- **VO** `r1c` (new, about 190 frames): "And the research itself is scattered: annual reports, earnings-call transcripts, investor decks and filings, for every stock he covers."

### R2 · Quantcase Enterprise (v1 r2, unchanged)

"Quantcase Enterprise connects them all, inside the assistant he already uses." The tiles tuck behind the composer, chips Claude · ChatGPT · Others. This is the Claude introduction. Keep it as v1.

### T1 · The research tool: Quantcase Terminal (new, about 560 frames, real captures)

What the Terminal is, in one beat, on real captures:

- **Visual**: the composer from R2 slides aside and the display fills with the real Terminal. Search: "CEAT" types into the real search field (the terminal-retail S02 typing pattern, letters drawn over the captured field) → the **verdict page** (signal, MOD, the action line) → a quick pass over the three pillar tabs, **Management · Opportunity · Deal** (Lift each tab's score as it's named) → the **technicals** page (trend, support and resistance, the trade plan). Then the document cards from R1 fly into the Terminal and dissolve: the problem from R1, solved.
- **Headline**: "Quantcase Terminal. *Research, already read.*"
- **VO** (new):
  - `t1a` (about 210 frames): "Underneath it sits Quantcase's own research tool, the Terminal. It reads every annual report, transcript, deck and filing."
  - `t1b` (about 230 frames): "And turns them into one scored view: management, opportunity and deal, with the technicals and the evidence behind every finding."
- Keep within PROMPT.md §0a: MOD = 40% M + 40% O + 20% D; the signal comes from MOD alone; technicals shape only the action line and trigger. Don't say the technicals change the signal.

### T2 · Claude and the platform, at any depth (new, about 620 frames, chat + real captures)

The transition from the research tool to the full platform: the same research, reached from Claude, quick or in depth.

- **Visual**, two halves, one continuous move:
  1. **Quick** (in Claude): the Claude chat ("Illustrative data") with the composer chip "Quantcase Enterprise". Ishaan types **"Quick one: what's the Quantcase view on CEAT?"** Tool row `quantcase.get_company_brief` (one row, spinner → check). A two-line answer: the live signal chip, MOD, the one-line verdict, and source tag `Quantcase · Terminal`. It lands in about 2 seconds of screen time: quick means quick.
  2. **In depth** (into the platform): he types **"Go deeper: what moved in management this quarter?"** Tool rows `quantcase.get_pillar_analysis`, `quantcase.get_score_history`, `quantcase.search_signals`. The answer starts in the chat (the pillar that moved and one evidence quote, `Quantcase · Filing`), and ends with a link chip **"Open CEAT in Quantcase Terminal ↗"**. The pointer clicks it, and in a **matched transition** the chat window slides left to a third of the frame while the real **CEAT management capture** opens beside it. A gold thread connects the chat's number to the same number on the capture (Lift both). The same value, two places, one source.
  - Then the camera pulls back so both are visible, and a small label appears between them: "Same research. *Any depth.*"
- **Headline**: "Quick answer, or deep dive. *Same research.*"
- **VO** (new):
  - `t2a` (about 150 frames): "From Claude, he can ask for a quick read on any stock."
  - `t2b` (about 240 frames): "Or go deeper: what moved this quarter, and the filing it came from, then open the full analysis in the Terminal."
  - `t2c` (about 120 frames): "Same research, at whatever depth the call needs."
- **Capability to confirm before building** (§4): a link from a Claude answer that opens the stock in the Terminal. If it doesn't exist, change the chip to a plain source tag "View in Quantcase Terminal" (no click, no "opens"), and the VO in `t2b` to "…and the same analysis is in the Terminal."

### R3–R5 · The morning (v1 r3–r5, the one continuous chat)

Unchanged in content and order: the morning brief, CEAT in full, clients and the update with approval. Two v2 changes:

- **R4 (one stock in full)**: v1's "Quantcase view from the terminal" block stays in the chat. If the CEAT captures exist, add one short **cutaway** of the real CEAT verdict or technicals capture (about 60 frames, Lift on the number the chat just showed), then return to the chat. If they don't, no cutaway. Don't add VO for it; the existing `r4b` line ("Then the Quantcase view from the terminal…") covers it.
- **The R1 problems come back solved**: the toasts return as brief rows (as v1), and the document stack from R1 is now the single tag `Quantcase · Filing` under the evidence quote in R4. Light that tag when `r4b` says "the filing it came from".

### R6–R8 (v1 r6–r8, unchanged)

The whole firm, how it connects plus control, the close. In R7's diagram, the existing "Quantcase terminal" node (MOD · Technicals · Evidence from filings) now matches what T1 showed. Keep its wording consistent with T1.

### Running order and length

| # | Scene | Source | Frames (estimate) |
|---|---|---|---|
| 1 | R1 Meet Ishaan + two problems | v1 r1 + new line `r1c` | 640 |
| 2 | R2 Quantcase Enterprise | v1 r2 | 240 |
| 3 | **T1 Quantcase Terminal** | new, real captures | 560 |
| 4 | **T2 Quick or in depth** | new, chat + real captures | 620 |
| 5 | R3–R5 The morning (one chat) | v1 r3–r5, R4 cutaway | 2,400 + 60 |
| 6 | R6 The whole firm | v1 | 450 |
| 7 | R7 How it connects + control | v1 | 660 |
| 8 | R8 Close | v1 | 300 |

Total about **5,930 frames (3:18 authored, about 2:38 delivered at 1.25×)**. If the measured VO pushes it past about 6,200 frames (2:45 delivered), shorten T1's capture holds first, then merge `t2a` and `t2c`. Never take time from the approval moment in R5.

Groups for `FilmV2.tsx`: R1 · R2 · T1 · T2 · R3–R5 one `ChatScene` · R6 · R7 · R8. T1 → T2 is a matched move (the Terminal display becomes the right-hand capture), not a fade.

---

## 2. Data

- Pull on build day, in `src/data.ts` with the date: CEAT `get_company_brief`, `get_pillar_analysis`, `get_score_history`, `get_technicals`, one `search_signals` quote about management. Every value shown in T1, T2 and R4 comes from that pull and matches the same-day capture.
- If the v1 data in `src/data.ts` was pulled on an earlier day, re-pull it and update v1's values only if the user agrees: v1 must otherwise render unchanged. Keep v2's values in their own export (`DATA_V2`) if they differ.
- The R1 document cards are generic and illustrative (no company named on them); keep the page counter consistent with them.

## 3. Voice

As `PROMPT.md` §5 (ElevenLabs `eleven_v4`, Zara, same settings and pronunciation dictionary). New TTS spellings: Terminal stays as is; CEAT → "See-at" (as v1's `r4a`); MOD → "mod". Verify every new take with `scripts/check-pron.mjs`.

## 4. Open for review before production

1. **Claude → Terminal link**: does a Claude answer through Quantcase Enterprise link out to the stock's Terminal page? T2's click depends on it (see the fallback in T2).
2. **CEAT captures**: confirm the logged-in capture session still works, and that CEAT's score move (59 → 48) still holds on build day. Otherwise, pick the auto-ancillary stock with the largest live MOD drop (PROMPT.md §3a) and capture that one instead.
3. **Length**: v2 is about 2:38 delivered against v1's 2:00. Confirm that's acceptable, or name a target and the scenes to trim.
4. **The document counts** in R1 (312 + 48 + 36 + 14 = 410) are illustrative. Replace them with one real company's counts if you'd rather (the same stock, the same quarter).

## 5. Verification

- `npm run check` passes for `script.ts` (v1 unchanged) and `script-v2.ts`.
- v1 stills before and after are pixel-identical.
- Contact sheets at the start, middle and end of every scene, dense through T1, T2 and R4: highlights on the right UI region, no clipped captures, the gold thread in T2 lands on the right number.
- Every capture frame with a score shows "Research view · Not investment advice"; every chat frame shows "Illustrative data"; no capture is retouched.
- Chat values = capture values = MCP values, same day.
- Render `QuantcaseRAEnterpriseV2` to `out/quantcase-ra-enterprise-v2-raw.mp4` (H.264, `--crf=16`), then `node scripts/master.mjs out/quantcase-ra-enterprise-v2-raw.mp4 out/quantcase-ra-enterprise-v2.mp4 1.25`. Add it as `build:v2` in `package.json`. Verify with ffprobe (1920×1080, 30 fps, h264 + aac, duration = frames / 30 / 1.25), and report the path and length.
