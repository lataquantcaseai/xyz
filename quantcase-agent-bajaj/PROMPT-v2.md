# PROMPT v2: Quantcase Enterprise, the pitch film (Remotion)

Build a premium, Apple-style explainer for **Quantcase Enterprise** (working title). It was first made for a **Bajaj Capital** pitch, but **nothing on screen or in the voiceover names Bajaj Capital or its systems** (§0a), so the same film works for any wealth firm. It works as a pitch deck in film form: clear, deep, and easy to follow once.

The pitch: Quantcase is the **infrastructure layer** that connects a wealth firm's existing tools and databases to the AI assistant their RMs already use (Claude, ChatGPT or another model), through an **MCP layer** in between. Nothing is replaced.

The film follows one RM, **Ananya**, through one morning, lived twice:
1. **The problem**: the film opens directly on Ananya ("Meet Ananya, a senior RM"), then her morning across multiple logins, the signals she misses, and a generic AI answer.
2. **The answer**: the same morning as **a single Claude chat**. The scheduled daily brief, already waiting at 9 am → one client in full → what changed and deep research → talking points → product fit. Then a before/after recap.
3. **The fit**: how it connects to the systems they already have, and who controls the data.
4. **Leadership (new in v2)**: the same layer under every RM and up to leadership. **Kavita, Head of Wealth**, asks her own assistant about the whole business: a monthly business review, a drill-down from region to RM to one client at risk of leaving, and the month's opportunities, which she pushes into each RM's brief. Then the seven outcomes for the whole firm, the distinction between an integration layer, an intelligence layer and a decision-intelligence platform, the **value proposition** (six areas and how each is measured), and the close.

Draft 3 (12 Nov 2026) merged in the "QuantCase Enterprise launch video" script: the named RM, the generic-AI pain, the market event in the brief, the what-changed card, product fit, the recap and the firm-wide close. Three things from that script were deliberately **not** taken: WhatsApp delivery (the brief stays a Claude scheduled task), "your data stays in your walls" (the film says data is scoped, logged and masked in the Quantcase layer), and a suitability tick (the cards show "Risk profile: Moderate" and "Suitability to be confirmed by the RM"). The opening hook (A01, "Every system. *Disconnected.*") was later cut, on 12 Nov 2026: the architecture diagram (A15) already explains how Quantcase Enterprise connects, so the film starts on Ananya.

## v2 (12 Nov 2026): what changes from v1

v1 (`PROMPT.md`, `out/quantcase-enterprise.mp4`) stays as it is. v2 keeps every scene from A02 to A16 unchanged and adds a leadership section on top of "One layer. *The whole firm.*":

- **A17**: same visual; new VO line that bridges to leadership; the five labels on the layer bar are dropped, because the seven outcomes in A23 cover them.
- **A19–A22 (new)**: Kavita, Head of Wealth, in her own Claude chat. Business review → drill-down → opportunities and action.
- **A23 (new)**: the seven outcomes, in the brief's exact words.
- **A24 (new)**: integration layer → intelligence layer → decision-intelligence platform.
- **A25 (new)**: the value proposition: six value areas, each with how it is measured and where the film showed it.
- **A18**: the spoken close line moves from "An intelligence layer" to "Decision intelligence". The on-screen tagline stays as edited by hand in v1: "*The infrastructure powering* the next decade of wealth management."

How the seven outcomes from the brief are covered:

| Outcome (on screen in A23, verbatim) | Where the film shows it |
|---|---|
| Understand clients better. | A10 one client in full · A21 the client at risk |
| Make better investment decisions. | A11 deep research · A22 the CEAT score change across the book |
| Identify opportunities before they become obvious. | A09 the maturing deposit · A22 ₹212 Cr maturing elsewhere |
| Recommend the right products to the right clients. | A13 product fit · A22 deposits matched to the clients they suit |
| Monitor portfolios and identify emerging risks. | A11 what changed · A20 needs attention · A21 attrition risk |
| Improve RM productivity and client engagement. | A12 one answer instead of 45 minutes · A21 which RMs need help |
| Give management visibility into the entire business. | A20 business review · A21 region → RM → client |

How the six value areas are covered (A25 states each one; the film has already shown it):

| Value area | Measure (on screen) | Where the film shows it |
|---|---|---|
| RM productivity | Time saved per client meeting | A03 the 45-minute prep · A12 "now one answer" |
| Client engagement | Increase in proactive client interactions | A09 the daily brief: who to call, and why · A22 lists pushed into each RM's brief |
| Revenue generation | Product conversion and cross-sell | A13 ₹19.0 L across three conversations · A22 deposits matched to the clients they suit |
| Investment intelligence | Time required for research and portfolio reviews | A11 every holding researched in one reply · A22 the CEAT change across the book |
| Operational efficiency | Reduction in manual reporting and preparation | A10 the client brief PDF · A20 the business review on request |
| Management visibility | Business-wide insights, on request | A20 business review · A21 firm → region → RM → client |

**Build v2 as its own composition**, `QuantcaseEnterpriseV2`, in this same project, rendering to `out/quantcase-enterprise-v2.mp4`. It reuses the v1 scenes, so v1 stays reproducible: `QuantcaseEnterprise` must still render exactly as before. **As built (13 Nov 2026):** `src/script-v2.ts` (scenes and lines), `src/FilmV2.tsx`, `src/data-v2.ts`, and the scenes `A17FirmV2`, `LeaderChatScene` (A19–A22), `A23Outcomes`, `A24Stairs`, `A25Value`. The changed A17 and A18 lines have their own VO ids (`v17a`, `v18a`, `v18b`), so v1's takes are never overwritten; `npm run vo` reads both scripts and `npm run check` checks both.

### Open for review before production

1. **Leadership persona**: "Kavita, Head of Wealth" is fictional, like Ananya. The single client in A21 is "Vikram Mehta" (the client name from the launch-video script).
2. **A17 and the close change slightly** (new A17 line, labels dropped; "decision intelligence" in the spoken close line; tagline unchanged). Everything else from A02 to A16 is untouched.
3. **Capability claims to confirm**: (a) leadership access scoped to the whole firm, with client names visible at that level; (b) firm-level analytics (AUM, flows, SIP book, RM activity) coming from the client's own systems through the layer; (c) one instruction adding lists to each RM's next daily brief. If (c) is not something we want to promise, A22 ends on the three cards instead.
4. **Positioning**: v1 says "What's missing is the layer that connects it" and "Quantcase Enterprise is that layer". A24 then says an integration layer only makes information accessible. The film climbs from layer to decision intelligence on purpose; if this reads as a contradiction, change A07's line to "Quantcase Enterprise is that layer, and more." (needs one new take).
5. **Value proposition without numbers**: A25 names each value area and its measure ("time saved per client meeting", and so on) but shows **no figures**, with the footer "Measured against your own baseline." We have no measured results, and an invented "40% faster" would be the one claim in the film that is not true. If you have pilot or customer numbers you are happy to put on screen, they slot into the cards.
6. **Overlap between A23 and A25**: three of the six value areas (RM productivity, client engagement, management visibility) repeat outcomes from A23. A23 is about what the firm can now do, A25 about what it is worth, but if it feels repetitive, the cleanest cut is trim (a) below: A23 shows its seven lines with no list in the VO.
7. **Length**: **6:12 delivered** (v1 is 3:56), so the leadership and value section adds about 2:26. If that is too long, in order of least loss: (a) A23 speaks only "One layer. Every decision." and lets the seven lines read on screen, with a longer hold (saves about 15 s delivered); (b) A19 becomes one line, "Meet Kavita. She runs the wealth business, and asks the same kind of assistant about all of it." (about 5 s); (c) drop A04 and A14 from the RM half (about 20 s); (d) A22 ends on the three cards, without the "add to each RM's brief" turn (about 8 s).

This is a standalone project in its own folder, `quantcase-agent-bajaj/`. It shares nothing at runtime with the other films. Its `theme.ts`, shared components and scripts were copied from `terminal-explainer/`. Don't import across folders, and don't modify any other folder.

Deliver:
- `QuantcaseEnterpriseV2`: 1920×1080, 30 fps (the v1 composition `QuantcaseEnterprise` stays as is), **13960 frames (7:45) at normal speed**. Let the measured voiceover set the final length.  Don't speed up the chat scenes to save time.
- **Delivered at 1.25× speed.** The composition is built and timed at normal speed (7:45). The v2 build (`npm run build:v2`) renders it, then `scripts/master.mjs … 1.25` speeds the whole film up: video re-timed with `setpts` and kept at 30 fps, audio with `atempo` (voice keeps its pitch), then the loudness master. The delivered v2 film is 6:12. Keep authoring every timing at normal speed; never pre-speed the VO.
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

### 1a. Leadership data (v2)

- **All firm-level numbers are fictional** (AUM, flows, SIP book, client and RM counts, region figures, RM names, Vikram Mehta). They carry the same "Illustrative data" tag. They are sized to be consistent with each other and with Suraj (§3i), not with any real firm.
- **The CEAT score is real**: Quantcase MOD 59 → 48 between FY2026 Q4 and FY2027 Q1, signal Hold in both (`get_score_history`, 12 Nov 2026). Only the "640 clients" and "52 RMs" holding it are fictional. Re-pull before rendering on a later date. Any frame showing it carries "Research view · Not investment advice".
- The opportunity cards are **ideas for review**, never instructions to sell: no tick, and the footer says suitability is confirmed client by client by the RM.
- **No figures for time saved, engagement, revenue or efficiency.** A25 states the value areas and how each is measured, never a result. The footer "Measured against your own baseline." stays on screen for the whole scene.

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
- **Close** (A18): "Not another tool. *Not another dashboard.*", then the mark, "Quantcase Enterprise", and "*The intelligence layer for* wealth management."

### 3i. Leadership mock-ups (v2: A19–A24)

All in the same visual language as Ananya's chat: the same `ChatWindow`, `ToolRows`, `Card`, `Src` tags, chips and focus/dim behaviour. Window label (top right) "Business review"; tag above the window "Kavita · Head of Wealth"; green pill in the header "Access: Head of Wealth · whole firm". The leadership chat is a **new conversation**, dated "Wed 18 Nov".

**A19 · access-scope card** (so the window is not empty while Kavita is introduced): label "What this assistant can see", source tag `Scoped in the Quantcase layer`, and four boxes joined by arrows that light green in turn on "the whole firm, down to a single client": Whole firm (140 RMs · 18,600 clients) → Region (4 regions) → RM (Each book) → Client (A single client).

**A20 · KPI tiles** (one row of four, inside the reply; label "October · whole firm"; source tags under each):

| Tile | Big number | Small line | Source |
|---|---|---|---|
| Assets under advice | ₹4,820 Cr | +1.8% vs September | Your CRM |
| Net flows | +₹64 Cr | October | Product systems |
| SIP book | ₹41.2 Cr / month | 1,180 stopped this month | Product systems |
| Clients | 18,600 | 140 RMs · 71% contacted in 90 days | Your CRM |

Then **"Needs attention"**, three rows in the style of the daily brief (chip at right):
1. "Stopped SIPs up 18% in the North region · 412 this month" · chip **Risk** (red) · `Product systems · CRM`
2. "₹212 Cr in deposits at other banks matures in the next 30 days · 1,860 clients" · chip **Opportunity** (gold) · `CRM · Account Aggregator`
3. "640 clients hold CEAT; its Quantcase score fell from 59 to 48 this quarter (still a Hold)" · chip **Research** (ink) · `Quantcase · CRM`

**A21 · RM table** (label "North region · stopped SIPs, by RM"; footer "Top 4 of 31 RMs · 412 stopped SIPs in the region"):

| RM | Stopped SIPs | Monthly value | Contacted |
|---|---|---|---|
| Rahul Mehta | 14 | ₹3.1 L | 3 of 14 (amber) |
| Priya Nair | 11 | ₹2.6 L | 10 of 11 (green) |
| Arjun Singh | 9 | ₹2.2 L | 2 of 9 (amber) |
| Sana Qureshi | 8 | ₹1.7 L | 8 of 8 (green) |

**A21 · single-client card** (after "Show me Rahul's largest one."): "Vikram Mehta · Rahul Mehta's client" and a red **Attrition risk** chip. Rows: "₹40,000 monthly SIP stopped 19 days ago" (`Product systems`) · "₹18.0 L redeemed from a fund held elsewhere, last week" (`CRM · Account Aggregator`) · "Last contact: 74 days ago" (`Your CRM`). Last line, grey: "Suggested: a call from Rahul this week." The redemption row gets the white-halo highlight on "money leaving from another fund".

**A22 · three opportunity cards** (side by side, same card style as A13's product cards, each with a small uppercase kind label, a headline, two detail lines and source tags):
1. OPPORTUNITY · "₹212 Cr maturing elsewhere in 30 days" · "1,860 clients; 1,120 have a goal on file" · "Suits: target maturity and short duration debt funds" · `CRM · Account Aggregator · Research tool`
2. REVIEW · "CEAT: score 59 → 48 this quarter, still a Hold" · "Held by 640 clients across 52 RMs" · "Review the position at the next conversation" · `Quantcase · CRM` (plus "Research view · Not investment advice" on the frame)
3. REBALANCE · "2,300 clients above their equity target" · "On average 7 points over" · "Suits: balanced advantage funds" · `CRM · Quantcase look-through`

Footer: "Ideas for review. Suitability is confirmed client by client by the RM." Then the action turn: she types "Add these to each RM's brief for tomorrow."; reply with a green check: "Done. 96 RMs will see their own lists in tomorrow's 9:00 am brief." (96 = the RMs with at least one client on any of the three lists, of 140.)

**A23 · seven outcomes** (one column, Inter 34 px, green tick drawn as the VO names each; grey mono tag at the right):

| Line (exact) | Tag |
|---|---|
| Understand clients better. | One client, in full |
| Make better investment decisions. | Deep research |
| Identify opportunities before they become obvious. | Daily brief · Opportunities |
| Recommend the right products to the right clients. | Product fit |
| Monitor portfolios and identify emerging risks. | What changed · Early warnings |
| Improve RM productivity and client engagement. | RM drill-down |
| Give management visibility into the entire business. | Business review |

**A24 · the staircase**: three cards stepping up from left to right, each 460 × 170, rising 80 px per step, thin gold connectors between them.
1. "Integration layer" / grey line "Makes information accessible." (paper card, rule border)
2. "Intelligence layer" / "Understands information." (white card)
3. "Decision-intelligence platform" / "Turns understanding into action." (navy card, white text, the [•] mark and "Quantcase Enterprise" beneath it in gold)

**A25 · value cards**: a 3 × 2 grid of white cards, each 500 × 200, radius 18, rule border. In each card: a small gold number (01–06), the value area (Inter 32 px, ink, semibold), the measure (Inter 22 px, muted), and at the bottom a mono 14 px grey line starting "In the film:". The card lifts and its border turns ink as the VO names it; the previous card settles back. Order and text:

1. **RM productivity** · Time saved per client meeting · In the film: 45-minute prep → one answer
2. **Client engagement** · Increase in proactive client interactions · In the film: the daily brief, who to call and why
3. **Revenue generation** · Product conversion and cross-sell · In the film: ₹19.0 L across three conversations
4. **Investment intelligence** · Time required for research and portfolio reviews · In the film: every holding researched in one reply
5. **Operational efficiency** · Reduction in manual reporting and preparation · In the film: client brief PDF · business review
6. **Management visibility** · Business-wide insights, on request · In the film: firm → region → RM → client

Footer under the grid, Inter 20 px, soft grey: "Measured against your own baseline." No numbers, percentages, arrows or charts anywhere in the scene.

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
- RM → "R M", CRM → "C R M", MCP → "M C P", PDF → "P D F", AI → "A I", SIP → "ess eye pee", RBI → "are bee eye", SIFs → "S I Fs", ChatGPT → "Chat G P T". New in v2: RMs → "R Ms", SIPs → "ess eye pees". No crore amounts are spoken.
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
| A17 The whole firm (v2: bridge) | 300 | Headline: "One layer. *The whole firm.*" Unchanged from v1: one chat tile pulls back into a floor of forty small chat tiles over the navy Quantcase Enterprise bar. **Change for v2:** the five labels on the bar are dropped (they return as the seven outcomes in A23). On "all the way up to leadership" the camera starts to rise above the floor, and the tiles shrink toward the top of the frame, handing straight into A19. | 12 "And Ananya is one RM. The same layer runs under every RM in your firm, and all the way up to leadership." |
| A19 Leadership | 450 | Headline: "Same layer. *A wider view.*" The floor of tiles settles into a single chat window again, the same Claude mock-up, now with the tag "Kavita · Head of Wealth" above it and the window label "Business review" (where Ananya's said "Daily brief"). A small green pill in the window header: "Access: Head of Wealth · whole firm". It lights on the second line. | 12 "Meet Kavita. She runs the wealth business." · 119 "She uses the same kind of assistant, through the same layer. Her access is scoped to her role: the whole firm, down to a single client." |
| A20 The whole business | 940 | Headline: "The whole business. *One question.*" She types: "How did the business do in October, and what needs my attention?" Tool rows tick (`crm.book_summary`, `products.flows`, `products.sip_book`, `crm.rm_activity`, `quantcase.book_scores`). Four KPI tiles rise in a row (§3i). Then a "Needs attention" list of three rows, each lit as the VO names it: stopped SIPs up in the North region (red), deposits maturing at other banks (gold), holdings whose Quantcase score dropped (ink). | 12 "Her question is bigger: how did the business do last month, and what needs my attention?" · 245 "Assets, flows, the SIP book and client activity come back in one answer, from the systems you already run." · 548 "Below the numbers, what needs attention: stopped SIPs rising in one region, deposits maturing at other banks, and holdings whose Quantcase score has dropped." |
| A21 Drill down | 795 | Headline: "From the firm. *To one client.*" Same chat. She types: "Show me stopped SIPs in the North region, by RM." A table of four RMs (§3i): two rows green (most clients contacted), two amber (few contacted). On the second line the amber rows lift. She types: "Show me Rahul's largest one." A single-client card: Vikram Mehta, with a red "Attrition risk" chip. | 12 "She drills down: stopped SIPs in the North region, by RM." · 229 "She can see which RMs are on top of their clients, and which ones need help." · 429 "One more question, and she is looking at a single client: a large SIP stopped, and money leaving from another fund. An early sign he may leave." |
| A22 Opportunities and action | 795 | Headline: "Ahead of the market. *Not behind it.*" Same chat. She types: "Where are our biggest opportunities this month?" Three cards side by side (§3i), each lit as the VO names it: deposits maturing elsewhere, the CEAT score change, allocations above target. Footer: "Ideas for review. Suitability is confirmed client by client by the RM." Then she types: "Add these to each RM's brief for tomorrow." A short reply with a green check: "Done. 96 RMs will see their own lists in tomorrow's 9:00 am brief." | 12 "Then she asks where the opportunities are." · 139 "Deposits maturing elsewhere, matched to the clients they suit. A stock whose score has dropped, and every client who holds it. Allocations that have drifted from their targets." · 591 "One instruction puts each list in the right RM's brief, for tomorrow morning." |
| A23 Seven outcomes | 730 | Headline: "One layer. *Every decision.*" Clear to paper. Seven lines in a single column, each with a green tick drawn as the VO names it, and a small grey tag on the right saying where in the film it was shown (§3i). The wording on screen is exactly the brief's. | 12 "So the whole firm can understand clients better, make better investment decisions, and spot opportunities before they become obvious." · 280 "Recommend the right products to the right clients. Monitor portfolios and catch risks early. Lift RM productivity and client engagement. And give management a view of the entire business." |
| A24 The distinction | 435 | Headline: "Accessible. Understood. *Acted on.*" Three steps rise left to right like a staircase (§3i). Each lights as its line is spoken. The third is navy, with the [•] mark and "Quantcase Enterprise" under it; the first two dim slightly once it lands. | 12 "An integration layer makes information accessible." · 139 "An intelligence layer understands it." · 245 "A decision-intelligence platform turns that understanding into action." |
| A25 Value | 1030 | Headline: "What it's worth. *How you measure it.*" Clear to paper. Six cards in a 3 × 2 grid (§3i), each lighting as the VO names it: the value area, the measure, and a grey "In the film" line pointing back to where it was shown. Footer: "Measured against your own baseline." No numbers. | 12 "Here is where the value shows up. RM productivity: less time preparing for each meeting. Client engagement: more conversations that start with the RM." · 393 "Revenue: higher product conversion and cross-sell. Investment intelligence: faster research and portfolio reviews." · 664 "Operational efficiency: less manual reporting and preparation. And management visibility: business-wide insights, whenever they're needed." |
| A18 Close (v2) | 395 | Headline: "Not another tool. *Not another dashboard.*" As v1: the [•] mark draws on, then "Quantcase Enterprise" and the v1 tagline "*The infrastructure powering* the next decade of wealth management.", with the wordmark and quantcase.ai, held to the end. | 12 "Not another tool. Not another dashboard. Decision intelligence, built into the way your firm already works." · 261 "Quantcase Enterprise." |

Total: 280+510+270+465+210+260+970+985+1305+480+665+335+895+460+300+450+940+795+795+730+435+1030+395 = **13960 frames (7:45) at normal speed, 6:12 delivered at 1.25×**, on the measured voiceover of 13 Nov 2026. The leadership and value section (A19–A25) is 5175 frames (2:53 at normal speed, 2:18 delivered).

- Part 1 (A02–A06) is the problem. Part 2 (A07–A14) is the single chat and the recap. Part 3 (A15–A16) is the fit. **Part 4 (A17, A19–A25) is new in v2: leadership, the whole firm, and the value.** A18 closes.
- **Play order:** A02 … A16, A17, A19, A20, A21, A22, A23, A24, A25, A18. The new scenes take ids a19–a25 so the v1 ids stay unchanged; `SCENES` order in `src/script.ts` sets the play order.
- For a shorter cut: drop A04 and A14 first (about 20 s delivered). Don't take time from A09 to A13 or A20 to A22.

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
- **v2 sums**: the four RM rows (42 stopped SIPs) stay below the region total of 412; the ₹212 Cr and 1,860 clients match between A20 and A22; CEAT is 59 → 48 and "still a Hold" everywhere; 96 RMs ≤ 140.
- **A25**: the six value areas and measures match the brief's wording; no number, percentage or chart appears; "Measured against your own baseline." is visible on every frame of the scene.
- **v1 unchanged**: render `QuantcaseEnterprise` once after the v2 changes and confirm it still has 8,860 frames.
- Run `npm run check` before every render.
- Render with `npm run build`, then verify with ffprobe: 1920×1080, h264 + aac, and a duration equal to the composition's frame count / 30. Report the actual path and length.
- Don't claim success until the file exists and passes these checks. Watch it at normal speed with sound before sharing.
