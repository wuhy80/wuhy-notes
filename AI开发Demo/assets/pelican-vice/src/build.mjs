import { build } from 'esbuild';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
const here = path.dirname(fileURLToPath(import.meta.url));
const vault = path.resolve(here, '../../../..');
const three = path.join(vault, 'scripts/site-assets/pv-factory-3d/vendor/three.module.js');
const out = path.resolve(here, '../game.mjs');
await build({
  absWorkingDir: path.resolve(here, '../..'),
  entryPoints: [path.join(here, 'main.mjs')],
  outfile: out,
  bundle: true, format: 'iife', platform: 'browser', target: ['es2022'], minify: true,
  legalComments: 'none', alias: { three },
  logLevel: 'info'
});
console.log('Built', out);
