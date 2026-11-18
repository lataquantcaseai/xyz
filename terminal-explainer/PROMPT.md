# PROMPT: Terminal and Investor Diary, the explainer film (Remotion)

Build a premium, Apple-style product film for **Quantcase AI** that explains two things in detail:
1. **Terminal**: how a company becomes one verdict, through **MOD** (Management, Opportunity, Deal) and **Technicals**.
2. **Investor Diary**: how it pulls in the investor's **real portfolio** from their broker and **compares their own reasoning with Quantcase's analysis**, stock by stock.

Use **real captures of the live product only**. Never mock up the UI or invent a number.

This is a standalone project in its own folder, `terminal-explainer/`. It shares nothing at runtime with the other films. Its `theme.ts`, components and scripts were copied from `quantcase-claude-connect/`. Don't import across folders, and don't modify any other folder.

Deliver:
- `TerminalExplainer`: 1920×1080, 30 fps, about **3630 frames (2:01)**. Let the measured voiceover set the final length, and keep it between 1:55 and 2:15. Diary must start by about 1:05.
- Built with `npm run build`: H.264 `--crf=16`, then `scripts/master.mjs` to −16 LUFS / −1.5 dBTP. Also deliver review stills.

Work end to end: capture → rects → VO → scenes → review stills → render → verify with ffprobe.

---

## 0. Inputs

- **Frontend and backend code**: `../../quantcase-frontend/` and `../../quantcase-backend/`. Read them to learn the routes and the copy:
  - `/investor/dashboard` (Home: the dark hero search)
  - `/screener/overview|management|opportunity|deal|technicals?symbol=X`
  - `/diary` (Investor Diary; sidebar label "Diary")
- **Logins**: use only the investor account I provide. Never bypass auth.
  - Investor account: **`raj@quantcase.ai`** / `<INVESTOR_PASSWORD>`. Its broker is connected (smallcase Gateway) with 49 real holdings synced, and it has thesis entries in every health state (see §1c).
- **`.env`**: already copied from `quantcase-claude-connect/` (ElevenLabs Zara `ADd2WEtjmwokqUr0Y5Ad`, `eleven_v4`, plus the pronunciation dictionary). The project `.env` wins over any key exported in the shell.
- **Brand assets**: `public/brand/wordmark.png` (from `quantcase-frontend/public/logos/logo-text-dark.png`) and `QCMark` in `src/components/Brand.tsx` (from `logo-white.svg`).
- **Music**: `public/music.mp3` (copied from `quantcase-claude-connect/`).
- **Live data cross-check**: use the Quantcase MCP (`get_company_brief`, `get_technicals`) on capture day. Every number in a VO line or caption must match both the MCP and the capture taken that day.

### How Terminal works (from the backend; the film must not contradict this)

- The pipeline has four layers. **L1**: facts extracted from filings, annual reports, investor decks and earnings calls. **L2**: 10 lenses. **L3**: 3 pillars built from the lenses. **L4**: the decision brief.
- **MOD** = 40% Management + 40% Opportunity + 20% Deal. Scores are 0–100, universe-normalised (50 ≈ median).
  - Management: Guidance Credibility, Disclosure Honesty, Capital Allocation, Promoter Activity. *"Can you trust the people running it?"*
  - Opportunity: Industry Analysis, Competition, Financial Strength, Customer & Distribution Strength. *"Is the business in a strong position?"*
  - Deal: Earnings Forecast, Earnings Quality, plus Bear / Base / Bull. *"Is the stock worth it at ₹X?"*
- **The signal is rated from MOD alone**: BUY ≥ 70, ACCUMULATE 60–69, HOLD 46–59, REDUCE 36–45, SELL < 36. **Technicals only shape the action line and the trigger level, never the signal.** Never say or imply that technicals change the rating.
- **Technicals**: score and grade, rule engine (trend, momentum, volatility, participation, structure, leadership), support and resistance, and a trade plan per horizon: Swing (0–3 m), Positional (3–6 m), Investor (6 m+), each with entry, stop and targets. Refreshed daily.

### How Investor Diary works (from `src/app/(app)/diary/` and `services/journal/journal.health.js`)

- **Masthead**: "Your investment diary", with the date and `ENTRY n`.
- **Holdings come from the broker**: Connect portfolio → **smallcase Gateway**, read-only (Zerodha, Upstox and others). CSV upload is the fallback. "Everything you own" lists every holding with Avg Buy / Invested / Amount and a live CMP.
- **Your book**: one bar, one block per holding, **sized by the money in it**, cut by **Thesis** (default), **Market cap** or **Industry**. Thesis buckets: **Reason intact** (green), **Under pressure**, **Reason broke** (red), **No entry yet**. Under the bar: the same cut as stat cards, a nudge for money with no written reason, and the **portfolio's own M / O / D pillars** with ratings.
- **Writing a thesis** (the "Keep writing" composer carousel): **Dimension that drove your decision** (Management / Opportunity / Deal) → sub-factors → "Why do you own this? What has to be true for it to work?" → **Conviction** 1–5. **Quantcase's read** for that dimension sits beside it.
- **Thesis health**: when an entry is saved, the lens scores behind the chosen sub-factors are snapshotted. Each quarter they are re-scored. The biggest drop decides health: **> 5 points → Under pressure, > 15 → Reason broke**, otherwise intact. On pressure or broke, an AI nudge explains which factor moved.
- **What's changed**: score upgrades (green dot), downgrades (red dot) and earnings across what you own, each with **Re-read**, which opens the stock's entry drawer.

---

## 1. Capture the real product (Playwright, logged-in session)

- **Setup**:
  - Viewport 1920×1080 at **deviceScaleFactor 2**, so zooms stay crisp. Save the storageState to `capture/state-investor.json` (gitignored).
  - Wait for networkidle plus about 4 s, and park the mouse in a corner before each screenshot.
  - Avoid `fullPage` screenshots, because sticky elements break. Scroll and take viewport shots instead.
  - Record element bounding boxes (CSS px) for every element you will point at, using `boundingBox()`, into `src/data.ts → r`.
- Reuse the patterns in `../capture/investor.mjs` and `../capture/inv-verdict.mjs`. Write this project's scripts in `capture/`.

### 1a. Capture list (`public/screens/`; keep `public/screens/README.md` mapping each file to its page and scene)

| File | What | Scene |
|---|---|---|
| `t-inv-home` / `t-inv-typing` | `/investor/dashboard` empty, then "PTC" typed with the dropdown open | T01 |
| `t-ptcil-overview` | after clicking P T C Industries: the overview with the **verdict card** and the **two-engines** block | T01, T02 |
| `t-ptcil-m` / `-o` / `-d` | each MOD pillar page (radar plus lens scores); Deal scrolled to Bear / Base / Bull | T03 |
| `t-ptcil-tech` / `t-ptcil-setup` | the Technicals chart, then scrolled to the rule engine and the Swing / Positional / Investor trade plan | T04 |
| `d-diary-top` | `/diary` masthead + **Your book** bar (Thesis lens) | T06, T07 |
| `d-holdings` | "Everything you own", List view | T06 |
| `d-book` / `d-book-pillars` | Your book stat cards + nudge, then the portfolio M / O / D pillars | T07 |
| `d-composer` / `d-composer-read` | the composer card for one holding: dimension, sub-factors, thesis text, conviction; then with **Quantcase's read** visible | T08 |
| `d-drawer-broke` | the entry drawer of **CEATLTD** (Reason broke): Disclosure Honesty 92 → 72 and its AI nudge | T08 |
| `d-drawer-pressure` | the entry drawer of **CENTRALBK** (Under pressure): Customer Distribution 86 → 72 and its AI nudge | T08 |

Also record **short clips** (`public/clips/`, 30 fps, `-bf 0 -g 15`; Remotion's compositor fails on B-frame clips) for anything that moves in the real app: typing in the search, the Your book lens switching Thesis → Market cap → Industry, and the conviction slider being set.

### 1b. Choosing the stocks

- **Terminal hero: PTC Industries (PTCIL).** Live brief on 28 Oct 2026 (refreshed that day; prose written 24 Sep 2026): **BUY, "Buy around ₹24,000"**, CMP ₹24,005, **MOD 80**, **Technical 69**, "Fundamentals ahead of price"; **M 76 / O 86 / D 76**; lenses M 80 / 84 / 58 / 82, O 93 / 100 / 69 / 81, D 68 / 84. Re-check on capture day. If anything moved, **use the live values**, record them with the date in `src/data.ts → PTCIL`, and update the VO text and tts together.
- **The bridge stock (T05):** a stock that is **both** in the investor account's holdings **and** has a Terminal verdict. Prefer PTCIL; if it isn't held, use the largest covered holding and capture its overview too.

### 1c. Honesty and privacy rules

- Every number and label on screen must come from a capture taken that day.
- **Real portfolio, real person, with consent** (confirmed 29 Oct 2026): raj@quantcase.ai is a real book, and its owner has agreed to it being shown. Blur **only** the investor's **name** and the book's **total value / total investment**: "Raj" in the home greeting, the home "Your book ₹3.22 Cr", the diary header "₹3.22 Cr" and "₹3.00 Cr invested", and the holdings "₹3.22 Cr across 1 broker account" plus its TOTAL row. The rects are in `capture/rects.json → <screen>.privacy` (`node capture/privacy.mjs` regenerates them). Per-stock names, invested amounts, values and the health-bucket subtotals stay visible. Never show the email, the broker client ID, or the broker login.
- **Thesis entries on Raj's account** (seeded 29 Oct 2026; never edit them by hand):
  - Reason intact: CIEINDIA, DABUR (Holdings), plus TCS, BLUESTONE, PAYTM, HDFCBANK, GROWW (Tracking). Written by hand, Aug–Oct 2026.
  - Reason broke: **CEATLTD** (M · Disclosure Honesty 92 → 72) and **ACE** (O · Financial Strength 78 → 58).
  - Under pressure: **CENTRALBK** (O · Customer Distribution 86 → 72) and **MOTILALOFS** (O · Financial Strength 76 → 62).
  - The four flagged entries were seeded with each stock's **real previous-quarter lens scores** as the snapshot, dated between the two scorings (30 May – 1 Jun 2026). Their health and AI nudges were then computed by the backend's own `evaluateHealth`, not set by hand. The thesis text was written for the demo. Undo script: `capture/seed/raj-unseed.js` (deletes exactly those four entries by id).
  - Use these as they are. Don't stage further health states by editing scores or health rows.
- The "Quantcase read" and AI nudge are shown **as captured**: crop, zoom and highlight, never rewrite.
- Put **"Research view · Not investment advice"** (`ResearchNote`) near every verdict, score or level.
- Skip anything marked confidential, such as Pre-IPO.

---

## 2. Design language (identical to the other films)

- **Palette** (matches the real product): paper `#F5F3EF`, ink/navy `#142539`, soft grey `#86868B`, gold `#C38B53`, green `#1F7A4D`, red `#B4463C`, rule `#E3DED5`.
- **Headlines**:
  - Inter 600, tracking −0.035em, 60–132 px, two tones (ink + soft grey).
  - Example: "Terminal. *Every company, one verdict.*", where `*…*` is grey.
  - Words resolve from blur(10px), rise 24 px, staggered 4 frames (`KineticHeadline`).
- **Display**:
  - The real capture on a minimal screen: thin dark bezel (~0.8% of width), radius 18, long soft shadow, faint glass reflection.
  - No browser chrome. Standard placement: x 310, y 210, width 1300 (`FRAME`), with the headline centred at y 74 above it.
- **Focus tools** (one idea at a time; all in `src/components/`):
  - *Camera*: eased keyframes (centre + visible width) over the 2× capture.
  - *ScreenHighlight*: soft dark veil plus a thin white halo around a rect. No gold boxes.
  - *Lift*: the real UI region rises off the screen, enlarges crisply, and the rest blurs (backdrop blur 10 px plus a paper tint). Lift narrow regions only.
  - *Cursor*: macOS pointer with a soft click ring, eased paths in page coordinates.
  - *Privacy*: blur over rupee amounts, every frame they are visible.
- **Motion**:
  - `spring({damping: 200})` and `Easing.bezier(0.16, 1, 0.3, 1)` only. No bounce, spin or glitch.
  - Quiet 15-frame fades between scenes; one lateral slide into MOD.
- **Captions**: Inter 28 px, ink with a soft paper halo, no pill, bottom-centre. Split at sentence or clause boundaries, at most about 70 characters.
- **Determinism**: no `Math.random`; use `random(seed)`.

---

## 3. Signature transition: Terminal → Diary (T05)

The film's turn from *what to believe* to *why you own it*. Same mechanics as the Terminal ⇄ Desk flip in `quantcase-explainer`:

The Terminal display shows the bridge stock's overview. Its **real verdict card** lifts in front of a blurred screen and holds. The display **flips in 3D (rotateY 180°, perspective 2800, slight scale dip and a breathing floor shadow)** to `d-diary-top`. After the flip, the card shrinks and flies down onto **that stock's block in the Your book bar**, and the block's thesis health highlights. The headline morphs with the side shown: "Terminal. *What to believe.*" → "Diary. *Why you own it.*"

It must read as **one research engine, read against your own book**.

---

## 4. Voiceover

- **Engine**: ElevenLabs `eleven_v4`, voice **Zara** (`ADd2WEtjmwokqUr0Y5Ad`), settings in `scripts/voiceover.mjs` (stability 0.55, similarity 1.0, style 0.15, speaker boost, speed 1.12, clone strength 0.4), with the pronunciation dictionary from `.env`.
- **Generation**: `npm run vo` makes one MP3 per line in `src/script.ts → LINES` (passing previous_text and next_text), measures it with ffprobe, and writes frame durations to `src/vo-durations.json`. `--force` regenerates everything; otherwise only new lines.
- **Timing**:
  - Captions and visual beats are driven by the same cues (`cues` / `cueOf` in each scene).
  - At least 12 frames between lines. Check that no line overlaps the next, and that `t10b` ends before the last 45 frames.
  - After measuring, re-time `at` values and `SCENES` lengths, Timing changes never need new audio.
- **Pronunciation**: spell acronyms out in `tts` only (MOD → "M O D", PTC → "P T C", smallcase → "small case", ₹24,000 → "twenty-four thousand rupees"). Captions keep the normal spelling.
- **Music**: `music.mp3` at 0.12, ducked under VO, with fades in and out (already in `Film.tsx`).

---

## 5. Story (estimates; re-time from the measured VO)

`src/script.ts` holds these lines verbatim. `src/scenes/Pending.tsx` has a headline-only placeholder for every capture-driven scene, so the animatic already plays with VO. **Replace each placeholder with its own file** (`T01Terminal.tsx` … `T08Thesis.tsx`) as you build it, and delete `Pending.tsx` at the end. `T00Open` and `T10Close` are done.

| Scene | ≈Frames | Visual | VO (id: text, start frame in scene) |
|---|---|---|---|
| T00 Open | 150 | **Done.** The `[•]` mark draws on and docks into the wordmark; "Research *you can act on.*" | `t00a` 20: "Quantcase. Research you can act on." (no caption) |
| T01 Terminal | 300 | "Terminal. *Every company, one verdict.*" `t-inv-home`: cursor clicks the dark hero search, types "PTC" (letters revealed one by one, caret), the real dropdown, clicks P T C Industries → crossfade to `t-ptcil-overview` | `t01a` 15: "This is Terminal: research on every listed Indian company." · `t01b` 150: "Search any company, and open one clear verdict, with the level to act on." |
| T02 Verdict | 360 | "Two engines. *One signal.*" Lift the verdict card ("Buy around ₹24,000") → Lift the two-engines block: MOD 80 and Technical 69 count up, "Fundamentals ahead of price" → ResearchNote | `t02a` 10: "Every verdict comes from two engines." · `t02b` 90: "MOD rates the business. Technicals read the chart." · `t02c` 200: "For PTC Industries today: Buy around ₹24,000, on a MOD of 80." |
| T03 MOD | 660 | Lateral slide in. Left column: "MOD / *Three pillars. One view.*" with M / O / D rows (letter, name, real score counting up, the pillar's question for the active row). Right: each pillar page with the camera on its radar and lens scores (crossfades in place); Deal camera to Bear / Base / Bull. End: a small "40 · 40 · 20 → MOD 80 → BUY" equation built from the three rows | `t03a` 10: "MOD reads every company through three pillars, built from ten focused lenses." · `t03b` 150: "Management. Can you trust the people running it?" · `t03c` 270: "Opportunity. Is the business in a strong position?" · `t03d` 390: "Deal. Is the stock worth its price?" · `t03e` 490: "Every score traces back to filings and earnings calls. Together, they set the signal." |
| T04 Technicals | 390 | "Technicals. *When to act.*" The chart reveals left to right → highlight support / resistance and trend → crossfade to the setup view → Lift the rule engine row → Lift Swing / Positional / Investor with Entry / Stop / Target | `t04a` 10: "Then technicals set the timing." · `t04b` 80: "Trend, momentum and support, read from the real chart." · `t04c` 200: "With entry, stop and target for swing, positional and long-term investors." |
| T05 Bridge | 150 | **Signature flip** (§3): the bridge stock's verdict lifts → flip to the Diary → the card lands on its Your book block | `t05a` 15: "Terminal tells you what to believe. Your diary records why you own it." |
| T06 Diary | 330 | "Investor Diary. *Your real book.*" `d-diary-top` masthead ("Your investment diary", ENTRY n) → highlight **"Zerodha connected"** → `d-holdings`: "Everything you own" rows rise in. No connect flow: the account is already connected, so the film shows the connected state only. Blur per §1c | `t06a` 15: "This is your Investor Diary." · `t06b` 90: "Connect your broker through smallcase, read-only, and your real holdings come in." |
| T07 Your book | 420 | "Your book. *At a glance.*" Camera on the bar; blocks sized by money; clip of the lens switching Thesis → Market cap → Industry and back → `d-book-pillars`: the portfolio's own M / O / D, best and weakest called out | `t07a` 10: "Your whole book, as one bar. Each holding sized by the money in it." · `t07b` 160: "Scored on the same MOD framework, so you see where your portfolio is strong, and where it's thin." |
| T08 Thesis | 420 | "Your reasoning. *Next to ours.*" `d-composer`: highlight dimension → sub-factors → thesis text → conviction (filled from `d-composer-filled`, never saved). Then Lift **Quantcase's read** beside the user's thesis, two cards side by side: "You" / "Quantcase", held to the end of the scene. (The Under pressure / Reason broke drawers were cut to keep it crisp; the flagged holdings still show in T07's bar and banner.) | `t08a` 10: "For each stock, write down why you own it: the pillar, the factors, your conviction." · `t08b` 211: "Quantcase's own read sits beside it, so your reasoning meets our analysis." |
| T10 Close | 330 | **Done.** "Terminal tells you *what to believe.* / Your diary keeps you *honest about why.*" → clear → wordmark → "Research that powers *better decisions.*" + quantcase.ai, held to the end | `t10a` 15: "Terminal tells you what to believe. Your diary keeps you honest about why." · `t10b` 180: "Quantcase. Research that powers better decisions." (no caption) |

Planned total: 150+300+360+660+390+150+330+420+540+330 = **3630**. **As built** (29 Oct 2026), timed to the measured VO: 150+360+490+795+445+185+270+390+420+355 = **3860 frames (2:08.7)**; the live values are `SCENES` and each line's `at` in `src/script.ts`, checked by `node scripts/check-vo.mjs`. (T09 "What's changed" was cut: the card is empty on the capture account. T10 keeps its id.)

---

## 6. Project structure

```
src/
  Root.tsx, Film.tsx (TransitionSeries + captions + per-line audio + ducked music)
  theme.ts   (palette, fonts, FRAME, EASE, prog/enter/count)
  data.ts    (screen paths, PTCIL values, element rects in CSS px, capture date)
  script.ts  (VO lines, scene lengths, plan, cue scheduling)
  components/ ProductScreen (display + camera + ScreenHighlight + Lift + Crop + Cursor),
              Display (Privacy, Clicks, ResearchNote), KineticHeadline, Caption, Brand (QCMark, Wordmark), Scene, Tag
  scenes/    T00Open … T10Close
scripts/ voiceover.mjs (--force, --voice=<id>), stills.mjs (bundle once, many stills), master.mjs (loudness)
capture/ Playwright scripts (login, terminal, diary) + state-investor.json (gitignored)
public/  brand/, screens/ (+ README.md), clips/, vo/, music.mp3
```

---

## 7. Quality bar and verification

1. **Typecheck and timing**: `npx tsc`, then the VO overlap check on `scheduleLines(PLAN)`.
2. **Stills**: `node scripts/stills.mjs TerminalExplainer 0.5 <frames…>` at the start, middle and end of every scene, and densely through the T05 flip. Fix text overflow, highlights on the wrong spot, and lifts that don't enlarge.
3. **Privacy check**: in every frame, Raj's name and the book's total value / total investment are blurred (§1c), and no email or broker ID is visible.
4. **Honesty check**: every number on screen and in the VO matches the capture-day MCP and screens; nowhere does the film say technicals change the signal; no Pending placeholder is left.
5. **Build**: `npm run build`. Check the **exit code** and that the MP4's timestamp changed.
6. **ffprobe**: 1920×1080, h264 + aac, frames = composition length, 1:55–2:15. Check for no black frames and −16 LUFS.
7. **Report**: the path, the length and the capture date. Don't claim success until the file exists and passes these checks. Watch it once with sound before sharing.
