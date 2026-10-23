# Captures

All captures are real: claude.ai, account Ajay QC (Pro), model Sonnet 5.5 Medium, 23 Oct 2026. Viewport 1920×1080 CSS. Stills are 2400×1350 (1.25×). Rects and values used on screen are in `src/data.ts`.

Test question (both chats): **"What's your current view on PTC?"**

## Clips (`clips/`)

| File | What | Scene |
|---|---|---|
| `wo2.mp4` | New chat, Quantcase switched off: question typed and sent; after the wait, "Thinking" → "PTC could mean a few listings" → "Searching the web" → answer starts | C01 |
| `connect.mp4` | Add custom connector: name "Quantcase" + `https://mcp.quantcase.ai/mcp` typed | C04 |
| `w2.mp4` | New chat, Quantcase on (tools on Always allow): question typed; after the wait, "Pulling PTC India's data from QuantCase…" → "Loading tools" → "Assessing…" → "Used Quantcase, searched the web" → answer streams in | C06 |

## Stills (`stills/`)

| File | What | Scene |
|---|---|---|
| `wo2-0.png`, `wo2-1.png` | Answer without Quantcase: "could be three different stocks… I can't give you a buy or sell call", web prices from 12 Oct, "Which one did you mean?", web sources | C02, C06 (rewind), C07 |
| `connect-filled.png` | Add custom connector, name and URL filled | C04 |
| `connect-notyet.png` | "You're not connected to Quantcase yet." + Connect | C04 |
| `toggle.png` | + → Connectors in a new chat: Quantcase switched on | C04 (name and "Recent artifacts" blurred) |
| `w2-0.png`, `w2-1.png` | Answer with Quantcase: "REDUCE on rallies to ₹145", levels ₹145 / ₹140 / ₹135 / ₹129 / ₹172, scores 11/100 and 42/100, bottom line on QuantCase's levels, QuantCase sources | C06, C07 |
| `f1b-0.png` | Follow-up: "Which industries rank highest this quarter?" | C08 |
| `f2b-0.png` | Follow-up: "Screen for capital goods companies with a MOD score above 70." | C08 |

Earlier takes (`wo-*`, `w-*`, `f1-*`, `f2-*`, `tools`, `connect-step2`, `connect-list-before`) are kept for re-edits.

## Where the real product differed from PROMPT.md

- **Connect flow.** Connectors live under + → Connectors → Manage connectors → Add → Add custom connector. The film shows setup as two steps: add the connector with the URL, then Connect (Quantcase sign-in off camera).
- **Auto-approve.** The Quantcase read-only tools are set to "Always allow", so Claude uses them without approval prompts.
- **Which PTC.** Both chats read "PTC" as PTC India Ltd (NSE: PTC). Without Quantcase, Claude covered three PTCs, made no call and asked "Which one did you mean?". With Quantcase, it answered with QuantCase's REDUCE call and levels.
- **Server waits.** Both chats sat on the composer for 12–18 s after sending before the chat view opened. The film trims those waits and speeds up the thinking phase, labelled "Sped up · waits trimmed".
- **Voice.** Zara – Soft and Serene (`ADd2WEtjmwokqUr0Y5Ad`) on ElevenLabs `eleven_v4`.
- **Opening and ending.** Brand card at the start; call to action (URL + path in Claude) at the end.
- **Length.** 2930 frames (1:37.7). The audio is mastered to −16 LUFS by `scripts/master.mjs` (part of `npm run build`).
