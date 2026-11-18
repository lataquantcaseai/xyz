# PROMPT: Quantcase Enterprise for research firms, the pitch film (Remotion)

Build a premium, Apple-style explainer for **Quantcase Enterprise** aimed at a **stock-recommendation firm**: a SEBI-registered research house where **hundreds of Research Analysts (RAs)** each cover a set of stocks and serve their own book of **clients** (subscribers who receive and act on the calls). It works as a pitch deck in film form: clear, deep, and easy to follow once.

The pitch: Quantcase Enterprise is the **MCP layer** that connects the firm's existing databases (the call log, the client and subscription database, the compliance records) and **the Quantcase terminal's research** to the AI assistant each RA already uses (Claude, ChatGPT or another model). Nothing is replaced. The RA's job (deciding, updating and explaining calls to hundreds of clients) becomes one conversation.

The film follows one RA, **Ishaan**, through one results-day morning, lived twice:
1. **The problem**: his morning across the call log, the client database, the terminal, filings, Excel and the compliance sheet; the signals that slip; a generic AI answer.
2. **The answer**: the same morning as **one Claude chat**. The pre-market brief of open calls → one stock in full (his call, then the Quantcase view and technicals) → which clients it affects → the call update, drafted with sources and disclosures, approved by him → client questions answered consistently. Then a before/after recap.
3. **The firm**: the same layer under every RA, up to the **Head of Research**: open calls across the firm, calls past their stop with no update, and analysts who disagree on the same stock.
4. **The fit**: how it connects to the systems they already have, who controls the data, and that nothing reaches a client without the RA's approval. Then the close.

This is a standalone project in its own folder, `quantcase-ra-enterprise/`. It shares nothing at runtime with the other films. **Start by copying the scaffold from `../quantcase-agent-bajaj/`**: `theme.ts`, `components/` (Scene, Caption, KineticHeadline, Brand, Tag, ChatParts, Props, Motion), the patterns in `scenes/ChatScene.tsx` (one continuous conversation), `scenes/LeaderChatScene.tsx` (leadership chat), `scenes/DiagramScene.tsx` (architecture + control), and all of `scripts/` (voiceover, check-vo, check-pron, stills, master with the speed argument), plus `public/music.mp3`, `public/brand/`, `public/sfx/` and `.env`. Then rename and rewrite. Don't import across folders, and don't modify any other folder.

Deliver:
- `QuantcaseRAEnterprise`: 1920×1080, 30 fps, about **9440 frames (5:15) at normal speed** on estimated pace. Let the measured voiceover set the final length. Don't speed up the chat scenes to save time.
- **Delivered at 1.25× speed** (about 4:12), exactly as in the Bajaj film: the composition is authored and timed at normal speed; `npm run build` renders it, then `scripts/master.mjs … 1.25` re-times video with `setpts` (kept at 30 fps) and audio with `atempo` (pitch kept), then the loudness master (−16 LUFS / −1.5 dBTP). Never pre-speed the VO.
- H.264 `--crf=16`. Also deliver review stills.

Work end to end: live Quantcase data → mock-up data → mock-up components → VO → scenes → review stills → render → verify with ffprobe.

---

## 0. Inputs and facts

- **Scaffold and components**: from `../quantcase-agent-bajaj/` (above). Its `PROMPT.md` and `PROMPT-v2.md` are the reference for every design decision this prompt does not restate.
- **How the terminal works**: `../terminal-explainer/PROMPT.md` §0 (from the backend). The film must not contradict it.
- **Live Quantcase data**: the Quantcase MCP on build day (`search_companies`, `get_company_brief`, `get_pillar_analysis`, `get_score_history`, `get_technicals`, `search_signals`, `screen_companies`). Record every live value with the date in `src/data.ts`.
- **Brand**: `Wordmark` and `QCMark` in `src/components/Brand.tsx`.

### 0a. What is true about the Quantcase terminal (the film must not contradict this)

- Four layers: **L1** facts from filings, annual reports, investor decks and earnings calls → **L2** 10 lenses → **L3** 3 pillars → **L4** the decision brief.
- **MOD** = 40% Management + 40% Opportunity + 20% Deal; scores 0–100, universe-normalised (50 ≈ median).
- **The signal is rated from MOD alone**: BUY ≥ 70, ACCUMULATE 60–69, HOLD 46–59, REDUCE 36–45, SELL < 36. **Technicals shape only the action line and the trigger level, never the signal.** Never imply otherwise.
- **Technicals**: score and grade, trend / momentum / volatility / structure, support and resistance, and a trade plan per horizon (Swing 0–3 m, Positional 3–6 m, Investor 6 m+) with entry, stop and targets. Refreshed daily.
- **Evidence**: `search_signals` returns the source passage (filing or call) behind a finding. This is what lets every line in a drafted note carry a source.
- Coverage is **NSE-listed Indian equities** only.

### 0b. What is assumed about the client firm (all mock-up; nothing is named)

- The film never names a client firm, its products, plans or systems. On screen and in the VO they are generic: "your firm", "your call log", "your client database", "your compliance records".
- **Call log / recommendation database**: every call the firm has issued: stock, direction, entry, stop-loss, targets, horizon, analyst, rationale, date, status (open / target hit / stopped out / closed), and which clients received it.
- **Client and subscription database**: clients, their plan, risk profile, which calls they received and whether they acted, and their questions to the desk (generic "client messages", **no WhatsApp or other app branding**).
- **Compliance records**: disclosures (analyst and firm holdings, conflicts), approvals, and the record of what was sent to whom and when.
- The current Quantcase connector has **no access** to any client firm's data. Everything on the firm side is a mock-up (§1).

### 0c. Generic tool names (mono, used in tool rows)

- Firm side: `calls.open`, `calls.history`, `calls.recipients`, `clients.book`, `clients.risk_profiles`, `clients.messages`, `compliance.disclosures`, `compliance.approvals`, `market.prices`
- Quantcase side: `quantcase.get_company_brief`, `quantcase.get_pillar_analysis`, `quantcase.get_score_history`, `quantcase.get_technicals`, `quantcase.search_signals`, `quantcase.screen_companies`
- Leadership: `calls.firm_summary`, `calls.conflicts`, `analysts.activity`
- Output: `quantcase.call_update_pdf`

Source tags (`Src`): `Your call log`, `Client database`, `Compliance records`, `Market data`, `Quantcase`, `Quantcase · Terminal`, `Quantcase · Filing`.

---

## 1. Honesty rules for mock-ups

- Every chat screen is a **designed mock-up built in React**, not a capture. Put the grey tag **"Illustrative data"** on the display for every frame a mock-up is visible.
- **All people are fictional**: Ishaan, the Head of Research, every client and every other analyst. Use only the names and numbers in §3. No real client, employee or figure.
- **Real stocks, real Quantcase values.** Every signal, MOD, pillar score, score change, technical level and evidence quote for a real company is **pulled live on build day**, recorded with the date in `src/data.ts`, and shown unchanged. Put **"Research view · Not investment advice"** on every frame that shows one.
- **The firm's calls on real stocks are fictional records**, so their levels must stay plausible against the live price: set each call's entry, stop and targets on build day **from the live price** so that the story holds (the stop really is above today's price for the breached call, the target really is below it for the target-hit call). Record them in `src/data.ts → CALLS` with the price and date they were derived from.
- **The firm's call and Quantcase are complementary, never rivals.** The RA's own call always appears **first**, with its own block and source tag. Quantcase adds evidence and a second, scored angle. Never say or show that Quantcase is "right" and the RA "wrong". A score change prompts a **review**, and the decision stays with the RA.
- **Nothing goes to clients automatically.** Every draft is labelled "Draft", every send passes "Your approval" and then compliance. Never show the AI publishing a call.
- **No regulatory claims.** Don't cite SEBI rules or clauses, and don't say "compliant" or "SEBI-approved". The film says what the layer does: scoped, logged, masked, approved.
- **No performance claims**: no hit rates, returns, accuracy, time saved or response times. Leadership tiles show counts of work (open calls, updates pending), never performance.
- **Claude**: plain Inter text, no Anthropic logo, no pixel copy of the app. Check Claude's current help docs for scheduled-task wording before building R07.

---

## 2. Design language (identical to the other films)

Use §2 of `../quantcase-agent-bajaj/PROMPT.md` unchanged: palette (paper `#F5F3EF`, ink `#142539`, soft grey `#86868B`, gold `#C38B53`, green `#1F7A4D`, red `#B4463C`, rule `#E3DED5`), two-tone kinetic headlines, bezel display, Camera / ScreenHighlight / Lift, `spring({damping: 200})` and `Easing.bezier(0.16, 1, 0.3, 1)` only, 15-frame fades between groups, no fades inside the chat, captions Inter 28 px bottom-centre, `random(seed)` only.

The chat window is the Bajaj `ChatWindow` (960 px logical, 1.5× on a 1440 × 828 display at x 240, y 168): header "Claude", window label at right ("Morning brief" for Ishaan, "Research desk" for the Head of Research), composer chip "Quantcase Enterprise" with a green dot. Client IDs, phone numbers and PANs are always masked (`Client ••••7731`, `+91 ••••• ••345`).

---

## 3. Mock-up designs and data

### 3a. Ishaan's coverage (fictional except where marked live)

- **Ishaan Rao · Research Analyst · Auto & auto ancillaries.** Covers 18 stocks; **340 clients** on his calls; 11 open calls.
- **Hero stock: CEAT.** On 12 Nov 2026 its Quantcase MOD moved **59 → 48** between FY2026 Q4 and FY2027 Q1 (Hold in both). **Re-pull on build day.** If CEAT no longer shows a meaningful move, pick the auto / auto-ancillary stock with the largest MOD drop from `get_score_history`, and update every line that names it.
- **The two other brief stocks**: choose on build day from auto / auto ancillaries (for example Apollo Tyres, Balkrishna Industries, Sona BLW, Bharat Forge, Exide): one whose price lets a **breached stop** be plausible, one with a plausible **Target 1 reached**. Real names, live Quantcase values, fictional call levels (§1).

### 3b. The pre-market brief (`BriefList`, scene R07)

Divider "Tue 17 Nov · 8:30 am". Grey label "Scheduled task · Morning brief". Tool rows: `calls.open`, `market.prices`, `quantcase.get_score_history`, `clients.messages`, `compliance.disclosures`. Heading **Morning brief · Tuesday, 17 November**, subline "5 open calls need a decision today."

| # | Stock | Reason line | Chip | Source |
|---|---|---|---|---|
| 1 | [Stock A] | Closed below your stop-loss of ₹[x] yesterday | Stop-loss (red) | Your call log · Market data |
| 2 | [Stock B] | Target 1 of ₹[y] reached; no exit note sent | Target (green) | Your call log · Market data |
| 3 | CEAT | Results today; Quantcase score fell 59 → 48 this quarter | Review (gold) | Quantcase |
| 4 | CEAT | 37 client questions since Friday | Questions (ink) | Client database |
| 5 | — | Monthly holdings disclosure due Friday | Disclosure (gold) | Compliance records |

Footer under "Across your clients": "212 of your clients hold a call that needs an update today."

### 3c. One stock in full (scene R08)

RA message: **"Where does CEAT stand?"** Tool rows: `calls.history`, `quantcase.get_company_brief`, `quantcase.get_pillar_analysis`, `quantcase.get_score_history`, `quantcase.get_technicals`, `quantcase.search_signals`.

- **Block 1 · YOUR CALL** (`Your call log`, shown first): BUY · issued [date] · entry ₹[a] · stop ₹[b] · target ₹[c] · horizon Positional · status Open. His rationale in italics, one fictional sentence about the original thesis. Clients: 212.
- **Block 2 · QUANTCASE VIEW** (`Quantcase · Terminal`): live signal chip, MOD, three pillar bars (Management · Opportunity · Deal), a two-point line 59 → 48, "What moved" (the pillar and lens with the largest live drop), and one **evidence quote** from `search_signals` with its source (`Quantcase · Filing`, document and date). All live.
- **Block 3 · TECHNICALS** (`Quantcase · Terminal`): live trend and grade, support and resistance, and the Positional trade plan levels. All live.

### 3d. Who it affects (scene R09)

RA message: **"Which of my clients are in this call?"** Tool rows: `calls.recipients`, `clients.book`, `clients.risk_profiles`, `clients.messages`.

Summary line: "212 clients received this call · 168 acted on it · 44 did not." A small table by plan (generic plan names): Core 96 · Plus 74 · Starter 42 (sum 212), and a risk-profile strip: Conservative 31 · Moderate 118 · Aggressive 63 (sum 212). A last row: "37 open questions · oldest 4 days" (`Client database`). Client identifiers masked.

### 3e. The update, drafted and approved (scene R10)

RA message: **"Draft an update for these clients."** Tool rows: `calls.history`, `quantcase.search_signals`, `quantcase.get_technicals`, `compliance.disclosures`, `quantcase.call_update_pdf`.

A document card **"CEAT · Call update"** with a grey **Draft** pill. Sections, each line ending in its source tag:
1. **What changed**: score move and what moved (`Quantcase`), the evidence quote (`Quantcase · Filing`).
2. **Your view**: "Status: Under review. Levels to be confirmed by the analyst." (`Your call log`). The draft never sets new levels itself.
3. **Today's levels for reference**: support / resistance (`Quantcase · Terminal`).
4. **Disclosures**: "Analyst holding: None · Firm holding: as per register" (`Compliance records`), auto-attached.

File chip `CEAT-call-update.pdf · PDF · 2 pages`. Then the pointer clicks **Approve** → the pill turns "Approved by Ishaan · 9:12 am" → a second line "Sent to compliance review" (`Compliance records`). Nothing says "sent to clients" in this scene.

### 3f. Client questions (scene R11)

RA message: **"Draft replies to the 37 questions."** Tool rows: `clients.messages`, `calls.recipients`.

"37 questions · 3 themes": three cards, each with the theme, the count and one short reply consistent with the approved note:
1. "Should I still hold?" · 21 questions
2. "Why did the score drop?" · 11 questions
3. "I didn't buy yet. Should I?" · 5 questions (21 + 11 + 5 = 37)

Footer: "Replies queued for your review. They follow the approved update." Each card has a quiet "Review" button; no "Send all".

### 3g. Recap (scene R12)

Two cards. "Before", greyed: the clock, "Six systems open", "Calls left stale", "Questions waiting". "With Quantcase Enterprise", five green ticks as the VO names them: The day's calls, in order · One stock, in full · Who it affects · The update, with sources · Every client, the same answer.

### 3h. Head of Research (scenes R13–R14)

- **R13**: the floor of forty chat tiles from the Bajaj A17 (Ishaan's with a gold border) over the navy Quantcase Enterprise bar.
- **R14** chat, new conversation "Tue 17 Nov · 10:00 am", tag "Devika · Head of Research", green pill "Access: Head of Research · whole firm". She types **"Which calls need attention across the firm today?"** Tool rows `calls.firm_summary`, `calls.conflicts`, `analysts.activity`, `quantcase.screen_companies`.
  - KPI tiles (counts of work only): Analysts **220** · Open calls **1,940** · Clients **41,500** · Updates pending **186**.
  - **Needs attention**: (1) "63 calls closed below their stop-loss with no update for 2+ days" · Stale (red) · `Your call log · Market data`; (2) "29 open BUY calls on stocks whose Quantcase score fell this quarter" · Review (gold) · `Quantcase · Your call log` (re-derive the count from `screen_companies` / `get_score_history` on build day, or keep it fictional and say so in `data.ts`); (3) "4 stocks where two analysts hold opposite calls" · Conflict (ink) · `Your call log`.
  - Drill: "Show me the conflicts." A table of the four stocks, each with two analysts, their direction and the clients who received both calls. Then one card: the largest conflict, "140 clients received both calls", with "Suggested: take it to the research committee this week."

### 3i. Architecture and control (scenes R15–R16)

As Bajaj §4c, with these nodes:
- **Left "Your firm"**: "Your call log" (Calls · Levels · Rationale) · "Your client database" (Plans · Risk profiles · Questions) · "Your compliance records" (Disclosures · Approvals · Audit).
- **Centre**: "[•] Quantcase Enterprise" / mono "MCP layer". Joining from below: **"Quantcase terminal"** with "MOD · Technicals · Evidence from filings".
- **Right "Assistants"**: Claude · ChatGPT · dashed "Your next model".
- **R16 labels** on the centre node, one per VO clause: "Scoped to each analyst" · "Every request logged" · "Client data masked" · "Nothing sent without approval". Then the blocked request: a query for another analyst's clients bounces off with a red "Not in scope" tag, and a three-line audit log ticks up ("09:12 · ishaan · compliance.approvals · approved").

---

## 4. Signature moments

- **One continuous conversation (R07 → R11)**: one tall layout, five camera passes, no fades, only the headline changes (Bajaj §4a).
- **The problems come back, solved**: the toasts from R03 reappear as the reason chips in R07 in the same order and wording; "Client exited on their own" never appears again; the clock from R02 collapses at the end of R10.
- **The RA stays the author**: in R10 his click on Approve is the only thing that changes the draft's status. Make it the clearest click in the film.

---

## 5. Voiceover

- As Bajaj §5: ElevenLabs `eleven_v4`, voice Zara, same settings and dictionary; `npm run vo`, `src/vo-durations.json`, `npm run check`; at least 14 frames between lines; the last line ends at least 90 frames before the end; music 0.12 ducked to 0.07.
- **Pronunciation** (TTS text only): RA → "R A", RAs → "R As", MCP → "M C P", AI → "A I", PDF → "P D F", MOD → "mod", ChatGPT → "Chat G P T", CEAT → check the take ("see-at"); verify with `scripts/check-pron.mjs`. No crore or rupee amounts are spoken.

---

## 6. Story (frames on estimated pace; re-time from the measured VO)

Grey headline words are marked `*…*`. `src/script.ts` is the source of truth for the lines once built.

| Scene | Frames | Headline and visual | VO |
|---|---|---|---|
| R01 Meet Ishaan | 260 | "18 stocks. *340 clients.*" Type only; tag "Ishaan · Research Analyst". | "Meet Ishaan, a research analyst." · "He covers eighteen stocks, and three hundred and forty clients act on his calls." |
| R02 Results morning | 480 | "One call. *Six systems.*" Generic windows stack (Call log · Client database · Terminal · Filings · Excel model · Compliance sheet). Caption "The analyst is the *integration layer.*" Then the clock fills with no number. | "This morning, CEAT reports results, two of his calls have moved, and client questions have already started." · "The answers sit in separate systems: the call log, the client database, the terminal, the model in Excel." · "Updating one call takes most of the morning." |
| R03 What slips | 270 | "What gets missed. *Every day.*" Toasts drift past: "Stop-loss breached", "Target 1 reached · no exit note", "37 client questions", "Disclosure due". Last lands red: "Client exited on their own". | "Meanwhile, things slip: a stop-loss breached, a target hit with no exit note, clients still waiting for an answer." |
| R04 Generic AI | 450 | "Generic in. *Generic out.*" Unbranded "AI assistant" card. He types "Should my clients still hold CEAT?" Grey reply: "Consider the company's fundamentals, recent results and your risk tolerance…" Chips: No calls · No clients · No research. | "So he tries a general AI assistant. It's fast, and generic." · "It has never seen your calls, your clients or your research. Without context, it can only guess." |
| R05 Missing layer | 230 | "Not a data problem. *A missing layer.*" Ten tiles dim; dashed bar draws on with the gold dot. | "Your firm already has the data. What's missing is the layer that connects it to the analyst." |
| R06 Quantcase Enterprise | 250 | "Quantcase Enterprise. *One place to ask.*" Tiles tuck behind the composer; chips Claude · ChatGPT · Others. | "Quantcase Enterprise is that layer." · "Same analyst. Same morning. Let's run it again." |
| R07 Morning brief | 950 | "8:30 am. *Before the bell.*" §3b. Rows lit as named; footer "212 of your clients…". | "At eight-thirty, before the market opens, his brief is already waiting in Claude: every open call that needs a decision today." · "A stop-loss breached. A target reached. Results today, on a stock whose score has dropped. Questions waiting. A disclosure due." · "Across his clients, two hundred and twelve hold a call that needs an update." · "His day has an order before the bell." |
| R08 One stock in full | 1000 | "One stock. *The full picture.*" §3c. Blocks lift in turn: Your call → Quantcase view → Technicals; the evidence quote lifts on "the filing it came from". | "In the same chat, he asks where CEAT stands." · "His own call comes first: when he made it, the levels, and the reason he wrote down." · "Then the Quantcase view from the terminal: the scores behind it, what moved this quarter, and the filing it came from." · "And the technical picture: the trend, support, and today's levels." |
| R09 Who it affects | 700 | "One call. *Every client in it.*" §3d. | "Then: who does this affect? Two hundred and twelve clients received the call. Most acted on it; some haven't." · "Each one is grouped by plan and risk profile, and thirty-seven questions are already waiting." |
| R10 The update | 900 | "Drafted with sources. *Approved by him.*" §3e. Draft → Approve click → compliance. Clock returns and collapses. | "Then he asks for an update. It drafts the note from his call, the new evidence and today's levels, and every line shows its source." · "The disclosures come from your compliance records, already attached." · "Nothing goes out until he approves it, and the approval is logged." |
| R11 Client questions | 600 | "Thirty-seven questions. *One view.*" §3f. | "Thirty-seven client questions become three answers, each consistent with the update he just approved." · "Every client hears the same view, and he reviews it before it goes." |
| R12 Recap | 330 | "One conversation. *Every client covered.*" §3g. | "The day's calls in order, one stock in full, who it affects, the update with sources, and one answer for every client. One conversation, in the tool he already uses." |
| R13 The whole firm | 360 | "One layer. *Every analyst.*" §3h floor of tiles. | "And Ishaan is one analyst. The same layer runs under every analyst in your firm, all the way up to the head of research." |
| R14 Head of Research | 900 | "The whole desk. *One question.*" §3h chat: tiles, needs attention, conflicts drill-down. | "Devika runs research. Her access is scoped to her role: every analyst, every open call." · "She asks which calls need attention: stops breached with no update, scores that have fallen under open buys, and analysts who disagree." · "One more question, and the conflicts are on the table, with every client who received both calls." |
| R15 How it connects | 880 | "Your systems. *Untouched.*" §3i diagram; dot carries question out and answer back; tool names fan out. Morph to "No migration. *No new dashboard.*" | "Underneath, nothing is replaced. Your call log, your client database and your compliance records stay exactly where they are." · "Quantcase Enterprise sits in between as an MCP layer. Each system becomes a tool the assistant can call." · "The Quantcase terminal adds its research: scores, technicals, and the evidence behind them." · "And it works with Claude, ChatGPT, or the model you choose next." |
| R16 Control | 480 | "Your data. *Your rules.*" §3i labels, blocked request, audit log. | "Each analyst sees only their own clients. Every request is logged, and client data can be masked before it reaches the assistant." · "And nothing reaches a client until the analyst approves it." |
| R17 Close | 400 | "Not another tool. *Not another dashboard.*" Mark draws on, "Quantcase Enterprise", tagline "*Research, connected to* every call and every client.", wordmark and quantcase.ai. | "Not another tool. Not another dashboard. Research, connected to every call and every client." · "Quantcase Enterprise." |

Total: 260+480+270+450+230+250+950+1000+700+900+600+330+360+900+880+480+400 = **9440 frames (5:15) at normal speed, about 4:12 delivered at 1.25×**, on estimated pace.

- Groups for `Film.tsx`: R01–R06 single scenes · **R07–R11 one `ChatScene`** · R12 · R13 · R14 (`LeaderChatScene`) · **R15–R16 one `DiagramScene`** · R17.
- Shorter cut (about 3:45 delivered): drop R03, R12 and R13, in that order. Never take time from R07–R11.

---

## 7. Project structure (all inside `quantcase-ra-enterprise/`)

```
PROMPT.md
package.json, tsconfig.json, remotion.config.ts, .env
src/
  index.ts, Root.tsx, Film.tsx, theme.ts, script.ts, data.ts, vo-durations.json
  components/  Scene, Caption, KineticHeadline, Brand, Tag, ChatParts, Props, Motion
  scenes/      R01Ishaan, R02Systems, R03Slips, R04Generic, R05Diagnosis, R06Enterprise,
               ChatScene (R07–R11), R12Recap, R13Firm, LeaderChatScene (R14),
               DiagramScene (R15–R16), R17Close
public/  vo/, music.mp3, brand/, sfx/
scripts/ voiceover.mjs, check-vo.mjs, check-pron.mjs, stills.mjs, master.mjs
out/     renders (git-ignored)
```

---

## 8. Quality bar and verification

- Contact sheets at the start, middle and end of every scene, dense through R07–R11 and R14. Fix overflow, clipped rows, wrong highlights.
- "Illustrative data" on every mock-up frame; "Research view · Not investment advice" on every frame with a Quantcase score, signal or level.
- Every live value matches the MCP pull recorded in `src/data.ts` that day; every call level is consistent with the live price it was derived from.
- Sums hold: 96 + 74 + 42 = 212; 31 + 118 + 63 = 212; 168 + 44 = 212; 21 + 11 + 5 = 37; 212 ≤ 340; the 37 questions and 212 clients match in R03, R07, R09, R10 and R11.
- On every frame where the RA's call and Quantcase appear together, the RA's call is first, never dimmed and never contradicted.
- No frame shows a call being sent to clients without "Approved"; no regulatory or performance claim anywhere.
- No real client, real employee, firm name, plan name, third-party logo or app brand (WhatsApp, Excel logo) anywhere; "Excel model" is plain text.
- `npm run check` before every render; render with `npm run build`; verify with ffprobe (1920×1080, h264 + aac, duration = frames / 30 / 1.25). Report the path and length. Watch it once with sound at delivered speed before sharing.

---

## 9. Open for review before production

1. **Clients or subscribers?** The film says "clients". If the firm calls them subscribers, change the VO and tags together.
2. **Personas**: Ishaan Rao (RA, auto & auto ancillaries) and Devika (Head of Research) are fictional. The firm figures (220 analysts, 41,500 clients, 1,940 open calls) are illustrative and sized to "hundreds of RAs".
3. **Capabilities to confirm** before promising them on screen: (a) per-analyst scoping of the client database through the layer; (b) the draft update and replies come back to the RA for approval and then to compliance, never sent directly; (c) the Head of Research can see conflicting calls across analysts.
4. **Approval flow**: R10 shows RA approval → compliance review. If the firm's flow is different (for example, compliance first), change §3e and the R10 VO together.
5. **Hero stock**: CEAT, if its score move still holds on build day; otherwise the auto-ancillary stock with the largest live MOD drop.
