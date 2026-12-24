// Learning without a connection. sw.js keeps the pages; here the recordings are put aside: those of the lesson
// that is opened and of the next one by themselves, all of them when the visitor asks.
import { RECORDINGS } from './audio.js';
import { LANG, LESSONS, WORDS, T } from './course.js';
import { SIZES } from './sizes.js';
import { h } from './ui.js';

const SOUNDS = 'rsef-sounds'; // the same name as in sw.js
const site = new URL('../', import.meta.url).href;

/** On the real site only: while the site is being worked on, stored files would hide the changes. */
const on = () => {
  try {
    return 'serviceWorker' in navigator && 'caches' in window && (location.hostname === 'rsef.net' || localStorage.getItem('rsef.offline') === 'test');
  } catch { return false; }
};

/** Every recording of these words that is on this site. */
export const soundsOf = (words) =>
  [...new Set(words.flatMap((w) => RECORDINGS[w] ?? []).map(({ url }) => new URL(url, site).href))].filter((url) => url.startsWith(site));

const missing = async (urls) => {
  const have = new Set((await (await caches.open(SOUNDS)).keys()).map((r) => r.url));
  return urls.filter((url) => !have.has(url));
};

/** Store what is missing. `step` hears after each file and stops the rest by returning false. True when all is stored. */
async function store(urls, step = () => true, together = 2) {
  const cache = await caches.open(SOUNDS), todo = await missing(urls);
  let going = true;
  const work = async () => {
    for (let url; going && (url = todo.shift());) {
      try {
        const r = await fetch(url);
        if (r.status !== 200) throw new Error(r.status);
        await cache.put(url, r);
      } catch {
        going = false;
        throw new Error('not stored');
      }
      going &&= step();
    }
  };
  await Promise.all(Array.from({ length: together }, work));
  return going;
}

const wordsOf = (l) => (l ? [...l.words.map((w) => w.ko), ...(l.sets ?? []).flat()] : []);
/** Quietly keep the opened lesson and the one after it. */
export async function keepLesson(l) {
  if (!on() || navigator.connection?.saveData) return;
  try { await store(soundsOf([...wordsOf(l), ...wordsOf(LESSONS[l.id])])); } catch { /* no connection or no room: next time */ }
}

export function startOffline() {
  if (!on()) return;
  let touched = false;
  for (const kind of ['pointerdown', 'keydown']) addEventListener(kind, () => (touched = true), { once: true, capture: true });
  const before = navigator.serviceWorker.controller; // absent on the first visit
  let done = false;
  navigator.serviceWorker.addEventListener('controllerchange', () => {
    // A new version has just been fetched. Show it at once, unless the visitor has started on something.
    if (before && !touched && !done) location.reload();
    done = true;
  });
  const start = () => navigator.serviceWorker.register(new URL('../sw.js', import.meta.url)).catch(() => {});
  if (document.readyState === 'complete') start();
  else addEventListener('load', start);
}

let saving = null; // { left, stop }, also while the visitor is on another page
let failed = false;
let redraw = () => {};

/** The part of the start page about learning offline, with a button that saves every recording. */
export function offlineBox() {
  if (!on()) return null;
  const all = soundsOf(Object.keys(WORDS)), text = h('p', { role: 'status' }), bar = h('progress', { max: all.length, 'aria-label': T.offline.title });
  const button = h('button'), box = h('section', { className: 'offline rule', hidden: '' }, h('h2', {}, T.offline.title), text, bar, button);
  const draw = async () => {
    const left = saving ? saving.left : (await missing(all).catch(() => all)).length;
    box.hidden = false; // once it is known what is stored
    bar.hidden = !saving;
    bar.value = all.length - left;
    text.textContent = saving ? T.offline.saving(all.length - left, all.length)
      : !left ? T.offline.saved
      : failed ? T.offline.failed : T.offline.text;
    button.textContent = saving ? T.offline.stop : !left ? T.offline.remove : T.offline.save(SIZES[LANG]);
    button.onclick = saving ? () => { saving.stop = true; }
      : !left ? async () => { await caches.delete(SOUNDS); draw(); }
      : save;
  };
  const save = async () => {
    if (saving) return;
    failed = false;
    const mine = (saving = { left: all.length, stop: false });
    navigator.storage?.persist?.().catch(() => {}); // ask the browser not to clear it when space runs low
    try {
      mine.left = (await missing(all)).length;
      redraw();
      await store(all, () => { mine.left--; redraw(); return !mine.stop; }, 4);
    } catch { failed = true; }
    saving = null;
    redraw();
  };
  redraw = draw;
  draw();
  return box;
}
