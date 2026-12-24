// Reading faster. The visitor reads ten known words aloud against the clock, checks them by ear, and reads the
// same words twice more in another order. Practised words speed up quickly without reading in general doing so
// (research/languages.md), so only the first reading of each new list goes into the record.
import { play, preload } from './audio.js';
import { LESSONS, WORDS, T } from './course.js';
import { h, ko, show, shuffle } from './ui.js';
import { finished, grade, noteSpeed, scoreOf, speeds } from './store.js';

const LENGTH = 10, ROUNDS = 3;
const SLIPS = 2; // with more, the time says little
const LONGEST = 15000; // ms for one word: longer means the visitor was away

/** Ten words from finished lessons that sound the way they are written. With no lesson finished: from the first ones. */
export function pickList(words, done, last = []) {
  const plain = Object.values(words).filter((w) => !w.said && w.lesson !== Infinity).sort((a, b) => a.lesson - b.lesson);
  const known = (done.length ? plain.filter((w) => done.includes(w.lesson)) : plain.slice(0, 2 * LENGTH)).map((w) => w.ko);
  const fresh = shuffle(known.filter((w) => !last.includes(w)));
  return [...fresh, ...shuffle(known.filter((w) => last.includes(w)))].slice(0, LENGTH);
}

/** Syllables a minute. */
export const rate = (list, ms) => Math.round((60000 * [...list.join('')].length) / ms);

/** What to say after a reading: 'careful' with too many slips, else how it compares with the first reading of the list. */
export const verdict = (rounds) => {
  const { slips, rate: now } = rounds.at(-1);
  return slips > SLIPS ? 'careful' : rounds.length === 1 ? 'first' : now > rounds[0].rate ? 'faster' : 'steady';
};

let place;
let last = []; // the previous list, so that the next one is different

function newList() {
  const list = pickList(WORDS, finished().filter((id) => LESSONS[id - 1]), last), rounds = [];
  last = list;
  preload(list);
  ready();

  function ready() {
    const go = h('button', { className: 'primary', onclick: read }, T.speed.start);
    place.replaceChildren(h('div', { className: 'stage' },
      h('h2', {}, T.speed.round(rounds.length + 1, Math.max(ROUNDS, rounds.length + 1))),
      h('p', {}, rounds.length ? T.speed.sameWords : T.speed.newWords(list.length)), go));
    if (rounds.length) go.focus({ preventScroll: true });
  }

  function read() {
    const order = shuffle(list), box = h('div', { className: 'block long', lang: 'ko' }), bar = h('progress', { max: list.length, 'aria-label': T.progress });
    let at = -1, total = 0, since = 0;
    const back = () => { since = performance.now(); }; // time spent in another tab doesn't count
    const next = () => {
      const now = performance.now();
      if (at >= 0) {
        if (now - since < 200) return; // a key held down, or a double tap
        total += Math.min(now - since, LONGEST);
      }
      if (++at === order.length) {
        document.removeEventListener('visibilitychange', back);
        return check(order, total);
      }
      box.textContent = order[at];
      bar.value = at;
      since = performance.now();
    };
    const button = h('button', { className: 'primary wide', onclick: next }, T.speed.next);
    document.addEventListener('visibilitychange', back);
    place.replaceChildren(h('div', { className: 'top' }, bar), h('div', { className: 'stage' }, box), button);
    next();
    button.focus({ preventScroll: true });
  }

  function check(order, ms) {
    const slips = new Set(), note = h('p', { className: 'muted', role: 'status' });
    const rows = order.map((w) => {
      const miss = h('button', { 'aria-pressed': 'false', 'aria-label': T.speed.missedWord(w), onclick: () => {
        slips[slips.has(w) ? 'delete' : 'add'](w);
        miss.setAttribute('aria-pressed', String(slips.has(w)));
      } }, T.speed.missed);
      return h('li', {},
        h('button', { 'aria-label': T.step.hear(w), onclick: async () => {
          note.textContent = (await play(w)) === 'failed' ? T.audio.failedTap : '';
        } }, ko(w), h('span', { className: 'muted' }, ` ${WORDS[w].means}`)), miss);
    });
    place.replaceChildren(
      h('h2', { tabindex: '-1' }, T.speed.check), h('p', {}, T.speed.checkText),
      h('ul', { className: 'said' }, rows), note,
      h('button', { className: 'primary', onclick: () => result(rate(list, ms), slips) }, T.speed.checked));
    place.querySelector('h2').focus({ preventScroll: true });
    place.scrollIntoView({ block: 'start' });
  }

  function result(now, slips) {
    rounds.push({ rate: now, slips: slips.size });
    for (const w of slips) if (scoreOf(WORDS[w].lesson) != null) grade(w, false); // back in tomorrow's review
    const told = verdict(rounds);
    if (rounds.length === 1 && told !== 'careful') noteSpeed(now);
    const top = Math.max(...rounds.map((r) => r.rate));
    const more = rounds.length < ROUNDS || told === 'careful';
    place.replaceChildren(
      h('div', { className: 'stage' },
        h('h2', {}, T.speed.rate(now)),
        h('p', {}, T.speed[told]),
        h('ol', { className: 'bars' }, rounds.map((r) => bar(r.rate, top))),
        h('div', { className: 'row' },
          more && h('button', { className: 'primary', onclick: ready }, T.speed.again),
          h('button', { className: more ? '' : 'primary', onclick: newList }, T.speed.newList))),
      record());
    place.querySelector('button').focus({ preventScroll: true });
    scrollTo(0, 0);
  }
}

const bar = (value, top) => h('li', {}, h('span', { style: `width: ${Math.round((100 * value) / top)}%` }), h('b', {}, String(value)));

/** The first readings of new lists, oldest first. */
function record() {
  const all = speeds();
  return all.length > 0 && h('section', { className: 'rule' },
    h('h2', {}, T.speed.record), h('p', {}, T.speed.recordText),
    h('ol', { className: 'bars' }, all.map((v) => bar(v, Math.max(...all))))) || '';
}

export function speedPage() {
  document.title = T.title.speed;
  place = h('div', { className: 'speed' });
  show(h('h1', {}, T.speed.title), h('p', {}, T.speed.intro), place);
  newList();
  place.append(record());
}
