// Copies every recording the site uses into audio/, and points the lists at the copies.
// Safe to stop and run again: finished files are kept. Usage: npm run fetch-audio
// Words given as arguments are fetched first: npm run fetch-audio -- 풀 뿔
import fs from 'node:fs';

const root = new URL('../', import.meta.url);
const LISTS = ['js/recordings.js', 'js/recordings.extra.js', 'js/recordings.es.js', 'js/recordings.ja.js', 'js/recordings.zh.js'];
const PAUSE = 8000; // Wikimedia limits how fast files may be fetched
const wait = (ms) => new Promise((r) => setTimeout(r, ms));
const log = (...a) => console.log(new Date().toTimeString().slice(0, 8), ...a);

function read(list) {
  const text = fs.readFileSync(new URL(list, root), 'utf8');
  const at = text.indexOf('export const RECORDINGS = ');
  return { head: text.slice(0, at), data: JSON.parse(text.slice(at + 26).trim().replace(/;$/, '')) };
}
const write = (list, { head, data }) =>
  fs.writeFileSync(new URL(list, root), `${head}export const RECORDINGS = ${JSON.stringify(data, null, 1)};\n`);

/** A whole WAV (its header states its length) or an MP3. */
function complete(b) {
  if (b.toString('latin1', 0, 4) === 'RIFF') return b.toString('latin1', 8, 12) === 'WAVE' && b.length >= b.readUInt32LE(4) + 8;
  return b.toString('latin1', 0, 3) === 'ID3' || (b[0] === 0xff && (b[1] & 0xe0) === 0xe0);
}

async function fetchFile(url) {
  for (let tries = 0; tries < 8; tries++) {
    await wait(PAUSE);
    let r;
    try {
      r = await fetch(url, { headers: { 'User-Agent': 'hangul-course-setup/1.0' } });
      if (r.ok) {
        const b = Buffer.from(await r.arrayBuffer());
        const size = Number(r.headers.get('content-length'));
        if (complete(b) && (!size || size === b.length)) return b;
      } else if (r.status === 404) return null;
    } catch (e) {
      log('network', e.message);
    }
    await wait((Number(r?.headers.get('retry-after')) || 60) * 1000);
  }
  return null;
}

fs.mkdirSync(new URL('audio/', root), { recursive: true });
const failed = [];
let done = 0;
const first = process.argv.slice(2);
const jobs = LISTS.flatMap((list) => Object.entries(read(list).data).map(([word, takes]) => ({ list, word, takes })));
jobs.sort((a, b) => first.includes(b.word) - first.includes(a.word));
for (const { list, word, takes } of jobs)
  for (const [i, take] of takes.entries()) {
      if (!take.url.startsWith('http')) { done++; continue; }
      // ASCII names avoid Unicode-normalisation trouble between Windows, macOS and GitHub Pages
      const name = [...word].map((c) => c.charCodeAt(0).toString(16)).join('-') + (i ? `_${i + 1}` : '') + take.url.match(/\.\w+$/)[0];
      const file = new URL(`audio/${name}`, root);
      if (!(fs.existsSync(file) && complete(fs.readFileSync(file)))) {
        const bytes = await fetchFile(take.url);
        if (!bytes) { failed.push(word); log('failed', word); continue; }
        fs.writeFileSync(file, bytes);
      }
      const now = read(list); // read again: the list may have been edited meanwhile
      const t = now.data[word]?.find((x) => x.url === take.url);
      if (t) { t.source = t.url; t.url = `audio/${name}`; write(list, now); }
      if (++done % 10 === 0) log(done, 'files');
    }
log('finished:', done, 'files; failed:', failed.join(' ') || 'none', '– next: python tools/shrink.py, npm run offline');
process.exitCode = failed.length ? 1 : 0;
