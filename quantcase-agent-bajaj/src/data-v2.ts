// v2 leadership mock-ups. Every firm-level number, RM and client here is FICTIONAL (shown with an "Illustrative data" tag),
// sized to be consistent with each other and with Suraj's figures in data.ts.
// The one real value: CEAT's Quantcase MOD score, 59 (FY2026 Q4) → 48 (FY2027 Q1), signal Hold in both (get_score_history, 12 Nov 2026).
import {CEAT_MOVE, Chip} from './data';

export const KPIS: {label: string; big: string; small: string; src: string}[] = [
  {label: 'Assets under advice', big: '₹4,820 Cr', small: '+1.8% vs September', src: 'Your CRM'},
  {label: 'Net flows', big: '+₹64 Cr', small: 'October', src: 'Product systems'},
  {label: 'SIP book', big: '₹41.2 Cr', small: 'per month · 1,180 stopped', src: 'Product systems'},
  {label: 'Clients', big: '18,600', small: '140 RMs · 71% contacted in 90 days', src: 'Your CRM'},
];

export const ATTENTION: {text: string; chip: string; tone: Chip; src: string}[] = [
  {text: 'Stopped SIPs up 18% in the North region · 412 this month', chip: 'Risk', tone: 'red', src: 'Product systems · CRM'},
  {text: '₹212 Cr in deposits at other banks matures in the next 30 days · 1,860 clients', chip: 'Opportunity', tone: 'gold', src: 'CRM · Account Aggregator'},
  {text: `640 clients hold CEAT; its Quantcase score fell from ${CEAT_MOVE.from} to ${CEAT_MOVE.to} this quarter (still a Hold)`, chip: 'Research', tone: 'ink', src: 'Quantcase · CRM'},
];

export const RM_ROWS: {name: string; stopped: number; value: string; contacted: number}[] = [
  {name: 'Rahul Mehta', stopped: 14, value: '₹3.1 L', contacted: 3},
  {name: 'Priya Nair', stopped: 11, value: '₹2.6 L', contacted: 10},
  {name: 'Arjun Singh', stopped: 9, value: '₹2.2 L', contacted: 2},
  {name: 'Sana Qureshi', stopped: 8, value: '₹1.7 L', contacted: 8},
];

export const AT_RISK = {
  name: 'Vikram Mehta',
  rm: "Rahul Mehta's client",
  rows: [
    {text: '₹40,000 monthly SIP stopped 19 days ago', src: 'Product systems'},
    {text: '₹18.0 L redeemed from a fund held elsewhere, last week', src: 'CRM · Account Aggregator'},
    {text: 'Last contact: 74 days ago', src: 'Your CRM'},
  ],
  next: 'Suggested: a call from Rahul this week.',
};

export const OPPS: {kind: string; head: string; lines: string[]; src: string}[] = [
  {kind: 'Opportunity', head: '₹212 Cr maturing elsewhere in 30 days', lines: ['1,860 clients; 1,120 have a goal on file', 'Suits: target maturity and short duration debt funds'], src: 'Account Aggregator · Research tool'},
  {kind: 'Review', head: `CEAT: score ${CEAT_MOVE.from} → ${CEAT_MOVE.to} this quarter, still a Hold`, lines: ['Held by 640 clients across 52 RMs', 'Review the position at the next conversation'], src: 'Quantcase · CRM'},
  {kind: 'Rebalance', head: '2,300 clients above their equity target', lines: ['On average 7 points over', 'Suits: balanced advantage funds'], src: 'CRM · Quantcase look-through'},
];

export const TOOLS_V2 = {
  review: ['crm.book_summary', 'products.flows', 'products.sip_book', 'crm.rm_activity', 'quantcase.book_scores'],
  drill: ['products.sip_book', 'crm.rm_activity', 'crm.contact_log'],
  client: ['crm.client', 'crm.account_aggregator'],
  opps: ['crm.account_aggregator', 'quantcase.book_scores', 'crm.allocations', 'research.fund_view'],
};

// The brief's wording, verbatim, with where the film showed each.
export const OUTCOMES: [string, string][] = [
  ['Understand clients better.', 'One client, in full'],
  ['Make better investment decisions.', 'Deep research'],
  ['Identify opportunities before they become obvious.', 'Daily brief · Opportunities'],
  ['Recommend the right products to the right clients.', 'Product fit'],
  ['Monitor portfolios and identify emerging risks.', 'What changed · Early warnings'],
  ['Improve RM productivity and client engagement.', 'RM drill-down'],
  ['Give management visibility into the entire business.', 'Business review'],
];

export const STEPS: {title: string; line: string}[] = [
  {title: 'Integration layer', line: 'Makes information accessible.'},
  {title: 'Intelligence layer', line: 'Understands information.'},
  {title: 'Decision-intelligence platform', line: 'Turns understanding into action.'},
];

// Value areas and how each is measured. No figures: nothing here has been measured yet.
export const VALUE: {area: string; measure: string; film: string}[] = [
  {area: 'RM productivity', measure: 'Time saved per client meeting', film: '45-minute prep → one answer'},
  {area: 'Client engagement', measure: 'Increase in proactive client interactions', film: 'the daily brief, who to call and why'},
  {area: 'Revenue generation', measure: 'Product conversion and cross-sell', film: '₹19.0 L across three conversations'},
  {area: 'Investment intelligence', measure: 'Time required for research and portfolio reviews', film: 'every holding, researched in one reply'},
  {area: 'Operational efficiency', measure: 'Reduction in manual reporting and preparation', film: 'client brief PDF · business review'},
  {area: 'Management visibility', measure: 'Business-wide insights, on request', film: 'firm → region → RM → client'},
];
