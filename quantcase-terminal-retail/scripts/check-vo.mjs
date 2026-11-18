// VO overlap check: every line ends ≥12 frames before the next starts, and the last ends ≥45 frames
// before the film ends. Also prints how much room each line leaves before its scene's end.
import fs from 'node:fs';
const src = fs.readFileSync('src/script.ts', 'utf8');
const durs = JSON.parse(fs.readFileSync('src/vo-durations.json', 'utf8'));
const scenes = Object.fromEntries([...src.match(/FULL: Record<SceneId, number> = \{([^}]*)\}/)[1].matchAll(/(s\d+): (\d+)/g)].map((m) => [m[1], +m[2]]));
let start = 0;
const starts = {};
for (const [k, v] of Object.entries(scenes)) { starts[k] = start; start += v; }
const total = start;
const lines = [...src.matchAll(/\{id: '(\w+)', scene: '(\w+)', at: (\d+)/g)]
  .map((m) => ({id: m[1], scene: m[2], from: starts[m[2]] + +m[3], dur: durs[m[1]]}))
  .sort((a, b) => a.from - b.from);
let ok = true;
lines.forEach((l, i) => {
  const next = lines[i + 1];
  const gap = next ? next.from - (l.from + l.dur) : total - (l.from + l.dur);
  const tail = starts[l.scene] + scenes[l.scene] - (l.from + l.dur);
  const bad = next ? gap < 12 : gap < 45;
  if (bad) ok = false;
  console.log(`${l.id.padEnd(5)} ${String(l.from).padStart(5)}–${String(l.from + l.dur).padStart(5)}  gap ${String(gap).padStart(4)}  scene-tail ${String(tail).padStart(4)}${bad ? '  ✗' : ''}`);
});
console.log(`total ${total} frames = ${(total / 30).toFixed(1)} s`, ok ? 'OK' : 'OVERLAP');
process.exit(ok ? 0 : 1);
