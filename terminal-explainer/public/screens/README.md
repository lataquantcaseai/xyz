# Screens

quantcase.ai as raj@quantcase.ai, captured 29 Oct 2026, 1920×1080 CSS viewport at deviceScaleFactor 2 (files are 3840×2160).
Rects (CSS px of the viewport) are in `capture/rects.json`, keyed by file name. Re-run with `node capture/<script>.mjs`.

| File | Page | Scene | Script |
|---|---|---|---|
| t-inv-home | /investor/dashboard, empty hero search | T01 | terminal.mjs |
| t-inv-typing | the same, "PTC" typed, dropdown open (P T C Industries Ltd. is the 2nd row) | T01 | terminal.mjs |
| t-inv-landed | after clicking P T C Industries: lands on the overview | T01 | terminal.mjs |
| t-ptcil-overview | /screener/overview?symbol=PTCIL: verdict "Buy around ₹24,000", two engines MOD 80 / Technical 69 | T01, T02 | terminal.mjs |
| t-ptcil-m / -o / -d | Management 76, Opportunity 86, Deal 76: verdict, radar, lens scores | T03 | terminal.mjs |
| t-ptcil-d-cases | Deal scrolled to Bear / Base / Bull: CAGR 18 / 30 / 40%, P/E 170× / 290× / 450× | T03 | terminal.mjs |
| t-ptcil-tech | /screener/technicals: price levels + 2Y chart | T04 | terminal.mjs |
| t-ptcil-setup | Rule Engine + Decision Intelligence, Investor plan (default) | T04 | terminal.mjs |
| t-ptcil-setup-swing / -positional | the same framing, Swing / Positional selected | T04 | terminal.mjs |
| d-diary-top | /diary masthead, Your book bar (Thesis lens), stat cards, broken-reason nudge, M/O/D pillars | T05, T06, T07 | diary.mjs |
| d-book-cap / d-book-industry | the bar cut by Market cap / Industry | T07 | diary.mjs |
| d-holdings | Your thesis strip, Everything you own (Zerodha, 1 broker account), Keep writing composer | T06, T08 | diary.mjs |
| d-composer | the composer (FINCABLES) with Quantcase read, empty | T08 | diary.mjs |
| d-composer-filled | the same, filled in but not saved: Guidance Credibility, thesis typed, conviction Highest. **Mask `modBug`** ("· MOD 0" is really the entry count, frontend bug) | T08 | composer.mjs |
| d-drawer-broke | CEATLTD entry drawer: Management · Broken, AI check | T08 | diary.mjs |
| d-drawer-pressure | CENTRALBK entry drawer: Opportunity · Under pressure, AI check | T08 | diary.mjs |
| d-drawer-ace / d-drawer-motilal | spares: ACE (Broken), MOTILALOFS (Under pressure) | T08 | diary.mjs |
| t-ceatltd-overview / t-ace-overview / t-hdfcbank-overview | Terminal overviews of held stocks, for the T05 bridge (HDFCBANK = largest intact holding) | T05 | diary.mjs |

Not captured: the Connect-broker modal (Zerodha is already connected; the film shows "Zerodha connected" instead) and
the "What's changed" card (it renders nothing for this account today).
