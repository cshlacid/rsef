// Copies the typefaces used on the Signs page into fonts/, cut down to the blocks the site shows.
// Run it again after adding words or signs (a test fails if a block is missing). Usage: npm run fetch-fonts
import fs from 'node:fs';
import * as en from '../js/lessons.en.js';
import * as es from '../js/lessons.es.js';
import * as ja from '../js/lessons.ja.js';
import * as zh from '../js/lessons.zh.js';
import * as tw from '../js/lessons.tw.js';
import { FACES, faceBlocks } from '../js/faces.js';

const root = new URL('../', import.meta.url);
const text = faceBlocks([en, es, ja, zh, tw]);
// Google serves the compact woff2 format only to browsers it recognises.
const headers = { 'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/140.0 Safari/537.36' };

async function get(url) {
  const r = await fetch(url, { headers });
  if (!r.ok) throw new Error(`${r.status} ${url}`);
  return r;
}

fs.mkdirSync(new URL('fonts/', root), { recursive: true });
let css = '/* Made by tools/fetch-fonts.mjs. Licences are next to the files in fonts/. */\n';
for (const [name, { source, weight }] of Object.entries(FACES)) {
  const sheet = await (await get(`https://fonts.googleapis.com/css2?family=${source.replace(/ /g, '+')}${weight ? `:wght@${weight}` : ''}&text=${encodeURIComponent(text)}`)).text();
  const urls = [...sheet.matchAll(/url\((https:\/\/fonts\.gstatic\.com\/[^)]+)\)\s*format\('woff2'\)/g)];
  if (urls.length !== 1) throw new Error(`${source}: expected one woff2 file, got ${urls.length}`);
  const font = Buffer.from(await (await get(urls[0][1])).arrayBuffer());
  if (font.toString('latin1', 0, 4) !== 'wOF2') throw new Error(`${source}: not a woff2 file`);
  const folder = source.toLowerCase().replace(/ /g, '');
  const licence = await (await get(`https://raw.githubusercontent.com/google/fonts/main/ofl/${folder}/OFL.txt`)).text();
  if (!licence.includes('SIL OPEN FONT LICENSE')) throw new Error(`${source}: licence not found`);
  fs.writeFileSync(new URL(`fonts/${name}.woff2`, root), font);
  fs.writeFileSync(new URL(`fonts/${name}-OFL.txt`, root), licence);
  css += `@font-face { font-family: "face-${name}"; src: url("../fonts/${name}.woff2") format("woff2"); font-display: swap; }\n`;
  console.log(source, Math.round(font.length / 1024), 'KB |', licence.split('\n')[0].trim());
}
fs.writeFileSync(new URL('css/fonts.css', root), css);
fs.writeFileSync(new URL('fonts/blocks.txt', root), text + '\n');
console.log([...text].length, 'blocks');
