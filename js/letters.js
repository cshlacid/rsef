// The letter chart, and the card that opens when a letter is tapped.
import { to } from './address.js';
import { LESSONS, LETTERS, BOTTOM, WORDS, CHART, SAME_SOUND, STILL_DIFFERENT, SHARED_LETTER, DOUBLE_BOTTOMS, wordsWith, T } from './course.js';
import { play } from './audio.js';
import { strokeOrder } from './strokes.js';
import { NAMED, nameOf } from './typing.js';
import { h, ko, show } from './ui.js';

const FIRST = 4, MOST = 16;

/** Buttons that play a word when tapped. A list longer than `most` starts folded. */
export function wordButtons(words, most = FIRST + 2) {
  const note = h('p', { className: 'muted note', role: 'status' });
  const say = async (word) => {
    const r = await play(word);
    note.textContent = r === 'failed' ? T.audio.failedTap : '';
  };
  const button = (w) => h('button', { onclick: () => say(w), 'aria-label': T.letters.hear(w, WORDS[w].means) }, ko(w), h('span', { className: 'muted' }, WORDS[w].means));
  const cut = words.length > most ? FIRST : words.length;
  const more = h('button', { className: 'more', onclick: () => {
    const rest = words.slice(cut).map(button);
    more.replaceWith(...rest);
    rest[0].focus();
  } }, T.letters.more(words.length - cut));
  return [h('div', { className: 'examples' }, words.slice(0, cut).map(button), cut < words.length && more), note];
}

export function letterCard(j) {
  const lesson = LESSONS.find((l) => l.fresh.includes(j));
  const examples = wordsWith(j).slice(0, MOST).map((w) => w.ko);
  return h('div', { className: 'stage card' },
    strokeOrder(j, true),
    h('div', {},
      h('p', { className: 'muted' }, T.letters.name, ko(nameOf(j))),
      h('p', {}, LETTERS[j]),
      BOTTOM[j] && h('p', {}, BOTTOM[j]),
      examples.length > 0 && wordButtons(examples),
      lesson && h('a', { href: to(`lesson-${lesson.id}`) }, T.letters.practise(lesson.id))));
}

/** Rows of letter buttons. Tapping one opens its card right under that row. */
export function letterRows(rows, heading = 'h3') {
  let openCard, pressed;
  return rows.map(({ name, letters: row, note }) => {
    const box = h('div', { className: 'family' },
      h(heading, {}, name),
      note && h('p', { className: 'muted' }, note),
      h('div', { className: 'keys' }, [...row].map((j) => h('button', { lang: 'ko', 'aria-expanded': 'false', onclick: (e) => {
        const same = pressed === e.currentTarget;
        openCard?.remove();
        pressed?.setAttribute('aria-expanded', 'false');
        openCard = pressed = undefined;
        if (same) return;
        pressed = e.currentTarget;
        pressed.setAttribute('aria-expanded', 'true');
        openCard = letterCard(j);
        box.append(openCard);
        openCard.scrollIntoView({ block: 'nearest' });
      } }, j))));
    return box;
  });
}

const soundGroup = ({ say, note, words }) => h('li', {},
  h('p', {}, h('b', {}, say), note && ' ' + note),
  Object.entries(words).map(([j, list]) => h('div', { className: 'by-letter' },
    h('div', { className: 'group-letters', lang: /[ㄱ-ㅣ]/.test(j) ? 'ko' : document.documentElement.lang }, j),
    h('div', {}, wordButtons(list)))));

export function lettersPage() {
  document.title = T.title.letters;
  show(
    h('h1', {}, T.letters.title),
    h('p', {}, T.letters.intro),
    h('p', {}, h('a', { href: to('chart') }, T.letters.chart), h('br'), h('a', { href: to('write') }, T.letters.sheets)),
    letterRows(CHART, 'h2').reduce((box, row) => (box.append(row), box), h('div')),
    h('section', { className: 'rule' },
      h('h2', {}, T.letters.names),
      T.letters.namesText.map((t) => h('p', {}, t)),
      h('ul', { className: 'names' }, NAMED.map((j) => h('li', { lang: 'ko' }, h('b', {}, j), nameOf(j)))),
      h('p', {}, h('a', { href: to('keyboard') }, T.keyboard.link))),
    h('section', { className: 'rule' },
      h('h2', {}, T.letters.same),
      h('p', {}, T.letters.sameText),
      h('ul', { className: 'groups' }, SAME_SOUND.map(soundGroup))),
    h('section', { className: 'rule' },
      h('h2', {}, T.letters.double),
      h('p', {}, T.letters.doubleText),
      h('ul', { className: 'groups' }, DOUBLE_BOTTOMS.map(soundGroup)),
      h('p', {}, h('a', { href: to(`lesson-${LESSONS.find((l) => l.clusters).id}`) }, T.letters.doubleTry))),
    h('section', { className: 'rule' },
      h('h2', {}, T.letters.different),
      h('p', {}, T.letters.differentText),
      h('ul', { className: 'groups' }, STILL_DIFFERENT.map(soundGroup)),
      h('p', {}, h('a', { href: to('compare') }, T.letters.compare))),
    h('section', { className: 'rule' },
      h('h2', {}, T.letters.shared),
      T.letters.sharedText.map((t) => h('p', {}, t)),
      h('ul', { className: 'groups' }, SHARED_LETTER.map(soundGroup)),
      h('p', {}, h('a', { href: to('abc') }, T.letters.abc))));
}
