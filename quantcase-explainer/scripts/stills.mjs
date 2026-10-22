// node scripts/stills.mjs <compositionId> <scale> <frame...>  → out/stills/<id>-<frame>.png
import {bundle} from '@remotion/bundler';
import {renderStill, selectComposition} from '@remotion/renderer';
import path from 'node:path';
const [id, scale, ...frames] = process.argv.slice(2);
const serveUrl = await bundle({entryPoint: path.resolve('src/index.ts')});
const composition = await selectComposition({serveUrl, id});
for (const fr of frames) {
  const output = `out/stills/${id === 'QuantcaseExplainer' ? 'full' : 'cut'}-${String(fr).padStart(4, '0')}.png`;
  await renderStill({composition, serveUrl, output, frame: Number(fr), scale: Number(scale), imageFormat: 'png'});
  console.log(output);
}
