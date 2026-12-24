// Typing on the Korean keyboard: with the real keys or by tapping the ones on the screen.
import { WORDS, T } from './course.js';
import { preload } from './audio.js';
import { finished } from './store.js';
import { LEVELS, ROWS, SHIFTED, keysFor, typed, wordsAt } from './typing.js';
import { h, ko, listenButtons, show, shuffle } from './ui.js';

const ROUND = 10;
const now = { level: 0, hint: true }; // remembered while the page is open

/** The keys on the screen. `press` gets a Korean letter. */
function keyboard(press) {
  let shift = false, next = null;
  const letterOn = (j) => (shift && SHIFTED[j]) || j;
  const keys = new Map(); // Latin letter -> button
  const shiftKey = h('button', { className: 'shift', 'aria-pressed': 'false', onclick: () => setShift(!shift) }, 'Shift');
  const rows = ROWS.map((row, i) => h('div', { className: 'kbd-row' },
    i === 2 && shiftKey,
    row.map(([latin, j]) => {
      const key = h('button', { className: 'ㅛㅕㅑㅐㅔㅗㅓㅏㅣㅠㅜㅡ'.includes(j) ? 'v' : 'o', onclick: () => tap(latin) },
        h('small', { 'aria-hidden': 'true' }, latin), ko(j));
      key.letter = j;
      keys.set(latin, key);
      return key;
    })));

  function draw() {
    shiftKey.setAttribute('aria-pressed', String(shift));
    const needsShift = next && Object.values(SHIFTED).includes(next);
    shiftKey.classList.toggle('next', Boolean(needsShift && !shift));
    for (const key of keys.values()) {
      key.querySelector('span').textContent = letterOn(key.letter);
      key.classList.toggle('next', next != null && letterOn(key.letter) === next);
    }
  }
  function setShift(on) {
    if (on !== shift) {
      shift = on;
      draw();
    }
  }
  function tap(latin, held = shift) {
    const key = keys.get(latin);
    const letter = (held && SHIFTED[key.letter]) || key.letter;
    setShift(false);
    const ok = press(letter);
    key.classList.add(ok ? 'hit' : 'miss');
    setTimeout(() => key.classList.remove('hit', 'miss'), 250);
  }

  // The physical position of a key counts, so this works with any keyboard language switched on.
  const el = h('div', { className: 'kbd', role: 'group', 'aria-label': T.keyboard.label }, rows);
  const down = (e) => {
    if (!el.isConnected) return stop();
    if (e.ctrlKey || e.altKey || e.metaKey) return;
    if (e.key === 'Shift') return setShift(true);
    const latin = /^Key([A-Z])$/.exec(e.code)?.[1].toLowerCase();
    if (!keys.has(latin)) return;
    e.preventDefault();
    if (!e.repeat) tap(latin, e.shiftKey);
    if (e.shiftKey) setShift(true);
  };
  const up = (e) => {
    if (!el.isConnected) return stop();
    if (e.key === 'Shift') setShift(false);
  };
  function stop() {
    document.removeEventListener('keydown', down);
    document.removeEventListener('keyup', up);
  }
  document.addEventListener('keydown', down);
  document.addEventListener('keyup', up);
  return { el, point: (letter) => { next = letter; draw(); } };
}

/** Ten words of a level, easiest first. Words from finished lessons go before others. */
function pickWords(level) {
  const done = new Set(finished());
  const words = shuffle(wordsAt(level, WORDS));
  words.sort((a, b) => done.has(b.lesson) - done.has(a.lesson));
  return words.slice(0, ROUND).map((w) => w.ko).sort((a, b) => keysFor(a).length - keysFor(b).length);
}

function round() {
  const words = pickWords(now.level), box = h('section');
  let at = 0, slips = 0;
  preload(words);

  function word() {
    if (!box.isConnected && at) return; // the visitor left while the last word was still on the screen
    if (at === words.length) return finish();
    const target = words[at], need = keysFor(target), got = [];
    const audio = listenButtons(target);
    const slot = h('div', { className: 'slot', lang: 'ko', 'aria-live': 'polite' });
    const note = h('p', { className: 'type-note', role: 'status' });
    const bar = h('progress', { 'aria-label': T.progress });
    bar.max = words.length;
    bar.value = at;
    const board = keyboard((letter) => {
      const want = need[got.length];
      if (!want) return true; // done; the next word is on its way
      if (letter !== want) {
        slips++;
        note.replaceChildren(...T.keyboard.wrong(ko(letter), ko(want)));
        board.point(want); // after a slip the right key always shows
        return false;
      }
      got.push(letter);
      slot.textContent = typed(got);
      note.textContent = '';
      board.point(now.hint ? need[got.length] ?? null : null);
      if (got.length === need.length) {
        slot.classList.add('yes');
        audio.start();
        at++;
        setTimeout(word, 1100);
      }
      return true;
    });
    const hint = h('input', { type: 'checkbox', ...(now.hint && { checked: '' }), onchange: () => {
      now.hint = hint.checked;
      board.point(now.hint ? need[got.length] ?? null : null);
    } });
    box.replaceChildren(
      h('div', { className: 'top' }, bar),
      h('div', { className: 'stage type' },
        h('div', { className: 'target', lang: 'ko' }, target),
        h('p', { className: 'muted meaning' }, WORDS[target].means),
        slot, note),
      board.el,
      h('label', { className: 'option' }, hint, T.keyboard.hint),
      audio.el);
    board.point(now.hint ? need[0] : null);
  }

  function finish() {
    const more = now.level < LEVELS.length - 1;
    box.replaceChildren(h('div', { className: 'stage' },
      h('h2', {}, T.keyboard.done(words.length, slips)),
      h('div', { className: 'row' },
        more && h('button', { className: 'primary', onclick: () => start(now.level + 1) }, T.keyboard.next(T.keyboard.levels[now.level + 1])),
        h('button', { className: more ? '' : 'primary', onclick: () => start(now.level) }, T.keyboard.again))));
    box.querySelector('button').focus({ preventScroll: true });
  }
  word();
  return box;
}

let place, tabs;
function start(level) {
  now.level = level;
  tabs.forEach((t, i) => t.setAttribute('aria-pressed', String(i === level)));
  place.replaceChildren(round());
}

export function keyboardPage() {
  document.title = T.title.keyboard;
  place = h('div');
  tabs = T.keyboard.levels.map((name, i) => h('button', { onclick: () => start(i) }, name));
  show(
    h('h1', {}, T.keyboard.title),
    h('p', {}, T.keyboard.intro),
    h('div', { className: 'row tabs levels', role: 'group', 'aria-label': T.keyboard.which }, tabs),
    place,
    h('section', { className: 'rule' },
      h('h2', {}, T.keyboard.rules),
      h('ul', {}, T.keyboard.ruleList.map((t) => h('li', {}, t)))),
    h('section', { className: 'rule' },
      h('h2', {}, T.keyboard.own),
      h('p', {}, T.keyboard.ownText),
      h('ul', { className: 'groups' }, T.keyboard.ownSteps.map(([device, steps]) => h('li', {}, h('b', {}, device), h('br'), steps)))));
  start(now.level);
}
