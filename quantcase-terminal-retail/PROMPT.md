# Quantcase Terminal — retail cut

A copy of `quantcase-explainer` trimmed to the Terminal story for retail investors.
The B2B wealth-management part (Desk, RM Heartbeat, Opportunities, the Terminal ⇄ Desk bridge) is removed.

- Narrator: Zara – Soft and Serene (`ADd2WEtjmwokqUr0Y5Ad`, eleven_v4, Quantcase pronunciation dictionary), same as the other videos.
- Scenes: S00 brand card → S01 problem → S02 Terminal search/verdict → S03 MOD → S04 technicals → S05 coverage (stocks, funds, baskets) → S06 Terminal close + logo.
- Wording: "better advice" → "every investor", "underwritten verdict" → "clear verdict", Desk close → "Know what to buy. And when to act."

## Commands
- `npm run vo` — generate missing VO lines (`--force` to regenerate all); writes `src/vo-durations.json`
- `npm run check` — VO overlap check against scene timings
- `npm run build` — render + loudness master → `out/quantcase-terminal-retail.mp4`
