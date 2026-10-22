// Generates public/music.mp3 (instrumental bed) with the ElevenLabs Music API.
import fs from 'node:fs';
const env = fs.readFileSync(fs.existsSync('.env') ? '.env' : '../.env', 'utf8');
const KEY = env.match(/ELEVENLABS_API_KEY\s*=\s*"?([^"\r\n]+)/)[1].trim();
const res = await fetch('https://api.elevenlabs.io/v1/music?output_format=mp3_44100_128', {
  method: 'POST',
  headers: {'xi-api-key': KEY, 'Content-Type': 'application/json'},
  body: JSON.stringify({
    prompt: 'Calm, premium, minimal underscore for a fintech product explainer. Soft felt piano, warm analog pads, subtle pulsing synth bass, light brushed percussion entering after 20 seconds. Editorial, confident, optimistic, unobtrusive under voiceover. No vocals. 92 BPM.',
    music_length_ms: 116000,
    force_instrumental: true,
  }),
});
if (!res.ok) { console.error(res.status, (await res.text()).slice(0, 400)); process.exit(1); }
fs.writeFileSync('public/music.mp3', Buffer.from(await res.arrayBuffer()));
console.log('ok');
