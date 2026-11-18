# PROMPT: Quantcase Enterprise, the pitch film (Remotion)

Build a premium, Apple-style explainer for **Quantcase Enterprise** (working title). It was first made for a **Bajaj Capital** pitch, but **nothing on screen or in the voiceover names Bajaj Capital or its systems** (§0a), so the same film works for any wealth firm. It works as a pitch deck in film form: clear, deep, and easy to follow once.

The pitch: Quantcase is the **infrastructure layer** that connects a wealth firm's existing tools and databases to the AI assistant their RMs already use (Claude, ChatGPT or another model), through an **MCP layer** in between. Nothing is replaced.

The film follows one RM, **Ananya**, through one morning, lived twice:
1. **The problem**: the film opens directly on Ananya ("Meet Ananya, a senior RM"), then her morning across multiple logins, the signals she misses, and a generic AI answer.
2. **The answer**: the same morning as **a single Claude chat**. The scheduled daily brief, already waiting at 9 am → one client in full → what changed and deep research → talking points → product fit. Then a before/after recap.
3. **The fit**: how it connects to the systems they already have, who controls the data, and the same layer under the whole firm.

Draft 3 (12 Nov 2026) merged in the "QuantCase Enterprise launch video" script: the named RM, the generic-AI pain, the market event in the brief, the what-changed card, product fit, the recap and the firm-wide close. Three things from that script were deliberately **not** taken: WhatsApp delivery (the brief stays a Claude scheduled task), "your data stays in your walls" (the film says data is scoped, logged and masked in the Quantcase layer), and a suitability tick (the cards show "Risk profile: Moderate" and "Suitability to be confirmed by the RM"). The opening hook (A01, "Every system. *Disconnected.*") was later cut, on 12 Nov 2026: the architecture diagram (A15) already explains how Quantcase Enterprise connects, so the film starts on Ananya.

This is a standalone project in its own folder, `quantcase-agent-bajaj/`. It shares nothing at runtime with the other films. Its `theme.ts`, shared components and scripts were copied from `terminal-explainer/`. Don't import across folders, and don't modify any other folder.

Deliver:
- `QuantcaseEnterprise`: 1920×1080, 30 fps, about **9290 frames (5:10)**. Let the measured voiceover set the final length.  Don't speed up the chat scenes to save time.
- **Delivered at 1.25× speed.** The composition is built and timed at normal speed (about 5:10). `npm run build` renders it, then `scripts/master.mjs … 1.25` speeds the whole film up: video re-timed with `setpts` and kept at 30 fps, audio with `atempo` (voice keeps its pitch), then the loudness master. The delivered film is about four minutes. Keep authoring every timing at normal speed; never pre-speed the VO.
- Built with `npm run build`: H.264 `--crf=16`, then `scripts/master.mjs` to −16 LUFS / −1.5 dBTP. Also deliver review stills.

Work end to end: mock-up data → mock-up components → VO → scenes → review stills → render → verify with ffprobe.

---

## 0. Inputs and facts

- **Already in place**: the scaffold, `src/script.ts` (all VO lines, scene lengths on estimated pace, storyboard notes in `BOARDS`), `src/scenes/Board.tsx` (animatic placeholder for every scene), `scripts/` (voiceover, check-vo, stills, master), `public/music.mp3`, `public/brand/wordmark.png`, and `.env` with the ElevenLabs keys. `npm run dev` plays the animatic.
- **Copy when needed** from `../terminal-explainer/src/components/`: `Display.tsx` (bezel screen) and the Camera, ScreenHighlight and Lift logic in `ProductScreen.tsx`. Copy `McpDiagram.tsx` from `../quantcase-claude-connect/` as the starting point for A15.
- **Brand**: `Wordmark` and `QCMark` in `src/components/Brand.tsx`.
- **Live Quantcase data**: use the Quantcase MCP (`get_company_brief`, `get_score_history`) on build day for the four real stocks in §3e.

### 0a. Generic naming (12 Nov 2026)

The film never names the client firm or its products. On screen and in the VO:
- Bajaj Capital → "your firm" ("With your firm", "Household with your firm", "Matched to your product shelf", diagram label "YOUR FIRM").
- Ameya → "your existing CRM" (VO, diagram node), shortened to `Your CRM` / `CRM · Account Aggregator` in source tags and `crm.*` in tool names.
- NGEN → "your existing research tool" (VO, diagram node), shortened to `Your research tool` / `Research tool` in tags and column heads and `research.fund_view` as the tool name.

### What is true about the client's systems (the film must not contradict this)

- **The existing CRM** (Ameya at Bajaj Capital) is a unified CRM platform with an **Account Aggregator** built in, which is how held-away assets (for example a deposit at another bank) are known.
- **The existing research tool** (NGEN at Bajaj Capital) is what the RMs use today for **mutual fund research**.
- Most RMs already have a **personal Claude or ChatGPT** account. That is fine for this design, because access scoping, logging and **data masking** happen in the Quantcase MCP layer, not in the assistant.
- **Quantcase's own research is ground-up**: it covers Indian equities, and because it already holds research on the underlying instruments, it also covers **mutual funds and SIFs** by looking through to what each fund holds.
- **The existing research tool and Quantcase are shown as complementary, never as rivals.** The research tool is the fund research the RMs already trust: it always appears **first**, keeps its own column and source tag, and is never corrected or contradicted on screen. Quantcase adds a second angle (the look-through to holdings). Never say or imply that Quantcase replaces the research tool or is better than it.
- The current Quantcase connector has **no access** to the client's data. Everything on the client side is a mock-up (§1).

---

## 1. Honesty rules for mock-ups

The other films use real captures only. This one cannot, so the rules change:

- Every chat screen is a **designed mock-up built in React**, not a capture. Put a small grey tag **"Illustrative data"** on the display for every frame a mock-up is visible (`Tag` component, top-left above the display).
- **All clients are fictional.** Use only the names and numbers in §3. Don't use a real client, employee or figure.
- **No invented facts about real things**:
  - Mutual funds appear under **generic category names** ("Large Cap Fund", "Flexi Cap Fund"). No AMC names, no real scheme names, no star ratings.
  - The four stocks in §3e are real companies, so their signal, MOD score and pillar scores must be **pulled live from the Quantcase MCP on build day**, recorded with the date in `src/data.ts`, and shown unchanged. Put **"Research view · Not investment advice"** beside them.
- **Claude**: write "Claude" as plain Inter text. Don't recreate or animate Anthropic's logo, and don't copy the Claude app pixel for pixel. The window should read as "a Claude chat" through layout and tone only (§3a). Before building A08, check Claude's current help docs for how scheduled tasks are named and confirmed, and use that wording on the task card.
- Don't show any client firm's name or logo, or any CRM or research-tool screen. Their systems appear as **plain text nodes** only.
- No performance claims that weren't given: don't put response times, accuracy figures or RM counts on screen.

---

## 2. Design language (identical to the other films)

- **Palette**: paper `#F5F3EF`, ink/navy `#142539`, soft grey `#86868B`, gold `#C38B53`, green `#1F7A4D`, red `#B4463C`, rule `#E3DED5`.
- **Headlines**:
  - Inter 600, tracking −0.035em, 60–132 px, two tones (ink + soft grey).
  - Example: "Not a data problem. *An access problem.*", where `*…*` is grey.
  - Words resolve from blur(10px), rise 24 px, staggered 4 frames (`KineticHeadline`).
- **Display**:
  - A minimal screen: thin dark bezel (~0.8% of width), radius 18, long soft shadow, faint glass reflection. No browser chrome.
  - Standard placement: x 310, y 210, width 1300 (`FRAME`), with the headline centred at y 74 above it. The chat display is the one exception (see §3).
- **Focus tools** (one idea at a time):
  - *Camera*: eased keyframes (centre + visible width) over the conversation.
  - *ScreenHighlight*: soft dark veil plus a thin white halo around a rect. No gold boxes.
  - *Lift*: a region rises off the screen, enlarges crisply, and the rest blurs (backdrop blur 10 px plus a paper tint). Lift narrow regions only.
- **Motion**:
  - `spring({damping: 200})` and `Easing.bezier(0.16, 1, 0.3, 1)` only. No bounce, spin or glitch.
  - Quiet 15-frame fades between scenes. Inside the chat (A09 → A13) there are **no fades**: the camera moves down one continuous conversation (§4a).
- **Pacing**: clear but not slow. No quiet stretches: 12 frames between VO lines, about 12 frames of lead and 25–55 frames of tail per scene (75 on the close). Every reply block stays still long enough to be read while the VO describes it; text never streams faster than the voiceover names it. The hook and the problem (A01–A06) stay short, about 70 seconds together; the time goes to the chat.
- **Captions**: Inter 28 px, ink with a soft paper halo, no pill, bottom-centre. Split at sentence or clause boundaries, at most about 70 characters.
- **Determinism**: no `Math.random`; use `random(seed)`.

---

## 3. Mock-up designs

All mock-ups are React components. The chat is drawn at a logical page width of **960 px** and shown at 1.5× on a 1440 × 828 display (x 240, y 168), wider than the standard `FRAME`, so every reply reads comfortably at 1080p. Sizes below are logical px. They use the film's own palette, so they sit naturally on paper. Text inside the chat is Inter; tool names and file names are JetBrains Mono.

### 3a. The chat window (`ChatWindow`)

- **Frame**: white page (`#FFFFFF`), no sidebar. A 56 px top bar with "Claude" in Inter 600 18 px at left and a quiet model label in grey at right. A hairline rule under it.
- **Column**: one message column, 900 px wide.
- **RM message** (`UserMsg`): right-aligned bubble, paper `#F5F3EF` fill, radius 18, Inter 20 px ink, padding 14 × 20. Types in letter by letter with a thin caret, then "sends" (rises 8 px into place).
- **Assistant reply** (`AssistantMsg`): no bubble. Left-aligned text, Inter 20 px, line height 1.55, ink. Section labels inside a reply are Inter 600 13 px, tracking 0.12em, uppercase, grey.
- **Tool rows** (`ToolRow`): one line per call, above the reply text. A small green check, then mono 15 px grey text, for example `Quantcase Enterprise · crm.follow_ups`. They tick in 6 frames apart and stay. Tool names used in the film:
  - `crm.clients`, `crm.follow_ups`, `crm.household`, `crm.notes`, `crm.account_aggregator`
  - `products.deposits`, `products.sip_status`, `products.policies`
  - `research.fund_view`
  - `quantcase.get_company_brief`, `quantcase.get_score_history`, `quantcase.fund_lookthrough`
  - `quantcase.client_brief_pdf`
- **Source tag** (`Src`): a tiny pill at the end of a line or card header: mono 12 px, grey text on `#F5F3EF`, radius 6. Values: `Your CRM`, `CRM · Account Aggregator`, `Your research tool`, `Quantcase`, `Research tool · Quantcase`.
- **Composer**: pinned at the bottom of the window. Rounded 22 px input with a hairline border, placeholder "Reply to Claude…" in grey, and a small grey chip at its left: "Quantcase Enterprise" with a green dot (the connector is on).
- **Masking**: wherever a PAN, phone number or account number would appear, show it masked (`PAN ••••••234F`, `+91 ••••• ••345`, `A/c ••••4471`). This is deliberate: it sets up A16.

### 3b. Scheduled-task card (removed)

The setup turn (the RM asking Claude for a daily brief, and the scheduled-task card) was cut on 12 Nov 2026 to save time. The chat now opens directly on the 9:00 am output of the scheduled task; the label "Scheduled task · Daily brief" above the tool rows and the VO ("her daily brief is already waiting in Claude") carry the idea.

### 3c. The daily brief (`BriefList`, scene A09)

A thin centred divider in the conversation, "Tue 17 Nov · 9:00 am", marks the next morning. Before it, a small clock in the headline area ticks 8:59 → 9:00.

A grey line above the reply: "Scheduled task · Daily brief". Then five tool rows (`crm.clients`, `crm.follow_ups`, `crm.account_aggregator`, `products.sip_status`, `products.policies`). Then:

Heading: **Daily brief · Tuesday, 17 November** and a grey subline "5 clients to call today, in order."

Five rows, each 72 px high, separated by hairlines. Each row: rank number in grey, client name in Inter 600 20 px, the reason in ink 18 px, a coloured reason chip at right, and a source tag.

| # | Client | Reason line | Chip | Source |
|---|---|---|---|---|
| 1 | Suraj Khanna | ₹12.0 L deposit at another bank matures in 6 days | Maturity (gold) | CRM · Account Aggregator |
| 2 | Meera Iyer | ₹25,000 monthly SIP stopped 34 days ago | Stopped SIP (red) | Your CRM |
| 3 | Anil Bhatia | You promised a term cover quote last Tuesday | Follow-up (ink) | Your CRM |
| 4 | Farah Sheikh | Health policy renewal due Friday | Renewal (gold) | Your CRM |
| 5 | Rohit Verma | ₹4.2 L idle in savings for over 60 days | Idle cash (green) | CRM · Account Aggregator |

Footer line in grey 16 px: "This month: ₹1.8 Cr of ₹2.5 Cr target."

Animation: rows rise one at a time, 10 frames apart. As the VO names each reason, that row gets a white-halo ScreenHighlight for the length of the phrase.

### 3d. One client in full (`ClientCard` + `FileChip`, scene A10)

RM message: **"Tell me more about Suraj."**

Tool rows: `crm.household`, `products.deposits`, `products.policies`, `crm.account_aggregator`, `crm.notes`, `quantcase.client_brief_pdf`.

Reply opens with one line: "Suraj Khanna, 46. Client since 2014. Household of three." Then three blocks, each a white card with a hairline border, building top to bottom and lifted in turn with the VO.

**Block 1 · WITH YOUR FIRM** (source: Your CRM)

| Holding | Value | Note |
|---|---|---|
| Mutual funds (5 funds) | ₹38.4 L | XIRR 13.9% |
| Corporate fixed deposit | ₹6.0 L | Matures Aug 2027 |
| Term insurance | ₹1.0 Cr cover | Premium due Feb |
| Health insurance (family floater) | ₹15 L cover | Renewed Jun |

Under it, a household strip: three small name chips joined by a thin line: "Suraj Khanna" · "Neha Khanna (spouse)" · "R. K. Khanna (father)", with "Household with your firm: ₹61.7 L" at the right.

**Block 2 · HELD AWAY** (source: CRM · Account Aggregator, with grey subline "Consent given 12 Aug 2026")

| Holding | Value | Note |
|---|---|---|
| Fixed deposit, another bank | ₹12.0 L | **Matures Mon 23 Nov (6 days)** in gold |
| Direct equity, demat elsewhere (4 stocks) | ₹9.6 L | |
| Savings balance | ₹4.1 L | |

The maturing-deposit row is the Lift target for the third VO line.

**Block 3 · LAST CONVERSATION** (source: Your CRM, "28 Oct 2026")

A short note in italics: "Asked what to do with the bank deposit when it matures. Wants to revisit his daughter's education fund (goal: 2031). You promised a full review after Diwali."

Goals line under it, grey: "Goals on file: Daughter's education 2031 · Retirement 2040."

**File chip** (`FileChip`), last element of the reply: a 420 px pill-card with a small document glyph, mono file name `Suraj-Khanna-client-brief.pdf`, grey "PDF · 4 pages", and a "Download" label with a down arrow in ink at right.

On the last VO line the chip lifts, and a **PDF preview** fans open behind it for about 50 frames: a paper-white A4 cover with the `[•]` mark, "Client brief", "Suraj Khanna", "Prepared 17 Nov 2026", and three faint section headings (Portfolio · Held away · Notes). Then it settles back.

### 3e. Deep research (`ResearchTable` + `OverlapBar`, scene A11)

RM message: **"I'm meeting him on Thursday. What should we talk about?"**

Tool rows: `quantcase.get_company_brief` ×4 (shown as one row with "× 4"), `quantcase.get_score_history`, `research.fund_view`, `quantcase.fund_lookthrough`.

**Section 1 · HIS STOCKS** (source: Quantcase, plus "Research view · Not investment advice")

Four rows for his direct equity. Columns: company, value held, **signal** (BUY / ACCUMULATE / HOLD / REDUCE / SELL as a quiet chip), **MOD score**, and a one-line reason.

- The four companies: **HDFC Bank, TCS, CEAT, PTC Industries**. Values held (fictional): ₹3.4 L, ₹2.8 L, ₹1.9 L, ₹1.5 L (total ₹9.6 L).
- Signal, MOD, the three pillar scores and the one-line reason are **live Quantcase values pulled on build day**. Record them in `src/data.ts → STOCKS` with the date. Don't type them from memory, and don't use the values in older prompts.
- **Values recorded 12 Nov 2026** (brief refreshed 11 Nov, data through Q1 FY2027): HDFC Bank HOLD, MOD 58 (M 56 / O 58 / D 61); TCS ACCUMULATE, MOD 65 (67 / 65 / 59); CEAT HOLD, MOD 48 (56 / 44 / 40); PTC Industries BUY, MOD 80 (76 / 86 / 76). The one-line reason is the first clause of each live verdict sentence, unchanged.
- Every row has three small score bars: **Management · Opportunity · Deal**. On the VO words "the management, the opportunity, and the price", each column fills and its header lights as it is named.

**Section 2 · HIS MUTUAL FUNDS** (two source tags in the header: `Your research tool` first, then `Quantcase`)

Five rows. Columns: fund (generic name), value, XIRR, then two view columns of equal width and weight. "Research tool view" is a short plain phrase about the fund. "Quantcase look-through" is about what is inside it: the share of the fund covered by Quantcase research and the weighted score of those holdings.

| Fund | Value | XIRR | Research tool view | Quantcase look-through |
|---|---|---|---|---|
| Large Cap Fund | ₹11.2 L | 13.1% | Steady, in line with category | Holdings score 62 · 48 stocks |
| Flexi Cap Fund | ₹9.8 L | 15.4% | Ahead of category over 5 years | Holdings score 64 · 62 stocks |
| Large & Mid Cap Fund | ₹7.6 L | 14.2% | In line with category | Holdings score 61 · 70 stocks |
| Small Cap Fund | ₹5.3 L | 18.9% | Strong, higher volatility | Holdings score 56 · 85 stocks |
| Short Duration Debt Fund | ₹4.5 L | 7.2% | Stable | Debt: not scored |

The look-through numbers are illustrative, like the funds themselves. The two columns must **agree in spirit** on every row: the look-through adds detail to the Research tool view and never reverses it.

Animation, in step with the VO:
- Third line ("it starts with your existing research tool, the one your team already trusts"): the table appears with only the the research tool column filled, and that column gets the white-halo highlight. Hold it.
- Fourth line ("Quantcase adds the view from the ground up"): the look-through column fills row by row. One row (Flexi Cap Fund) lifts and opens for about 50 frames to show its **top five holdings** as small rows, each with a score chip. Five real large-cap companies with their live Quantcase scores (12 Nov 2026: HDFC Bank 58, ICICI Bank 66, Reliance Industries 64, TCS 65, Infosys 51), recorded in `src/data.ts → FUND_HOLDINGS`; the weights are fictional.
- Then the **OverlapBar** under the table (source tag `Quantcase`): two horizontal bars labelled "Large Cap Fund" and "Flexi Cap Fund" slide together until their shared section turns gold, with the label "58% of holdings in common". This is the Lift target for the words "where two funds overlap".

### 3f. Talking points (`TalkingPoints`, scene A12)

The same reply continues under a heading **For Thursday**. Four numbered points, each a short bold lead and one sentence, with a source tag at the end.

1. **The deposit.** ₹12.0 L matures on Monday. He asked about it in October. Discuss where it goes against the 2031 education goal before it renews by default. `CRM · Account Aggregator`
2. **The overlap.** Large Cap and Flexi Cap hold 58% of the same stocks. Both are sound funds on their own; review whether he needs both. `Research tool · Quantcase`
3. **One stock to review.** CEAT's Quantcase score moved from 59 to 48 over the last quarter on margin pressure. Still a Hold; worth a conversation. `Quantcase` (From `get_score_history` on 12 Nov 2026: the largest move of his four stocks. Re-check on a later build day.)
4. **Leave alone.** SIPs are on track, and small cap is within his risk band. No change needed. `Your CRM`

Closing line in grey: "Research view, for discussion. Not investment advice."

Animation: points appear one at a time, about 45 frames apart; the camera eases down so the current point sits at the optical centre. On the last VO line ("Forty-five minutes of preparation is now one answer"), the 45-minute clock from A03 returns beside the display and collapses to nothing.

### 3g. Draft 3 additions

- **Hook** (A01): cut. The film opens on A02.
- **Generic AI** (A05): a plain chat card labelled "AI assistant" with no brand. She types "What should I discuss with my client Suraj Khanna?"; the reply streams in grey: "Consider reviewing risk tolerance, diversification, and current market conditions…". Three red crossed chips follow: No portfolio · No research · No product shelf.
- **Market event in the brief** (A09): a sixth row under "Across your book": "RBI policy decision this week · 14 of your clients hold rate-sensitive debt", chip "Market event", source `Quantcase · CRM`. Fictional, like the rest of the brief.
- **What changed** (A11): a card before the stocks table: "Equity is now 62% of his holdings" on a bar with a 55% target marker, then "₹12.0 L deposit matures Monday. Nothing decided yet." and "2031 education goal: no money set aside for it yet." The 62% is consistent with his holdings: equity ₹43.5 L (equity funds ₹33.9 L + shares ₹9.6 L) of ₹70.1 L in total.
- **Product fit** (A13), a fourth turn in the same chat. She types "Which of our products fit him?" A navy banner: "₹19.0 L across three conversations · Matched to your product shelf". Three cards side by side, each "Need → product → amount", then Why it fits / Research / Risk profile, and a source tag:
  1. Redeploy the deposit → Target Maturity Fund (2031), ₹12.0 L. Matures with the 2031 education goal. Research: Research tool: category view.
  2. Rebalance equity → Balanced Advantage Fund, ₹5.0 L switch. Moves equity from 62% towards 55%. Research: Quantcase look-through.
  3. Use idle savings → Short Duration Debt Fund, ₹2.0 L. He already holds it; stays liquid. Research: Research tool: Stable.
  Every card says "Risk profile: Moderate" with **no tick**. Footer: "Ideas for discussion. Suitability to be confirmed by the RM." Product names are generic categories, not real schemes.
- **Recap** (A14): two cards. "Before", greyed: the 45-minute clock, Multiple logins, Signals missed, Generic answers. "With Quantcase Enterprise": five green ticks drawn as the VO names them. No time-saved claim.
- **The whole firm** (A17): a floor of forty small chat tiles (Ananya's has a gold border) over a navy Quantcase Enterprise bar. Five labels light on the bar as named: Client intelligence · Portfolio monitoring · Product discovery · Research · Growth.
- **Close** (A18): "Not another tool. *Not another dashboard.*", then the mark, "Quantcase Enterprise", and "*The infrastructure powering* the next decade of wealth management."

### 3h. Problem-side mock-ups (A03–A06)

These are deliberately generic, so nobody reads them as a real screen from any firm.

- **Portal windows** (A03): small grey-on-white login windows, each with a plain text title (Mutual funds / Insurance / Fixed deposits / CRM / Research / Excel), a username and password field, and nothing else. They stack with a slight offset and rotation (≤ 2°). **No counter and no number**: the headline is "One client. *Multiple logins.*" and neither the VO nor the screen says how many. On the second VO line the caption "The RM is the *integration layer.*" appears under the stack.
- **The clock** (A03): a thin ink ring that fills to 45 minutes with a count-up "0 → 45 min" inside it. Keep this component; it returns in A12.
- **Signal rows** (A04): single-line rows in grey mono that drift left to right behind the blurred portal stack and fade before anyone "reads" them: "FD matures in 6 days", "SIP stopped 34 days ago", "Follow-up promised last Tuesday", "Policy renewal due". The last row stops centre screen and turns red: "Redemption processed".
- **Ten tiles** (A06, A07, A18): ten 150 × 100 rounded tiles in a loose grid, each with a faint fake chart or table made of grey bars. No labels. In A07 they slide down and tuck behind the composer.

---

## 4. Signature moments

### 4a. One continuous conversation (A09 → A13)

The whole chat is **one tall layout** with fixed block heights (`DEFS` in `src/scenes/ChatScene.tsx`). Scenes A09 to A13 are five camera passes over that same layout. Between them the camera simply scrolls on; there is no fade and no cut. Only the headline above the display changes.

The viewer must feel that the brief, the client view and the meeting plan all happened **in one chat, without leaving it**. `Film.tsx` groups A09–A13 into one sequence (`ChatScene`) and A15–A16 into another (`DiagramScene`); fades happen only between groups.

### 4b. The problems come back, solved

Three props from Part 1 return in Part 2, so the answer visibly matches the problem:
- The **signal rows** from A04 reappear as the reason chips in the daily brief (A09), in the same order and the same wording.
- The **"Redemption processed"** row never appears again.
- The **45-minute clock** from A03 collapses at the end of A12.

### 4c. The architecture diagram (A15 → A16)

One diagram, built once and kept on screen for both scenes.

- **Left column, "Your firm"** (grey uppercase label): three stacked text nodes with hairline borders: "Your existing CRM" with the grey subline "Clients · Notes · Account Aggregator"; "Your existing research tool" with "Mutual fund research"; "Product shelf and databases" with "Funds · Insurance · Deposits · House view".
- **Centre**: a slightly larger node, "`[•]` Quantcase Enterprise", with a mono subline "MCP layer". A fourth feed joins it from below: "Quantcase research" with the grey subline "Equities · Mutual funds · SIFs, from the ground up". It lights on the third VO line of A15. the research tool's node must stay fully lit and the same size while it does.
- **Right column, "Assistants"**: "Claude", "ChatGPT", and a dashed-border node "Your next model". Plain text only.
- **Lines**: thin ink lines join left to centre and centre to right. A gold dot travels right → left (the question), pauses at each system for 6 frames, then travels back (the answer).
- **Tool fan**: after the dot returns, each left node sprouts two or three of the mono tool names from §3a.
- **A15 last beat**: headline morphs to "No migration. *No new dashboard.*" and holds for at least 45 frames.
- **A16**: a thin rounded boundary draws around the left column and the centre node together, labelled "Inside your control". Three labels appear on the centre node, one per VO clause: "Scoped to each RM" · "Every request logged" · "Sensitive fields masked". On the second VO line a sample record crosses the layer: it leaves the left as `PAN ABCPK1234F · +91 98100 12345` and arrives on the right as `PAN ••••••234F · +91 ••••• ••345`. The characters mask one by one as the record passes through the centre node.

---

## 5. Voiceover

- **Engine**: ElevenLabs `eleven_v4`, voice **Zara**, settings in `scripts/voiceover.mjs` (stability 0.55, similarity 1.0, style 0.15, speaker boost, speed 1.12, clone strength 0.4), with the pronunciation dictionary from `.env`. For a slower read, try speed 1.05 on two lines first and compare before regenerating everything.
- **Generation**: `npm run vo` makes one MP3 per line in `src/script.ts → LINES`, measures it with ffprobe, and writes frame durations to `src/vo-durations.json`. `--force` regenerates everything.
- **Timing**:
  - The scene lengths and cues in `src/script.ts` are timed to the measured VO of 12 Nov 2026. If any line is regenerated, re-time its scene from `src/vo-durations.json`.
  - At least 14 frames between lines; in the chat scenes, leave the extra hold after each line that the table below implies. The last line ends at least 90 frames before the end.
  - Captions and visual beats run off the same cues (`cues` / `cueOf` in each scene).
  - `npm run check` runs the typecheck and the overlap check.
- **Pronunciation** (TTS text only; captions keep normal spelling). SIP and RBI are spelled phonetically because spaced letters ("S I P", "R B I") were sometimes read as a word or as "R and BI". `node scripts/check-pron.mjs <id…>` transcribes takes with ElevenLabs speech-to-text; its text normalises acronyms, so compare word timings instead (on 12 Nov 2026, "sip" took about 0.27 s, the spelled S-I-P 0.52–0.58 s, R-B-I 0.50 s).
- **Regeneration**: `npm run vo` keeps a `.txt` of the spoken text beside each MP3 and regenerates any line whose spoken text changed, and removes takes for lines no longer in the script.
- RM → "R M", CRM → "C R M", MCP → "M C P", PDF → "P D F", AI → "A I", SIP → "ess eye pee", RBI → "are bee eye", SIFs → "S I Fs", ChatGPT → "Chat G P T".
- **Music**: `public/music.mp3` at volume 0.12, ducked to 0.07 under VO lines, fading in over 30 frames and out over 60.

---

## 6. Story (frames per scene; each but the last also absorbs the 15-frame overlap)

`src/script.ts` is the source of truth for the lines. If a line changes, change it there and here together. Grey headline words are marked `*…*`.

| Scene | Frames | Headline and visual | VO (start frame in scene) |
|---|---|---|---|
| A02 Meet Ananya | 280 | Headline: "9:00 am. *Who do I call first?*" Type only. A small tag "Ananya · Senior RM", then "9:00 am." and the question under it. | 12 "Meet Ananya, a senior RM." · 104 "It's 9 in the morning, and she has one question: who do I call first?" |
| A03 Multiple logins | 510 | Headline: "One client. *Multiple logins.*" Generic portal windows stack up one at a time (Mutual funds, Insurance, Fixed deposits, CRM, Research, Excel), each with a login field. No counter. On the second line a quiet caption appears under the stack: "The RM is the integration layer." Then the stack blurs back and the clock runs 0 → 45 min. | 12 "Her answers are spread across multiple systems, each with its own login." · 182 "So Ananya becomes the integration layer, stitching one client together by hand." · 378 "One good meeting takes forty-five minutes to prepare." |
| A04 What slips | 270 | Headline: "What gets missed. *Every week.*" The portal stack stays blurred behind. Signal rows drift past unseen and grey out: "FD matures in 6 days", "SIP stopped 34 days ago", "Follow-up promised last Tuesday", "Policy renewal due". Last row lands in red: "Redemption processed". | 12 "Meanwhile, signals slip by: a maturing deposit, a stopped SIP, a missed follow-up." |
| A05 Generic AI | 465 | Headline: "Generic in. *Generic out.*" A plain chat card labelled "AI assistant" (no brand). She types "What should I discuss with my client Suraj Khanna?" The reply streams in grey: "Consider reviewing risk tolerance, diversification, and current market conditions…" On the second line three crossed chips appear under the card: "No portfolio", "No research", "No product shelf". | 12 "So she tries a general AI assistant. It's fast, and generic." · 179 "It has never seen her client's portfolio, your research, or your product shelf. Without context, AI can only guess." |
| A06 The missing layer | 210 | Headline: "Not a data problem. *A missing layer.*" Clear to paper. The ten tiles return. Headline "Not a *data problem.*", then "A missing layer." as the tiles dim and an empty dashed bar draws on underneath them, where the layer should be. | 12 "Your firm already has the data. What's missing is the layer that connects it." |
| A07 Quantcase Enterprise | 260 | Headline: "Quantcase Enterprise. *One place to ask.*" The tiles slide down and tuck behind a single chat composer. The [•] mark draws on beside "Quantcase Enterprise". Chips under the composer: Claude · ChatGPT · Others (plain text). | 12 "Quantcase Enterprise is that layer." · 117 "Same RM. Same morning. Let's run it again." |
| A09 The daily brief | 970 | Headline: "9:00 am. *The brief is waiting.*" The Claude chat mock-up ("Illustrative data") opens on the scheduled task's output, with no setup shown: divider "Tue 17 Nov · 9:00 am", the label "Scheduled task · Daily brief". Tool calls tick, then five client rows rise, each lit as the VO names its reason (same wording as the signal rows in A04). On the third line the list scrolls to a sixth row under "Across your book": "RBI policy decision this week · 14 of your clients hold rate-sensitive debt" with a "Market event" chip. | 30 "At nine, her daily brief is already waiting in Claude: five clients to call, ranked, each with the reason." · 297 "A maturing deposit. A stopped SIP. A promised follow-up. A policy renewal. Idle cash." · 564 "And one market event: an RBI policy decision this week, with fourteen of her clients holding rate-sensitive debt." · 850 "Her day has a plan before it starts." |
| A10 One client, in full | 985 | Headline: "One client. *The full picture.*" She types: "Tell me more about Suraj." Three cards build and come forward in turn: With your firm (funds, deposit, insurance, household strip), Held away (via CRM · Account Aggregator; the maturing deposit row lit), Last conversation. Then the PDF file chip, and the client-brief cover opens beside it. | 12 "In the same chat, the RM asks about the first name: Suraj." · 181 "His whole relationship, in one view: funds, insurance and deposits, with his family linked as one household." · 462 "It includes what is held away, through the account aggregator in your existing CRM: a deposit at another bank, maturing in six days." · 765 "And it ends with a link: his client brief as a PDF, ready to download." |
| A11 Deep research | 1305 | Headline: "Every holding. *Researched.*" She types: "I am meeting him on Thursday. What should we talk about?" First a "What changed this quarter" card: equity at 62% against a 55% target (a bar with a target marker), the deposit maturing, the 2031 goal not yet funded. Then the stocks table with live Quantcase signal, MOD and Management / Opportunity / Deal bars. Then the funds table: research tool column first, then the Quantcase look-through column, the Flexi Cap top-holdings card, and the overlap bar. | 12 "Then the RM asks: I am meeting him on Thursday. What should we talk about?" · 191 "First, what has changed. His equity has drifted to sixty-two percent, against a target of fifty-five, and nothing is set aside yet for his 2031 goal." · 549 "For every stock he holds, Quantcase gives a scored view: the management, the opportunity, and the price." · 809 "For his mutual funds, it starts with your existing research tool, the one your team already trusts." · 1016 "Then Quantcase looks inside each fund: what it holds, how those holdings score, and where two funds overlap." |
| A12 What to say | 480 | Headline: "What to say. *And why.*" "For Thursday": four numbered talking points appear one at a time, each with its source tag (CRM · Account Aggregator / research tool · Quantcase / Quantcase / CRM). On the last line the source tags glow and the 45-minute clock returns beside the display and collapses. | 12 "Then it brings it together as talking points: where the maturing deposit could go, what to review, and what to leave alone." · 259 "Every point shows its source. Forty-five minutes of preparation is now one answer." |
| A13 Product fit | 665 | Headline: "From servicing. *To growing.*" She types: "Which of our products fit him?" A banner: "₹19.0 L across three conversations". Three cards side by side, each tied to a need: redeploy the ₹12.0 L deposit → Target Maturity Debt Fund (2031); bring equity back to target → Balanced Advantage Fund, ₹5.0 L switch; put idle savings to work → Short Duration Debt Fund, ₹2.0 L. Each card shows Why it fits, Research basis, and "Risk profile: Moderate" (no tick). Footer: "Ideas for discussion. Suitability to be confirmed by the RM." | 12 "Last, opportunity. She asks which of your products fit him." · 180 "Quantcase Enterprise matches his needs to your product shelf. Each idea shows why it fits, the research behind it, and his risk profile." · 485 "She walks in with a plan, and a nineteen lakh rupee conversation." |
| A14 Recap | 335 | Headline: "One conversation. *Fully prepared.*" Two cards. Left, "Before", greyed: the 45-minute clock, "Multiple logins", "Signals missed". Right, "With Quantcase Enterprise": five green ticks appear as the VO names them: A plan for the day · The full client · What changed · What to say · What to offer. | 12 "A plan for the day, the full client, what changed, what to say, and what to offer. One conversation, in the tool she already uses." |
| A15 How it connects | 895 | Headline: "Your systems. *Untouched.*" Architecture diagram, built left to right. Left, "your firm": CRM (Unified CRM · Account Aggregator), research tool (Mutual fund research), Product shelf and databases (Funds · Insurance · Deposits · House view). Centre: "[•] Quantcase Enterprise · MCP layer", with "Quantcase research · Equities · Mutual funds · SIFs, from the ground up" joining from below. Right: Claude, ChatGPT, "Your next model". A gold dot carries the question out and the answer back; tool names appear on each system. Headline then morphs to "No migration. *No new dashboard.*". | 12 "Underneath, nothing is replaced. Your existing CRM and your existing research tool stay exactly where they are." · 255 "Quantcase Enterprise sits in between as an MCP layer. Each system becomes a tool the assistant can call." · 506 "Quantcase adds its own ground-up research on equities, mutual funds and SIFs." · 696 "And it works with Claude, ChatGPT, or the model you choose next." |
| A16 Control | 460 | Headline: "Your data. *Your rules.*" The diagram stays. A dashed boundary, "Inside your control", draws around the your firm side and the layer. Three tags appear on the layer: "Scoped to each RM", "Every request logged", "Sensitive fields masked". A sample record crosses the layer and arrives masked: "PAN ••••••234F · +91 ••••• ••345". | 12 "Each RM sees only their own clients. Access is scoped, and every request is logged." · 229 "That happens in the Quantcase layer, which can also mask sensitive data before it reaches the assistant." |
| A17 The whole firm | 370 | Headline: "One layer. *The whole firm.*" Pull back: one chat tile becomes a floor of small chat tiles, a whole firm of RMs. The navy Quantcase Enterprise layer bar sits under all of them. Five labels light on the bar as the VO names them: Client intelligence · Portfolio monitoring · Product discovery · Research · Growth. | 12 "And Ananya is one RM. The same layer powers your whole firm: client intelligence, portfolio monitoring, product discovery, research, and growth." |
| A24 The distinction | 430 | Headline: "Accessible. Understood. *Acted on.*" A three-step staircase rising left to right, each step landing as the VO names it, joined by gold lines. Step 1 "Integration layer · Makes information accessible." (grey). Step 2 "Intelligence layer · Understands information." (white). Step 3, navy and largest: "Decision-intelligence platform · Turns understanding into action." with the [•] mark and "Quantcase Enterprise". The first two step back once the third lands. | 12 "An integration layer makes information accessible." · 135 "An intelligence layer understands it." · 237 "A decision-intelligence platform turns that understanding into action." |
| A18 Close | 400 | Headline: "Not another tool. *Not another dashboard.*" Type only: "Not another tool. *Not another dashboard.*" It clears. The [•] mark draws on, then "Quantcase Enterprise" and the line "The intelligence layer for wealth management.", with the real wordmark and quantcase.ai, held to the end. | 12 "Not another tool. Not another dashboard. An intelligence layer, built into the way your firm already works." · 271 "Quantcase Enterprise." |

Total: 280+510+270+465+210+260+970+985+1305+480+665+335+895+460+370+430+400 = **9290 (5:10)** on the measured voiceover.

- Part 1 (A02–A06) is the problem. Part 2 (A07–A14) is the single chat and the recap. Part 3 (A15–A18) is the fit.
- For a shorter cut (about 4:45): drop A04, A14 and A17, in that order. Don't take time from A09 to A13.

**Pacing**
- A09 to A12 are the core. The viewer should be able to read every row that the VO mentions. If a reply needs more time, lengthen the scene.
- A15 and A16 are for the technology and compliance people in the room: calm, legible, nothing moving while a label is being read.

---

## 7. Project structure (all inside `quantcase-agent-bajaj/`)

```
PROMPT.md                 (this file)
package.json, tsconfig.json, remotion.config.ts, .env
src/
  index.ts, Root.tsx, Film.tsx (TransitionSeries + captions + per-line audio; built scenes register in SCENES)
  theme.ts   (palette, fonts, FRAME, EASE, prog/enter/count)
  script.ts  (VO lines, scene lengths, cue scheduling, BOARDS storyboard notes)
  data.ts    (all fictional client data from §3; STOCKS and FUND_HOLDINGS with live values + date)
  vo-durations.json
  components/ Scene, Caption, KineticHeadline, Brand, Tag            (present)
              ChatParts (Src, chips, Card, ToolRows, ScoreBar, Row)
              Props (PortalStack, PrepClock, DashTile, env)
  scenes/    A02Ananya, A03Logins, A04Slips, A05Generic, A06Diagnosis, A07Enterprise,
             ChatScene (A09–A13, one continuous conversation), A14Recap,
             DiagramScene (A15–A16), A17Firm, A18Close, Board (animatic placeholder, unused)
public/
  vo/, music.mp3, brand/
scripts/ voiceover.mjs (--force, --voice=<id>), check-vo.mjs, stills.mjs, master.mjs
out/     renders (git-ignored)
```

Scenes are registered in `Film.tsx → GROUPS`.

## 8. Quality bar and verification

- Review contact sheets of stills at the start, middle and end of every scene, and densely through A09 to A13. Fix text overflow, clipped rows, highlights on the wrong row, and lifts that don't enlarge.
- Check that **"Illustrative data"** is visible on every frame that shows a mock-up, and "Research view · Not investment advice" on every frame that shows a stock score.
- Check that every number on screen matches `src/data.ts`, and that the sums hold: funds add to ₹38.4 L, stocks to ₹9.6 L, and the deposit is ₹12.0 L and "6 days" everywhere it appears (A04 signal row, A09 row 1, A10 block 2, A12 point 1).
- Check that the four stock rows match the Quantcase MCP values recorded that day.
- Check every frame where the research tool and Quantcase appear together: the research tool comes first, is never dimmed or shrunk, and the two views never disagree.
- Check that no real client, real fund scheme, third-party logo or client-firm logo appears anywhere.
- Run `npm run check` before every render.
- Render with `npm run build`, then verify with ffprobe: 1920×1080, h264 + aac, and a duration equal to the composition's frame count / 30. Report the actual path and length.
- Don't claim success until the file exists and passes these checks. Watch it at normal speed with sound before sharing.

---

## 9. Visual enhancement pass (built 13 Nov 2026, all items)

v1 stays the film. This pass adds motion and detail **inside the existing scenes**. All items below are built and in the render; script, takes and the 8,860-frame length are unchanged.

**As built, where it differs from the table:**
- A12: the source tags pulse as each point lands, but there is no hairline back to the source block (those blocks have scrolled off screen by then).
- A14: the Before clock's hand runs back, but no number counts down, and "45 minutes" stays as text, so nothing implies a time-saved figure.
- A15: "Your next model" gets no "connected" tick (it is a future option, not a live connection).
- G8: three quiet effects (`public/sfx/type.mp3`, `tick.mp3`, `whoosh.mp3`) generated with ElevenLabs sound generation; used in A05 and the chat only.
- New shared pieces: `src/components/Motion.tsx` (pointer, spinner, icons, count-up, light sweep, typing dots, sound). New numbers in `src/data.ts`: `STITCH`, `SPLIT`, `FIT_AMOUNTS`, `AUDIT`.
- Measured positions used by the hand-offs (re-measure if a headline changes): A07 mark dot (515, 157); A18 mark dot (468, 376) and the strike lines under "tool" and "dashboard".
- The matched hand-off from the diagram to A17 runs only in v1 (`variant="v1"`); v2 keeps the plain fade there.

### 9a. Rules for this pass (so the flow is not disturbed)

- **No change to the script, the voiceover takes, the scene order or any scene length.** The film stays 9,290 frames (5:10 at normal speed, 4:08 delivered at 1.25×; 8,860 before A24 was added). `npm run check` must still report the same total.
- Every new animation hangs off an **existing cue** (a VO line start, or a fraction of a line's measured length). No new beats that need their own time.
- The film is delivered at 1.25×, so author each move at normal speed with **at least 14 frames** of travel and **at least 30 frames** of rest on anything the viewer must read.
- **Nothing moves on a row or label while the VO is reading it.** New motion goes before the line names the thing, or on something else.
- At most **one new moving element per beat**. If two candidates land on the same beat, keep the one that explains the line.
- Same palette, type and easing (`EASE`, `prog`, `enter`, `env`). No new colours, no bounce or elastic easing, no 3D, no particles.
- Honesty rules (§1) apply to anything new: every new number lives in `src/data.ts` and must agree with the existing ones; mock-ups keep "Illustrative data".

### 9b. Elements that run through the whole film

| # | Element | What it does | Where |
|---|---|---|---|
| G1 | **The gold dot as a through-line** | The [•] dot from the Quantcase mark becomes one continuous object: it sits in the empty dashed bar (A06), becomes the dot of the mark (A07), rides each sent message into the chat (A09–A13), and is the dot that travels the diagram (A15, already there). One motif, start to finish. | A06 → A16 |
| G2 | **A pointer in the chat** | A small cursor moves, clicks the send button, clicks "Suraj Khanna" in the brief before she asks about him, and hovers "Download" on the PDF chip. Makes the chat feel operated, not played back. | A09–A13 |
| G3 | **Live tool calls** | Each tool row shows a small spinner that resolves into its green check, and a thin gold progress line runs under the window header while tools are running. | A09–A13 |
| G4 | **Count-ups** | Money, percentages and scores count up to their value as they appear (₹38.4 L, XIRR, MOD scores, ₹19.0 L). Settle before the VO reads them. | A10, A11, A13 |
| G5 | **Camera push on the focused block** | When a block comes forward (it already lifts and the rest dim), the whole display also eases in by about 4% towards it, then back. A slow, almost invisible drift on held frames so nothing is ever fully frozen. | A09–A13, A15–A16 |
| G6 | **Matched transitions instead of plain fades** (three places) | A07 → A09: the composer grows into the chat window. A13 → A14: the chat window shrinks into the "With Quantcase Enterprise" card. A16 → A17: the "Claude" node becomes the first tile of the floor. Same 15-frame length as today's fades. | 3 cuts |
| G7 | **Light sweep on glass** | One soft highlight crosses the display bezel when the window first appears, and once on the wordmark in the close. | A09, A18 |
| G8 | **UI sound** (audio, optional) | Very quiet keystrokes while she types, a soft tick on each tool check, a low whoosh on send. Mixed under the music, never over the voice. | A05, A09–A13 |

### 9c. Scene by scene

| Scene | Add | Tied to |
|---|---|---|
| **A02** Meet Ananya | The time rolls from 8:59 to 9:00 like a clock digit. The question types on with a caret, not a fade. | `a02b` start; `a02b` × 0.62 |
| **A03** Multiple logins | In each login window a caret types the password dots and the "Sign in" button shows a spinner. **The stitching, made visible:** as each window opens, one fragment (a fund row, a policy line, a deposit) flies out of it into a half-built client card at the centre, which never completes. On "forty-five minutes" the clock gets minute ticks and a sweeping hand. | windows: as today; card: `a03b`; clock: `a03c` |
| **A04** What slips | The four signals arrive as notification toasts that slide in from the right and drift past unread, with an "unread" badge counting 1 → 4. "Redemption processed" lands with a single small shake. | `a04a` fractions as today |
| **A05** Generic AI | Three typing dots before the reply; the reply streams word by word. Behind the card, three **empty dashed outlines** labelled Portfolio / Research / Product shelf draw on and stay empty; the crossed chips then appear as today. | `a05a`; outlines on `a05b` |
| **A06** The missing layer | Small data pulses travel inside each tile and stop at its edge: nothing crosses between tiles. The dashed bar draws on with moving dashes, with the gold dot resting in it (G1). | `a06a` × 0.42 (existing turn) |
| **A07** Quantcase Enterprise | Thin lines pull each tile down into the composer as they tuck behind it. The composer caret blinks; the Claude · ChatGPT · Others chips arrive one by one. | `a07a` |
| **A09** Daily brief | A small stroke-drawn icon per reason (calendar, pause, speech bubble, shield, coin). A coloured accent bar wipes in on the left of each row in its chip colour as the VO names it. Rank numbers tick 1 → 5. The market-event row gets one pulse ring. | `a09b` cuts as today; `a09c` |
| **A10** One client | Pointer clicks "Suraj Khanna" in the brief (G2). Household strip: the lines between the three family chips draw on. **New mini-chart: a single stacked bar, "With your firm ₹44.4 L · Held away ₹25.7 L", where the gold held-away part slides in** on the held-away line (₹44.4 L + ₹25.7 L = ₹70.1 L, the total already used in A11). A small "6 days" countdown ring on the deposit row. The PDF chip: download arrow → progress ring → check, and the preview flips through its four pages. | `a10a`; `a10b`; `a10c`; `a10d` |
| **A11** Deep research | What changed: a "+7 pts" badge counts up beside the drifted bar. Stocks: signal chips flip in; CEAT gets a two-point mini line, 59 → 48. Funds: when the look-through opens, a scan line sweeps the Flexi Cap row and thin lines join it to its holdings. **Overlap as two circles sliding together to 58%**, above the existing bar. | `a11b`; `a11c`; `a11e` fractions as today |
| **A12** What to say | As each talking point lands, its source tag pulses once and a hairline briefly links it back to the block it came from. The 45-minute clock collapses into a single green check instead of just shrinking. | `a12a` steps; `a12b` |
| **A13** Product fit | The banner total **counts up as the cards land**: ₹12.0 L, then ₹17.0 L, then ₹19.0 L, each amount lifting from its card into the banner. A short arrow draws from "Need" to the product name on each card. | `a13b` + card stagger |
| **A14** Recap | Before card: the clock hand runs backwards and the three grey lines strike through. After card: each tick row gets the same small icon style as the brief. | `a14a` fractions as today |
| **A15** How it connects | Dashes flow along every line in the direction of travel. When the dot reaches a system, that node pulses and its **tool name rides back along the line** to the layer. The three assistant nodes highlight in turn (already there) with a small "connected" tick. | `a15b`; `a15d` |
| **A16** Control | The boundary draws with moving dashes and a small lock closes on it. **A mini audit log** ticks up three lines under the layer ("09:00 · ananya · crm.clients · allowed"). **One request for another RM's client bounces off the layer** with a red "Not in scope" tag: the picture of "each RM sees only their own clients". Masking as today. | `a16a` × 0.3 / 0.6; `a16b` |
| **A17** The whole firm | The tiles come alive in waves: typing dots, then a reply line appearing, in a few tiles at a time. A faint pulse runs from each row of tiles down into the bar. | `a17a` |
| **A18** Close | A thin line strikes through "tool" and "dashboard" just before they clear. The floor of tiles from A17 collapses into the gold dot, which becomes the dot of the mark (G1). Light sweep on the wordmark (G7). | `a18a`; `a18b` |

New on-screen content this pass would add, all illustrative: the half-built client card (A03), the stacked bar (A10), the "+7 pts" badge (A11, 62 − 55), the audit-log lines and the blocked request (A16). Everything else animates what is already on screen.

### 9d. Recommended set

If only some are built, these give the most for the least risk, in this order:

1. **G2 pointer + G3 live tool calls + G4 count-ups**: the chat is over half the film; these make it feel live without changing a single layout.
2. **A03 stitching card, A10 stacked bar, A11 overlap circles, A13 counting banner**: four new visuals that each *explain* the line being spoken.
3. **A16 blocked request + audit log**: turns the control claim from text tags into something seen.
4. **G1 gold dot through-line + G6 matched transitions**: ties the film together; more work, and the only items that touch scene boundaries.
5. Polish, last: A02 clock roll, A04 toasts, A05 outlines, A06 pulses, A09 icons, A15 flowing dashes, A17 live tiles, G5, G7.

G8 (sound) is independent and can be done at any point.

### 9e. Verification for this pass

- `npm run check` reports 8,860 frames and no overlap, as before.
- Contact sheets at every cue that gained an animation: nothing overlaps existing text, nothing clips at the window edge, and the frame at each cue + 40 is at rest.
- The new numbers agree: ₹44.4 L + ₹25.7 L = ₹70.1 L; 62 − 55 = 7; ₹12.0 L + ₹5.0 L + ₹2.0 L = ₹19.0 L.
- Watch once at the delivered 1.25× speed: if any new move reads as busy, remove it rather than slow the scene.
