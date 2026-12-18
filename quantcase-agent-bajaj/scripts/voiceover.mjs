// Generates one MP3 per VO line with ElevenLabs and records durations (frames @30fps).
// Usage: node scripts/voiceover.mjs   (reads ../.env or .env for ELEVENLABS_API_KEY / ELEVENLABS_VOICE_ID)
import fs from 'node:fs';
import path from 'node:path';
import {execFileSync} from 'node:child_process';

// The project's .env wins over any older key exported in the shell.
for (const f of ['../.env', '.env']) {
  if (!fs.existsSync(f)) continue;
  for (const l of fs.readFileSync(f, 'utf8').split(/\r?\n/)) {
    const m = l.match(/^\s*([A-Z_]+)\s*=\s*"?([^"]*)"?\s*$/);
    if (m) process.env[m[1]] = m[2];
  }
}
// --voice=<id> / --model=<id> override .env (narrator: Zara - Soft and Serene, ADd2WEtjmwokqUr0Y5Ad, on eleven_v4)
const arg = (k) => process.argv.find((a) => a.startsWith(`--${k}=`))?.split('=')[1];
const KEY = process.env.ELEVENLABS_API_KEY, VOICE = arg('voice') ?? process.env.ELEVENLABS_VOICE_ID;
const MODEL = arg('model') ?? process.env.ELEVENLABS_MODEL ?? 'eleven_v4';
const DICT = process.env.ELEVENLABS_PRON_DICT_ID;
if (!KEY || !VOICE) throw new Error('Missing ELEVENLABS_API_KEY / ELEVENLABS_VOICE_ID');

// Pull LINES out of script.ts without a TS toolchain: one `{id: ...}` object per line,
// fields (text, tts, hideCaption, cutOnly) in any order. Spoken text = tts ?? text.
// All films share one take per line id: v1 (script.ts) first, then v2 (script-v2.ts) and the short cut (script-short.ts)
// lines not already listed. Every script must stay in this list: takes whose id is in none of them are deleted below.
const SCRIPTS = ['src/script.ts', 'src/script-v2.ts', 'src/script-short.ts'].filter((f) => fs.existsSync(f));
const field = (obj, k) => {
  const m = obj.match(new RegExp(`\\b${k}: (?:'((?:\\\\.|[^'\\\\])*)'|"((?:\\\\.|[^"\\\\])*)")`));
  return m ? (m[1] ?? m[2]).replace(/\\'/g, "'") : undefined;
};
const lines = [];
for (const file of SCRIPTS) {
  const src = fs.readFileSync(file, 'utf8');
  for (const m of src.matchAll(/\{id: '(\w+)', scene: '\w+', at: \d+, [^\n]*\}/g)) {
    const text = field(m[0], 'tts') ?? field(m[0], 'text');
    const seen = lines.find((l) => l.id === m[1]);
    if (seen && seen.text !== text) throw new Error(`line ${m[1]} has different text in ${file}; give it its own id`);
    if (!seen) lines.push({id: m[1], text});
  }
}

fs.mkdirSync('public/vo', {recursive: true});
const durFile = 'src/vo-durations.json';
const durs = fs.existsSync(durFile) ? JSON.parse(fs.readFileSync(durFile, 'utf8')) : {};
const force = process.argv.includes('--force');
const dry = process.argv.includes('--dry'); // list the lines that would be generated, change nothing

for (const [i, l] of lines.entries()) {
  const out = `public/vo/${l.id}.mp3`;
  const txt = `public/vo/${l.id}.txt`;
  // reuse the take only if it was made from exactly this spoken text
  const same = fs.existsSync(txt) && fs.readFileSync(txt, 'utf8') === l.text;
  if (!force && fs.existsSync(out) && durs[l.id] && same) continue;
  if (dry) { console.log('would generate', l.id, '|', l.text); continue; }
  const res = await fetch(`https://api.elevenlabs.io/v1/text-to-speech/${VOICE}?output_format=mp3_44100_128`, {
    method: 'POST',
    headers: {'xi-api-key': KEY, 'Content-Type': 'application/json'},
    body: JSON.stringify({
      text: l.text,
      model_id: MODEL,
      previous_text: lines[i - 1]?.text, next_text: lines[i + 1]?.text,
      // similarity 100%, clone strength 40% (Professional Voice Clone on v4)
      voice_settings: {stability: 0.55, similarity_boost: 1.0, style: 0.15, use_speaker_boost: true, speed: 1.12, clone_strength: 0.4},
      // brand pronunciation: alias rule Quantcase → "Quant case"
      pronunciation_dictionary_locators: DICT ? [{pronunciation_dictionary_id: DICT, version_id: process.env.ELEVENLABS_PRON_DICT_VERSION || undefined}] : undefined,
    }),
  });
  if (!res.ok) throw new Error(`${l.id}: ${res.status} ${await res.text()}`);
  fs.writeFileSync(out, Buffer.from(await res.arrayBuffer()));
  fs.writeFileSync(txt, l.text);
  const sec = parseFloat(execFileSync('ffprobe', ['-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', out]).toString());
  durs[l.id] = Math.ceil(sec * 30);
  console.log(l.id, sec.toFixed(2) + 's', durs[l.id] + 'f');
}
if (dry) process.exit(0);
// drop takes for lines no longer in the script
const ids = new Set(lines.map((l) => l.id));
for (const k of Object.keys(durs)) if (!ids.has(k)) delete durs[k];
for (const f of fs.readdirSync('public/vo')) if (!ids.has(f.replace(/\.(mp3|txt)$/, ''))) fs.rmSync(`public/vo/${f}`);
fs.writeFileSync(durFile, JSON.stringify(durs, null, 2));
console.log('lines:', lines.length, '| voice', VOICE, '| model', MODEL, '| dictionary', DICT ?? 'none');
