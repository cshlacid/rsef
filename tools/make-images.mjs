// Draws images/*.png from tools/images.html with Edge or Chrome. Run `npm start` first, then `npm run make-images`.
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const browser = [
  'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe',
  'C:/Program Files/Microsoft/Edge/Application/msedge.exe',
  'C:/Program Files/Google/Chrome/Application/chrome.exe',
  '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
  '/usr/bin/google-chrome',
].find((p) => fs.existsSync(p));
if (!browser) throw new Error('Edge or Chrome not found');

const out = fileURLToPath(new URL('../images/', import.meta.url));
fs.mkdirSync(out, { recursive: true });
const profile = fs.mkdtempSync(path.join(os.tmpdir(), 'rsef-images-'));
// Browser windows can't be very small, so small icons are the big one at a smaller scale.
for (const [name, kind, width, height, scale] of [
  ['share', 'share', 1200, 630, 1],
  ['share-es', 'share-es', 1200, 630, 1],
  ['share-ja', 'share-ja', 1200, 630, 1],
  ['share-zh', 'share-zh', 1200, 630, 1],
  ['share-tw', 'share-tw', 1200, 630, 1],
  ...['name', 'abc', 'compare'].flatMap((page) => ['en', 'es', 'ja', 'zh', 'tw'].map((lang) => [`${page}-${lang}`, `${page}-${lang}`, 1200, 630, 1])),
  ['icon-512', 'icon', 512, 512, 1],
  ['icon-maskable-512', 'icon-maskable', 512, 512, 1],
  ['icon-192', 'icon', 512, 512, 192 / 512],
  ['icon-180', 'icon', 512, 512, 180 / 512],
]) {
  if (process.argv[2] && !process.argv.slice(2).some((x) => name.startsWith(x))) continue; // npm run make-images share-tw abc
  const file = path.join(out, `${name}.png`);
  execFileSync(browser, [
    '--headless=new', '--disable-gpu', '--hide-scrollbars', `--force-device-scale-factor=${scale}`, '--no-first-run', `--user-data-dir=${profile}`,
    '--virtual-time-budget=4000', `--window-size=${width},${height}`, `--screenshot=${file}`, `http://localhost:4173/tools/images.html?kind=${kind}`,
  ], { stdio: 'ignore' });
  const png = fs.readFileSync(file);
  console.log(name, `${png.readUInt32BE(16)}x${png.readUInt32BE(20)}`, `${Math.round(png.length / 1024)} KB`);
}
fs.rmSync(profile, { recursive: true, force: true, maxRetries: 5, retryDelay: 300 });
