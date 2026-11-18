// All on-screen data for the mock-ups. Clients, amounts and fund rows are FICTIONAL (shown with an "Illustrative data" tag).
// Stock scores are REAL: pulled from the Quantcase MCP (get_company_brief, get_score_history) on 12 Nov 2026,
// brief refreshed 11 Nov 2026, data through Q1 FY2027. Re-pull and update before re-rendering on a later date.

export type Chip = 'gold' | 'red' | 'ink' | 'green';

export const BRIEF: {name: string; reason: string; chip: string; tone: Chip; src: string}[] = [
  {name: 'Suraj Khanna', reason: '₹12.0 L deposit at another bank matures in 6 days', chip: 'Maturity', tone: 'gold', src: 'CRM · Account Aggregator'},
  {name: 'Meera Iyer', reason: '₹25,000 monthly SIP stopped 34 days ago', chip: 'Stopped SIP', tone: 'red', src: 'Your CRM'},
  {name: 'Anil Bhatia', reason: 'You promised a term cover quote last Tuesday', chip: 'Follow-up', tone: 'ink', src: 'Your CRM'},
  {name: 'Farah Sheikh', reason: 'Health policy renewal due Friday', chip: 'Renewal', tone: 'gold', src: 'Your CRM'},
  {name: 'Rohit Verma', reason: '₹4.2 L idle in savings for over 60 days', chip: 'Idle cash', tone: 'green', src: 'CRM · Account Aggregator'},
];

export const WITH_FIRM: [string, string, string][] = [
  ['Mutual funds (5 funds)', '₹38.4 L', 'XIRR 13.9%'],
  ['Corporate fixed deposit', '₹6.0 L', 'Matures Aug 2027'],
  ['Term insurance', '₹1.0 Cr cover', 'Premium due Feb'],
  ['Health insurance (family floater)', '₹15 L cover', 'Renewed Jun'],
];

export const HELD_AWAY: [string, string, string][] = [
  ['Fixed deposit, another bank', '₹12.0 L', 'Matures Mon 23 Nov (6 days)'],
  ['Direct equity, demat elsewhere (4 stocks)', '₹9.6 L', ''],
  ['Savings balance', '₹4.1 L', ''],
];

export type Stock = {name: string; held: string; signal: string; mod: number; m: number; o: number; d: number; line: string};

// signal, mod, pillar scores and line are live Quantcase values (line = first clause of the verdict sentence, unchanged)
export const STOCKS: Stock[] = [
  {name: 'HDFC Bank', held: '₹3.4 L', signal: 'HOLD', mod: 58, m: 56, o: 58, d: 61, line: 'Fundamentals are stable with pristine asset quality but margins are at trough'},
  {name: 'TCS', held: '₹2.8 L', signal: 'ACCUMULATE', mod: 65, m: 67, o: 65, d: 59, line: 'Fundamentals are strong on AI-led transformation'},
  {name: 'CEAT', held: '₹1.9 L', signal: 'HOLD', mod: 48, m: 56, o: 44, d: 40, line: 'Fundamentals show margin pressure despite strong demand'},
  {name: 'PTC Industries', held: '₹1.5 L', signal: 'BUY', mod: 80, m: 76, o: 86, d: 76, line: 'Fundamentals are strong with locked-in growth'},
];

// CEAT: MOD 59 (FY2026 Q4) → 48 (FY2027 Q1), signal HOLD in both periods (get_score_history, 12 Nov 2026)
export const CEAT_MOVE = {from: 59, to: 48};

export const FUNDS: {name: string; value: string; xirr: string; tool: string; look: string}[] = [
  {name: 'Large Cap Fund', value: '₹11.2 L', xirr: '13.1%', tool: 'Steady, in line with category', look: 'Holdings score 62 · 48 stocks'},
  {name: 'Flexi Cap Fund', value: '₹9.8 L', xirr: '15.4%', tool: 'Ahead of category over 5 years', look: 'Holdings score 64 · 62 stocks'},
  {name: 'Large & Mid Cap Fund', value: '₹7.6 L', xirr: '14.2%', tool: 'In line with category', look: 'Holdings score 61 · 70 stocks'},
  {name: 'Small Cap Fund', value: '₹5.3 L', xirr: '18.9%', tool: 'Strong, higher volatility', look: 'Holdings score 56 · 85 stocks'},
  {name: 'Short Duration Debt Fund', value: '₹4.5 L', xirr: '7.2%', tool: 'Stable', look: 'Debt: not scored'},
];

// Top holdings shown inside the (fictional) Flexi Cap Fund. Weights are fictional; MOD scores are live Quantcase values (12 Nov 2026).
export const FUND_HOLDINGS: {name: string; weight: string; mod: number}[] = [
  {name: 'HDFC Bank', weight: '8.4%', mod: 58},
  {name: 'ICICI Bank', weight: '7.1%', mod: 66},
  {name: 'Reliance Industries', weight: '6.3%', mod: 64},
  {name: 'TCS', weight: '4.9%', mod: 65},
  {name: 'Infosys', weight: '3.8%', mod: 51},
];

export const TALKING: {lead: string; text: string; src: string}[] = [
  {lead: 'The deposit.', text: '₹12.0 L matures on Monday. He asked about it in October. Discuss where it goes against the 2031 education goal before it renews by default.', src: 'CRM · Account Aggregator'},
  {lead: 'The overlap.', text: 'Large Cap and Flexi Cap hold 58% of the same stocks. Both are sound funds on their own; review whether he needs both.', src: 'Research tool · Quantcase'},
  {lead: 'One stock to review.', text: `CEAT's Quantcase score moved from ${CEAT_MOVE.from} to ${CEAT_MOVE.to} over the last quarter on margin pressure. Still a Hold; worth a conversation.`, src: 'Quantcase'},
  {lead: 'Leave alone.', text: 'His SIPs are on track, and small cap is within his risk band. No change needed.', src: 'Your CRM'},
];

export const TOOLS = {
  brief: ['crm.clients', 'crm.follow_ups', 'crm.account_aggregator', 'products.sip_status', 'products.policies'],
  client: ['crm.household', 'products.deposits', 'products.policies', 'crm.account_aggregator', 'crm.notes', 'quantcase.client_brief_pdf'],
  fit: ['products.shelf', 'crm.risk_profile', 'research.fund_view', 'quantcase.fund_lookthrough'],
  research: ['quantcase.get_company_brief × 4', 'quantcase.get_score_history', 'research.fund_view', 'quantcase.fund_lookthrough'],
};

export const SIGNALS = ['FD matures in 6 days', 'SIP stopped 34 days ago', 'Follow-up promised last Tuesday', 'Policy renewal due'];

// A book-level row at the end of the daily brief (fictional).
export const BOOK_EVENT = {title: 'RBI policy decision this week', reason: '14 of your clients hold rate-sensitive debt', chip: 'Market event', src: 'Quantcase · CRM'};

// "What changed this quarter" (fictional, consistent with the holdings above: equity ₹43.5 L of ₹70.1 L total).
export const CHANGED = {equity: 62, target: 55, lines: ['₹12.0 L deposit matures Monday. Nothing decided yet.', '2031 education goal: no money set aside for it yet.']};

// Product ideas from the firm's shelf (fictional, generic category names). ₹12.0 L + ₹5.0 L + ₹2.0 L = ₹19.0 L.
export const PRODUCTS: {need: string; product: string; amount: string; why: string; basis: string; src: string}[] = [
  {need: 'Redeploy the deposit', product: 'Target Maturity Fund (2031)', amount: '₹12.0 L', why: 'Matures with the 2031 education goal', basis: 'Research tool: category view', src: 'CRM · Research tool'},
  {need: 'Rebalance equity', product: 'Balanced Advantage Fund', amount: '₹5.0 L switch', why: 'Moves equity from 62% towards 55%', basis: 'Quantcase look-through', src: 'Quantcase'},
  {need: 'Use idle savings', product: 'Short Duration Debt Fund', amount: '₹2.0 L', why: 'He already holds it; stays liquid', basis: 'Research tool: Stable', src: 'CRM · Research tool'},
];

// ---- visual enhancement pass (13 Nov 2026). All illustrative, and consistent with the rows above. ----

// A03: what each login window hands over to the half-built client card. Two slots never fill.
export const STITCH: {from: number; label: string; value: string}[] = [
  {from: 0, label: 'Mutual funds', value: '₹38.4 L'},
  {from: 1, label: 'Insurance', value: 'Term ₹1.0 Cr'},
  {from: 2, label: 'Deposits', value: 'FD ₹6.0 L'},
  {from: 3, label: 'Last note', value: 'Review after Diwali'},
  {from: 4, label: 'Research', value: ''},
  {from: 5, label: 'Held away', value: ''},
];

// A10: one stacked bar. 38.4 + 6.0 = 44.4 with your firm; 12.0 + 9.6 + 4.1 = 25.7 held away; total 70.1.
export const SPLIT = {withFirm: 44.4, heldAway: 25.7};

// A13: the banner total builds as each card lands (12.0 + 5.0 + 2.0 = 19.0).
export const FIT_AMOUNTS = [12.0, 5.0, 2.0];

// A16: the request log under the layer, and the one request that is refused.
export const AUDIT: {time: string; tool: string; result: 'allowed' | 'blocked'}[] = [
  {time: '09:00', tool: 'crm.clients', result: 'allowed'},
  {time: '09:01', tool: 'crm.clients · other RM', result: 'blocked'},
  {time: '09:02', tool: 'research.fund_view', result: 'allowed'},
];
