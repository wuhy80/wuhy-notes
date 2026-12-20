// build.mjs — 把 src/ 打包成单文件 ../iphone-calm-core.html（Three.js 与应用代码全部内联，运行时不联网）。
//   node build.mjs        → 正式版（压缩）
//   node build.mjs --dev  → _reports/calm-core/dev.html（不压缩，便于排查）
import { build } from 'esbuild';
import path from 'node:path';
import fs from 'node:fs';
import { fileURLToPath } from 'node:url';

const here = path.dirname(fileURLToPath(import.meta.url));
// 仓库根：本脚本在 AI开发Demo/assets/iphone-calm-core/ 下，向上三级；可用 VAULT_DIR 覆盖，找不到就报错
const vault = process.env.VAULT_DIR ? path.resolve(process.env.VAULT_DIR) : path.resolve(here, '../../..');
const vendor = path.join(vault, 'scripts/site-assets/pv-factory-3d/vendor');
if (!fs.existsSync(path.join(vendor, 'three.module.js'))) {
  console.error('找不到内置 Three.js：', path.join(vendor, 'three.module.js'), '（请检查仓库根目录或设置 VAULT_DIR）');
  process.exit(1);
}
const dev = process.argv.includes('--dev');

const result = await build({
  absWorkingDir: here,
  entryPoints: [path.join(here, 'src/main.mjs')],
  bundle: true, format: 'iife', platform: 'browser', target: ['es2022'],
  minify: !dev, legalComments: 'none', write: false, sourcemap: dev ? 'inline' : false,
  alias: { three: path.join(vendor, 'three.module.js') },
  define: { __DEBUG__: String(dev) },      // 调试句柄只在 dev 构建里存在，正式版整段剔除
  logLevel: 'warning',
});
const js = result.outputFiles[0].text.replace(/<\/script/gi, '<\\/script');
const shell = fs.readFileSync(path.join(here, 'src/shell.html'), 'utf8');
const html = shell.replace('/*__JS__*/', () => js);
const out = dev ? path.join(vault, '_reports/calm-core/dev.html') : path.join(here, '../iphone-calm-core.html');
fs.writeFileSync(out, html);
console.log(dev ? 'dev' : 'final', '->', path.relative(vault, out), (html.length / 1024).toFixed(0) + ' KB');
