# PROMPT — Quantcase AI product film (Remotion)

Build a premium, Apple-style product film for **Quantcase AI** with **Remotion (React + TypeScript)**, using **real captures of the live product**, never mock UI.

Deliver:
- `QuantcaseExplainer`: 1920×1080, 30 fps, **3450 frames (1:55)**.
- `QuantcaseCut60`: 1920×1080, 30 fps, **1800 frames (0:60)**. This is a shorter story, not a sped-up one.
- Both rendered as H.264 MP4 (`--crf=16`), plus review stills.

Work end to end: capture → build → review stills → render → verify with ffprobe.

---

## 0. Inputs

- **Frontend and backend code**: `quantcase-frontend-dev-master/` and `quantcase-backend-master/`. Read them to learn the routes:
  - `/investor/dashboard`
  - `/screener/overview|management|opportunity|deal|technicals?symbol=X`
  - `/dashboard` (Desk)
  - `/wealthos/opportunities`
  - `/basket`
  - `/screener/mutual-funds`
- **Logins** (use only the accounts I provide; never bypass auth):
  - RM account → Desk and Terminal: `<RM_EMAIL>` / `<RM_PASSWORD>`
  - Investor account → `/investor/dashboard`: `<INVESTOR_EMAIL>` / `<INVESTOR_PASSWORD>`
- **`.env` in the project folder**: `ELEVENLABS_API_KEY`, `ELEVENLABS_VOICE_ID`.
  - The project `.env` must win over any key already exported in the shell.
- **Brand assets**: take them from the frontend repo.
  - `public/logos/logo-text-dark.png` is the wordmark.
  - `public/logos/logo-white.svg` is the `[•]` mark.

---

## 1. Capture the real product (Playwright, logged-in sessions)

- **Setup**:
  - Viewport 1920×1080 at **deviceScaleFactor 2**, so zooms stay crisp.
  - Save a storageState per account.
  - Wait for networkidle plus about 4 s, and park the mouse in a corner before each screenshot.
- On Windows Git Bash, run with `MSYS_NO_PATHCONV=1`, otherwise `/paths` get rewritten.
- Avoid `fullPage` screenshots, because sticky elements break. Scroll and take viewport shots instead.
- Record element bounding boxes (CSS px) for every element you will point at, using `boundingBox()`.

Captures (store in `public/screens/` and keep a README mapping each file to its page and scene):

| File | What |
|---|---|
| t-inv-home / t-inv-typing | `/investor/dashboard` empty, and with "PTC" typed and the dropdown open |
| t-inv-mgmt / t-inv-verdict | clicking PTC Industries really lands on **Management**; then click the **Verdict** tab |
| t-ptcil-m / o / d | MOD lens pages (radar plus sub-scores) |
| t-ptcil-tech / t-ptcil-setup | Technicals chart, then scrolled to Rule Engine / Decision Intelligence |
| t-infy-verdict, t-reliance-verdict | overview pages |
| d-sel-INFY/HDFCBANK/RELIANCE | Desk `/dashboard` with that stock selected in Equity Intelligence |
| d-verdict-INFY/HDFCBANK/RELIANCE | after "View X verdict →": the Terminal verdict **panel that slides over Desk** (has "Go to Terminal ↗") |
| d-home, d-opps, d-baskets, t-mf | Desk home, Opportunities, Baskets, Mutual Fund screener |

**Data honesty rules**
- Every number and label on screen must come from a capture. Examples:
  - PTCIL: Buy around ₹24,000; MOD 80; Technical 75; M 76 / O 86 / D 76; Bear/Base/Bull 18/30/40%; Entry 23,000, Stop 21,744, Target 30,081.
  - INFY: Hold above ₹980. HDFCBANK: Hold above ₹682. RELIANCE: Accumulate around ₹1,200.
- Coverage claims must be verified in the app: Stocks, Mutual funds (3,867 funds), Baskets (51 portfolios).
- Skip anything marked confidential, such as Pre-IPO.
- Desk data is a demo book. Tag every Desk scene "Desk · Demo book".
- Put "Research view · Not investment advice" near market data.

---

## 2. Design language: Apple-inspired, minimal, premium

- **Palette** (matches the real product): paper `#F5F3EF`, ink/navy `#142539`, soft grey `#86868B`, gold `#C38B53`, green `#1F7A4D`, rule `#E3DED5`.
- **Headlines**:
  - Inter 600, tracking −0.035em, 60–132 px, two tones (ink + soft grey).
  - Example: "Terminal. *Every company, one verdict.*", where `*…*` is grey.
  - Words resolve from blur(10px), rise 24 px, staggered 4 frames.
- **Display**:
  - The real capture on a minimal screen: thin dark bezel (~0.8% of width), radius 18, long soft shadow, faint glass reflection.
  - No browser chrome. Standard placement: x 310, y 210, width 1300, with the headline centred at y 74 above it.
- **Focus tools** (one idea at a time):
  - *Camera*: eased keyframes (centre + visible width) over the 2× capture.
  - *ScreenHighlight*: soft dark veil plus a thin white halo around a rect. No gold boxes.
  - *Lift*: the real UI region rises off the screen, enlarges crisply, and the rest blurs (backdrop blur 10 px plus a paper tint).
  - *Cursor*: macOS pointer with a soft click ring, eased paths in page coordinates.
- **Motion**:
  - `spring({damping: 200})` and `Easing.bezier(0.16, 1, 0.3, 1)` only. No bounce, spin or glitch.
  - Quiet 15-frame fades between scenes; one lateral slide into MOD.
- **Captions**: Inter 28 px, ink with a soft paper halo, no pill, bottom-centre. Split at sentence or clause boundaries, at most about 70 characters.
- **Determinism**: no `Math.random`; use `random(seed)`.

---

## 3. Signature transition: Terminal ⇄ Desk

The display **flips in 3D (rotateY 180°, perspective 2800, slight scale dip and a breathing floor shadow)** from Terminal to Desk. During the flip, the **shared stock's real verdict card** lifts in front of a blurred screen and stays steady. After the flip it flies down and lands on that stock's card inside Desk.

The reverse runs when "Go to Terminal ↗" is clicked: the Desk panel's verdict lifts, the display flips back, and the card lands on Terminal's verdict card. The headline morphs with the side shown: "Terminal. *What you believe.*" ↔ "Desk. *Where you act on it.*" This must read as **two systems, one integration**.

---

## 4. Voiceover

- **Engine**: ElevenLabs `eleven_multilingual_v2`.
- **Voice**: **Zara – Made for Numbers & Finance** (`pPd9oF6dS3IEotr2Fmhq`; add it from the voice library if it isn't on the account).
- **Settings**: stability 0.55, similarity 0.8, style 0.15, speaker boost on, speed 1.12.
- **Generation**: one MP3 per line (pass previous_text and next_text). Measure each with ffprobe, store frame durations in `vo-durations.json`, then place every line at its cue.
- **Timing**:
  - Captions and visual beats are driven by the same cues, so both cuts stay in sync.
  - Check that no line overlaps the next, and that the last line ends before the logo hold.
- **Pronunciation**: spell acronyms out in the TTS text only (MOD → "M O D", RM → "R M", NPS → "N P S"). Captions keep the normal spelling.
- **Music**: only if `public/music.mp3` exists, at volume 0.12, fading in over 30 frames and out over 45.

---

## 5. Story: full film (frames per scene; each absorbs the 15-frame overlap)

| Scene | Frames | Visual | VO (start frame in scene) |
|---|---|---|---|
| S01 Problem | 330 | Type only: "Every quarter. *Thousands of pages.*" → "Earnings calls. Annual reports. Investor decks." → "One clear *decision.*" settles up as the investor dashboard display rises | 8 "Every quarter, Indian companies publish thousands of pages." · 116 "Earnings calls. Annual reports. Investor decks." · 220 "Quantcase reads all of it, and turns it into one clear decision." |
| S02 Terminal | 450 | Investor dashboard: cursor clicks the dark hero search, types "PTC" (letters revealed one by one, caret), real dropdown, clicks PTC Industries → lands on Management → clicks **Verdict** tab → Lift the verdict card ("Buy around ₹24,000") → Lift "Two engines, one signal" | 15 "This is Terminal. Search any listed company." · 150 "Open it, and you get one underwritten verdict, with the level to act on." · 280 "Two engines drive it: fundamentals, scored as MOD, and technicals." |
| S03 MOD | 640 | Left column: "MOD / Three lenses. *One view.*" with M/O/D rows (letter, name, real score counting up, one question for the active lens). Right: display starting on the real M·O·D tab bar → each lens page with camera on the radar (crossfades in place) → Deal camera to Bear/Base/Bull → end on the verdict page: "MOD 80 → Buy" | 10 "MOD reads every company through three lenses." · 100 "Management. Can leadership deliver what it promises?" · 235 "Opportunity. Is the business in an attractive, defensible market?" · 390 "Deal. Does the potential return justify the price and the risk?" · 548 "Together, they form one underwritten view." |
| S04 Technicals | 330 | "Technicals. *When to act.*" The chart reveals left to right → highlight support/resistance → chart level labels → crossfade to the setup view → Lift Swing/Positional/Investor + Entry/Stop/Target | 10 "Then technicals set the timing." · 80 "Support, resistance and trend, read from the real chart." · 205 "With entry, stop and target for the way you invest." |
| S05 Coverage | 160 | "Coverage. *In one place.*" Three small displays: Stocks, Mutual funds (3,867 funds screened), Baskets (51 ready-made portfolios) | 10 "Stocks, mutual funds and ready-made baskets. All in one place." |
| S06 Terminal ⇄ Desk | 620 | INFY verdict lifts (34–70) → **flip** to Desk (104–162) → card lands on INFY → highlight Equity Intelligence → cursor clicks View INFY verdict (panel slides over Desk) → close → select HDFCBANK → its panel → select RELIANCE → its panel. A stack on the blurred backdrop collects "INFY Hold above ₹980 / HDFCBANK Hold above ₹682 / RELIANCE Accumulate around ₹1,200" → click **Go to Terminal ↗** (512) → **reverse flip** (522–582) → Reliance verdict lands in Terminal | 10 "Research is half the job. The client is the other half." · 126 "That's Desk, where RMs run their book. And it's wired straight into Terminal." · 276 "Pick any stock in the book, and its Terminal verdict opens right inside Desk." · 438 "Every stock. Its own verdict." · 518 "One click, and you are back in Terminal for the full research." |
| S07a Brief | 170 | "Every morning. *Who needs you.*" Desk home → Lift "Book up 3.0% this week. Three clients need you today." plus the Needs-you strip | 10 "Every morning, Desk tells an RM who needs a conversation, and why." |
| S07b Heartbeat | 160 | "The whole book. *At a glance.*" Camera into RM Heartbeat (₹23.1 Cr, 4 flagged) | 10 "RM Heartbeat shows the whole book at a glance, with every drift flagged." |
| S07c Opportunities | 230 | "What clients ask. *Surfaced.*" Highlight the header → Lift Priya Venkat's "Client asked · NPS" card | 10 "Opportunities surfaces what clients ask for. Priya asked about NPS, and Desk flagged it." |
| S08 Close | 360 | Terminal + Desk displays side by side → "Terminal decides *what you believe.* / Desk helps you *act on it.*" → clear → the `[•]` mark draws on → real wordmark → "Research that powers *better advice.*" + quantcase.ai, held to the end | 15 "Terminal decides what you believe. Desk helps you act on it." · 175 "Quantcase. Research that powers better advice." |

Total: 330+450+640+330+160+620+170+160+230+360 = **3450**.

## 6. 60-second cut (same components, cue-driven)

| Scene | Frames | Content |
|---|---|---|
| S01 short | 180 | Starts at frame 150 of S01; line 3 at 40 |
| S02 | 390 | Lines 1–2 |
| S03 short | 450 | M/O/D at 15 / 145 / 292; no unified ending |
| S06 short | 285 | Starts at frame 228 of S06: the per-stock verdict montage; line 3 at 30 |
| S07c | 240 | |
| S08 | 255 | Lines at 10 / 140 |

Total: **1800**.

---

## 7. Project structure

```
src/
  Root.tsx, Film.tsx (TransitionSeries + captions + per-line audio)
  QuantcaseExplainer.tsx, QuantcaseCut60.tsx
  theme.ts   (palette, fonts, FRAME, EASE, prog/enter/count)
  data.ts    (all screen paths, verified values, element rects in capture px)
  script.ts  (VO lines, scene lengths, both plans, cue scheduling)
  components/ ProductScreen (display + camera + ScreenHighlight + Lift + Crop + Cursor),
              KineticHeadline, Caption, Brand (QCMark, Wordmark), Scene
  scenes/    S01Problem … S08Close
scripts/ voiceover.mjs (--force, --voice=<id>), stills.mjs (bundle once, many stills)
capture/ Playwright scripts (login, grab, interactions, desk-stocks)
```

## 8. Quality bar and verification

- Review contact sheets of stills at the start, middle and end of every scene, and densely through the flips. Fix text overflow, highlights on the wrong spot, and lifts that don't enlarge (lift narrow regions only).
- Typecheck with `npx tsc` before every render.
- Run an overlap check on the VO schedule.
- Render:

  ```
  npx remotion render QuantcaseExplainer out/quantcase-explainer.mp4 --codec=h264 --crf=16
  npx remotion render QuantcaseCut60 out/quantcase-60s.mp4 --codec=h264 --crf=16
  ```

- Verify with ffprobe: 1920×1080, h264 + aac, 115.0 s and 60.0 s. Report the actual paths.
- Don't claim success until the files exist and pass these checks. Watch both films at normal speed with sound before sharing.
