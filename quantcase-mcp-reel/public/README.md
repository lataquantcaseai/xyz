# Captures

R01 / R03: claude.ai, account Ajay QC (Pro), Sonnet 5.5 Medium, **normal chats with memory paused**, 16 Nov 2026, captured with `capture/chat.mjs` (debug Chrome, 1920×1080 CSS, 30 fps CDP screencast; stills 1920×1080). Same prompt in both chats, *"can you tell me about PTC india stock"*; the only difference is the Quantcase switch. Raw takes and metadata (answer text, timings) are in `capture/raw/` (git-ignored).
Prompt: *"can you tell me about HDFC Bank stock"* (`wo4` off, `w4` on; Claude called the Quantcase tools on the first try). Earlier PTC India takes (`wo3`, `w3b`) are no longer used.
R04: reused, unedited, from `../quantcase-claude-mcp/public/` (23 Oct 2026). Rects and values used on screen are in `src/data.ts`.

| File | What | Scene |
|---|---|---|
| `clips/wo4.mp4` | New chat, Quantcase off: typed, sent, "Searching the web", answer streams | R01 |
| `stills/wo4-0.png` | Answer without Quantcase (top) | R01 |
| `clips/w4.mp4` | New chat, Quantcase on: typed, "Using Quantcase: …", "Used Quantcase, searched the web", answer streams | R03 |
| `stills/w4-0.png`, `w4-1.png` | Answer with Quantcase, scrollTop 3 and 703 | R03 |
| `stills/w4-page.png` | The two stills stitched into one 1920×1780 page (rows 0–744 from -0, 744+ from -1; overlap pixel-identical) | R03 |
| `stills/f1b-0.png` | Follow-up (23 Oct): "Which industries rank highest this quarter?" | R04 |
| `stills/f2b-0.png` | Follow-up (23 Oct): "Screen for capital goods companies with a MOD score above 70." | R04 |
| `stills/f3-0.png`, `wo2-0`, `w2-0`, `clips/wo2`, `w2` | 23 Oct takes, no longer used (f3 shows trading levels) | – |
| `vo/c03b, c06a, c06b.mp3` | VO lines reused from the MCP film | R02, R03 |
| `brand/wordmark.png`, `music.mp3` | Brand lockup and music bed | R05, all |

Privacy and compliance: "Ajay QC" in the new-chat greeting is blurred (`r.greetingName`); the "Technicals" price levels in w4 (and the "pullback toward ₹793" risk line) are blurred (`r.wLevels`, `r.wLevels2`, RA registration pending).
