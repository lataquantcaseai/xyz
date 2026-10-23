// Two-pass loudness master of the rendered film: −16 LUFS integrated, −1.5 dBTP, video copied as is.
// Usage: node scripts/master.mjs <in.mp4> <out.mp4>
import {spawnSync} from 'node:child_process';

const [input, output] = process.argv.slice(2);
if (!input || !output) throw new Error('usage: node scripts/master.mjs <in.mp4> <out.mp4>');
const TARGET = 'I=-16:TP=-1.5:LRA=11';

const ffmpeg = (args) => {
  const r = spawnSync('ffmpeg', ['-hide_banner', ...args], {encoding: 'utf8', maxBuffer: 64 * 1024 * 1024});
  if (r.status !== 0) throw new Error(`ffmpeg failed:\n${r.stderr}`);
  return r.stderr; // loudnorm reports on stderr
};

// pass 1: measure
const report = ffmpeg(['-i', input, '-vn', '-af', `loudnorm=${TARGET}:print_format=json`, '-f', 'null', '-']);
const m = JSON.parse(report.slice(report.lastIndexOf('{'), report.lastIndexOf('}') + 1));

// pass 2: apply with the measured values (linear gain when the range allows it)
const af = `loudnorm=${TARGET}:measured_I=${m.input_i}:measured_TP=${m.input_tp}:measured_LRA=${m.input_lra}:measured_thresh=${m.input_thresh}:offset=${m.target_offset}:linear=true`;
ffmpeg(['-y', '-v', 'error', '-i', input, '-c:v', 'copy', '-af', af, '-ar', '48000', '-c:a', 'aac', '-b:a', '256k', '-movflags', '+faststart', output]);
console.log(`mastered ${output} (input ${m.input_i} LUFS, ${m.input_tp} dBTP)`);
