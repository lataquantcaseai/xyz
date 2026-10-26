# PROMPT — Connect Quantcase to Claude: the setup film (Remotion)

Build a short, Apple-style how-to film that shows **only how to connect the Quantcase MCP server to Claude**, following the current flow documented in `Claude_Quantcase_MCP_Connection_Guide.pdf` (recording of 26 Oct 2026).

This is a **new, standalone project** in its own folder, `quantcase-claude-connect/`.
- **Don't modify** `quantcase-claude-mcp/`, `quantcase-explainer/` or any other existing folder.
- You may **copy** files from `../quantcase-claude-mcp/` as a starting point: `theme.ts`, the components, the scripts, `capture/cdp.mjs`, `public/brand/` and `music.mp3`. Don't import across folders.
- The look, voice and motion must match the existing Quantcase × Claude MCP film exactly. Viewers should feel it's the same series.

Use **real captures of the real Claude app and the real Quantcase sign-in only**. Never mock up the UI.

Deliver:
- `QuantcaseClaudeConnect`: 1920×1080, 30 fps, about **45–60 s**. Let the measured voiceover set the final length.
- Built with `npm run build`: H.264 `--crf=16`, then `scripts/master.mjs` to −16 LUFS / −1.5 dBTP. Also deliver review stills.

Work end to end: capture → build → review stills → render → verify with ffprobe.

---

## 0. Inputs

- **Quantcase MCP server URL**: `https://mcp.quantcase.ai/mcp`. Always type it from here. Don't copy it from a recording, where it's only partly legible.
- **Claude account**: `ajay@quantcase.ai` (Pro), accessed through the session cookie below. **Quantcase sign-in**: the authorized Quantcase account. Use only the accounts I provide.
- **Claude login: use the session cookie, not a direct sign-in** (same as the last video):
  - claude.ai blocks Playwright-launched browsers and Google sign-in. Launch Chrome normally with its own profile (`capture/.chrome`) and `--remote-debugging-port=9222`. Do **not** type a Claude email or password.
  - I paste the claude.ai `sessionKey` cookie into `capture/session.txt`. It's git-ignored, and I never put it in chat.
  - `capture/signin.mjs` attaches over CDP (`capture/cdp.mjs`), adds it as the `sessionKey` cookie on `.claude.ai` (path `/`, httpOnly, secure, sameSite Lax), then opens `https://claude.ai/new`. Check that the composer loads.
  - If Cloudflare shows a check, I tick it by hand in that window.
  - **Delete `capture/session.txt` when recording is finished.**
  - This cookie is only for Claude. The **Quantcase** sign-in inside the connector flow (Step 2) is a real sign-in that I do by hand, off camera for the password.
  - **Turn off Chrome's password manager and autofill in this profile before recording** (`chrome://settings/passwords`). The 26 Oct recording showed a saved-accounts dropdown full of email addresses. It must never appear on screen.
- **`.env`** (copy from `../quantcase-claude-mcp/.env`): `ELEVENLABS_API_KEY`, `ELEVENLABS_VOICE_ID=ADd2WEtjmwokqUr0Y5Ad`, `ELEVENLABS_MODEL=eleven_v4`, `ELEVENLABS_PRON_DICT_ID`, `ELEVENLABS_PRON_DICT_VERSION`.
- **Brand assets**: the wordmark and the `[•]` mark (`QCMark`), as in the existing film.
- **Claude branding**: write "Claude" in plain Inter text. Its logo appears only inside real captures.

**Before capturing, check Claude's help docs** (support.claude.com, "custom connectors / remote MCP"). Menu names change. Show the flow exactly as it is on the capture date.

---

## 1. The flow to show (from the 26 Oct recording)

| # | What Claude / Quantcase shows |
|---|---|
| 1 | **Settings → Connectors → Add → Add custom connector** |
| 2 | Name **Quantcase** + server URL → **Continue**. Claude checks the server: "Connecting to the server", "Looking up sign-in settings", "Checking the sign-in provider" |
| 3 | Step 2 of the dialog: **Authentication: Sign in now · Detected**, **OAuth client: Register automatically · Detected**, no request headers → **Add** |
| 4 | **Connect** → the browser opens Quantcase's **"Welcome back"** sign-in → sign in and approve |
| 5 | **"Returning you to Claude…"** |
| 6 | Settings → Connectors → **Quantcase**, with **Disconnect**, **Tool permissions**, **Read-only tools 12** and a **"Connected to Quantcase"** toast |
| 7 | Switch the read-only tools to **Always allow** |
| 8 | **Proof it works**: a new chat with Quantcase on, *"Using the Quantcase connector, list the available Quantcase tools."* Claude calls a Quantcase tool and lists them |

**Interruption in the 26 Oct recording.** After Add, Claude briefly showed "Your connection to Quantcase stopped working. Reconnect to continue." If it happens while you record:
1. Click **Reconnect**.
2. Re-record that step until it's clean. **Don't put the error in the film.**
3. Note it in `public/README.md`.

---

## 2. Capture

Disconnect and remove the existing Quantcase connector first, so the flow starts from a clean "Yours" list. Reconnect at the end, set the tools to Always allow, and check that a tool call works.

| File | What |
|---|---|
| `clips/settings.mp4` | Settings → Connectors → Add → Add custom connector |
| `clips/add.mp4` | Type "Quantcase" + URL → Continue → server checks → step 2 → Add |
| `clips/signin.mp4` | Connect → Quantcase "Welcome back" → sign in → "Returning you to Claude…" |
| `clips/allow.mp4` | Connector page → Read-only tools → Always allow |
| `clips/test.mp4` | New chat → the test prompt → the Quantcase tool call → the answer |
| `stills/*-2x.png` | 2× stills of the filled form, step 2 ("Detected"), the connected page and the test answer, for Lifts |

- **Recording:** use `capture/cdp.mjs` → `record()` (CDP screencast, 30 fps CFR), with a 1920×1080 viewport at 2×.
- **Re-encode clips without B-frames** (`-bf 0 -g 15`). Remotion's compositor fails on B-frame clips.
- **Rects:** record click rects (CSS px) for every element you point at.

**Privacy (strict):**
- **Blur:** the email field and anything typed in it, the Google account chip, the chat-history sidebar, "Ajay QC", the recent artifacts and other connectors (e.g. GitHub).
- **Password field:** never shown filled. Cut, or hold on the empty page, while it's typed.
- **Password manager:** no dropdown, ever.
- **Check every frame** of `signin.mp4` before using it.

---

## 3. Design language (identical to the existing film)

- **Palette:** paper `#F5F3EF`, ink `#142539`, soft grey `#86868B`, gold `#C38B53`, green `#1F7A4D`, rule `#E3DED5`.
- **Headlines:** Inter 600, −0.035em, two tones (`*…*` in grey), words resolve from blur, rise 24 px, staggered 4 frames.
- **Display:** the real capture on a minimal dark bezel, radius 18, soft shadow. Standard placement x 310, y 210, w 1300.
- **Focus tools:** Camera, ScreenHighlight, Lift, Cursor, Privacy blur, "Sped up" note, `Tag` labels. Use one idea at a time.
- **StepRail:** numbered steps on the left with a green check as each completes, as in the existing setup scene.
- **Motion:** `spring({damping: 200})` and `Easing.bezier(0.16, 1, 0.3, 1)` only. Quiet 15-frame fades. No `Math.random`.
- **Captions:** Inter 28 px, bottom-centre, at most about 70 characters.
- **Voice:** Zara – Soft and Serene (`ADd2WEtjmwokqUr0Y5Ad`) on `eleven_v4`, similarity 1.0, clone strength 0.4, plus the Quantcase pronunciation dictionary. One MP3 per line; measure durations; keep at least 12 frames between lines.
- **Music:** `music.mp3` at 0.12, ducked under VO, with fades in and out.

---

## 4. Story (estimates; re-time from the measured VO)

| Scene | ≈Frames | Visual | VO |
|---|---|---|---|
| K00 Open | 150 | The existing brand opener: the `[•]` mark draws on and becomes the wordmark (= "Quantcase"), then "on Claude", then *"Connect in about a minute."* | "Quantcase on Claude. Here's how to connect it." |
| K01 Add | 330 | "Step 1. *Add the connector.*" StepRail (1 Add · 2 Sign in · 3 Allow) + display: `settings` → `add`. Lift the URL and hold it legible for at least 60 frames. ScreenHighlight on "Sign in now · Detected" and "Register automatically · Detected". Add | "In Claude, open Settings, then Connectors, and add a custom connector." · "Name it Quantcase, paste the server URL, and Claude detects how to sign in." |
| K02 Sign in | 240 | "Step 2. *Sign in once.*" `signin`: Connect → Quantcase "Welcome back" (email blurred, password never shown), about 1.5 s → "Returning you to Claude…" | "Click Connect, and sign in to Quantcase once." |
| K03 Allow | 210 | "Step 3. *Allow the tools.*" `allow`: Lift "Read-only tools 12 · Always allow", then the "Connected to Quantcase" toast | "Allow its twelve read-only tools, and you're connected." |
| K04 Check | 270 | "Check it works." `test`: the prompt types, the real Quantcase tool call is highlighted, then the tool list in the answer is Lifted | "To check, ask Claude to list the Quantcase tools. It calls Quantcase, and answers." |
| K05 Close | 240 | The call-to-action card from the existing film: "Add Quantcase to Claude. *In about a minute.*", the URL in a white card with a copy icon, the "In Claude:" path chips (Settings → Connectors → Add custom connector) and the wordmark | "One URL, and you're set." |

Speed up typing, server checks and redirects honestly, with the "Sped up" note. Never skip a step a viewer has to repeat.

---

## 5. Project structure

```
quantcase-claude-connect/
  PROMPT.md, package.json, tsconfig.json, remotion.config.ts, .env, .gitignore
  src/  index.ts, Root.tsx, Film.tsx, theme.ts, data.ts, script.ts, vo-durations.json
        components/ (copied from quantcase-claude-mcp)
        scenes/ K00Open … K05Close
  public/ clips/, stills/ (+ README.md), vo/, brand/, music.mp3
  scripts/ voiceover.mjs, stills.mjs, master.mjs
  capture/ cdp.mjs, chat/record helpers, raw/ (git-ignored), .chrome/ (git-ignored)
  out/ (git-ignored)
```

Git-ignore `.env`, `capture/.chrome/`, `capture/raw/`, `capture/session.txt`, `out/` and `node_modules/`.

---

## 6. Verify

1. **Typecheck and timing:** `npx tsc`, the VO overlap check, then stills at the start, middle and end of every scene, plus every frame of the sign-in.
2. **Privacy check:** no email, password, account list, name or other connector visible anywhere.
3. **Build:** `npm run build`. Check the **exit code** and that the MP4's timestamp changed.
4. **ffprobe:** 1920×1080, h264 + aac, frames = composition length. Check for no black frames and −16 LUFS.
5. **Live connection:** confirm the test chat shows a real Quantcase tool call. A tool list alone doesn't prove the connection works.
6. **Report:** the path and length. Watch it once with sound before sharing.
