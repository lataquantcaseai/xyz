// node scripts/stills.mjs <compositionId> <scale> <frame...>  → out/stills/f-<frame>.png (STILLS_DIR overrides the folder)
import {bundle} from '@remotion/bundler';
import {renderStill, selectComposition} from '@remotion/renderer';
import path from 'node:path';
const [id, scale, ...frames] = process.argv.slice(2);
const serveUrl = await bundle({entryPoint: path.resolve('src/index.ts')});
const composition = await selectComposition({serveUrl, id});
for (const fr of frames) {
  const output = `${process.env.STILLS_DIR ?? 'out/stills'}/f-${String(fr).padStart(4, '0')}.png`;
  await renderStill({composition, serveUrl, output, frame: Number(fr), scale: Number(scale), imageFormat: 'png'});
  console.log(output);
}
