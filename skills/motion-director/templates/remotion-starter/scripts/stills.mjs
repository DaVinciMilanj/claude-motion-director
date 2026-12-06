// Render review stills:  node scripts/stills.mjs <outDir> 0.5,1.2,3.0   (seconds)
// Env: CHROME=<path to chrome executable> (optional), COMP=Reel, GL=angle|egl|swangle
import { bundle } from '@remotion/bundler';
import { renderStill, selectComposition } from '@remotion/renderer';
import fs from 'fs';
import path from 'path';
const [outDir = 'stills', times = '0.5,1.5,3'] = process.argv.slice(2);
fs.mkdirSync(outDir, { recursive: true });
const serveUrl = await bundle({ entryPoint: path.resolve('src/index.js') });
const opts = { serveUrl, chromiumOptions: { gl: process.env.GL || 'angle' }, ...(process.env.CHROME ? { browserExecutable: process.env.CHROME } : {}) };
const composition = await selectComposition({ ...opts, id: process.env.COMP || 'Reel' });
for (const s of times.split(',')) {
  const frame = Math.min(composition.durationInFrames - 1, Math.round(parseFloat(s) * composition.fps));
  await renderStill({ ...opts, composition, frame, imageFormat: 'png', output: path.join(outDir, `f_${String(frame).padStart(4, '0')}.png`),
    onBrowserLog: (l) => { if (l.type === 'error') console.log('LOG', l.text); } });
  console.log('ok', s);
}
