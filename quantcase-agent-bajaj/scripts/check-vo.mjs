// VO overlap check: every line ends ≥12 frames before the next starts, and the last ends ≥45 frames before the film ends.
// The short cut (script-short.ts) uses its own pacing: ≥8 frames between lines, ≥60 frames after the last.
// Lines with no measured MP3 yet use the same estimate as src/script.ts (2.31 frames per spoken character).
import fs from 'node:fs';
const FILE = process.argv[2] ?? 'src/script.ts'; // pass src/script-v2.ts for the v2 film
const src = fs.readFileSync(FILE, 'utf8');
const durs = JSON.parse(fs.readFileSync('src/vo-durations.json', 'utf8'));
const scenes = Object.fromEntries([...src.match(/SCENES[^{]*\{([^}]*)\}/)[1].matchAll(/([a-z]\d+): (\d+)/g)].map((m) => [m[1], +m[2]]));
let start = 0;
const starts = {};
for (const [k, v] of Object.entries(scenes)) { starts[k] = start; start += v; }
const total = start;
const SHORT = FILE.includes('short');
const [MIN_GAP, MIN_END] = SHORT ? [8, 60] : [12, 45];
const field = (obj, k) => {
  const m = obj.match(new RegExp(`\\b${k}: (?:'((?:\\\\.|[^'\\\\])*)'|"((?:\\\\.|[^"\\\\])*)")`));
  return m ? (m[1] ?? m[2]).replace(/\\'/g, "'") : undefined;
};
let estimated = 0;
const lines = [...src.matchAll(/\{id: '(\w+)', scene: '(\w+)', at: (\d+), [^\n]*\}/g)]
  .map((m) => {
    const spoken = field(m[0], 'tts') ?? field(m[0], 'text');
    if (!durs[m[1]]) estimated++;
    return {id: m[1], from: starts[m[2]] + +m[3], dur: durs[m[1]] ?? Math.ceil(spoken.length * 2.31)};
  })
  .sort((a, b) => a.from - b.from);
let ok = true;
lines.forEach((l, i) => {
  const next = lines[i + 1];
  const gap = next ? next.from - (l.from + l.dur) : total - (l.from + l.dur);
  const bad = next ? gap < MIN_GAP : gap < MIN_END;
  if (bad) ok = false;
  console.log(`${l.id.padEnd(5)} ${String(l.from).padStart(5)}–${String(l.from + l.dur).padStart(5)}  gap ${String(gap).padStart(4)}${bad ? '  ✗' : ''}`);
});
console.log(`${FILE}: total ${total} frames = ${(total / 30).toFixed(1)} s`, ok ? 'OK' : 'OVERLAP', estimated ? `(${estimated} of ${lines.length} lines estimated, not measured)` : '');
process.exit(ok ? 0 : 1);
