// Brings the file list in sw.js and the download sizes in js/sizes.js up to date. Run it after every change to
// the site's files: npm run offline
import crypto from 'node:crypto';
import fs from 'node:fs';
import { pathToFileURL } from 'node:url';
import { RECORDINGS } from '../js/audio.js';
import * as en from '../js/lessons.en.js';
import * as es from '../js/lessons.es.js';
import * as ja from '../js/lessons.ja.js';
import * as zh from '../js/lessons.zh.js';
import * as tw from '../js/lessons.tw.js';

const root = new URL('../', import.meta.url);
const list = (dir, end) => fs.readdirSync(new URL(dir, root)).filter((f) => f.endsWith(end)).map((f) => dir + f);

/** js/sizes.js: megabytes of recordings per edition. */
export function sizes() {
  const mb = Object.entries({ en, es, ja, zh, tw }).map(([lang, { WORDS }]) => {
    const files = new Set(Object.keys(WORDS).flatMap((w) => RECORDINGS[w].map((t) => t.url)).filter((u) => u.startsWith('audio/')));
    return `${lang}: ${Math.ceil([...files].reduce((sum, f) => sum + fs.statSync(new URL(f, root)).size, 0) / 1e6)}`;
  });
  return `// Written by npm run offline: how many megabytes the recordings of each edition take.\nexport const SIZES = { ${mb.join(', ')} };\n`;
}

/** sw.js with the present files, { 'path as served': 'fingerprint' }. `sizesText` is what js/sizes.js will hold. */
export function worker(sizesText) {
  const paths = [...['', 'chart/', 'write/', 'name/', 'compare/', 'abc/'].flatMap((page) => ['', 'es/', 'ja/', 'zh/', 'tw/'].map((dir) => dir + page)), ...list('css/', '.css'), ...list('fonts/', '.woff2'), ...list('js/', '.js')];
  const lines = paths.map((path) => {
    const file = path === '' || path.endsWith('/') ? `${path}index.html` : path;
    const read = () => fs.readFileSync(new URL(file, root));
    const bytes = file === 'js/sizes.js' ? sizesText : file.endsWith('.woff2') ? read() : read().toString().replaceAll('\r\n', '\n'); // as in the repository
    return `  '${path}': '${crypto.createHash('sha256').update(bytes).digest('hex').slice(0, 10)}',\n`;
  });
  return fs.readFileSync(new URL('sw.js', root), 'utf8').replaceAll('\r\n', '\n').replace(/const FILES = \{[^}]*\};/, `const FILES = {\n${lines.join('')}};`);
}

if (import.meta.url === pathToFileURL(process.argv[1]).href) {
  fs.writeFileSync(new URL('js/sizes.js', root), sizes());
  fs.writeFileSync(new URL('sw.js', root), worker(sizes()));
}
