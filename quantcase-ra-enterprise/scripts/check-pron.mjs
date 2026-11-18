// Transcribes VO takes with ElevenLabs speech-to-text, to check how acronyms were actually spoken.
// Usage: node scripts/check-pron.mjs <id...>   (no ids = every line)
import fs from 'node:fs';
for (const f of ['../.env', '.env']) {
  if (!fs.existsSync(f)) continue;
  for (const l of fs.readFileSync(f, 'utf8').split(/\r?\n/)) {
    const m = l.match(/^\s*([A-Z_]+)\s*=\s*"?([^"]*)"?\s*$/);
    if (m) process.env[m[1]] = m[2];
  }
}
const ids = process.argv.slice(2).length ? process.argv.slice(2) : fs.readdirSync('public/vo').filter((f) => f.endsWith('.mp3')).map((f) => f.slice(0, -4)).sort();
for (const id of ids) {
  const form = new FormData();
  form.append('model_id', 'scribe_v1');
  form.append('file', new Blob([fs.readFileSync(`public/vo/${id}.mp3`)], {type: 'audio/mpeg'}), `${id}.mp3`);
  const res = await fetch('https://api.elevenlabs.io/v1/speech-to-text', {method: 'POST', headers: {'xi-api-key': process.env.ELEVENLABS_API_KEY}, body: form});
  if (!res.ok) throw new Error(`${id}: ${res.status} ${await res.text()}`);
  console.log(`${id}\t${(await res.json()).text}`);
}
