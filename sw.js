// Keeps the site working without a connection. Two stores in the browser:
//  - the pages, code and fonts. Each file is stored together with its fingerprint from the list below, so a new
//    version is taken over whole or not at all, and only changed files are downloaded.
//  - the recordings, stored as they are played or saved (js/offline.js).
// The list is written by `npm run offline`; the tests fail when it is out of date.
const PAGES = 'rsef-pages', SOUNDS = 'rsef-sounds';
const FILES = {
  '': '75c4f5fcd1',
  'es/': 'e580330472',
  'ja/': '760e654527',
  'zh/': 'bc308e87c9',
  'tw/': '27f6108cc3',
  'chart/': '3d87cf7602',
  'es/chart/': 'ea7b6c30aa',
  'ja/chart/': '38913de825',
  'zh/chart/': '62ca40d96c',
  'tw/chart/': '1bcc2792db',
  'write/': '0ddb4c6723',
  'es/write/': '600ab6e319',
  'ja/write/': '8f90616ff7',
  'zh/write/': 'c015104f4f',
  'tw/write/': '8cfcb70212',
  'name/': '0466281aa8',
  'es/name/': '3858697030',
  'ja/name/': '1aac7fa3c0',
  'zh/name/': 'a000282beb',
  'tw/name/': 'ee37b57e93',
  'compare/': '5ecbb20c64',
  'es/compare/': 'f2db33e070',
  'ja/compare/': '8711d0d587',
  'zh/compare/': '9e29a65c47',
  'tw/compare/': '962ddfa54f',
  'abc/': '29a6e27c0e',
  'es/abc/': '012f661a15',
  'ja/abc/': '368c96b4cf',
  'zh/abc/': '3ef56e6e77',
  'tw/abc/': 'afb31bf43c',
  'css/fonts.css': 'a36125ff8a',
  'css/style.css': 'bb14c3d468',
  'fonts/brush.woff2': '02fc3ca9d3',
  'fonts/pen.woff2': '0512c3f7d5',
  'fonts/road.woff2': 'a4ef6dabec',
  'fonts/round.woff2': '768deeef0b',
  'fonts/serif.woff2': '547f3e3041',
  'fonts/sign.woff2': 'ef42ea7291',
  'js/address.js': 'f4dc606355',
  'js/analytics.js': '6573986aea',
  'js/app.js': 'd28644b848',
  'js/audio.js': 'faa6448d97',
  'js/brand.js': '8458382469',
  'js/carry.js': '5f3ac9e0c3',
  'js/compare.js': 'd8d0faf31a',
  'js/course.js': '72fcffc1db',
  'js/credits.js': 'e103253a28',
  'js/faces.js': '364a3dd870',
  'js/feedback.js': '2d923e26e4',
  'js/hangul.js': 'e327ce7c70',
  'js/how.js': 'd573babc24',
  'js/install.js': 'f111626400',
  'js/keyboard.js': 'a71f5119c6',
  'js/languages.js': '65f72ba86b',
  'js/lessons.en.js': 'acb0fa608d',
  'js/lessons.es.js': '6f5ebc0808',
  'js/lessons.ja.js': '4db98dfca3',
  'js/lessons.tw.js': '99329bf380',
  'js/lessons.zh.js': '2b1ab1b700',
  'js/letters.js': '7250d8102a',
  'js/lines.js': '830df4df2b',
  'js/make-course.js': '9a92a9180e',
  'js/name-picture.js': '6aaa57b3d7',
  'js/name.js': 'd00f7fd8cc',
  'js/names.en.js': '9b9f68084a',
  'js/names.js': '29ec201c14',
  'js/offline.js': 'e6f7e2d65b',
  'js/pack.js': '3912924dfa',
  'js/paper.js': '62f059a636',
  'js/pinyin.js': 'c85d63e718',
  'js/pinyin.tw.js': 'ceda78cd0d',
  'js/pitch-line.js': '7c7950f065',
  'js/pitch.js': '83694192b5',
  'js/plan.js': 'e23c89a4f0',
  'js/recorder.js': '3026b65fdb',
  'js/recordings.es.js': '2b7d38c7a7',
  'js/recordings.extra.js': '38da93b453',
  'js/recordings.ja.js': 'b8cc5dc705',
  'js/recordings.js': '46594b5599',
  'js/recordings.zh.js': 'f40e7050b0',
  'js/remind.js': '590cda7a28',
  'js/shuffle.js': '3cbe7ec8da',
  'js/signs.js': '2051d2d443',
  'js/sizes.js': 'db9d50c954',
  'js/speak.js': '9070b0b048',
  'js/speed.js': 'f4f4cefc09',
  'js/steps.js': '1934889097',
  'js/store.js': 'ce844fd349',
  'js/strokes.js': '63633bd88a',
  'js/text.en.js': 'b2ed60e912',
  'js/text.es.js': '7a6ce8b6f7',
  'js/text.ja.js': '8991289324',
  'js/text.tw.js': '365ee61843',
  'js/text.zh.js': 'ef886cfc97',
  'js/typing.js': 'f132062faa',
  'js/ui.js': '726cf91ae9',
  'js/voice.js': '30654cf862',
  'js/words.en.js': '2b2deaa280',
  'js/words.es.js': 'bea3381267',
  'js/words.ja.js': '427cbdd10a',
  'js/words.tw.js': 'fe08069239',
  'js/words.zh.js': 'ce295c7abc',
};

const home = new URL('./', self.location).href;
const keyOf = (path) => `${home}${path}?${FILES[path]}`;

async function fingerprint(bytes) {
  const hash = new Uint8Array(await crypto.subtle.digest('SHA-256', bytes));
  return [...hash.slice(0, 5)].map((b) => b.toString(16).padStart(2, '0')).join('');
}

async function install() {
  const cache = await caches.open(PAGES);
  const wanted = [];
  for (const path in FILES) if (!(await cache.match(keyOf(path)))) wanted.push(path);
  const get = async () => {
    for (let path; (path = wanted.pop()) !== undefined;) {
      const r = await fetch(home + path, { cache: 'no-cache' }), bytes = await r.clone().arrayBuffer();
      // Just after an update the server may still hand out an old file. Then nothing changes, and the next visit tries again.
      if (!r.ok || (await fingerprint(bytes)) !== FILES[path]) throw new Error(`${path || 'index.html'} is not the expected version`);
      await cache.put(keyOf(path), new Response(bytes, { headers: { 'Content-Type': r.headers.get('Content-Type') } }));
    }
  };
  await Promise.all(Array.from({ length: 6 }, get));
  await self.skipWaiting();
}

async function activate() {
  const cache = await caches.open(PAGES), keep = new Set(Object.keys(FILES).map(keyOf));
  for (const { url } of await cache.keys()) if (!keep.has(url)) await cache.delete(url);
  // Until 2026-12-24 the recordings were WAV files, seven times the size.
  const sounds = await caches.open(SOUNDS);
  for (const { url } of await sounds.keys()) if (url.endsWith('.wav')) await sounds.delete(url);
  await self.clients.claim();
}

const page = async (request, path) => (await (await caches.open(PAGES)).match(keyOf(path))) ?? fetch(request);

/** Players ask for parts of a file, and Safari insists on getting just the part it asked for. */
async function part(whole, range) {
  const [, from, to] = /^bytes=(\d+)-(\d*)$/.exec(range ?? '') ?? [];
  if (from === undefined) return whole;
  const bytes = await whole.arrayBuffer(), end = to ? Math.min(+to, bytes.byteLength - 1) : bytes.byteLength - 1;
  if (+from > end) return new Response(null, { status: 416, headers: { 'Content-Range': `bytes */${bytes.byteLength}` } });
  return new Response(bytes.slice(+from, end + 1), { status: 206, headers: {
    'Content-Type': whole.headers.get('Content-Type'), 'Content-Length': end + 1 - from,
    'Content-Range': `bytes ${from}-${end}/${bytes.byteLength}`, 'Accept-Ranges': 'bytes',
  } });
}

async function sound(request) {
  const cache = await caches.open(SOUNDS);
  let whole = await cache.match(request.url);
  if (!whole) {
    whole = await fetch(request.url);
    if (whole.status !== 200) return whole;
    try { await cache.put(request.url, whole.clone()); } catch { /* no room left: it still plays */ }
  }
  return part(whole, request.headers.get('Range'));
}

self.addEventListener('install', (e) => e.waitUntil(install()));
self.addEventListener('activate', (e) => e.waitUntil(activate()));
/** The other addresses of the site (es/lesson-3/): the start page, which is stored, knows them all behind its #. */
const INSIDE = /^((?:es|ja|zh|tw)\/)?((?:how|letters|practice|signs|keyboard|speak|speed|lines|credits|lesson-\d+))\/?$/;

self.addEventListener('fetch', (e) => {
  const { request } = e, url = request.url.split(/[?#]/)[0];
  if (request.method !== 'GET' || !url.startsWith(home)) return;
  const path = url.slice(home.length);
  const inside = request.mode === 'navigate' && INSIDE.exec(path);
  if (inside) e.respondWith(Response.redirect(`${home}${inside[1] ?? ''}${new URL(request.url).search}#${inside[2]}`));
  else if (path.startsWith('audio/')) e.respondWith(sound(request));
  else if (Object.hasOwn(FILES, path)) e.respondWith(page(request, path));
});
